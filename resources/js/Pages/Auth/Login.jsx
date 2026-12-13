import { useEffect, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { AlertTriangle, Eye, EyeOff } from 'lucide-react';
import ThemeToggle from '@/Components/Common/ThemeToggle';
import ApplicationLogo from '@/Components/ApplicationLogo';

const formatCountdown = (totalSeconds) => {
    if (totalSeconds >= 60) {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    return `${totalSeconds} detik`;
};

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [lockoutSeconds, setLockoutSeconds] = useState(() => Number(errors.lockout_seconds) || 0);

    useEffect(() => {
        setLockoutSeconds(Number(errors.lockout_seconds) || 0);
    }, [errors.lockout_seconds, errors.email]);

    useEffect(() => {
        if (lockoutSeconds <= 0) {
            return undefined;
        }

        const timer = setInterval(() => {
            setLockoutSeconds((prev) => (prev > 1 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [lockoutSeconds > 0]);

    const submit = (e) => {
        e.preventDefault();

        if (lockoutSeconds > 0) {
            return;
        }

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#12161F] text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white flex flex-col justify-between transition-colors duration-150">
            <Head title="Masuk Portal" />

            {/* TOP HEADER */}
            <header className="w-full border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#12161F]/95 backdrop-blur-md sticky top-0 z-50 transition-colors duration-150">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 h-20">
                    {/* Brand Identity / Logo */}
                    <Link href="/" className="flex items-center min-w-0 shrink-0">
                        <ApplicationLogo className="h-8 sm:h-10 w-auto" />
                    </Link>

                    {/* Right side: ThemeToggle + Back to Comprof */}
                    <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                        <ThemeToggle />
                        <Link
                            href="/"
                            className="inline-flex items-center px-3 sm:px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm whitespace-nowrap transition"
                        >
                            <span className="sm:hidden">← Beranda</span>
                            <span className="hidden sm:inline">← Kembali ke Beranda</span>
                        </Link>
                    </div>
                </div>
            </header>

            {/* MAIN CONTENT AREA */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-8 py-10 lg:py-16 flex items-center">
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    
                    {/* LEFT COLUMN: Value Proposition */}
                    <div className="lg:col-span-7 space-y-7 lg:pr-8">
                        {/* Pill Badge */}
                        <div>
                            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-700 dark:text-blue-400 text-xs font-semibold font-mono tracking-wide">
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-blue-400" />
                                PORTAL KLIEN &amp; MITRA B2B RESMI
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 dark:text-white leading-[1.3] tracking-normal">
                            Kelola Pengadaan Hardware &amp; Jaringan Bisnis Lebih Cepat
                        </h1>

                        {/* Description */}
                        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg font-normal">
                            Masuk menggunakan satu portal terpadu untuk mengakses dashboard klien B2B maupun manajemen operasional CV. Putra Nugraha sesuai peran akun Anda.
                        </p>
                    </div>

                    {/* RIGHT COLUMN: Form Card */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-end">
                        <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#171B26]/90 p-7 sm:p-10 shadow-xl dark:shadow-2xl space-y-6 transition-colors duration-150">

                            {/* Card Header */}
                            <div className="space-y-1.5">
                                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-normal">
                                    Masuk ke Portal
                                </h2>
                                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                    Gunakan email dan kata sandi akun terdaftar. Sistem akan mengenali peran Anda secara otomatis.
                                </p>
                            </div>

                            {status && (
                                <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs">
                                    {status}
                                </div>
                            )}

                            {lockoutSeconds > 0 && (
                                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs space-y-2">
                                    <div className="flex items-start gap-2.5">
                                        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                                        <div className="space-y-1">
                                            <p className="font-semibold">
                                                Login dikunci sementara ({formatCountdown(lockoutSeconds)})
                                            </p>
                                            <p className="text-amber-700 dark:text-amber-300/90 leading-relaxed">
                                                Terlalu banyak percobaan masuk yang gagal berulang kali. Tunggu hingga hitung mundur selesai atau atur ulang kata sandi Anda.
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <Link
                                            href={route('password.request') + (data.email ? '?email=' + encodeURIComponent(data.email) : '')}
                                            className="inline-flex items-center font-semibold text-amber-900 dark:text-amber-200 hover:underline"
                                        >
                                            Reset Kata Sandi Sekarang →
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {/* Login Form */}
                            <form onSubmit={submit} className="space-y-5">
                                
                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                                        Email Akun
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        placeholder="nama@perusahaan.co.id"
                                        autoComplete="username"
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700/80 bg-slate-50 dark:bg-[#12161F] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-blue-500 focus:bg-white dark:focus:bg-[#12161F] focus:ring-1 focus:ring-blue-500 focus:outline-none transition-colors"
                                        required
                                    />
                                    {errors.email && <p className="text-xs text-rose-500 dark:text-rose-400 mt-1">{errors.email}</p>}
                                </div>

                                {/* Password */}
                                <div>
                                    <label htmlFor="password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                                        Kata Sandi
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={data.password}
                                            autoComplete="current-password"
                                            onChange={(e) => setData('password', e.target.value)}
                                            className="w-full rounded-xl border border-slate-300 dark:border-slate-700/80 bg-slate-50 dark:bg-[#12161F] px-4 py-3 pr-11 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-blue-500 focus:bg-white dark:focus:bg-[#12161F] focus:ring-1 focus:ring-blue-500 focus:outline-none transition-colors"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label="Tampilkan atau sembunyikan kata sandi"
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    </div>
                                    {errors.password && <p className="text-xs text-rose-500 dark:text-rose-400 mt-1">{errors.password}</p>}
                                </div>

                                {/* Remember Me & Forgot Password */}
                                <div className="flex items-center justify-between text-xs pt-2">
                                    <label className="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
                                        <input
                                            type="checkbox"
                                            name="remember"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                            className="rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-[#12161F] text-blue-600 focus:ring-blue-500/30"
                                        />
                                        <span>Ingat Saya</span>
                                    </label>

                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
                                        >
                                            Lupa Kata Sandi?
                                        </Link>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing || lockoutSeconds > 0}
                                        className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-white text-sm shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none"
                                    >
                                        {processing
                                            ? 'Memproses Masuk...'
                                            : lockoutSeconds > 0
                                              ? `Tunggu (${formatCountdown(lockoutSeconds)})`
                                              : 'Masuk'}
                                    </button>
                                </div>

                            </form>

                            {/* Help & Register Link */}
                            <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 text-center space-y-2 text-xs">
                                <div>
                                    <a
                                        href="https://wa.me/6281320777874?text=Halo%20CV%20Putra%20Nugraha,%20saya%20butuh%20bantuan%20akses%20akun"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 transition-colors"
                                    >
                                        atau butuh bantuan akses akun?
                                    </a>
                                </div>
                                <div className="text-slate-600 dark:text-slate-400 pt-1">
                                    Belum terdaftar sebagai klien B2B?{' '}
                                    <Link
                                        href="/register"
                                        className="text-blue-600 hover:text-blue-700 dark:text-white dark:hover:text-blue-400 font-semibold transition-colors"
                                    >
                                        Daftar Akun Baru
                                    </Link>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </main>

            {/* BOTTOM INFO FOOTER BAR */}
            <footer className="w-full border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0C0D12] py-6 transition-colors duration-150">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 text-xs text-slate-500 dark:text-slate-400 text-center sm:text-left">
                    <p>
                        Jl. Cisangkan Kavling 2, RT 03, RW 05 Kel. Pasir Wangi Kec. Ujung Berung | Telp: (+62) 813-2077-7874
                    </p>
                </div>
            </footer>
        </div>
    );
}
