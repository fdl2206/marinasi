import MainLayout from '@/Layouts/MainLayout';
import { Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    Phone,
    MapPin,
    Clock,
    MessageCircle,
    FileText,
    ArrowRight,
    CheckCircle2,
    Building2,
} from 'lucide-react';

export default function Contact() {
    const [picName, setPicName] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [notes, setNotes] = useState('');
    const [submittedUrl, setSubmittedUrl] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        const message = [
            'Halo Tim Pengadaan CV. Putra Nugraha,',
            '',
            `Nama PIC: ${picName.trim()}`,
            `Instansi/Perusahaan: ${companyName.trim()}`,
            `Email: ${email.trim()}`,
            `No. Telepon/WA: ${phone.trim()}`,
            '',
            'Kebutuhan Pengadaan:',
            notes.trim(),
        ].join('\n');

        const waUrl = `https://wa.me/6281320777874?text=${encodeURIComponent(message)}`;
        setSubmittedUrl(waUrl);
        window.open(waUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <MainLayout title="Kontak Kami">
            <div className="bg-slate-50 dark:bg-[#0C0D12] transition-colors duration-150">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-10">
                    {/* Header */}
                    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-8 sm:p-10 shadow-sm space-y-3">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-xs font-semibold text-blue-700 dark:text-blue-300">
                            <Phone className="h-3.5 w-3.5" />
                            <span>Kontak &amp; Konsultasi Pengadaan B2B</span>
                        </span>
                        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Hubungi Tim Pengadaan CV. Putra Nugraha
                        </h1>
                        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                            Konsultasikan spesifikasi perangkat IT, kebutuhan survei instalasi jaringan, maupun permintaan penawaran harga resmi (SPH)
                            melalui saluran komunikasi resmi kami.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left: Office Info */}
                        <div className="lg:col-span-5 space-y-5">
                            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-6 sm:p-7 space-y-5 shadow-2xs">
                                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-slate-800">
                                    <Building2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                        Kantor &amp; Operasional Resmi
                                    </h2>
                                </div>

                                <div className="space-y-4 text-xs sm:text-sm">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                                            <MapPin className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <div className="text-[11px] font-mono uppercase text-slate-400">Alamat Kantor</div>
                                            <p className="font-medium text-slate-800 dark:text-slate-200 leading-relaxed mt-0.5">
                                                Jl. Cisangkan Kavling 2, RT 03, RW 05, Kel. Pasir Wangi, Kec. Ujung Berung, Kota Bandung
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                                            <MessageCircle className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <div className="text-[11px] font-mono uppercase text-slate-400">Telepon &amp; WhatsApp Resmi</div>
                                            <a
                                                href="https://wa.me/6281320777874"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 mt-0.5 transition"
                                            >
                                                <span>(+62) 813-2077-7874</span>
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                                            <Clock className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <div className="text-[11px] font-mono uppercase text-slate-400">Jam Operasional</div>
                                            <p className="font-medium text-slate-800 dark:text-slate-200 mt-0.5">
                                                Senin &ndash; Jumat: 08:30 &ndash; 17:00 WIB
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Portal RFQ Quick Box */}
                            <div className="rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50/70 dark:bg-blue-500/10 p-6 space-y-3">
                                <div className="flex items-center gap-2 text-blue-800 dark:text-blue-300 font-bold text-sm">
                                    <FileText className="h-4 w-4" />
                                    <span>Sudah Memiliki Akun Klien B2B?</span>
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                    Ajukan permintaan penawaran harga resmi (RFQ), unggah dokumen RAB, dan pantau penerbitan e-Faktur serta BAST langsung dari portal klien.
                                </p>
                                <div className="flex flex-wrap gap-2.5 pt-1">
                                    <Link
                                        href="/login"
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition"
                                    >
                                        <span>Masuk Portal Klien</span>
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="inline-flex items-center px-4 py-2 rounded-xl border border-blue-300 dark:border-blue-500/40 bg-white dark:bg-[#171B26] text-blue-700 dark:text-blue-300 text-xs font-semibold transition hover:bg-blue-50 dark:hover:bg-slate-800"
                                    >
                                        Daftar Mitra Baru
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Right: WhatsApp Consultation Form */}
                        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-6 sm:p-8 space-y-5 shadow-2xs">
                            <div className="space-y-1 border-b border-slate-100 dark:border-slate-800 pb-4">
                                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                    Formulir Konsultasi Cepat via WhatsApp
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Lengkapi ringkasan kebutuhan Anda — formulir akan menyusun pesan otomatis ke WhatsApp resmi tim kami.
                                </p>
                            </div>

                            {submittedUrl ? (
                                <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 p-6 space-y-4 text-center">
                                    <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                                    <div className="space-y-1">
                                        <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                                            Ringkasan Konsultasi Siap Dikirim
                                        </h3>
                                        <p className="text-xs text-emerald-800/80 dark:text-emerald-300/90">
                                            Jika tab WhatsApp tidak terbuka otomatis, gunakan tombol di bawah ini untuk langsung terhubung.
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                                        <a
                                            href={submittedUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                                        >
                                            <MessageCircle className="h-4 w-4" />
                                            <span>Buka WhatsApp Sekarang</span>
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => setSubmittedUrl(null)}
                                            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
                                        >
                                            Buat Pesan Baru
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label htmlFor="contact_pic_name" className="font-semibold text-slate-700 dark:text-slate-300 block">
                                                Nama Penanggung Jawab (PIC) *
                                            </label>
                                            <input
                                                id="contact_pic_name"
                                                name="pic_name"
                                                type="text"
                                                autoComplete="name"
                                                required
                                                value={picName}
                                                onChange={(e) => setPicName(e.target.value)}
                                                placeholder="Contoh: Budi Santoso"
                                                className="w-full h-10 px-3.5 text-xs rounded-xl bg-slate-50 dark:bg-[#12161F] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label htmlFor="contact_company_name" className="font-semibold text-slate-700 dark:text-slate-300 block">
                                                Nama Instansi / Perusahaan *
                                            </label>
                                            <input
                                                id="contact_company_name"
                                                name="company_name"
                                                type="text"
                                                autoComplete="organization"
                                                required
                                                value={companyName}
                                                onChange={(e) => setCompanyName(e.target.value)}
                                                placeholder="Contoh: PT / Dinas Terkait"
                                                className="w-full h-10 px-3.5 text-xs rounded-xl bg-slate-50 dark:bg-[#12161F] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label htmlFor="contact_email" className="font-semibold text-slate-700 dark:text-slate-300 block">
                                                Email Instansi *
                                            </label>
                                            <input
                                                id="contact_email"
                                                name="email"
                                                type="email"
                                                autoComplete="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="nama@instansi.co.id"
                                                className="w-full h-10 px-3.5 text-xs rounded-xl bg-slate-50 dark:bg-[#12161F] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label htmlFor="contact_phone" className="font-semibold text-slate-700 dark:text-slate-300 block">
                                                Nomor WhatsApp / Telepon *
                                            </label>
                                            <input
                                                id="contact_phone"
                                                name="phone"
                                                type="tel"
                                                autoComplete="tel"
                                                required
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="0812xxxxxxxx"
                                                className="w-full h-10 px-3.5 text-xs rounded-xl bg-slate-50 dark:bg-[#12161F] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label htmlFor="contact_notes" className="font-semibold text-slate-700 dark:text-slate-300 block">
                                            Rincian Kebutuhan Barang / Jasa *
                                        </label>
                                        <textarea
                                            id="contact_notes"
                                            name="notes"
                                            rows="4"
                                            required
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                            placeholder="Tuliskan spesifikasi perangkat, perkiraan jumlah unit, atau kebutuhan instalasi/servis..."
                                            className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#12161F] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-sm transition cursor-pointer"
                                    >
                                        <MessageCircle className="h-4 w-4" />
                                        <span>Kirim Konsultasi via WhatsApp</span>
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
