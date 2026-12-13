import React from 'react';
import { Link } from '@inertiajs/react';
import {
    Award,
    Building2,
    CheckCircle2,
    FileCheck2,
    ShieldCheck,
    Clock3,
    ArrowRight,
    Briefcase,
    Layers,
} from 'lucide-react';
import MainLayout from '@/Layouts/MainLayout';

const metrics = [
    {
        label: 'Kontrak Pengadaan Selesai',
        value: '50+',
        desc: 'Proyek pengadaan barang IT, jaringan, dan jasa teknis terselesaikan.',
    },
    {
        label: 'BAST & e-Faktur Terbit',
        value: '100%',
        desc: 'Setiap transaksi institusi dilengkapi berita acara & dokumen pajak sah.',
    },
    {
        label: 'Total Nilai Pengadaan',
        value: 'Rp 4.8M+',
        desc: 'Akumulasi proyek pengadaan korporasi, kampus, rumah sakit, dan dinas.',
    },
    {
        label: 'Deviasi Serah Terima',
        value: '0 Hari',
        desc: 'Komitmen ketepatan jadwal pengiriman, instalasi, dan uji fungsi di lokasi.',
    },
];

const verifiedPartners = [
    {
        sector: 'Pemerintahan Daerah',
        institution: 'Dinas Komunikasi dan Informatika Provinsi Jawa Barat',
        scope: 'Pengadaan & Instalasi Jaringan Fiber dan Switch Core',
        highlight:
            'Penyerahan infrastruktur inti untuk 240+ titik jaringan beserta dokumentasi topologi dan berita acara serah terima (BAST) tepat jadwal.',
        documents: ['SPK Resmi', 'BAST 100%', 'e-Faktur'],
    },
    {
        sector: 'Korporasi Teknologi',
        institution: 'PT Maju Jaya Teknologi',
        scope: 'Suplai Workstation Developer & Server Rack Tier-3',
        highlight:
            'Pengiriman perangkat keras bergaransi resmi distributor dengan pemeriksaan spesifikasi teknis serta kelengkapan faktur pajak B2B.',
        documents: ['Garansi Distributor', 'SPH Disetujui', 'Faktur Pajak'],
    },
    {
        sector: 'Pendidikan Tinggi',
        institution: 'Fakultas Ilmu Komputer Universitas Pasundan',
        scope: 'Setup 3 Laboratorium Komputer (120 Unit PC & Jaringan)',
        highlight:
            'Perakitan, instalasi sistem operasi, pengujian fungsi menyeluruh pada seluruh unit laboratorium, hingga penyelesaian administrasi pengadaan.',
        documents: ['Uji Fungsi 100%', 'BAST Laboratorium', 'Purnajual'],
    },
    {
        sector: 'Fasilitas Kesehatan',
        institution: 'RSUD Bandung Timur',
        scope: 'Kontrak Maintenance & Sparepart Printer/Server Tahunan',
        highlight:
            'Dukungan pemeliharaan berkala dan ketersediaan suku cadang asli guna menjaga kelancaran operasional perangkat kerja dan server lokal.',
        documents: ['SLA Berkala', 'Servis Terjadwal', 'Riwayat Teknis'],
    },
    {
        sector: 'Ritel & Logistik',
        institution: 'CV Sinar Abadi Mandiri',
        scope: 'Pengadaan Perangkat Kasir POS, Scanner & Jaringan Gudang',
        highlight:
            'Pengadaan perangkat keras terpadu yang siap pakai lengkap dengan konfigurasi jaringan lokal dan pendampingan serah terima operasional.',
        documents: ['Ready-to-Use', 'Garansi Unit', 'Invoice Resmi'],
    },
    {
        sector: 'Instansi Pendidikan',
        institution: 'Dinas Pendidikan & Kebudayaan Kabupaten Bandung',
        scope: 'Pengadaan Proyektor, Smartboard & Perangkat Sekolah',
        highlight:
            'Distribusi perangkat pembelajaran ke unit penerima sesuai spesifikasi kontrak dengan penelusuran status pesanan yang transparan.',
        documents: ['Sesuai SPK', 'Distribusi Tuntas', 'BAST Lengkap'],
    },
];

