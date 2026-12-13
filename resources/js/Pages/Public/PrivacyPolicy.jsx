import React from 'react';
import { Link } from '@inertiajs/react';
import {
    ShieldCheck,
    Lock,
    FileText,
    Database,
    MailCheck,
    ArrowRight,
    Building2,
} from 'lucide-react';
import MainLayout from '@/Layouts/MainLayout';

const sections = [
    {
        id: 'ruang-lingkup',
        number: '01',
        title: 'Ruang Lingkup & Pengelola Layanan',
        icon: Building2,
        paragraphs: [
            'Kebijakan Privasi ini menjelaskan bagaimana CV. Putra Nugraha mengumpulkan, menyimpan, menggunakan, dan melindungi data perusahaan maupun data penanggung jawab (PIC) yang mendaftar atau bertransaksi melalui portal pengadaan B2B kami.',
            'Portal ini ditujukan untuk kebutuhan pengadaan barang IT, peralatan kantor, suku cadang, layanan jasa servis/pemeliharaan, serta administrasi penawaran (RFQ/SPH), surat pesanan (PO), invoice, faktur pajak, dan berita acara serah terima (BAST).',
        ],
    },
    {
        id: 'data-dikumpulkan',
        number: '02',
        title: 'Informasi yang Dikumpulkan',
        icon: Database,
        paragraphs: [
            'Kami hanya mengumpulkan informasi yang dibutuhkan secara wajar untuk memverifikasi kelayakan mitra B2B dan memproses dokumen pengadaan resmi:',
        ],
        bullets: [
            'Data Akun & Identitas PIC: nama lengkap, alamat email institusi/perusahaan, jabatan, serta nomor kontak resmi untuk koordinasi penawaran dan pengiriman.',
            'Data Entitas & Legalitas Usaha: nama perusahaan/instansi, alamat kantor dan lokasi pengiriman, serta dokumen legalitas pendukung yang Anda unggah secara sukarela guna verifikasi klien B2B dan penerbitan faktur pajak.',
            'Data Transaksi & Arsip Pengadaan: rincian permintaan penawaran (RFQ), item barang/jasa, unggahan surat pesanan (PO), bukti transfer pembayaran, dan riwayat jadwal servis teknis.',
        ],
    },
    {
        id: 'tujuan-penggunaan',
        number: '03',
        title: 'Tujuan Penggunaan Data',
        icon: FileText,
        paragraphs: [
            'Seluruh data yang tersimpan digunakan semata-mata untuk mendukung kelancaran transaksi pengadaan dan kewajiban administrasi bisnis yang sah:',
        ],
        bullets: [
            'Melakukan verifikasi akun mitra B2B/B2G serta menyusun Surat Penawaran Harga (SPH) sesuai spesifikasi yang diminta.',
            'Menerbitkan dokumen resmi seperti Proforma/Invoice Penjualan, Faktur Pajak, dan Berita Acara Serah Terima (BAST).',
            'Mengatur logistik pengiriman unit, penjadwalan kunjungan teknisi, klaim garansi, dan pemberitahuan pembaruan status pesanan di portal.',
            'Kami tidak pernah memperjualbelikan atau menyewakan data akun maupun dokumen perusahaan Anda kepada pihak ketiga untuk kepentingan pemasaran eksternal.',
        ],
    },
    {
        id: 'keamanan-retensi',
        number: '04',
        title: 'Penyimpanan, Keamanan & Retensi Dokumen',
        icon: Lock,
        paragraphs: [
            'Kata sandi akun disimpan dalam bentuk terenkripsi (hashed), dan akses terhadap arsip transaksi pengadaan maupun dokumen legalitas mitra dibatasi hanya kepada petugas administrasi dan operasional CV. Putra Nugraha yang berwenang.',
            'Dokumen pengadaan, invoice, dan berita acara disimpan selama diperlukan untuk kepentingan audit internal, layanan purnajual/garansi, serta kepatuhan kewajiban perpajakan dan hukum yang berlaku di Indonesia.',
        ],
    },
    {
        id: 'hak-kontak',
        number: '05',
        title: 'Pembaruan Data & Kontak Resmi',
        icon: MailCheck,
        paragraphs: [
            'Mitra B2B yang telah terdaftar dapat memperbarui profil perusahaan, alamat pengiriman, serta dokumen pendukung secara mandiri melalui halaman Profil di Portal Klien, atau mengajukan koreksi data melalui tim administrasi kami.',
            'Apabila Anda memiliki pertanyaan terkait pengelolaan data pribadi, keamanan dokumen pengadaan, atau pembaruan kebijakan ini, silakan hubungi CV. Putra Nugraha di alamat Jl. Cisangkan Kavling 2, RT 03, RW 05 Kel. Pasir Wangi, Kec. Ujung Berung, Kota Bandung, atau melalui layanan WhatsApp resmi (+62) 813-2077-7874 pada jam operasional Senin–Jumat pukul 08.30–17.00 WIB.',
        ],
    },
];

