<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Database\Seeders\MitraCatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class MitraCatalogSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_mitra_catalog_seeder_seeds_all_categories_active_and_draft_items_idempotently(): void
    {
        $this->seed(MitraCatalogSeeder::class);
        $this->seed(MitraCatalogSeeder::class);

        $this->assertSame(10, Category::query()->count());
        $this->assertSame(10, Category::query()->where('is_active', true)->count());
        $this->assertSame(178, Product::query()->count());
        $this->assertSame(108, Product::query()->where('is_active', true)->count());
        $this->assertSame(70, Product::query()->where('is_active', false)->count());
        $this->assertSame(0, Product::query()->whereNotNull('stock_quantity')->count());
    }

    public function test_ranged_price_items_use_maximum_price_and_keep_range_description(): void
    {
        $this->seed(MitraCatalogSeeder::class);

        $pcService = Product::query()->where('name', 'Jasa Service Komputer / Perawatan PC')->sole();
        $this->assertSame('150000.00', $pcService->price);
        $this->assertTrue($pcService->is_active);
        $this->assertStringContainsString('Rp 100.000 - Rp 150.000', (string) $pcService->description);

        $lanCable = Product::query()->where('name', 'Kabel LAN / UTP (1 Roll Box)')->sole();
        $this->assertSame('1850000.00', $lanCable->price);
        $this->assertTrue($lanCable->is_active);

        $serverMaintenance = Product::query()->where('name', 'Pemeliharaan / Maintenance Server')->sole();
        $this->assertSame('2500000.00', $serverMaintenance->price);
        $this->assertTrue($serverMaintenance->is_active);

        $unclearItem = Product::query()->where('name', 'Cairan / Refill Kemasan Plastik Biru')->sole();
        $this->assertFalse($unclearItem->is_active);
        $this->assertSame('100000.00', $unclearItem->price);

        $draftProcessor = Product::query()
            ->with('category')
            ->where('name', 'PROCESSOR INTEL CORE I7')
            ->sole();
        $this->assertSame('4. Perangkat Keras, Komponen & Aksesoris PC/Laptop', $draftProcessor->category->name);
        $this->assertFalse($draftProcessor->is_active);
        $this->assertNull($draftProcessor->price);
    }

    public function test_inactive_and_unclear_items_are_hidden_from_public_and_buyer_catalogs(): void
    {
        $this->seed(MitraCatalogSeeder::class);

        $this->getJson('/katalog')
            ->assertOk()
            ->assertJsonPath('meta.total', 108);

        $this->getJson('/katalog?search=PROCESSOR%20INTEL%20CORE%20I7')
            ->assertOk()
            ->assertJsonCount(0, 'data');

        $this->getJson('/katalog?search=Cairan%20%2F%20Refill%20Kemasan%20Plastik%20Biru')
            ->assertOk()
            ->assertJsonCount(0, 'data');

        $this->actingAs(User::factory()->create())
            ->get('/portal')
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Buyer/Home')
                ->where('pagination.total', 108));
    }

    public function test_manual_admin_edits_are_preserved_when_seeder_runs_again(): void
    {
        $this->seed(MitraCatalogSeeder::class);

        $product = Product::query()->where('name', 'SSD V-GeN 256GB')->sole();
        $product->update([
            'price' => 499000,
            'stock_quantity' => 15,
            'is_active' => false,
        ]);

        $this->seed(MitraCatalogSeeder::class);

        $fresh = $product->fresh();
        $this->assertSame('499000.00', $fresh->price);
        $this->assertSame(15, $fresh->stock_quantity);
        $this->assertFalse($fresh->is_active);
    }
}
