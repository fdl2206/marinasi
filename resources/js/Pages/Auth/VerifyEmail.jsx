import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { MailCheck, LogOut } from 'lucide-react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();

        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title="Verifikasi Email" />

            <div className="space-y-2 mb-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/20 text-blue-600 dark:text-blue-400">
                    <MailCheck className="h-5 w-5" />
                </div>
                <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Verifikasi Alamat Email
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Terima kasih telah mendaftar! Sebelum memulai pengadaan di portal kami, silakan verifikasi alamat email Anda dengan mengeklik tautan yang kami kirimkan ke kotak masuk Anda.
                </p>
            </div>

            {status === 'verification-link-sent' && (
                <div className="mb-4 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Tautan verifikasi baru telah dikirimkan ke alamat email yang Anda daftarkan.
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <PrimaryButton className="w-full" disabled={processing}>
                    {processing ? 'Mengirim Ulang...' : 'Kirim Ulang Email Verifikasi'}
                </PrimaryButton>

                <div className="flex justify-center pt-2">
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Keluar Akun</span>
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