const trustPillars = [
    {
        icon: FileCheck2,
        title: 'Administrasi B2B & B2G Tertib',
        desc: 'Seluruh penawaran harga (SPH), surat pesanan (PO/SPK), faktur penjualan, dan berita acara serah terima (BAST) terdokumentasi rapi di portal.',
    },
    {
        icon: ShieldCheck,
        title: 'Unit Original & Garansi Resmi',
        desc: 'Setiap komponen IT, perangkat kantor, serta suku cadang dikirim dengan standar pengecekan kualitas sebelum serah terima.',
    },
    {
        icon: Clock3,
        title: 'Jadwal Kirim & Servis Terukur',
        desc: 'Estimasi waktu pengadaan dan jadwal kunjungan teknisi disepakati sejak awal melalui sistem penawaran sehingga operasional klien tidak terhambat.',
    },
];

export default function Testimonials() {
    return (
        <MainLayout title="Rekam Jejak & Klien Mitra">
            <div className="bg-slate-50 dark:bg-[#0C0D12] min-h-screen transition-colors">
                {/* Hero Header */}
                <section className="relative overflow-hidden bg-white dark:bg-[#10131C] border-b border-slate-200 dark:border-slate-800/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                        <div className="max-w-3xl space-y-5">
                            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/20 px-3.5 py-1.5 text-xs font-bold tracking-wide text-blue-700 dark:text-blue-300">
                                <Award className="w-3.5 h-3.5" />
                                REKAM JEJAK PENGADAAN & KEPERCAYAAN MITRA
                            </span>
                            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                                Standar Kepatuhan & Kepercayaan Klien Korporasi hingga Instansi
                            </h1>
                            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                                CV. Putra Nugraha menjaga kepercayaan mitra pengadaan melalui ketepatan spesifikasi unit, disiplin waktu serah terima, serta kelengkapan dokumen SPH, PO, Invoice, e-Faktur, dan BAST pada setiap kontrak kerja sama.
                            </p>
                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Link
                                    href="/portofolio"
                                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-5 py-3 shadow-sm transition-colors"
                                >
                                    <span>Lihat Detail Portofolio Proyek</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="/kontak"
                                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#171B26] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm px-5 py-3 transition-colors"
                                >
                                    <span>Ajukan Permintaan Penawaran (RFQ)</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Verified Metrics Strip */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {metrics.map((item) => (
                            <div
                                key={item.label}
                                className="rounded-2xl bg-white dark:bg-[#171B26] border border-slate-200 dark:border-slate-800 p-5 shadow-sm"
                            >
                                <p className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-blue-400">
                                    {item.value}
                                </p>
                                <h2 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                                    {item.label}
                                </h2>
                                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Client Sector & Contract Highlights */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                Portofolio Instansi & Mitra Usaha
                            </p>
                            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                                Ringkasan Realisasi Kontrak Pengadaan
                            </h2>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">
                            Ringkasan ruang lingkup proyek yang telah diselesaikan beserta kelengkapan serah terima administrasinya.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {verifiedPartners.map((partner) => (
                            <article
                                key={partner.institution}
                                className="flex flex-col justify-between rounded-2xl bg-white dark:bg-[#171B26] border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 transition-colors"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-3">
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                                            <Building2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                            {partner.sector}
                                        </span>
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                    </div>
                                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                                        {partner.institution}
                                    </h3>
                                    <p className="mt-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-start gap-1.5">
                                        <Briefcase className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                        <span>{partner.scope}</span>
                                    </p>
                                    <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {partner.highlight}
                                    </p>
                                </div>

                                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                                    {partner.documents.map((doc) => (
                                        <span
                                            key={doc}
                                            className="inline-flex items-center rounded-md bg-blue-50 dark:bg-blue-500/10 border border-blue-200/70 dark:border-blue-500/20 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:text-blue-300"
                                        >
                                            {doc}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Why B2B Clients Trust Us */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                    <div className="rounded-3xl bg-white dark:bg-[#171B26] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 lg:p-10 shadow-sm">
                        <div className="max-w-2xl mb-8">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                <Layers className="w-3.5 h-3.5" />
                                Standar Layanan Mitra
                            </span>
                            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                                Mengapa Instansi & Perusahaan Memilih CV. Putra Nugraha
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {trustPillars.map((pillar) => {
                                const Icon = pillar.icon;
                                return (
                                    <div key={pillar.title} className="space-y-2.5">
                                        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                            {pillar.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {pillar.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                                Butuh referensi pengadaan atau dokumen profil perusahaan untuk proses pendaftaran vendor instansi Anda?
                            </p>
                            <div className="flex flex-wrap gap-3 shrink-0">
                                <Link
                                    href="/tentang-kami"
                                    className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                >
                                    Profil Perusahaan
                                </Link>
                                <Link
                                    href="/login"
                                    className="rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-xs font-bold text-white transition-colors"
                                >
                                    Masuk Portal Klien B2B
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </MainLayout>
    );
}
