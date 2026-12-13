import { Link } from '@inertiajs/react';
import ThemeToggle from '@/Components/Common/ThemeToggle';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-[#0C0D12] text-slate-900 dark:text-slate-100 p-4 sm:p-6 selection:bg-blue-600 selection:text-white transition-colors duration-150 relative">
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2.5">
                <ThemeToggle />
                <Link
                    href="/"
                    className="inline-flex items-center px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm transition"
                >
                    ← Beranda
                </Link>
            </div>

            <div className="mb-6 mt-8 sm:mt-0">
                <Link href="/" className="flex items-center">
                    <ApplicationLogo className="h-11 sm:h-12 w-auto" />
                </Link>
            </div>

            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-6 sm:p-8 shadow-xl dark:shadow-2xl transition-colors duration-150">
                {children}
            </div>
        </div>
    );
}
