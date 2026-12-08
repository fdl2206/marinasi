<?php

namespace Tests\Feature;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderDocument;
use App\Models\OrderPayment;
use App\Models\Product;
use App\Models\Rfq;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Tests\TestCase;

class SellerSidebarCountsTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_and_buyers_receive_null_seller_counts(): void
    {
        $buyer = User::factory()->verifiedBuyer()->create();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page->where('sellerCounts', null));

        $this->actingAs($buyer)
            ->get('/portal')
            ->assertOk()
            ->assertInertia(fn ($page) => $page->where('sellerCounts', null));
    }

    public function test_seller_receives_zero_counts_by_default_across_seller_pages(): void
    {
        $seller = User::factory()->seller()->create();

        $this->assertSellerCounts($seller, rfq: 0, orders: 0, invoices: 0);

        $this->actingAs($seller)
            ->get('/seller/orders')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('sellerCounts.rfq', 0)
                ->where('sellerCounts.orders', 0)
                ->where('sellerCounts.invoices', 0));
    }

    public function test_seller_counts_update_across_rfq_order_payment_and_document_lifecycle(): void
    {
        Storage::fake('local');

        $buyer = User::factory()->verifiedBuyer()->create();
        $seller = User::factory()->seller()->create();
        $product = Product::factory()->create([
            'type' => 'goods',
            'price' => 500000,
            'stock_quantity' => 5,
            'stock_unit' => 'unit',
        ]);

        // 1. Buyer submits RFQ -> Antrean RFQ = 1
        $this->actingAs($buyer)->post('/buyer/rfq', [
            'company_name' => 'Instansi Nusantara',
            'pic_name' => $buyer->name,
            'pic_email' => $buyer->email,
            'pic_phone' => '081234567890',
            'shipping_address' => 'Jl. Soekarno Hatta No. 10, Bandung',
            'items' => [[
                'product_id' => $product->id,
                'product_name' => $product->name,
                'product_type' => 'goods',
                'unit' => 'unit',
                'quantity' => 2,
                'requested_unit_price' => 450000,
            ]],
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 1, orders: 0, invoices: 0);

        $rfq = Rfq::query()->with('items')->sole();
        $rfqItem = $rfq->items->sole();

        // 2. Seller sends SPH quote -> Antrean RFQ drops back to 0
        $this->actingAs($seller)->post('/seller/negotiations/'.$rfq->id.'/quote', [
            'valid_days' => 14,
            'items' => [[
                'id' => $rfqItem->id,
                'quoted_quantity' => 2,
                'quoted_unit_price' => 450000,
            ]],
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 0, invoices: 0);

        // 3. Buyer agrees to SPH -> creates Order in mou_order -> Active Orders = 1
        $this->actingAs($buyer)->post('/buyer/quotations/'.$rfq->id.'/agree')->assertSessionHasNoErrors();
        $order = Order::query()->sole();

        $this->assertSellerCounts($seller, rfq: 0, orders: 1, invoices: 0);

        // 4. Buyer submits pending payment proof -> Legality queue = 1
        $this->actingAs($buyer)->post('/buyer/orders/'.$order->id.'/payments', [
            'payment_type' => OrderPayment::TYPE_DP,
            'amount' => 450000,
            'payment_method' => 'Transfer Mandiri',
            'paid_at' => now()->toDateString(),
            'proof' => UploadedFile::fake()->create('dp.pdf', 50, 'application/pdf'),
        ])->assertSessionHasNoErrors();

        $payment = OrderPayment::query()->sole();
        $this->assertSellerCounts($seller, rfq: 0, orders: 1, invoices: 1);

        // 5. Seller verifies payment -> pending payment cleared -> Legality queue = 0
        $this->actingAs($seller)->post('/seller/payments/'.$payment->id.'/verify')->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 1, invoices: 0);

        // 6. Seller advances order to dp_verification -> needs e-Faktur -> Legality queue = 1
        $this->actingAs($seller)->post('/seller/orders/'.$order->id.'/status', [
            'target_status' => Order::STATUS_DP_VERIFICATION,
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 1, invoices: 1);

        // 7. Seller uploads e-Faktur PDF -> Legality queue = 0
        $this->actingAs($seller)->post('/seller/orders/'.$order->id.'/documents', [
            'type' => OrderDocument::TYPE_EFAKTUR,
            'document_number' => '010.002-26.0000001',
            'tax_period' => 'Desember 2026',
            'file' => UploadedFile::fake()->create('efaktur.pdf', 80, 'application/pdf'),
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 1, invoices: 0);

        // 8. Seller advances to unit_preparation -> still Orders = 1, Legality = 0
        $this->actingAs($seller)->post('/seller/orders/'.$order->id.'/status', [
            'target_status' => Order::STATUS_UNIT_PREPARATION,
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 1, invoices: 0);

        // 9. Seller advances to shipping -> needs BAST -> Legality queue = 1
        $this->actingAs($seller)->post('/seller/orders/'.$order->id.'/status', [
            'target_status' => Order::STATUS_SHIPPING,
            'delivery_method' => Order::DELIVERY_INTERNAL,
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 1, invoices: 1);

        // 10. Seller uploads BAST PDF -> Legality queue = 0
        $this->actingAs($seller)->post('/seller/orders/'.$order->id.'/documents', [
            'type' => OrderDocument::TYPE_BAST,
            'document_number' => 'BAST-PN-2026-001',
            'file' => UploadedFile::fake()->create('bast.pdf', 80, 'application/pdf'),
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 1, invoices: 0);

        // 11. Seller advances to handover -> all active counts drop to 0
        $this->actingAs($seller)->post('/seller/orders/'.$order->id.'/status', [
            'target_status' => Order::STATUS_HANDOVER,
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 0, invoices: 0);
    }

    public function test_cancelled_orders_are_excluded_from_active_order_and_document_counts(): void
    {
        $buyer = User::factory()->verifiedBuyer()->create();
        $seller = User::factory()->seller()->create();
        $product = Product::factory()->create(['type' => 'goods', 'price' => 300000, 'stock_quantity' => 5]);
        $cartItem = CartItem::query()->create(['user_id' => $buyer->id, 'product_id' => $product->id, 'quantity' => 1]);

        $this->actingAs($buyer)->post('/buyer/checkout', [
            'idempotency_key' => (string) Str::uuid(),
            'cart_item_ids' => [$cartItem->id],
            'company_name' => 'Instansi Uji Batal',
            'buyer_name' => $buyer->name,
            'buyer_phone' => '081234567890',
            'shipping_address' => 'Jl. Cibiru No. 5, Bandung',
        ])->assertSessionHasNoErrors();

        $order = Order::query()->sole();

        $this->actingAs($seller)->post('/seller/orders/'.$order->id.'/status', [
            'target_status' => Order::STATUS_DP_VERIFICATION,
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 1, invoices: 1);

        $this->actingAs($seller)->post('/seller/orders/'.$order->id.'/cancel', [
            'cancellation_reason' => 'Dibatalkan atas permintaan instansi.',
        ])->assertSessionHasNoErrors();

        $this->assertSellerCounts($seller, rfq: 0, orders: 0, invoices: 0);
    }

    private function assertSellerCounts(User $seller, int $rfq, int $orders, int $invoices): void
    {
        $this->actingAs($seller)
            ->get('/seller/dashboard')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('sellerCounts.rfq', $rfq)
                ->where('sellerCounts.orders', $orders)
                ->where('sellerCounts.invoices', $invoices));
    }
}
