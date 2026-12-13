import { useState, useEffect, useMemo } from 'react';
import SellerLayout from '@/Layouts/SellerLayout';
import { Head, Link, router } from '@inertiajs/react';
import {
    Wrench,
    MapPin,
    ArrowRight,
    Clock,
    CheckCircle2,
    Layers,
    Search,
    Eye,
    Phone,
    MessageCircle,
    FileText,
    ChevronLeft,
    ChevronRight,
    X,
} from 'lucide-react';
import { formatRupiah } from '@/Components/Buyer/ProductCard';

const ITEMS_PER_PAGE = 8;

const SERVICE_STAGES = [
    { index: 1, label: 'MOU / Pesanan' },
    { index: 2, label: 'DP / Verifikasi' },
    { index: 3, label: 'Penyiapan Tim' },
    { index: 4, label: 'Pelaksanaan' },
    { index: 5, label: 'Serah Terima' },
];

const STATUS_BADGE_STYLES = {
    mou_order: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
    dp_verification: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    unit_preparation: 'bg-sky-50 dark:bg-sky-950/40 text-[#086f8e] dark:text-[#38bdf8] border-sky-200 dark:border-sky-800',
    shipping: 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
    handover: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    cancelled: 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
};

const formatWhatsappHref = (phone) => {
    const digits = (phone || '').replace(/\D/g, '');
    if (!digits) {
        return null;
    }
    const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
    return `https://wa.me/${normalized}`;
};

const sumServiceItemsTotal = (items = []) =>
    items.reduce((acc, item) => acc + Number(item.line_total || 0), 0);

