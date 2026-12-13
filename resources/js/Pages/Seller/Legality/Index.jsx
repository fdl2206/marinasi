import { useEffect, useMemo, useState } from 'react';
import SellerLayout from '@/Layouts/SellerLayout';
import { Head, router, usePage } from '@inertiajs/react';
import {
    Receipt,
    FileText,
    FileCheck2,
    UploadCloud,
    Download,
    Printer,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Paperclip,
    X,
    Search,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    RotateCcw,
} from 'lucide-react';
import Modal from '@/Components/Modal';
import { formatRupiah } from '@/Components/Buyer/ProductCard';

const ITEMS_PER_PAGE = 10;

const TYPE_STYLES = {
    invoice: 'bg-sky-50 dark:bg-sky-950/40 text-[#086f8e] dark:text-[#38bdf8] border-sky-200 dark:border-sky-800',
    efaktur: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
    purchase_receipt: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
    bast: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-500/30',
};

export default function SellerLegalityIndex({
    documents = [],
    pending_payments: pendingPayments = [],
    eligible_orders: eligibleOrders = [],
    counts = {},
    filters = {},
}) {
    const { props } = usePage();
    const flash = props?.flash || {};
    const errors = props?.errors || {};

    const [searchQuery, setSearchQuery] = useState(filters?.search || '');
    const activeType = filters?.type || 'all';
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        setSearchQuery(filters?.search || '');
        setCurrentPage(1);
    }, [filters?.search, filters?.type, documents]);

    // Upload e-Faktur / BAST Modal
    const [uploadOpen, setUploadOpen] = useState(false);
    const [uploadOrderId, setUploadOrderId] = useState(eligibleOrders[0]?.id ? String(eligibleOrders[0].id) : '');
    const [uploadType, setUploadType] = useState('efaktur');
    const [uploadDocNumber, setUploadDocNumber] = useState('');
    const [uploadTaxPeriod, setUploadTaxPeriod] = useState('');
    const [uploadNotes, setUploadNotes] = useState('');
    const [uploadFile, setUploadFile] = useState(null);
    const [isBusy, setIsBusy] = useState(false);

    // Reject Payment Modal
    const [rejectPaymentTarget, setRejectPaymentTarget] = useState(null);
    const [rejectReason, setRejectReason] = useState('');

    useEffect(() => {
        if (!uploadOrderId && eligibleOrders[0]?.id) {
            setUploadOrderId(String(eligibleOrders[0].id));
        }
    }, [eligibleOrders, uploadOrderId]);

    const applyFilter = (nextType, nextSearch = searchQuery) => {
        router.get(
            '/seller/legality',
            {
                type: nextType === 'all' ? undefined : nextType,
                search: nextSearch.trim() || undefined,
            },
            { preserveState: true, preserveScroll: true }
        );
    };

    const handleVerifyPayment = (payment) => {
        if (isBusy) return;
        setIsBusy(true);
        router.post(
            `/seller/payments/${payment.id}/verify`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const handleRejectPayment = (e) => {
        e.preventDefault();
        if (!rejectPaymentTarget || isBusy) return;
        setIsBusy(true);
        router.post(
            `/seller/payments/${rejectPaymentTarget.id}/reject`,
            { rejection_reason: rejectReason },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setRejectPaymentTarget(null);
                    setRejectReason('');
                },
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const handleUploadDocument = (e) => {
        e.preventDefault();
        if (!uploadOrderId || !uploadFile || isBusy) return;
        setIsBusy(true);
        router.post(
            `/seller/orders/${uploadOrderId}/documents`,
            {
                type: uploadType,
                document_number: uploadDocNumber,
                tax_period: uploadTaxPeriod || null,
                notes: uploadNotes || null,
                file: uploadFile,
            },
            {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    setUploadOpen(false);
                    setUploadDocNumber('');
                    setUploadTaxPeriod('');
                    setUploadNotes('');
                    setUploadFile(null);
                },
                onFinish: () => setIsBusy(false),
            }
        );
    };

    const tabs = [
        { id: 'all', label: `Semua (${counts.all ?? 0})` },
        { id: 'invoice', label: `Invoice (${counts.invoice ?? 0})` },
        { id: 'efaktur', label: `e-Faktur PPN (${counts.efaktur ?? 0})` },
        { id: 'purchase_receipt', label: `Bukti Pembelian (${counts.purchase_receipt ?? 0})` },
        { id: 'bast', label: `BAST (${counts.bast ?? 0})` },
    ];

    const hasActiveFilters = Boolean((searchQuery || '').trim() || activeType !== 'all');

    const resetAllFilters = () => {
        setSearchQuery('');
        applyFilter('all', '');
    };

    const totalPages = Math.max(1, Math.ceil(documents.length / ITEMS_PER_PAGE));
    const safePage = Math.min(currentPage, totalPages);
    const paginatedDocuments = useMemo(() => {
        const start = (safePage - 1) * ITEMS_PER_PAGE;
        return documents.slice(start, start + ITEMS_PER_PAGE);
    }, [documents, safePage]);

    const fromIndex = documents.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
    const toIndex = Math.min(safePage * ITEMS_PER_PAGE, documents.length);

    const renderDocActions = (doc) => (
        <div className="inline-flex items-center justify-end gap-2">
            {doc.print_url && (
                <a
                    href={doc.print_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#12161F] text-slate-700 dark:text-slate-200 hover:border-[#086f8e] hover:bg-slate-50 dark:hover:bg-slate-800 text-[11px] font-semibold transition"
                >
                    <Printer className="h-3.5 w-3.5 text-[#086f8e] dark:text-[#38bdf8] shrink-0" />
                    <span>Cetak</span>
                </a>
            )}
            <a
                href={doc.download_url}
                className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-[#086f8e] hover:bg-[#065871] text-white text-[11px] font-semibold transition"
            >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>PDF</span>
            </a>
        </div>
    );

    const firstError =
        errors?.document ||
        errors?.file ||
        errors?.document_number ||
        errors?.payment ||
        errors?.rejection_reason;

    return (
        <SellerLayout
            title="Dokumen Pajak, e-Faktur & Pembayaran"
            searchQuery={searchQuery}
            onSearchChange={(val) => {
                setSearchQuery(val);
                if (val === '') applyFilter(activeType, '');
            }}
            onSearchSubmit={(val) => applyFilter(activeType, val)}
            searchPlaceholder="Cari nomor dokumen, e-Faktur, pesanan, atau instansi..."
        >
            <Head title="Dokumen Pajak, e-Faktur & Pembayaran — CV. Putra Nugraha" />

            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            CV. PUTRA NUGRAHA - Perdagangan Barang dan Jasa
                        </div>
                        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                            Pusat Dokumen Pajak (e-Faktur), Invoice &amp; Verifikasi Pembayaran
                        </h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Verifikasi bukti transfer buyer, unggah PDF e-Faktur resmi DJP / BAST, dan pantau seluruh Invoice &amp; Bukti Pembelian.
                        </p>
                    </div>

                    <button
                        type="button"
                        disabled={eligibleOrders.length === 0}
                        onClick={() => setUploadOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#086f8e] hover:bg-[#065871] disabled:opacity-50 text-white text-xs font-bold shadow-xs transition shrink-0 cursor-pointer disabled:cursor-not-allowed"
                    >
                        <UploadCloud className="h-4 w-4" />
                        <span>Upload PDF e-Faktur / BAST</span>
                    </button>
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

                {/* ANTREAN VERIFIKASI PEMBAYARAN MASUK */}
                {pendingPayments.length > 0 && (
                    <div className="rounded-2xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 p-5 space-y-3">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-bold text-amber-900 dark:text-amber-200">
                                Antrean Verifikasi Bukti Pembayaran ({pendingPayments.length})
                            </h2>
                        </div>
                        <div className="space-y-2.5">
                            {pendingPayments.map((pay) => (
                                <div
                                    key={pay.id}
                                    className="rounded-xl bg-white dark:bg-[#171B26] border border-amber-200/70 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs"
                                >
                                    <div className="space-y-1">
                                        <div className="font-bold text-slate-900 dark:text-white">
                                            <span className="font-mono">{pay.order_number}</span> &bull; {pay.company_name}
                                        </div>
                                        <div className="text-slate-500 dark:text-slate-400">
                                            {pay.payment_type_label} &bull; <strong className="text-slate-800 dark:text-slate-200">{formatRupiah(pay.amount)}</strong> &bull; {pay.payment_method} ({pay.paid_at_formatted})
                                        </div>
                                        {pay.proof_url && (
                                            <a
                                                href={pay.proof_url}
                                                className="inline-flex items-center gap-1 text-[#086f8e] dark:text-[#38bdf8] font-semibold hover:underline"
                                            >
                                                <Paperclip className="h-3 w-3" />
                                                <span>Unduh Bukti: {pay.proof_name}</span>
                                            </a>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            disabled={isBusy}
                                            onClick={() => handleVerifyPayment(pay)}
                                            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer disabled:opacity-50"
                                        >
                                            <CheckCircle2 className="h-3.5 w-3.5" />
                                            <span>Verifikasi</span>
                                        </button>
                                        <button
                                            type="button"
                                            disabled={isBusy}
                                            onClick={() => {
                                                setRejectPaymentTarget(pay);
                                                setRejectReason('');
                                            }}
                                            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold transition cursor-pointer disabled:opacity-50"
                                        >
                                            <XCircle className="h-3.5 w-3.5" />
                                            <span>Tolak</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* 4 KPI CARDS */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-4 sm:p-5 space-y-1.5 shadow-2xs">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>Invoice Resmi</span>
                            <div className="p-1.5 rounded-lg bg-[#086f8e]/10 text-[#086f8e] dark:text-[#38bdf8]">
                                <FileText className="h-3.5 w-3.5" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">{counts.invoice ?? 0}</div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-4 sm:p-5 space-y-1.5 shadow-2xs">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>e-Faktur PPN 11%</span>
                            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                <Receipt className="h-3.5 w-3.5" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 tracking-tight">{counts.efaktur ?? 0}</div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-4 sm:p-5 space-y-1.5 shadow-2xs">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>Bukti Pembelian</span>
                            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                <FileCheck2 className="h-3.5 w-3.5" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight">{counts.purchase_receipt ?? 0}</div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-4 sm:p-5 space-y-1.5 shadow-2xs">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>Dokumen BAST</span>
                            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                                <FileCheck2 className="h-3.5 w-3.5" />
                            </div>
                        </div>
                        <div className="text-2xl font-extrabold text-cyan-600 dark:text-cyan-400 tracking-tight">{counts.bast ?? 0}</div>
                    </div>
                </div>

                {/* FILTER TOOLBAR & DOCUMENT TYPE TABS */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-4 space-y-3 shadow-2xs">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                applyFilter(activeType, searchQuery);
                            }}
                            className="relative flex-1"
                        >
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nomor dokumen, e-Faktur, pesanan, atau instansi..."
                                className="w-full pl-10 pr-24 h-10 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-[#12161F] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery('');
                                        applyFilter(activeType, '');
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
                        {tabs.map((tab) => {
                            const active = activeType === tab.id;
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

                {/* DOCUMENTS TABLE & MOBILE CARDS */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] overflow-hidden shadow-2xs">
                    <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Arsip Dokumen Resmi &amp; Pajak</h2>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                                Unduh PDF atau cetak salinan Invoice, e-Faktur PPN, Bukti Pembelian, dan BAST
                            </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                            {documents.length} dokumen
                        </span>
                    </div>

                    {documents.length === 0 ? (
                        <div className="py-14 px-6 text-center space-y-2.5">
                            <Receipt className="h-10 w-10 text-slate-300 dark:text-slate-600 mx-auto" />
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Belum ada dokumen pada filter ini</h3>
                            <p className="text-xs text-slate-500">
                                Terbitkan Invoice / Bukti Pembelian dari menu Pesanan, atau unggah PDF e-Faktur di sini.
                            </p>
                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={resetAllFilters}
                                    className="inline-flex items-center gap-1.5 mt-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                                >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                    <span>Tampilkan Semua Dokumen</span>
                                </button>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="w-full text-left border-collapse text-xs">
                                    <thead>
                                        <tr className="border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#12161F]/70 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 select-none">
                                            <th scope="col" className="py-3.5 pl-5 sm:pl-6 pr-3 w-[25%]">Jenis &amp; Nomor Dokumen</th>
                                            <th scope="col" className="py-3.5 px-3 w-[25%]">Pesanan &amp; Instansi</th>
                                            <th scope="col" className="py-3.5 px-3 w-[22%]">DPP / PPN / Total</th>
                                            <th scope="col" className="py-3.5 px-3 w-[12%] whitespace-nowrap">Tanggal Terbit</th>
                                            <th scope="col" className="py-3.5 pl-3 pr-5 sm:pr-6 w-[16%] text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                                        {paginatedDocuments.map((doc) => {
                                            const badge = TYPE_STYLES[doc.type] || TYPE_STYLES.invoice;
                                            return (
                                                <tr key={doc.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors">
                                                    <td className="py-4 pl-5 sm:pl-6 pr-3 align-top space-y-1">
                                                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${badge}`}>
                                                            {doc.type_label}
                                                        </span>
                                                        <div className="font-mono font-bold text-slate-900 dark:text-white">
                                                            {doc.document_number}
                                                        </div>
                                                        {doc.tax_period && (
                                                            <div className="text-[11px] text-slate-400">Masa: {doc.tax_period}</div>
                                                        )}
                                                    </td>
                                                    <td className="py-4 px-3 align-top space-y-0.5">
                                                        <div className="font-mono font-semibold text-slate-900 dark:text-white">{doc.order_number}</div>
                                                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{doc.company_name}</div>
                                                        {doc.npwp_number && (
                                                            <div className="text-[10px] font-mono text-slate-400">NPWP: {doc.npwp_number}</div>
                                                        )}
                                                    </td>
                                                    <td className="py-4 px-3 align-top space-y-0.5">
                                                        <div className="font-bold text-slate-900 dark:text-white whitespace-nowrap">{formatRupiah(doc.total_amount)}</div>
                                                        <div className="text-[10px] text-slate-400">
                                                            DPP {formatRupiah(doc.dpp_amount)} &bull; PPN {formatRupiah(doc.ppn_amount)}
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-3 align-top text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                                        {doc.issued_at_formatted}
                                                    </td>
                                                    <td className="py-4 pl-3 pr-5 sm:pr-6 align-middle text-right whitespace-nowrap">
                                                        {renderDocActions(doc)}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
                                {paginatedDocuments.map((doc) => {
                                    const badge = TYPE_STYLES[doc.type] || TYPE_STYLES.invoice;
                                    return (
                                        <div key={doc.id} className="p-4 space-y-3 text-xs">
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="space-y-1 min-w-0">
                                                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${badge}`}>
                                                        {doc.type_label}
                                                    </span>
                                                    <div className="font-mono font-bold text-slate-900 dark:text-white">{doc.document_number}</div>
                                                    <div className="text-[11px] text-slate-500">
                                                        {doc.order_number} &bull; {doc.company_name}
                                                    </div>
                                                </div>
                                                <span className="text-[11px] text-slate-400 shrink-0">{doc.issued_at_formatted}</span>
                                            </div>
                                            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                                                <div>
                                                    <div className="font-bold text-slate-900 dark:text-white">{formatRupiah(doc.total_amount)}</div>
                                                    <div className="text-[10px] text-slate-400">
                                                        DPP {formatRupiah(doc.dpp_amount)} &bull; PPN {formatRupiah(doc.ppn_amount)}
                                                    </div>
                                                </div>
                                                {renderDocActions(doc)}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    {documents.length > ITEMS_PER_PAGE && (
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-[#12161F]/30 text-xs">
                            <div className="text-slate-500 dark:text-slate-400">
                                Menampilkan {fromIndex} - {toIndex} dari {documents.length} dokumen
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

            {/* MODAL UPLOAD E-FAKTUR / BAST */}
            <Modal show={uploadOpen} onClose={() => setUploadOpen(false)} maxWidth="md">
                <form onSubmit={handleUploadDocument} className="p-6 space-y-4 bg-white dark:bg-[#171B26] text-slate-900 dark:text-slate-100 text-xs">
                    <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                        <div>
                            <h3 className="text-base font-bold">Upload PDF e-Faktur Pajak / BAST</h3>
                            <p className="text-slate-500 mt-0.5">File disimpan di penyimpanan privat khusus pesanan terkait.</p>
                        </div>
                        <button type="button" onClick={() => setUploadOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer">
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="space-y-3">
                        <div className="space-y-1">
                            <label className="font-semibold">Pilih Pesanan *</label>
                            <div className="relative">
                                <select
                                    required
                                    value={uploadOrderId}
                                    onChange={(e) => setUploadOrderId(e.target.value)}
                                    className="w-full h-9 pl-3 pr-9 rounded-lg bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 text-xs cursor-pointer appearance-none bg-none focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                                >
                                    {eligibleOrders.map((o) => (
                                        <option key={o.id} value={o.id}>
                                            {o.order_number} — {o.company_name} ({o.status_label})
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="font-semibold">Jenis Dokumen *</label>
                            <div className="relative">
                                <select
                                    value={uploadType}
                                    onChange={(e) => setUploadType(e.target.value)}
                                    className="w-full h-9 pl-3 pr-9 rounded-lg bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 text-xs cursor-pointer appearance-none bg-none focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                                >
                                    <option value="efaktur">e-Faktur PPN 11% (DJP)</option>
                                    <option value="bast">Berita Acara Serah Terima (BAST)</option>
                                </select>
                                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="font-semibold">Nomor Seri Faktur Pajak / Nomor Dokumen *</label>
                            <input
                                type="text"
                                required
                                value={uploadDocNumber}
                                onChange={(e) => setUploadDocNumber(e.target.value)}
                                placeholder="Contoh: 010.002-26.8920114"
                                className="w-full h-9 px-3 rounded-lg bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 text-xs font-mono focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="font-semibold">Masa Pajak / Periode (Opsional)</label>
                            <input
                                type="text"
                                value={uploadTaxPeriod}
                                onChange={(e) => setUploadTaxPeriod(e.target.value)}
                                placeholder="Contoh: November 2026"
                                className="w-full h-9 px-3 rounded-lg bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 text-xs focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="font-semibold">File PDF Resmi (Maks 5 MB) *</label>
                            <input
                                type="file"
                                required
                                accept=".pdf,application/pdf"
                                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                                className="w-full text-xs text-slate-600 dark:text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#086f8e]/10 file:text-[#086f8e] hover:file:bg-[#086f8e]/20 cursor-pointer"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="font-semibold">Catatan (Opsional)</label>
                            <textarea
                                rows="2"
                                value={uploadNotes}
                                onChange={(e) => setUploadNotes(e.target.value)}
                                className="w-full rounded-lg bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                        <button
                            type="button"
                            onClick={() => setUploadOpen(false)}
                            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={isBusy || !uploadFile}
                            className="px-4 py-2 rounded-lg bg-[#086f8e] hover:bg-[#065871] disabled:opacity-50 text-white text-xs font-bold transition cursor-pointer"
                        >
                            {isBusy ? 'Mengunggah...' : 'Simpan & Unggah PDF'}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* MODAL TOLAK PEMBAYARAN */}
            <Modal show={Boolean(rejectPaymentTarget)} onClose={() => setRejectPaymentTarget(null)} maxWidth="md">
                {rejectPaymentTarget && (
                    <form onSubmit={handleRejectPayment} className="p-6 space-y-4 bg-white dark:bg-[#171B26] text-slate-900 dark:text-slate-100 text-xs">
                        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                            <h3 className="text-base font-bold">Tolak Bukti Pembayaran {rejectPaymentTarget.order_number}</h3>
                            <button type="button" onClick={() => setRejectPaymentTarget(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="space-y-1">
                            <label className="font-semibold">Alasan Penolakan *</label>
                            <textarea
                                rows="3"
                                required
                                minLength={5}
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value)}
                                placeholder="Contoh: Nominal transfer belum sesuai atau bukti tidak terbaca..."
                                className="w-full rounded-lg bg-slate-50 dark:bg-[#0C0D12] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs focus:border-[#086f8e] focus:ring-1 focus:ring-[#086f8e]"
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setRejectPaymentTarget(null)}
                                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                            >
                                Tutup
                            </button>
                            <button
                                type="submit"
                                disabled={isBusy || rejectReason.trim().length < 5}
                                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-bold transition cursor-pointer"
                            >
                                Konfirmasi Tolak
                            </button>
                        </div>
                    </form>
                )}
            </Modal>
        </SellerLayout>
    );
}
