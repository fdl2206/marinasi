<?php

namespace App\Http\Middleware;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderDocument;
use App\Models\OrderPayment;
use App\Models\Rfq;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user() ? [
                    ...$request->user()->only([
                        'id',
                        'name',
                        'email',
                        'phone',
                        'company_name',
                        'company_address',
                        'is_seller',
                        'is_active',
                        'verification_status',
                        'email_verified_at',
                    ]),
                    'is_verified_buyer' => $request->user()->isVerifiedBuyer(),
                ] : null,
            ],
            'cartCount' => fn (): int => CartItem::activeCountForUser($request->user()),
            'sellerCounts' => fn (): ?array => $this->sellerSidebarCounts($request->user()),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'order_number' => fn () => $request->session()->get('order_number'),
                'whatsapp_url' => fn () => $request->session()->get('whatsapp_url'),
            ],
        ];
    }

    /**
     * Hitung jumlah antrean operasional real-time untuk badge sidebar Seller.
     *
     * @return array{rfq: int, orders: int, invoices: int}|null
     */
    private function sellerSidebarCounts(?User $user): ?array
    {
        if (! $user || ! $user->is_seller) {
            return null;
        }

        $rfqCount = Rfq::query()
            ->where('status', Rfq::STATUS_SUBMITTED)
            ->count();

        $activeOrdersCount = Order::query()
            ->whereIn('status', [
                Order::STATUS_MOU_ORDER,
                Order::STATUS_DP_VERIFICATION,
                Order::STATUS_UNIT_PREPARATION,
                Order::STATUS_SHIPPING,
            ])
            ->count();

        $pendingPaymentsCount = OrderPayment::query()
            ->where('status', OrderPayment::STATUS_PENDING)
            ->count();

        $missingEfakturCount = Order::query()
            ->whereIn('status', [
                Order::STATUS_DP_VERIFICATION,
                Order::STATUS_UNIT_PREPARATION,
                Order::STATUS_SHIPPING,
                Order::STATUS_HANDOVER,
            ])
            ->whereDoesntHave('documents', function (Builder $query): void {
                $query->where('type', OrderDocument::TYPE_EFAKTUR);
            })
            ->count();

        $missingBastCount = Order::query()
            ->whereIn('status', [
                Order::STATUS_SHIPPING,
                Order::STATUS_HANDOVER,
            ])
            ->whereDoesntHave('documents', function (Builder $query): void {
                $query->where('type', OrderDocument::TYPE_BAST);
            })
            ->count();

        return [
            'rfq' => $rfqCount,
            'orders' => $activeOrdersCount,
            'invoices' => $pendingPaymentsCount + $missingEfakturCount + $missingBastCount,
        ];
    }
}