export default function SellerServicesIndex({
    service_orders: serviceOrders = [],
    metrics = {},
    filters = {},
}) {
    const [searchQuery, setSearchQuery] = useState(filters?.search || '');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const activeStatus = filters?.status || 'all';

    useEffect(() => {
        setSearchQuery(filters?.search || '');
        setCurrentPage(1);
    }, [filters?.search, filters?.status, serviceOrders]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedOrder(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const applyFilter = (nextStatus, nextSearch = searchQuery) => {
        router.get(
            '/seller/services',
            {
                status: nextStatus === 'all' ? undefined : nextStatus,
                search: (nextSearch || '').trim() || undefined,
            },
            { preserveState: true, preserveScroll: true }
        );
    };

    const totalPages = Math.max(1, Math.ceil(serviceOrders.length / ITEMS_PER_PAGE));
    const safePage = Math.min(currentPage, totalPages);
    const paginatedOrders = useMemo(() => {
        const start = (safePage - 1) * ITEMS_PER_PAGE;
        return serviceOrders.slice(start, start + ITEMS_PER_PAGE);
    }, [serviceOrders, safePage]);

    const fromIndex = serviceOrders.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
    const toIndex = Math.min(safePage * ITEMS_PER_PAGE, serviceOrders.length);

    return (
        <SellerLayout
            title="Jadwal Teknisi & Pesanan Jasa"
            searchQuery={searchQuery}
            onSearchChange={(val) => {
                setSearchQuery(val);
                if (val === '') {
                    applyFilter(activeStatus, '');
                }
            }}
            onSearchSubmit={(val) => applyFilter(activeStatus, val)}
            searchPlaceholder="Cari pesanan jasa, instansi, atau layanan..."
            adminSubRole="Teknisi & Operasional Jasa"
        >
            <Head title="Jadwal Teknisi & Pesanan Jasa — CV. Putra Nugraha" />

            <div className="space-y-6">
                {/* 1. HEADER */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            CV. PUTRA NUGRAHA - Perdagangan Barang dan Jasa
                        </div>
                        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                            Jadwal Teknisi &amp; Pelaksanaan Layanan Jasa
                        </h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Pantau seluruh pesanan yang memuat layanan servis, instalasi jaringan, atau pemeliharaan berkala.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <Link
                            href="/seller/catalog?type=service"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] hover:bg-slate-50 dark:hover:bg-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-2xs transition"
                        >
                            <Layers className="h-4 w-4 text-[#086f8e]" />
                            <span>Katalog Jasa</span>
                        </Link>
                        <Link
                            href="/seller/orders"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#086f8e] hover:bg-[#065871] text-white text-xs font-bold shadow-xs transition"
                        >
                            <span>Kelola Tahap di Pesanan</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>

                {/* 2. KPI CARDS */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Total Pesanan Jasa</span>
                            <Wrench className="h-4 w-4 text-[#086f8e] dark:text-[#38bdf8]" />
                        </div>
                        <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {metrics.total_count ?? 0}
                        </div>
                        <div className="text-[11px] text-slate-400">Seluruh pesanan beritem jasa</div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Sedang Berjalan</span>
                            <Clock className="h-4 w-4 text-amber-500" />
                        </div>
                        <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 tracking-tight">
                            {metrics.active_count ?? 0}
                        </div>
                        <div className="text-[11px] text-slate-400">Menunggu / tahap pengerjaan</div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Selesai (Serah Terima)</span>
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        </div>
                        <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight">
                            {metrics.completed_count ?? 0}
                        </div>
                        <div className="text-[11px] text-slate-400">Tuntas sampai tahap BAST</div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Katalog Jasa Aktif</span>
                            <Layers className="h-4 w-4 text-cyan-500" />
                        </div>
                        <div className="text-2xl sm:text-3xl font-extrabold text-[#086f8e] dark:text-[#38bdf8] tracking-tight">
                            {metrics.catalog_services_count ?? 0}
                        </div>
                        <div className="text-[11px] text-slate-400">Paket layanan tersedia di katalog</div>
                    </div>
                </div>

                {/* 3. FILTER TABS & SEARCH */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        {[
                            { id: 'all', label: `Semua (${metrics.total_count ?? 0})` },
                            { id: 'active', label: `Aktif (${metrics.active_count ?? 0})` },
                            { id: 'completed', label: `Selesai (${metrics.completed_count ?? 0})` },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => applyFilter(tab.id)}
                                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                                    activeStatus === tab.id
                                        ? 'bg-[#086f8e] text-white shadow-2xs'
                                        : 'bg-white dark:bg-[#171B26] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            applyFilter(activeStatus, searchQuery);
                        }}
                        className="relative w-full sm:w-72"
                    >
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari pesanan / instansi / jasa..."
                            className="w-full h-10 pl-9 pr-16 rounded-xl bg-white dark:bg-[#171B26] border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white"
                        />
                        <button
                            type="submit"
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#086f8e] hover:bg-[#065871] text-white text-[11px] font-semibold transition cursor-pointer"
                        >
                            Cari
                        </button>
                    </form>
                </div>

                {/* 4. SERVICE ORDER LIST */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] overflow-hidden shadow-2xs">
                    <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Daftar Jadwal &amp; Pekerjaan Jasa</h2>
                        <span className="text-xs text-slate-400">{serviceOrders.length} pesanan jasa</span>
                    </div>

                    {serviceOrders.length === 0 ? (
                        <div className="p-12 text-center space-y-2.5">
                            <Wrench className="h-10 w-10 text-slate-300 dark:text-slate-600 mx-auto" />
                            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                                Belum ada pesanan jasa pada filter ini
                            </h3>
                            <p className="text-xs text-slate-500 max-w-md mx-auto">
                                Pesanan yang memuat item bertipe Jasa (instalasi jaringan, maintenance, atau servis hardware) akan tampil otomatis di sini.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {paginatedOrders.map((srv) => {
                                const statusBadge = STATUS_BADGE_STYLES[srv.status] || STATUS_BADGE_STYLES.mou_order;
                                const waHref = formatWhatsappHref(srv.pic_phone);
                                const totalServiceValue = sumServiceItemsTotal(srv.service_items);
                                const currentStage = Number(srv.stage_index || 0);

                                return (
                                    <div key={srv.id} className="p-5 space-y-4 text-xs hover:bg-slate-50/50 dark:hover:bg-white/[0.015] transition-colors">
                                        {/* Row Top: Order Info + Actions */}
                                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                                            <div className="space-y-1 min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                                                        {srv.order_number}
                                                    </span>
                                                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadge}`}>
                                                        {srv.status_label}
                                                    </span>
                                                    <span className="text-[11px] text-slate-400">
                                                        &bull; {srv.created_at_formatted}
                                                    </span>
                                                </div>

                                                <div className="text-slate-800 dark:text-slate-200 font-semibold">
                                                    {srv.company_name}
                                                </div>

                                                <div className="text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                                                    <span>PIC: <strong className="text-slate-700 dark:text-slate-300">{srv.pic_name}</strong></span>
                                                    {srv.pic_phone && (
                                                        <span className="inline-flex items-center gap-1">
                                                            <Phone className="h-3 w-3 text-slate-400" />
                                                            <span>{srv.pic_phone}</span>
                                                        </span>
                                                    )}
                                                    <span className="font-bold text-[#086f8e] dark:text-[#38bdf8]">
                                                        Total Jasa: {formatRupiah(totalServiceValue)}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedOrder(srv)}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold cursor-pointer transition"
                                                >
                                                    <Eye className="h-3.5 w-3.5" />
                                                    <span>Detail Layanan</span>
                                                </button>

                                                {waHref && (
                                                    <a
                                                        href={waHref}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/50 font-semibold transition"
                                                    >
                                                        <MessageCircle className="h-3.5 w-3.5" />
                                                        <span>Hubungi PIC</span>
                                                    </a>
                                                )}

                                                <Link
                                                    href={`/seller/orders?search=${encodeURIComponent(srv.order_number)}`}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#086f8e] hover:bg-[#065871] text-white font-semibold transition"
                                                >
                                                    <span>Proses di Pesanan</span>
                                                    <ArrowRight className="h-3.5 w-3.5" />
                                                </Link>
                                            </div>
                                        </div>

                                        {/* Stage Stepper */}
                                        {srv.status !== 'cancelled' && (
                                            <div className="grid grid-cols-5 gap-1.5 pt-1">
                                                {SERVICE_STAGES.map((stage) => {
                                                    const done = currentStage >= stage.index;
                                                    const active = currentStage === stage.index;
                                                    return (
                                                        <div key={stage.index} className="space-y-1">
                                                            <div
                                                                className={`h-1.5 rounded-full transition-colors ${
                                                                    done
                                                                        ? active
                                                                            ? 'bg-[#086f8e] dark:bg-[#38bdf8]'
                                                                            : 'bg-emerald-500'
                                                                        : 'bg-slate-200 dark:bg-slate-800'
                                                                }`}
                                                            />
                                                            <div
                                                                className={`text-[10px] truncate ${
                                                                    active
                                                                        ? 'font-bold text-[#086f8e] dark:text-[#38bdf8]'
                                                                        : done
                                                                            ? 'font-medium text-emerald-600 dark:text-emerald-400'
                                                                            : 'text-slate-400'
                                                                }`}
                                                            >
                                                                {stage.index}. {stage.label}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {/* Service Items + Location */}
                                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                                            <div className="lg:col-span-7 space-y-1.5 bg-slate-50 dark:bg-[#12161F] rounded-xl p-3 border border-slate-100 dark:border-slate-800/80">
                                                {(srv.service_items || []).map((item) => (
                                                    <div key={item.id} className="flex items-center justify-between gap-2">
                                                        <span className="font-semibold text-slate-700 dark:text-slate-200 truncate">
                                                            {item.quantity}× {item.product_name} ({item.unit})
                                                        </span>
                                                        <span className="font-bold text-slate-900 dark:text-white shrink-0">
                                                            {formatRupiah(item.line_total)}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="lg:col-span-5 rounded-xl bg-slate-50 dark:bg-[#12161F] p-3 border border-slate-100 dark:border-slate-800/80 space-y-1.5">
                                                <div className="flex items-start gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                                                    <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#086f8e]" />
                                                    <span>{srv.location || 'Lokasi belum dicantumkan'}</span>
                                                </div>
                                                {srv.notes && (
                                                    <div className="flex items-start gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                                                        <FileText className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-400" />
                                                        <span className="line-clamp-2">{srv.notes}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Pagination Bar */}
                    {serviceOrders.length > 0 && (
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-[#12161F]/30 text-xs">
                            <span className="text-slate-500">
                                Menampilkan {fromIndex} - {toIndex} dari {serviceOrders.length} pesanan jasa
                            </span>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    disabled={safePage <= 1}
                                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                    className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                >
                                    <ChevronLeft className="h-4 w-4 shrink-0" />
                                    <span>Prev</span>
                                </button>
                                <span className="px-2 font-semibold text-slate-700 dark:text-slate-200">
                                    {safePage} / {totalPages}
                                </span>
                                <button
                                    type="button"
                                    disabled={safePage >= totalPages}
                                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                    className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                                >
                                    <span>Next</span>
                                    <ChevronRight className="h-4 w-4 shrink-0" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* DETAIL MODAL (Animated per .ai/rules/js.md) */}
            {selectedOrder && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Detail Layanan ${selectedOrder.order_number}`}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-modal-backdrop"
                    onClick={() => setSelectedOrder(null)}
                >
                    <div
                        className="bg-white dark:bg-[#171B26] w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8 animate-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-[#12161F]">
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                                        {selectedOrder.order_number}
                                    </h3>
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                                            STATUS_BADGE_STYLES[selectedOrder.status] || STATUS_BADGE_STYLES.mou_order
                                        }`}
                                    >
                                        {selectedOrder.status_label}
                                    </span>
                                </div>
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                    Detail jadwal pelaksanaan layanan &amp; lokasi klien
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedOrder(null)}
                                aria-label="Tutup Modal"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="p-6 space-y-4 text-xs max-h-[75vh] overflow-y-auto">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="rounded-xl bg-slate-50 dark:bg-[#12161F] p-3 border border-slate-100 dark:border-slate-800 space-y-1">
                                    <div className="text-[10px] font-bold uppercase text-slate-400">Instansi &amp; PIC</div>
                                    <div className="font-bold text-slate-900 dark:text-white">{selectedOrder.company_name}</div>
                                    <div className="text-slate-600 dark:text-slate-300">
                                        {selectedOrder.pic_name} &bull; {selectedOrder.pic_phone || '-'}
                                    </div>
                                    <div className="text-[10px] text-slate-400">{selectedOrder.created_at_formatted}</div>
                                </div>

                                <div className="rounded-xl bg-slate-50 dark:bg-[#12161F] p-3 border border-slate-100 dark:border-slate-800 space-y-1">
                                    <div className="text-[10px] font-bold uppercase text-slate-400">Lokasi Pelaksanaan</div>
                                    <div className="text-slate-700 dark:text-slate-200 leading-relaxed">
                                        {selectedOrder.location || 'Alamat tidak dicantumkan'}
                                    </div>
                                </div>
                            </div>

                            {selectedOrder.notes && (
                                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 p-3 space-y-1">
                                    <div className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                                        Catatan Klien
                                    </div>
                                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                                        {selectedOrder.notes}
                                    </p>
                                </div>
                            )}

                            <div className="space-y-2">
                                <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                                    Rincian Item Jasa
                                </div>
                                <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
                                    {(selectedOrder.service_items || []).map((item) => (
                                        <div key={item.id} className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                                            <div>
                                                <div className="font-semibold text-slate-900 dark:text-white">{item.product_name}</div>
                                                <div className="text-[11px] text-slate-400">
                                                    {item.quantity} {item.unit}
                                                </div>
                                            </div>
                                            <div className="font-bold text-slate-900 dark:text-white">
                                                {formatRupiah(item.line_total)}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="px-3.5 py-2.5 bg-slate-50 dark:bg-[#12161F] flex items-center justify-between font-bold">
                                        <span className="text-slate-600 dark:text-slate-300">Subtotal Item Jasa</span>
                                        <span className="text-[#086f8e] dark:text-[#38bdf8]">
                                            {formatRupiah(sumServiceItemsTotal(selectedOrder.service_items))}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-[#12161F] flex flex-wrap items-center justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setSelectedOrder(null)}
                                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                            >
                                Tutup
                            </button>
                            <Link
                                href={`/seller/orders?search=${encodeURIComponent(selectedOrder.order_number)}`}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#086f8e] hover:bg-[#065871] text-white text-xs font-bold transition"
                            >
                                <span>Proses di Menu Pesanan</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </SellerLayout>
    );
}
