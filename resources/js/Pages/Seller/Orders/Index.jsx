import { useEffect, useMemo, useState } from 'react';
import SellerLayout from '@/Layouts/SellerLayout';
import { Head, router, usePage } from '@inertiajs/react';
import {
    Package,
    Box,
    CheckCircle2,
    Truck,
    AlertTriangle,
    X,
    ArrowRight,
    XCircle,
    Eye,
    Clock,
    MapPin,
    Save,
    CreditCard,
    FileText,
    Download,
    Printer,
    Paperclip,
    UploadCloud,
    Search,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    RotateCcw,
} from 'lucide-react';
import Modal from '@/Components/Modal';
import { formatRupiah } from '@/Components/Buyer/ProductCard';

const ITEMS_PER_PAGE = 10;

const STATUS_BADGE_STYLES = {
    mou_order: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
    dp_verification: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    unit_preparation: 'bg-sky-50 dark:bg-sky-950/40 text-[#086f8e] dark:text-[#38bdf8] border-sky-200 dark:border-sky-800',
    shipping: 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
    handover: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    cancelled: 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
};

const PAYMENT_BADGE_STYLES = {
    unpaid: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
    dp_verified: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300',
    paid_in_full: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300',
};

export default function SellerOrdersIndex({
    orders = [],
    counts = {},
    stats = {},
    filters = {},
}) {
    const { props } = usePage();
    const flash = props?.flash || {};
    const errors = props?.errors || {};

    const [searchQuery, setSearchQuery] = useState(filters?.search || '');
    const activeStatus = filters?.status || 'all';
    const [currentPage, setCurrentPage] = useState(1);
    const [isBusy, setIsBusy] = useState(false);

    useEffect(() => {
        setSearchQuery(filters?.search || '');
        setCurrentPage(1);
    }, [filters?.search, filters?.status, orders]);

    // Modals
    const [detailOrder, setDetailOrder] = useState(null);
    const [financeOrder, setFinanceOrder] = useState(null);
    const [advanceTarget, setAdvanceTarget] = useState(null);
    const [advanceNote, setAdvanceNote] = useState('');
    const [advanceSpk, setAdvanceSpk] = useState('');
    const [advanceDeliveryMethod, setAdvanceDeliveryMethod] = useState('expedition');
    const [advanceCourier, setAdvanceCourier] = useState('');
    const [advanceTracking, setAdvanceTracking] = useState('');

    const [cancelTarget, setCancelTarget] = useState(null);
    const [cancelReason, setCancelReason] = useState('');
    const [rejectPaymentTarget, setRejectPaymentTarget] = useState(null);
    const [rejectPaymentReason, setRejectPaymentReason] = useState('');

    // Inline SPK/Tracking edit in Detail modal
    const [editSpk, setEditSpk] = useState('');
    const [editDeliveryMethod, setEditDeliveryMethod] = useState('expedition');
    const [editCourier, setEditCourier] = useState('');
    const [editTracking, setEditTracking] = useState('');

    // Finance Modal: Direct Payment Form + Upload e-Faktur/BAST Form
    const [payType, setPayType] = useState('dp');
    const [payAmount, setPayAmount] = useState('');
    const [payMethod, setPayMethod] = useState('Transfer Bank');
    const [payRef, setPayRef] = useState('');
    const [payDate, setPayDate] = useState(() => new Date().toISOString().slice(0, 10));
    const [payNotes, setPayNotes] = useState('');

    const [docType, setDocType] = useState('efaktur');
    const [docNumber, setDocNumber] = useState('');
    const [docPeriod, setDocPeriod] = useState('');
    const [docFile, setDocFile] = useState(null);

    const applyFilter = (nextStatus, nextSearch = searchQuery) => {
        router.get(
            '/seller/orders',
            {
                status: nextStatus === 'all' ? undefined : nextStatus,
                search: nextSearch.trim() || undefined,
            },
            { preserveState: true, preserveScroll: true }
        );
    };

    const openAdvanceModal = (order) => {
        setAdvanceTarget(order);
        setAdvanceNote('');
        setAdvanceSpk(order.spk_number || '');
        setAdvanceDeliveryMethod(order.delivery_method || 'expedition');
        setAdvanceCourier(order.courier_name || '');
        setAdvanceTracking(order.tracking_number || '');
    };

    const handleAdvanceSubmit = (e) => {
        e.preventDefault();
        if (!advanceTarget?.next_status || isBusy) return;

        setIsBusy(true);
        router.post(
            `/seller/orders/${advanceTarget.id}/status`,
            {
                target_status: advanceTarget.next_status,
                note: advanceNote || null,
                spk_number: advanceSpk || null,
                delivery_method: advanceDeliveryMethod,
                courier_name: advanceCourier || null,
                tracking_number: advanceTracking || null,
            },
            {
                preserveScroll: true,
                onSuccess: () => setAdvanceTarget(null),
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const openDetailModal = (order) => {
        setDetailOrder(order);
        setEditSpk(order.spk_number || '');
        setEditDeliveryMethod(order.delivery_method || 'expedition');
        setEditCourier(order.courier_name || '');
        setEditTracking(order.tracking_number || '');
    };

    const openFinanceModal = (order) => {
        setFinanceOrder(order);
        setPayType(order.verified_paid_amount > 0 ? 'full' : 'dp');
        setPayAmount(String(order.remaining_amount > 0 ? order.remaining_amount : order.total_amount));
        setPayMethod('Transfer Bank');
        setPayRef('');
        setPayDate(new Date().toISOString().slice(0, 10));
        setPayNotes('');
        setDocType('efaktur');
        setDocNumber('');
        setDocPeriod('');
        setDocFile(null);
    };

    const handleUpdateShipping = (e) => {
        e.preventDefault();
        if (!detailOrder || isBusy) return;

        setIsBusy(true);
        router.patch(
            `/seller/orders/${detailOrder.id}/shipping`,
            {
                spk_number: editSpk || null,
                delivery_method: editDeliveryMethod,
                courier_name: editCourier || null,
                tracking_number: editTracking || null,
            },
            {
                preserveScroll: true,
                onSuccess: () => setDetailOrder(null),
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const handleCancelSubmit = (e) => {
        e.preventDefault();
        if (!cancelTarget || isBusy) return;

        setIsBusy(true);
        router.post(
            `/seller/orders/${cancelTarget.id}/cancel`,
            { cancellation_reason: cancelReason },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setCancelTarget(null);
                    setCancelReason('');
                },
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const handleRecordDirectPayment = (e) => {
        e.preventDefault();
        if (!financeOrder || isBusy) return;

        setIsBusy(true);
        router.post(
            `/seller/orders/${financeOrder.id}/payments`,
            {
                payment_type: payType,
                amount: Number(payAmount) || 0,
                payment_method: payMethod,
                payment_reference: payRef || null,
                paid_at: payDate,
                notes: payNotes || null,
            },
            {
                preserveScroll: true,
                onSuccess: () => setFinanceOrder(null),
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const handleVerifyPayment = (paymentId) => {
        if (isBusy) return;
        setIsBusy(true);
        router.post(
            `/seller/payments/${paymentId}/verify`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => setFinanceOrder(null),
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const handleOpenRejectPayment = (payment) => {
        setRejectPaymentTarget(payment);
        setRejectPaymentReason('');
    };

    const handleRejectPaymentSubmit = (e) => {
        e.preventDefault();
        if (!rejectPaymentTarget || rejectPaymentReason.trim().length < 5 || isBusy) return;
        setIsBusy(true);
        router.post(
            `/seller/payments/${rejectPaymentTarget.id}/reject`,
            { rejection_reason: rejectPaymentReason.trim() },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setRejectPaymentTarget(null);
                    setRejectPaymentReason('');
                    setFinanceOrder(null);
                },
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const handleIssueInvoice = (orderId) => {
        if (isBusy) return;
        setIsBusy(true);
        router.post(
            `/seller/orders/${orderId}/invoice`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => setFinanceOrder(null),
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const handleIssueReceipt = (orderId) => {
        if (isBusy) return;
        setIsBusy(true);
        router.post(
            `/seller/orders/${orderId}/receipt`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => setFinanceOrder(null),
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const handleUploadDocument = (e) => {
        e.preventDefault();
        if (!financeOrder || !docFile || isBusy) return;
        setIsBusy(true);
        router.post(
            `/seller/orders/${financeOrder.id}/documents`,
            {
                type: docType,
                document_number: docNumber,
                tax_period: docPeriod || null,
                file: docFile,
            },
            {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => setFinanceOrder(null),
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const statusTabs = [
        { id: 'all', label: `Semua (${counts.all ?? 0})` },
        { id: 'mou_order', label: `MOU / Pesanan (${counts.mou_order ?? 0})` },
        { id: 'dp_verification', label: `DP / Verifikasi (${counts.dp_verification ?? 0})` },
        { id: 'unit_preparation', label: `Penyiapan Unit (${counts.unit_preparation ?? 0})` },
        { id: 'shipping', label: `Pengiriman (${counts.shipping ?? 0})` },
        { id: 'handover', label: `Serah Terima (${counts.handover ?? 0})` },
        { id: 'cancelled', label: `Dibatalkan (${counts.cancelled ?? 0})` },
    ];

    const hasActiveFilters = Boolean((searchQuery || '').trim() || activeStatus !== 'all');

    const resetAllFilters = () => {
        setSearchQuery('');
        applyFilter('all', '');
    };

    const totalPages = Math.max(1, Math.ceil(orders.length / ITEMS_PER_PAGE));
    const safePage = Math.min(currentPage, totalPages);
    const paginatedOrders = useMemo(() => {
        const start = (safePage - 1) * ITEMS_PER_PAGE;
        return orders.slice(start, start + ITEMS_PER_PAGE);
    }, [orders, safePage]);

    const fromIndex = orders.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
    const toIndex = Math.min(safePage * ITEMS_PER_PAGE, orders.length);

    const renderOrderActions = (order) => (
        <div className="inline-flex items-center justify-end gap-1.5 flex-wrap">
            <button
                type="button"
                onClick={() => openFinanceModal(order)}
                className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition cursor-pointer"
            >
                <CreditCard className="h-3.5 w-3.5 shrink-0" />
                <span>Bayar &amp; Dok</span>
            </button>

            <button
                type="button"
                onClick={() => openDetailModal(order)}
                className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#12161F] text-slate-700 dark:text-slate-200 hover:border-[#086f8e] hover:bg-slate-50 dark:hover:bg-slate-800 text-[11px] font-semibold transition cursor-pointer"
            >
                <Eye className="h-3.5 w-3.5 text-[#086f8e] dark:text-[#38bdf8] shrink-0" />
                <span>Detail</span>
            </button>

            {order.next_status && (
                <button
                    type="button"
                    onClick={() => openAdvanceModal(order)}
                    className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-[#086f8e] hover:bg-[#065871] text-white text-[11px] font-semibold transition cursor-pointer"
                >
                    <span>{order.next_status_label}</span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                </button>
            )}

            {order.can_cancel && (
                <button
                    type="button"
                    onClick={() => {
                        setCancelTarget(order);
                        setCancelReason('');
                    }}
                    className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-[11px] font-semibold transition cursor-pointer"
                >
                    <XCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>Batal</span>
                </button>
            )}
        </div>
    );

    const firstError =
        errors?.target_status ||
        errors?.tracking_number ||
        errors?.status ||
        errors?.cancellation_reason ||
        errors?.invoice ||
        errors?.purchase_receipt ||
        errors?.payment ||
        errors?.document ||
        errors?.file;

    return (
        <SellerLayout
            title="Manajemen Pesanan & Pengiriman"
            searchQuery={searchQuery}
            onSearchChange={(val) => {
                setSearchQuery(val);
                if (val === '') applyFilter(activeStatus, '');
            }}
            onSearchSubmit={(val) => applyFilter(activeStatus, val)}
            searchPlaceholder="Cari nomor pesanan, instansi, PIC, SPK, atau nomor resi..."
            adminRole="Admin Internal"
            adminSubRole="Logistik & Pesanan"
            secondarySidebarLabel="Logistik & Pesanan"
        >
            <Head title="Manajemen Pesanan & Pengiriman — CV. Putra Nugraha" />

            <div className="space-y-6">
                {/* 1. HEADER */}
                <div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        CV. PUTRA NUGRAHA - Perdagangan Barang dan Jasa
                    </div>
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                        Manajemen Pesanan, Pembayaran &amp; Pengiriman B2B
                    </h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Kelola 5 tahap pesanan, verifikasi pembayaran DP/pelunasan, terbitkan Invoice &amp; Bukti Pembelian, dan upload e-Faktur.
                    </p>
                </div>

                {flash?.success && (
                    <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>{flash.success}</span>
                    </div>
                )}

                {firstError && (
                    <div className="rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                        <span>{firstError}</span>
                    </div>
                )}

                {/* 2. KPI CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Pesanan Aktif</span>
                            <div className="p-1.5 rounded-lg bg-[#086f8e]/10 text-[#086f8e] dark:text-[#38bdf8]">
                                <Package className="h-4 w-4" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {stats.active_count ?? 0} Transaksi
                        </div>
                        <div className="text-[11px] text-slate-400">Berjalan dari MOU s.d. pengiriman</div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Penyiapan Unit</span>
                            <div className="p-1.5 rounded-lg bg-sky-500/10 text-[#086f8e] dark:text-[#38bdf8]">
                                <Box className="h-4 w-4" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-[#086f8e] dark:text-[#38bdf8] tracking-tight">
                            {stats.preparation_count ?? 0} Pesanan
                        </div>
                        <div className="text-[11px] text-slate-400">Menunggu pengemasan &amp; SPK</div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Dalam Pengiriman</span>
                            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                                <Truck className="h-4 w-4" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-cyan-600 dark:text-cyan-400 tracking-tight">
                            {stats.shipping_count ?? 0} Pesanan
                        </div>
                        <div className="text-[11px] text-slate-400">Sedang menuju lokasi klien</div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-5 space-y-2 shadow-2xs">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>Selesai Bulan Ini</span>
                            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="h-4 w-4" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight">
                            {stats.completed_this_month ?? 0} Transaksi
                        </div>
                        <div className="text-[11px] text-slate-400">Tuntas tahap serah terima (BAST)</div>
                    </div>
                </div>

                {/* 3. FILTER TOOLBAR & STATUS TABS */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-4 space-y-3 shadow-2xs">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                applyFilter(activeStatus, searchQuery);
                            }}
                            className="relative flex-1"
                        >
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nomor pesanan, instansi, PIC, SPK, atau nomor resi..."
                                className="w-full pl-10 pr-24 h-10 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-[#12161F] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery('');
                                        applyFilter(activeStatus, '');
                                    }}
                                    aria-label="Hapus pencarian"
                                    className="absolute right-16 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer transition"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            )}
                            <button
                                type="submit"
                                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-lg bg-[#086f8e] hover:bg-[#065871] text-white text-[11px] font-semibold transition cursor-pointer"
                            >
                                Cari
                            </button>
                        </form>

                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={resetAllFilters}
                                className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer shrink-0"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset</span>
                            </button>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-slate-100 dark:border-slate-800/80">
                        {statusTabs.map((tab) => {
                            const active = activeStatus === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => applyFilter(tab.id)}
                                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                                        active
                                            ? 'bg-[#086f8e] text-white shadow-2xs'
                                            : 'bg-slate-50 dark:bg-[#12161F] border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 4. ORDERS TABLE & MOBILE CARDS */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] overflow-hidden shadow-2xs">
                    <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                                Daftar Pesanan &amp; Transaksi B2B
                            </h2>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                                Proses pembayaran, cetak invoice resmi, dan perbarui progres pengiriman
                            </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                            {orders.length} pesanan
                        </span>
                    </div>

                    {orders.length === 0 ? (
                        <div className="py-14 px-6 text-center space-y-2.5">
                            <Package className="h-10 w-10 text-slate-300 dark:text-slate-600 mx-auto" />
                            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                Tidak ada pesanan pada filter ini
                            </h3>
                            <p className="text-xs text-slate-400">
                                Ubah kata kunci pencarian atau pilih status pesanan lainnya.
                            </p>
                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={resetAllFilters}
                                    className="inline-flex items-center gap-1.5 mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                                >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                    <span>Tampilkan Semua Pesanan</span>
                                </button>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden lg:block overflow-x-auto">
                                <table className="w-full text-left border-collapse text-xs">
                                    <thead>
                                        <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#12161F]/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 select-none">
                                            <th scope="col" className="py-3.5 pl-5 sm:pl-6 pr-3 w-[28%]">
                                                Pesanan &amp; Klien
                                            </th>
                                            <th scope="col" className="py-3.5 px-3 w-[20%]">
                                                Total &amp; Pembayaran
                                            </th>
                                            <th scope="col" className="py-3.5 px-3 w-[16%]">
                                                Tahap Status
                                            </th>
                                            <th scope="col" className="py-3.5 px-3 w-[14%]">
                                                SPK / Pengiriman
                                            </th>
                                            <th scope="col" className="py-3.5 pl-3 pr-5 sm:pr-6 w-[22%] text-right">
                                                Aksi
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                                        {paginatedOrders.map((order) => {
                                            const badgeClass = STATUS_BADGE_STYLES[order.status] || STATUS_BADGE_STYLES.mou_order;
                                            const payBadge = PAYMENT_BADGE_STYLES[order.payment_status] || PAYMENT_BADGE_STYLES.unpaid;
                                            const pendingPayCount = (order.payments || []).filter((p) => p.status === 'pending').length;

                                            return (
                                                <tr key={order.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors">
                                                    <td className="py-4 pl-5 sm:pl-6 pr-3 align-top space-y-1">
                                                        <div className="flex items-center gap-1.5 flex-wrap">
                                                            <span className="font-mono font-bold text-slate-900 dark:text-white">
                                                                {order.order_number}
                                                            </span>
                                                            <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                                                                {order.source_label}
                                                            </span>
                                                        </div>
                                                        <div className="font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                                                            {order.buyer.company_name || order.buyer.name}
                                                        </div>
                                                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                                            PIC: {order.buyer.name} &bull; {order.buyer.phone || '-'}
                                                        </div>
                                                        <div className="text-[10px] text-slate-400">{order.created_at_formatted}</div>
                                                    </td>

                                                    <td className="py-4 px-3 align-top space-y-1">
                                                        <div className="font-bold text-slate-900 dark:text-white whitespace-nowrap">
                                                            {formatRupiah(order.total_amount)}
                                                        </div>
                                                        <div className="flex items-center gap-1.5 flex-wrap">
                                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${payBadge}`}>
                                                                {order.payment_status_label}
                                                            </span>
                                                            {pendingPayCount > 0 && (
                                                                <span className="px-1.5 py-0.5 rounded bg-amber-500 text-white text-[10px] font-bold">
                                                                    {pendingPayCount} Cek Bukti
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="text-[10px] text-slate-400">
                                                            Terbayar: {formatRupiah(order.verified_paid_amount)} &bull; Dok: {(order.documents || []).length}
                                                        </div>
                                                    </td>

                                                    <td className="py-4 px-3 align-top space-y-1.5">
                                                        <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap ${badgeClass}`}>
                                                            {order.status_label}
                                                        </span>
                                                        {order.status !== 'cancelled' && (
                                                            <div className="text-[10px] text-slate-400 font-medium">
                                                                Tahap {order.stage_index} / 5
                                                            </div>
                                                        )}
                                                    </td>

                                                    <td className="py-4 px-3 align-top text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
                                                        <div className="font-mono">SPK: {order.spk_number || '-'}</div>
                                                        <div>
                                                            {order.delivery_method === 'internal_delivery'
                                                                ? 'Antar Langsung (Bandung)'
                                                                : `Resi: ${order.tracking_number || '-'}`}
                                                        </div>
                                                    </td>

                                                    <td className="py-4 pl-3 pr-5 sm:pr-6 align-top text-right">
                                                        {renderOrderActions(order)}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile & Tablet Cards */}
                            <div className="lg:hidden divide-y divide-slate-100 dark:divide-slate-800">
                                {paginatedOrders.map((order) => {
                                    const badgeClass = STATUS_BADGE_STYLES[order.status] || STATUS_BADGE_STYLES.mou_order;
                                    const payBadge = PAYMENT_BADGE_STYLES[order.payment_status] || PAYMENT_BADGE_STYLES.unpaid;
                                    const pendingPayCount = (order.payments || []).filter((p) => p.status === 'pending').length;

                                    return (
                                        <div key={order.id} className="p-4 sm:p-5 space-y-3 text-xs">
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="space-y-0.5 min-w-0">
                                                    <div className="flex items-center gap-1.5 flex-wrap">
                                                        <span className="font-mono font-bold text-slate-900 dark:text-white">
                                                            {order.order_number}
                                                        </span>
                                                        <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold">
                                                            {order.source_label}
                                                        </span>
                                                    </div>
                                                    <div className="font-bold text-slate-900 dark:text-white">
                                                        {order.buyer.company_name || order.buyer.name}
                                                    </div>
                                                    <div className="text-[11px] text-slate-500">
                                                        PIC: {order.buyer.name} &bull; {order.created_at_formatted}
                                                    </div>
                                                </div>
                                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${badgeClass}`}>
                                                    {order.status_label}
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                                                <div className="space-y-1">
                                                    <div className="font-bold text-slate-900 dark:text-white">{formatRupiah(order.total_amount)}</div>
                                                    <div className="flex items-center gap-1 flex-wrap">
                                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${payBadge}`}>
                                                            {order.payment_status_label}
                                                        </span>
                                                        {pendingPayCount > 0 && (
                                                            <span className="px-1.5 py-0.5 rounded bg-amber-500 text-white text-[10px] font-bold">
                                                                {pendingPayCount} Cek Bukti
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5">
                                                    <div>SPK: {order.spk_number || '-'}</div>
                                                    <div>
                                                        {order.delivery_method === 'internal_delivery'
                                                            ? 'Antar Langsung (Bandung)'
                                                            : `Resi: ${order.tracking_number || '-'}`}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-end pt-1">
                                                {renderOrderActions(order)}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    {/* Pagination Footer */}
                    {orders.length > ITEMS_PER_PAGE && (
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-[#12161F]/30 text-xs">
                            <div className="text-slate-500 dark:text-slate-400">
                                Menampilkan {fromIndex} - {toIndex} dari {orders.length} pesanan
                            </div>
                            <div className="flex items-center gap-2.5">
                                <button
                                    type="button"
                                    disabled={safePage <= 1}
                                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                    className="h-8 px-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] text-slate-600 dark:text-slate-300 inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    <ChevronLeft className="h-4 w-4 shrink-0" />
                                    <span>Prev</span>
                                </button>
                                <span className="px-3 text-slate-600 dark:text-slate-300 font-semibold">
                                    {safePage} / {totalPages}
                                </span>
                                <button
                                    type="button"
                                    disabled={safePage >= totalPages}
                                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                    className="h-8 px-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] text-slate-600 dark:text-slate-300 inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    <span>Next</span>
                                    <ChevronRight className="h-4 w-4 shrink-0" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* MODAL PEMBAYARAN & DOKUMEN PESANAN (BUILD #5) */}
            <Modal show={Boolean(financeOrder)} onClose={() => setFinanceOrder(null)} maxWidth="2xl">
                {financeOrder && (
                    <div className="p-6 space-y-5 bg-white dark:bg-[#171B26] text-slate-900 dark:text-slate-100 text-xs max-h-[88vh] overflow-y-auto">
                        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                            <div>
                                <h3 className="text-base font-bold">
                                    Pembayaran &amp; Dokumen — <span className="font-mono">{financeOrder.order_number}</span>
                                </h3>
                                <p className="text-slate-500 mt-0.5">
                                    Total: <strong>{formatRupiah(financeOrder.total_amount)}</strong> • Terbayar:{' '}
                                    <strong className="text-emerald-600">{formatRupiah(financeOrder.verified_paid_amount)}</strong> • Sisa:{' '}
                                    <strong>{formatRupiah(financeOrder.remaining_amount)}</strong>
                                </p>
                            </div>
                            <button type="button" onClick={() => setFinanceOrder(null)} className="text-slate-400">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* 1. Daftar Pembayaran & Verifikasi */}
                        <div className="space-y-2">
                            <div className="font-bold">Riwayat &amp; Verifikasi Pembayaran</div>
                            {financeOrder.payments && financeOrder.payments.length > 0 ? (
                                <div className="space-y-2">
                                    {financeOrder.payments.map((pay) => (
                                        <div
                                            key={pay.id}
                                            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#12161F] p-3 flex flex-wrap items-center justify-between gap-2"
                                        >
                                            <div className="space-y-0.5">
                                                <div className="font-bold">
                                                    {pay.payment_type_label}: {formatRupiah(pay.amount)} ({pay.status_label})
                                                </div>
                                                <div className="text-[11px] text-slate-500">
                                                    {pay.payment_method} • {pay.paid_at_formatted}
                                                    {pay.payment_reference ? ` • Ref: ${pay.payment_reference}` : ''}
                                                </div>
                                                {pay.proof && (
                                                    <a
                                                        href={pay.proof.download_url}
                                                        className="inline-flex items-center gap-1 text-[11px] text-[#086f8e] dark:text-[#38bdf8] font-semibold hover:underline"
                                                    >
                                                        <Paperclip className="h-3 w-3" />
                                                        <span>Unduh Bukti: {pay.proof.name}</span>
                                                    </a>
                                                )}
                                            </div>
                                            {pay.status === 'pending' && (
                                                <div className="flex items-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        disabled={isBusy}
                                                        onClick={() => handleVerifyPayment(pay.id)}
                                                        className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition cursor-pointer"
                                                    >
                                                        Verifikasi
                                                    </button>
                                                    <button
                                                        type="button"
                                                        disabled={isBusy}
                                                        onClick={() => handleOpenRejectPayment(pay)}
                                                        className="px-2.5 py-1.5 rounded-lg border border-rose-300 dark:border-rose-500/40 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-[11px] font-semibold transition cursor-pointer"
                                                    >
                                                        Tolak
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-slate-500">Belum ada pembayaran tercatat.</p>
                            )}
                        </div>

                        {/* 2. Catat Pembayaran Langsung (Auto-Verified) */}
                        {financeOrder.can_record_payment && (
                            <form
                                onSubmit={handleRecordDirectPayment}
                                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#12161F] p-4 space-y-3"
                            >
                                <div className="font-bold">Catat Pembayaran Diterima (Langsung Terverifikasi)</div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                    <div className="relative">
                                        <select
                                            aria-label="Tipe pembayaran"
                                            value={payType}
                                            onChange={(e) => setPayType(e.target.value)}
                                            className="w-full h-9 pl-3 pr-9 rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer appearance-none bg-none focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                                        >
                                            <option value="dp">Uang Muka (DP)</option>
                                            <option value="installment">Termin / Cicilan</option>
                                            <option value="full">Pelunasan / Bayar Penuh</option>
                                        </select>
                                        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    </div>
                                    <input
                                        type="number"
                                        min="1"
                                        max={financeOrder.remaining_amount > 0 ? financeOrder.remaining_amount : undefined}
                                        required
                                        value={payAmount}
                                        onChange={(e) => setPayAmount(e.target.value)}
                                        placeholder="Nominal (Rp)"
                                        className="rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs"
                                    />
                                    <input
                                        type="date"
                                        required
                                        max={new Date().toISOString().slice(0, 10)}
                                        value={payDate}
                                        onChange={(e) => setPayDate(e.target.value)}
                                        className="rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs"
                                    />
                                    <input
                                        type="text"
                                        required
                                        value={payMethod}
                                        onChange={(e) => setPayMethod(e.target.value)}
                                        placeholder="Metode (Transfer / Tunai)"
                                        className="rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs"
                                    />
                                    <input
                                        type="text"
                                        value={payRef}
                                        onChange={(e) => setPayRef(e.target.value)}
                                        placeholder="No. Referensi (Opsional)"
                                        className="rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs"
                                    />
                                    <button
                                        type="submit"
                                        disabled={isBusy}
                                        className="rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-2 text-xs"
                                    >
                                        Simpan Pembayaran
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* 3. Terbitkan Invoice & Bukti Pembelian + Upload e-Faktur */}
                        <div className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-4">
                            <div className="font-bold">Penerbitan Dokumen Resmi</div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
                                    <div className="font-semibold flex items-center gap-1.5">
                                        <FileText className="h-4 w-4 text-[#086f8e] dark:text-[#38bdf8]" />
                                        <span>Invoice Resmi</span>
                                    </div>
                                    <p className="text-[11px] text-slate-500">
                                        Syarat: Tahap ≥ DP / Verifikasi &amp; minimal DP terverifikasi.
                                    </p>
                                    <button
                                        type="button"
                                        disabled={!financeOrder.can_issue_invoice || isBusy}
                                        onClick={() => handleIssueInvoice(financeOrder.id)}
                                        className="w-full py-2 rounded-lg bg-[#086f8e] hover:bg-[#065871] disabled:opacity-40 text-white font-bold text-xs transition cursor-pointer"
                                    >
                                        Terbitkan / Perbarui Invoice
                                    </button>
                                </div>

                                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
                                    <div className="font-semibold flex items-center gap-1.5">
                                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                        <span>Bukti Pembelian (Lunas)</span>
                                    </div>
                                    <p className="text-[11px] text-slate-500">
                                        Syarat: Pembayaran LUNAS &amp; pesanan pada tahap Serah Terima.
                                    </p>
                                    <button
                                        type="button"
                                        disabled={!financeOrder.can_issue_purchase_receipt || isBusy}
                                        onClick={() => handleIssueReceipt(financeOrder.id)}
                                        className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs transition cursor-pointer"
                                    >
                                        Terbitkan Bukti Pembelian
                                    </button>
                                </div>
                            </div>

                            {/* Upload PDF e-Faktur / BAST */}
                            {financeOrder.status !== 'cancelled' && financeOrder.stage_index >= 2 && (
                                <form
                                    onSubmit={handleUploadDocument}
                                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#12161F] p-4 space-y-2.5"
                                >
                                    <div className="font-bold flex items-center gap-1.5">
                                        <UploadCloud className="h-4 w-4 text-amber-500" />
                                        <span>Upload PDF e-Faktur PPN 11% / BAST</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                        <div className="relative">
                                            <select
                                                aria-label="Jenis dokumen"
                                                value={docType}
                                                onChange={(e) => setDocType(e.target.value)}
                                                className="w-full h-9 pl-3 pr-9 rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer appearance-none bg-none focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                                            >
                                                <option value="efaktur">e-Faktur PPN 11%</option>
                                                {financeOrder.stage_index >= 4 && (
                                                    <option value="bast">BAST (PDF)</option>
                                                )}
                                            </select>
                                            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={docNumber}
                                            onChange={(e) => setDocNumber(e.target.value)}
                                            placeholder="No. Seri Faktur / No. BAST"
                                            className="rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs font-mono"
                                        />
                                        <input
                                            type="text"
                                            value={docPeriod}
                                            onChange={(e) => setDocPeriod(e.target.value)}
                                            placeholder="Masa Pajak (Nov 2026)"
                                            className="rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs"
                                        />
                                    </div>
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <input
                                            type="file"
                                            required
                                            accept=".pdf,application/pdf"
                                            onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                                            className="text-xs"
                                        />
                                        <button
                                            type="submit"
                                            disabled={!docFile || isBusy}
                                            className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold text-xs"
                                        >
                                            Upload PDF
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* List Dokumen Sudah Terbit */}
                            {financeOrder.documents && financeOrder.documents.length > 0 && (
                                <div className="space-y-1.5">
                                    {financeOrder.documents.map((doc) => (
                                        <div
                                            key={doc.id}
                                            className="rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-between gap-2"
                                        >
                                            <div>
                                                <span className="font-bold">{doc.type_label}</span> —{' '}
                                                <span className="font-mono">{doc.document_number}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                {doc.print_url && (
                                                    <a
                                                        href={doc.print_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px]"
                                                    >
                                                        <Printer className="h-3 w-3" />
                                                        <span>Cetak</span>
                                                    </a>
                                                )}
                                                <a
                                                    href={doc.download_url}
                                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#086f8e] hover:bg-[#065871] text-white text-[11px] font-semibold transition"
                                                >
                                                    <Download className="h-3 w-3" />
                                                    <span>PDF</span>
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </Modal>

            {/* MODAL ADVANCE STAGE (DENGAN OPSI ANTAR LANGSUNG BANDUNG) */}
            <Modal show={Boolean(advanceTarget)} onClose={() => setAdvanceTarget(null)} maxWidth="md">
                {advanceTarget && (
                    <form onSubmit={handleAdvanceSubmit} className="p-6 space-y-4 bg-white dark:bg-[#171B26] text-slate-900 dark:text-slate-100 text-xs">
                        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                            <div>
                                <h3 className="text-base font-bold">Lanjutkan Status Pesanan</h3>
                                <p className="text-slate-500 mt-0.5">
                                    {advanceTarget.order_number}: <strong>{advanceTarget.status_label}</strong> &rarr;{' '}
                                    <strong className="text-[#086f8e] dark:text-[#38bdf8]">{advanceTarget.next_status_label}</strong>
                                </p>
                            </div>
                            <button type="button" onClick={() => setAdvanceTarget(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="space-y-3">
                            {advanceTarget.next_status === 'unit_preparation' && advanceTarget.verified_paid_amount <= 0 && (
                                <div className="rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 p-3 text-[11px] text-amber-800 dark:text-amber-300 flex items-start gap-2">
                                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Perhatian:</strong> Belum ada pembayaran DP terverifikasi untuk pesanan ini. Pastikan kesepakatan termin sudah dikonfirmasi sebelum masuk <strong>Penyiapan Unit</strong> (karena pesanan tidak bisa dibatalkan lagi setelah tahap ini).
                                    </span>
                                </div>
                            )}

                            {advanceTarget.next_status === 'handover' && !advanceTarget.is_paid_in_full && (
                                <div className="rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 p-3 text-[11px] text-amber-800 dark:text-amber-300 flex items-start gap-2">
                                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Perhatian:</strong> Pembayaran pesanan ini belum lunas (sisa tagihan <strong>{formatRupiah(advanceTarget.remaining_amount)}</strong>). Bukti Pembelian baru dapat diterbitkan setelah pelunasan dicatat.
                                    </span>
                                </div>
                            )}

                            <div className="space-y-1">
                                <label className="font-semibold">Nomor SPK / Referensi Internal (Opsional)</label>
                                <input
                                    type="text"
                                    value={advanceSpk}
                                    onChange={(e) => setAdvanceSpk(e.target.value)}
                                    className="w-full rounded-lg bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                                />
                            </div>

                            {advanceTarget.next_status === 'shipping' && (
                                <div className="space-y-3 rounded-xl border border-cyan-200 dark:border-cyan-500/30 bg-cyan-50/50 dark:bg-cyan-500/10 p-3.5">
                                    <div className="font-bold text-cyan-800 dark:text-cyan-300 flex items-center gap-1.5">
                                        <Truck className="h-4 w-4" />
                                        <span>Metode Pengiriman &amp; Resi</span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setAdvanceDeliveryMethod('expedition')}
                                            className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left cursor-pointer transition ${
                                                advanceDeliveryMethod === 'expedition'
                                                    ? 'border-[#086f8e] bg-[#086f8e] text-white'
                                                    : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C0D12]'
                                            }`}
                                        >
                                            Ekspedisi / Kurir
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setAdvanceDeliveryMethod('internal_delivery')}
                                            className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left cursor-pointer transition ${
                                                advanceDeliveryMethod === 'internal_delivery'
                                                    ? 'border-[#086f8e] bg-[#086f8e] text-white'
                                                    : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C0D12]'
                                            }`}
                                        >
                                            Antar Langsung (Bandung)
                                        </button>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="font-semibold">
                                            {advanceDeliveryMethod === 'internal_delivery'
                                                ? 'Keterangan Pengantar / Armada (Opsional)'
                                                : 'Kurir / Ekspedisi'}
                                        </label>
                                        <input
                                            type="text"
                                            value={advanceCourier}
                                            onChange={(e) => setAdvanceCourier(e.target.value)}
                                            placeholder={
                                                advanceDeliveryMethod === 'internal_delivery'
                                                    ? 'Armada Internal CV. Putra Nugraha (Bandung)'
                                                    : 'Contoh: JNE Cargo / J&T Cargo'
                                            }
                                            className="w-full rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="font-semibold">
                                            {advanceDeliveryMethod === 'internal_delivery'
                                                ? 'No. Surat Jalan (Opsional)'
                                                : 'Nomor Resi Pengiriman'}
                                            {advanceDeliveryMethod === 'expedition' && advanceTarget.has_goods_items && (
                                                <span className="text-rose-500"> *</span>
                                            )}
                                        </label>
                                        <input
                                            type="text"
                                            required={advanceDeliveryMethod === 'expedition' && advanceTarget.has_goods_items}
                                            value={advanceTracking}
                                            onChange={(e) => setAdvanceTracking(e.target.value)}
                                            placeholder={
                                                advanceDeliveryMethod === 'internal_delivery'
                                                    ? 'Kosongkan atau isi kode surat jalan'
                                                    : 'Masukkan nomor resi ekspedisi'
                                            }
                                            className="w-full rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="space-y-1">
                                <label className="font-semibold">Catatan Tahap (Opsional)</label>
                                <textarea
                                    rows="2"
                                    value={advanceNote}
                                    onChange={(e) => setAdvanceNote(e.target.value)}
                                    className="w-full rounded-lg bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                            <button type="button" onClick={() => setAdvanceTarget(null)} className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer">
                                Batal
                            </button>
                            <button type="submit" disabled={isBusy} className="px-4 py-2 rounded-lg bg-[#086f8e] hover:bg-[#065871] text-white font-bold transition cursor-pointer disabled:opacity-50">
                                {isBusy ? 'Memproses...' : `Lanjut ke ${advanceTarget.next_status_label}`}
                            </button>
                        </div>
                    </form>
                )}
            </Modal>

            {/* MODAL DETAIL PESANAN + UPDATE SPK/RESI */}
            <Modal show={Boolean(detailOrder)} onClose={() => setDetailOrder(null)} maxWidth="2xl">
                {detailOrder && (
                    <div className="p-6 space-y-5 bg-white dark:bg-[#171B26] text-slate-900 dark:text-slate-100 text-xs max-h-[85vh] overflow-y-auto">
                        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                            <div>
                                <h3 className="text-base font-bold font-mono">{detailOrder.order_number}</h3>
                                <p className="text-slate-500 mt-0.5">
                                    {detailOrder.buyer.company_name || detailOrder.buyer.name} • {detailOrder.status_label}
                                </p>
                            </div>
                            <button type="button" onClick={() => setDetailOrder(null)} className="text-slate-400">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                                <div className="font-bold">Data Pemesan &amp; Pengiriman</div>
                                <div>{detailOrder.buyer.company_name}</div>
                                <div className="text-slate-500">PIC: {detailOrder.buyer.name} ({detailOrder.buyer.phone || '-'})</div>
                                <div className="text-slate-500 flex items-start gap-1.5 pt-1">
                                    <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                                    <span>{detailOrder.shipping_address}</span>
                                </div>
                            </div>
                            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5">
                                <div className="font-bold">Rincian Item</div>
                                {detailOrder.items.map((item) => (
                                    <div key={item.id} className="flex justify-between gap-2">
                                        <span className="truncate">{item.quantity}× {item.product_name}</span>
                                        <span className="font-semibold shrink-0">{formatRupiah(item.line_total)}</span>
                                    </div>
                                ))}
                                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between font-bold">
                                    <span>Total (PPN 11%)</span>
                                    <span>{formatRupiah(detailOrder.total_amount)}</span>
                                </div>
                            </div>
                        </div>

                        {detailOrder.status !== 'cancelled' && detailOrder.status !== 'handover' && (
                            <form
                                onSubmit={handleUpdateShipping}
                                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#12161F] p-4 space-y-3"
                            >
                                <div className="font-bold">Perbarui Data SPK / Metode Pengiriman</div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    <input
                                        type="text"
                                        value={editSpk}
                                        onChange={(e) => setEditSpk(e.target.value)}
                                        placeholder="No. SPK"
                                        className="rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                                    />
                                    <div className="relative">
                                        <select
                                            aria-label="Metode pengiriman"
                                            value={editDeliveryMethod}
                                            onChange={(e) => setEditDeliveryMethod(e.target.value)}
                                            className="w-full h-9 pl-3 pr-9 rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer appearance-none bg-none focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                                        >
                                            <option value="expedition">Ekspedisi / Kurir</option>
                                            <option value="internal_delivery">Antar Langsung (Armada Internal Bandung)</option>
                                        </select>
                                        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    </div>
                                    <input
                                        type="text"
                                        value={editCourier}
                                        onChange={(e) => setEditCourier(e.target.value)}
                                        placeholder="Kurir / Armada"
                                        className="rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                                    />
                                    <input
                                        type="text"
                                        value={editTracking}
                                        onChange={(e) => setEditTracking(e.target.value)}
                                        placeholder="Nomor Resi / Surat Jalan"
                                        className="rounded-lg bg-white dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono"
                                    />
                                </div>
                                <div className="flex justify-end">
                                    <button type="submit" disabled={isBusy} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#086f8e] hover:bg-[#065871] text-white font-semibold transition cursor-pointer">
                                        <Save className="h-3.5 w-3.5" />
                                        <span>Simpan</span>
                                    </button>
                                </div>
                            </form>
                        )}

                        <div className="space-y-2">
                            <div className="font-bold flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5 text-[#086f8e] dark:text-[#38bdf8]" />
                                <span>Log Audit Status</span>
                            </div>
                            <div className="space-y-1.5">
                                {detailOrder.status_histories.map((h) => (
                                    <div key={h.id} className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-[#12161F] px-3 py-2">
                                        <div className="flex justify-between">
                                            <span className="font-semibold">
                                                {h.from_status_label ? `${h.from_status_label} → ` : ''}
                                                {h.to_status_label}
                                            </span>
                                            <span className="text-[11px] text-slate-400">{h.created_at_formatted}</span>
                                        </div>
                                        {h.note && <div className="text-[11px] text-slate-500 mt-0.5">{h.note}</div>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>

            {/* MODAL BATALKAN */}
            <Modal show={Boolean(cancelTarget)} onClose={() => setCancelTarget(null)} maxWidth="md">
                {cancelTarget && (
                    <form onSubmit={handleCancelSubmit} className="p-6 space-y-4 bg-white dark:bg-[#171B26] text-slate-900 dark:text-slate-100 text-xs">
                        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                            <h3 className="text-base font-bold">Batalkan Pesanan {cancelTarget.order_number}</h3>
                            <button type="button" onClick={() => setCancelTarget(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <textarea
                            rows="3"
                            required
                            minLength={5}
                            value={cancelReason}
                            onChange={(e) => setCancelReason(e.target.value)}
                            placeholder="Alasan pembatalan..."
                            className="w-full rounded-lg bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                        />
                        <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => setCancelTarget(null)} className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer">
                                Tutup
                            </button>
                            <button type="submit" disabled={isBusy || cancelReason.trim().length < 5} className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold transition cursor-pointer disabled:opacity-50">
                                Konfirmasi Batalkan
                            </button>
                        </div>
                    </form>
                )}
            </Modal>

            {/* MODAL TOLAK BUKTI PEMBAYARAN */}
            <Modal show={Boolean(rejectPaymentTarget)} onClose={() => !isBusy && setRejectPaymentTarget(null)} maxWidth="md">
                {rejectPaymentTarget && (
                    <form onSubmit={handleRejectPaymentSubmit} className="p-6 space-y-4 bg-white dark:bg-[#171B26] text-slate-900 dark:text-slate-100 text-xs">
                        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                            <div>
                                <h3 className="text-sm font-bold">Tolak Bukti Pembayaran</h3>
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                    {rejectPaymentTarget.payment_type_label} &bull; {formatRupiah(rejectPaymentTarget.amount)}
                                </p>
                            </div>
                            <button type="button" onClick={() => !isBusy && setRejectPaymentTarget(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="space-y-1">
                            <label className="font-semibold text-slate-700 dark:text-slate-300">
                                Alasan Penolakan (minimal 5 karakter) <span className="text-rose-500">*</span>
                            </label>
                            <textarea
                                rows="3"
                                required
                                minLength={5}
                                value={rejectPaymentReason}
                                onChange={(e) => setRejectPaymentReason(e.target.value)}
                                placeholder="Contoh: Nominal transfer tidak sesuai atau bukti kurang jelas..."
                                className="w-full rounded-xl bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => setRejectPaymentTarget(null)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer">
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={isBusy || rejectPaymentReason.trim().length < 5}
                                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold transition cursor-pointer disabled:opacity-50"
                            >
                                {isBusy ? 'Memproses...' : 'Tolak Pembayaran'}
                            </button>
                        </div>
                    </form>
                )}
            </Modal>
        </SellerLayout>
    );
}