export default function PrivacyPolicy() {
    return (
        <MainLayout title="Kebijakan Privasi">
            <div className="bg-slate-50 dark:bg-[#0C0D12] min-h-screen transition-colors">
                {/* Header */}
                <section className="bg-white dark:bg-[#10131C] border-b border-slate-200 dark:border-slate-800/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                        <div className="max-w-3xl space-y-4">
                            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/20 px-3.5 py-1.5 text-xs font-bold tracking-wide text-blue-700 dark:text-blue-300">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                TATA KELOLA DATA & PRIVASI MITRA B2B
                            </span>
                            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                                Kebijakan Privasi & Perlindungan Data Pengadaan
                            </h1>
                            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                                Komitmen CV. Putra Nugraha dalam menjaga kerahasiaan data akun, dokumen legalitas mitra, serta arsip transaksi pengadaan barang dan jasa pada portal resmi kami.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Content + Sidebar */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Sticky Table of Contents */}
                        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                            <div className="rounded-2xl bg-white dark:bg-[#171B26] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                                    Daftar Isi Kebijakan
                                </p>
                                <nav className="space-y-1.5">
                                    {sections.map((section) => (
                                        <a
                                            key={section.id}
                                            href={`#${section.id}`}
                                            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                        >
                                            <span className="text-[11px] font-black text-blue-600 dark:text-blue-400">
                                                {section.number}
                                            </span>
                                            <span>{section.title}</span>
                                        </a>
                                    ))}
                                </nav>
                            </div>

                            <div className="rounded-2xl bg-blue-600 text-white p-5 shadow-sm space-y-3">
                                <h2 className="text-sm font-bold">Butuh Klarifikasi Dokumen Legal?</h2>
                                <p className="text-xs text-blue-100 leading-relaxed">
                                    Hubungi tim kami untuk keperluan verifikasi rekanan atau pertanyaan tata kelola dokumen pengadaan perusahaan Anda.
                                </p>
                                <Link
                                    href="/kontak"
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-white text-blue-700 hover:bg-blue-50 px-4 py-2 text-xs font-bold transition-colors"
                                >
                                    <span>Hubungi Tim Administrasi</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </aside>

                        {/* Clauses */}
                        <div className="lg:col-span-8 space-y-5">
                            {sections.map((section) => {
                                const Icon = section.icon;
                                return (
                                    <article
                                        key={section.id}
                                        id={section.id}
                                        className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#171B26] border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm space-y-4"
                                    >
                                        <div className="flex items-start gap-3.5">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                                    Pasal {section.number}
                                                </span>
                                                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                                    {section.title}
                                                </h2>
                                            </div>
                                        </div>

                                        <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {section.paragraphs.map((text, idx) => (
                                                <p key={idx}>{text}</p>
                                            ))}

                                            {section.bullets && (
                                                <ul className="space-y-2 pt-1 pl-4 list-disc marker:text-blue-500">
                                                    {section.bullets.map((bullet, idx) => (
                                                        <li key={idx}>{bullet}</li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </div>
        </MainLayout>
    );
}
