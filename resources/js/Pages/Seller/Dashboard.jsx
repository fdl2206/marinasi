import SellerLayout from '@/Layouts/SellerLayout';
import { Head, Link } from '@inertiajs/react';
import {
    Banknote,
    Clock,
    Truck,
    Users,
    CreditCard,
    AlertTriangle,
    ArrowRight,
    FileText,
    Package,
    CheckCircle2,
    Layers,
} from 'lucide-react';
import { formatRupiah } from '@/Components/Buyer/ProductCard';

const ORDER_STATUS_BADGES = {
    mou_order: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
    dp_verification: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    unit_preparation: 'bg-sky-50 dark:bg-sky-950/40 text-[#086f8e] dark:text-[#38bdf8] border-sky-200 dark:border-sky-800',
    shipping: 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
    handover: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    cancelled: 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
};

export default function SellerDashboard({
    metrics = {},
    recent_orders: recentOrders = [],
    pending_rfqs: pendingRfqs = [],
    low_stock_products: lowStockProducts = [],
}) {
    const verificationQueueCount =
        (metrics.pending_payments_count ?? 0) + (metrics.pending_verifications_count ?? 0);

    return (
        <SellerLayout title="Dashboard Admin Internal">
            <Head title="Dashboard Admin Internal — CV. Putra Nugraha" />

            <div className="space-y-6">
                {/* 1. HEADER & QUICK ACTIONS */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            CV. PUTRA NUGRAHA - Perdagangan Barang dan Jasa
                        </div>
                        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                            Dashboard Operasional CV. Putra Nugraha
                        </h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Ringkasan real-time omzet, antrean RFQ, pesanan aktif, verifikasi klien, dan stok gudang.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <Link
                            href="/seller/orders"
                            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] hover:bg-slate-50 dark:hover:bg-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-2xs transition"
                        >
                            <Package className="h-4 w-4 text-[#086f8e] dark:text-[#38bdf8]" />
                            <span>Semua Pesanan</span>
                        </Link>
                        <Link
                            href="/seller/catalog"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#086f8e] hover:bg-[#065871] text-white text-xs font-bold shadow-xs transition"
                        >
                            <Layers className="h-4 w-4" />
                            <span>Kelola Katalog</span>
                        </Link>
                    </div>
                </div>

                {/* 2. TOP 4 KPI CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Nilai Pesanan Bulan Ini</span>
                            <div className="p-1.5 rounded-lg bg-[#086f8e]/10 text-[#086f8e] dark:text-[#38bdf8]">
                                <Banknote className="h-4 w-4" />
                            </div>
                        </div>
                        <div className="text-xl sm:text-2xl font-extrabold text-[#086f8e] dark:text-[#38bdf8] tracking-tight">
                            {formatRupiah(metrics.monthly_revenue ?? 0)}
                        </div>
                        <div className="text-[11px] text-slate-400 leading-relaxed">
                            {metrics.monthly_orders_count ?? 0} pesanan &bull; Masuk terverifikasi:{' '}
                            <span className="font-semibold text-slate-600 dark:text-slate-300">
                                {formatRupiah(metrics.verified_payments_month ?? 0)}
                            </span>
                        </div>
                    </div>

                    <Link
                        href="/seller/negotiations"
                        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs hover:border-[#086f8e] dark:hover:border-[#38bdf8]/60 transition"
                    >
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Antrean RFQ Baru</span>
                            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                <Clock className="h-4 w-4" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {metrics.pending_rfqs_count ?? 0} RFQ
                        </div>
                        <div className="text-[11px] text-slate-400">Menunggu penerbitan SPH</div>
                    </Link>

                    <Link
                        href="/seller/orders"
                        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs hover:border-[#086f8e] dark:hover:border-[#38bdf8]/60 transition"
                    >
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Pesanan Aktif</span>
                            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                                <Truck className="h-4 w-4" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {metrics.active_orders_count ?? 0} Pesanan
                        </div>
                        <div className="text-[11px] text-slate-400">Tahap MOU s.d. Pengiriman</div>
                    </Link>

                    <Link
                        href="/seller/legality"
                        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs hover:border-[#086f8e] dark:hover:border-[#38bdf8]/60 transition"
                    >
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Butuh Verifikasi</span>
                            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                <CreditCard className="h-4 w-4" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {verificationQueueCount} Item
                        </div>
                        <div className="text-[11px] text-slate-400">
                            {metrics.pending_payments_count ?? 0} bukti bayar &bull;{' '}
                            {metrics.pending_verifications_count ?? 0} akun buyer
                        </div>
                    </Link>
                </div>

                {/* 3. QUICK ACTION ALERTS */}
                {((metrics.pending_verifications_count ?? 0) > 0 || (metrics.pending_payments_count ?? 0) > 0) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        {(metrics.pending_verifications_count ?? 0) > 0 && (
                            <Link
                                href="/seller/clients?verification_status=pending"
                                className="rounded-2xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/90 dark:bg-amber-500/10 hover:bg-amber-100/80 dark:hover:bg-amber-500/15 p-4 flex items-center justify-between gap-3 transition"
                            >
                                <div className="flex items-center gap-3 text-amber-900 dark:text-amber-200">
                                    <div className="h-8 w-8 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
                                        <Users className="h-4 w-4 text-amber-700 dark:text-amber-300" />
                                    </div>
                                    <span>
                                        <strong>{metrics.pending_verifications_count} akun buyer</strong> menunggu verifikasi dokumen instansi.
                                    </span>
                                </div>
                                <ArrowRight className="h-4 w-4 text-amber-600 dark:text-amber-300 shrink-0" />
                            </Link>
                        )}
                        {(metrics.pending_payments_count ?? 0) > 0 && (
                            <Link
                                href="/seller/legality"
                                className="rounded-2xl border border-sky-200 dark:border-sky-500/30 bg-sky-50/90 dark:bg-sky-500/10 hover:bg-sky-100/80 dark:hover:bg-sky-500/15 p-4 flex items-center justify-between gap-3 transition"
                            >
                                <div className="flex items-center gap-3 text-[#0a2540] dark:text-sky-200">
                                    <div className="h-8 w-8 rounded-xl bg-[#086f8e]/15 flex items-center justify-center shrink-0">
                                        <CreditCard className="h-4 w-4 text-[#086f8e] dark:text-[#38bdf8]" />
                                    </div>
                                    <span>
                                        <strong>{metrics.pending_payments_count} bukti transfer</strong> menunggu verifikasi pembayaran.
                                    </span>
                                </div>
                                <ArrowRight className="h-4 w-4 text-[#086f8e] dark:text-[#38bdf8] shrink-0" />
                            </Link>
                        )}
                    </div>
                )}

                {/* 4. MAIN GRID: RECENT ORDERS + RIGHT PANELS */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Recent Orders (7 cols) */}
                    <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] shadow-2xs overflow-hidden">
                        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                                <div className="p-1.5 rounded-lg bg-[#086f8e]/10 text-[#086f8e] dark:text-[#38bdf8]">
                                    <Package className="h-4 w-4" />
                                </div>
                                <div>
                                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                                        Pesanan Terbaru
                                    </h2>
                                    <p className="text-[11px] text-slate-400">
                                        Klik baris pesanan untuk memproses di menu Pesanan &amp; PO
                                    </p>
                                </div>
                            </div>
                            <Link
                                href="/seller/orders"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#086f8e] dark:text-[#38bdf8] hover:underline shrink-0"
                            >
                                <span>Kelola Semua</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>

                        {recentOrders.length === 0 ? (
                            <div className="py-12 px-6 text-center space-y-2">
                                <Package className="h-9 w-9 text-slate-300 dark:text-slate-600 mx-auto" />
                                <p className="text-xs font-semibold text-slate-500">Belum ada pesanan masuk.</p>
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                                {recentOrders.map((order) => {
                                    const badgeClass =
                                        ORDER_STATUS_BADGES[order.status] || ORDER_STATUS_BADGES.mou_order;
                                    return (
                                        <Link
                                            key={order.id}
                                            href={`/seller/orders?search=${encodeURIComponent(order.order_number)}`}
                                            className="px-5 sm:px-6 py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
                                        >
                                            <div className="min-w-0 space-y-1">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                                                        {order.order_number}
                                                    </span>
                                                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${badgeClass}`}>
                                                        {order.status_label}
                                                    </span>
                                                    {order.has_efaktur && (
                                                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[10px] font-semibold">
                                                            <CheckCircle2 className="h-3 w-3" />
                                                            <span>e-Faktur</span>
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="font-semibold text-slate-700 dark:text-slate-200">
                                                    {order.company_name}
                                                </div>
                                                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                                    {order.items_summary}
                                                </div>
                                            </div>
                                            <div className="text-right shrink-0 space-y-0.5">
                                                <div className="font-bold text-slate-900 dark:text-white">
                                                    {formatRupiah(order.total_amount)}
                                                </div>
                                                <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                                                    {order.payment_status_label}
                                                </div>
                                                <div className="text-[10px] text-slate-400">{order.created_at_formatted}</div>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Pending RFQs + Low Stock (5 cols) */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* Pending RFQs */}
                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] shadow-2xs overflow-hidden">
                            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                        <FileText className="h-4 w-4" />
                                    </div>
                                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                                        RFQ Menunggu Penawaran
                                    </h2>
                                </div>
                                <Link
                                    href="/seller/negotiations"
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#086f8e] dark:text-[#38bdf8] hover:underline shrink-0"
                                >
                                    <span>Lihat Antrean</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>

                            {pendingRfqs.length === 0 ? (
                                <div className="py-8 px-5 text-center space-y-1.5">
                                    <FileText className="h-8 w-8 text-slate-300 dark:text-slate-600 mx-auto" />
                                    <p className="text-xs font-semibold text-slate-500">Tidak ada antrean RFQ baru.</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                                    {pendingRfqs.map((rfq) => (
                                        <Link
                                            key={rfq.id}
                                            href={`/seller/negotiations?search=${encodeURIComponent(rfq.rfq_number)}`}
                                            className="block px-5 py-3 hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors space-y-1"
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="font-mono font-bold text-slate-900 dark:text-white">
                                                    {rfq.rfq_number}
                                                </span>
                                                <span className="text-[10px] text-slate-400">{rfq.created_at_formatted}</span>
                                            </div>
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-slate-700 dark:text-slate-200 font-semibold truncate">
                                                    {rfq.company_name}
                                                </span>
                                                {Number(rfq.requested_total || 0) > 0 && (
                                                    <span className="text-[11px] font-bold text-[#086f8e] dark:text-[#38bdf8] shrink-0">
                                                        {formatRupiah(rfq.requested_total)}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                                {rfq.items_summary}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Low Stock Goods */}
                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] shadow-2xs overflow-hidden">
                            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                                        <AlertTriangle className="h-4 w-4" />
                                    </div>
                                    <h2 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                                        Stok Menipis / Habis ({metrics.low_stock_count ?? 0})
                                    </h2>
                                </div>
                                <Link
                                    href="/seller/catalog?stock_status=critical"
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#086f8e] dark:text-[#38bdf8] hover:underline shrink-0"
                                >
                                    <span>Restock</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>

                            {lowStockProducts.length === 0 ? (
                                <div className="py-8 px-5 text-center space-y-1.5">
                                    <CheckCircle2 className="h-8 w-8 text-emerald-500/70 mx-auto" />
                                    <p className="text-xs font-semibold text-slate-500">
                                        Semua stok barang tercatat dalam kondisi aman.
                                    </p>
                                </div>
                            ) : (
                                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                                    {lowStockProducts.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={`/seller/catalog?search=${encodeURIComponent(item.sku || item.name)}`}
                                            className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
                                        >
                                            <div className="min-w-0 space-y-0.5">
                                                <div className="font-semibold text-slate-900 dark:text-white truncate">
                                                    {item.name}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                                                    {item.sku && (
                                                        <span className="font-mono font-semibold text-[#0284c7] dark:text-[#38bdf8]">
                                                            {item.sku}
                                                        </span>
                                                    )}
                                                    {item.sku && item.category && <span>&bull;</span>}
                                                    <span className="truncate">{item.category || 'Tanpa kategori'}</span>
                                                </div>
                                            </div>
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap ${
                                                    item.stock_quantity <= 0
                                                        ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                                                        : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'
                                                }`}
                                            >
                                                {item.stock_quantity <= 0
                                                    ? 'Stok Habis'
                                                    : `Sisa ${item.stock_quantity} ${item.stock_unit}`}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </SellerLayout>
    );
}
