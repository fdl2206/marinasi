import MainLayout from '@/Layouts/MainLayout';
import { Link } from '@inertiajs/react';
import {
    Building2,
    ShieldCheck,
    Target,
    Award,
    FileCheck,
    Wrench,
    ArrowRight,
    CheckCircle2,
    Phone,
} from 'lucide-react';

export default function About() {
    const milestones = [
        {
            title: 'Badan Usaha Resmi (CV)',
            description: 'Berbentuk Persekutuan Komanditer dengan tata kelola pengadaan barang dan jasa IT yang tertib untuk klien B2B dan instansi.',
            icon: Building2,
        },
        {
            title: 'Produk Bergaransi Distributor',
            description: 'Seluruh unit perangkat keras, server, jaringan, maupun periferal berasal dari jalur distribusi resmi dan bergaransi pabrikan.',
            icon: ShieldCheck,
        },
        {
            title: 'Administrasi & Pajak Lengkap',
            description: 'Siap mendukung kebutuhan pengadaan dengan dokumen penawaran resmi (SPH), SPK, e-Faktur PPN 11%, Invoice, dan BAST.',
            icon: FileCheck,
        },
        {
            title: 'Dukungan Teknis & SLA',
            description: 'Didampingi tim teknisi berpengalaman untuk instalasi jaringan, perakitan, uji beban, serta layanan pemeliharaan berkala.',
            icon: Wrench,
        },
    ];

    const missions = [
        'Menyediakan perangkat keras IT, infrastruktur jaringan, dan suku cadang resmi dengan jaminan keaslian dan garansi distributor.',
        'Menjaga kepatuhan administrasi pengadaan B2B maupun pemerintah melalui kelengkapan SPK, Faktur Pajak PPN 11%, dan BAST yang sah.',
        'Memberikan kejelasan jadwal pengiriman, dukungan instalasi teknis di lapangan, dan respons purna jual yang terukur.',
    ];

    const legalDocs = [
        {
            label: 'Bentuk Badan Usaha',
            value: 'CV (Persekutuan Komanditer)',
            note: 'CV. Putra Nugraha — Perdagangan Barang dan Jasa',
        },
        {
            label: 'Bidang Layanan Utama',
            value: 'Hardware, Jaringan & Servis IT',
            note: 'Pengadaan unit, instalasi LAN/Fiber Optic, dan maintenance',
        },
        {
            label: 'Status Perpajakan',
            value: 'PKP Aktif (PPN 11%)',
            note: 'Menerbitkan e-Faktur Pajak resmi pada setiap transaksi sah',
        },
        {
            label: 'Verifikasi Dokumen Tender',
            value: 'NIB, NPWP & Legalitas CV',
            note: 'Salinan legalitas resmi dilampirkan pada SPH / pengajuan mitra',
        },
    ];

    return (
        <MainLayout title="Tentang Kami">
            <div className="bg-slate-50 dark:bg-[#0C0D12] transition-colors duration-150">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-12">
                    {/* Hero Section */}
                    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-8 sm:p-10 shadow-sm space-y-5">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-xs font-semibold text-blue-700 dark:text-blue-300">
                            <Award className="h-3.5 w-3.5" />
                            <span>Profil Perusahaan &amp; Legalitas</span>
                        </span>

                        <div className="max-w-3xl space-y-3">
                            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                Mitra Pengadaan Hardware, Jaringan &amp; Layanan IT Terpercaya
                            </h1>
                            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                                <strong className="text-slate-900 dark:text-white">CV. Putra Nugraha</strong> adalah badan usaha resmi di bidang{' '}
                                <strong className="text-slate-900 dark:text-white">Perdagangan Barang dan Jasa</strong> yang berbasis di Kota Bandung.
                                Kami membantu perusahaan, lembaga pendidikan, rumah sakit, dan instansi pemerintahan memperoleh perangkat IT orisinil
                                dengan tata kelola administrasi dan layanan teknis yang terukur.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link
                                href="/katalog"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
                            >
                                <span>Lihat Katalog Produk</span>
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href="/portofolio"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#12161F] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition"
                            >
                                <span>Portofolio Proyek</span>
                            </Link>
                        </div>
                    </div>

                    {/* Visi & Misi */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-7 space-y-4 shadow-2xs">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                    <Target className="h-5 w-5" />
                                </div>
                                <div>
                                    <div className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                                        Visi Kami
                                    </div>
                                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                        Visi CV. Putra Nugraha
                                    </h2>
                                </div>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                Menjadi mitra strategis rantai pasok teknologi informasi yang paling dapat diandalkan bagi korporasi dan instansi,
                                melalui standar mutu perangkat bergaransi resmi, transparansi harga pengadaan, serta dukungan teknis yang responsif.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-7 space-y-4 shadow-2xs">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                                    <CheckCircle2 className="h-5 w-5" />
                                </div>
                                <div>
                                    <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                                        Misi Kami
                                    </div>
                                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                        Misi Operasional B2B
                                    </h2>
                                </div>
                            </div>
                            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {missions.map((mission, idx) => (
                                    <li key={idx} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <span>{mission}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* 4 Core Pillars */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {milestones.map((item, idx) => {
                            const IconComponent = item.icon;
                            return (
                                <div
                                    key={idx}
                                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-6 space-y-3 shadow-2xs"
                                >
                                    <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                        <IconComponent className="h-5 w-5" />
                                    </div>
                                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Legalitas & Administrasi */}
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-6 sm:p-8 space-y-5 shadow-2xs">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                            <div>
                                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                    Kesiapan Legalitas &amp; Administrasi Pengadaan
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    Kelengkapan administratif untuk mendukung proses pengadaan B2B dan pengadaan instansi resmi.
                                </p>
                            </div>
                            <a
                                href="https://wa.me/6281320777874"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition shrink-0"
                            >
                                <Phone className="h-3.5 w-3.5" />
                                <span>Minta Salinan Legalitas</span>
                            </a>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {legalDocs.map((doc, idx) => (
                                <div
                                    key={idx}
                                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#12161F] space-y-1.5"
                                >
                                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                        {doc.label}
                                    </div>
                                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                                        {doc.value}
                                    </div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                        {doc.note}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
