import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';

export default function ForgotPassword({ status }) {
    const initialEmail =
        typeof window !== 'undefined'
            ? new URLSearchParams(window.location.search).get('email') || ''
            : '';

    const { data, setData, post, processing, errors } = useForm({
        email: initialEmail,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Lupa Kata Sandi" />

            <div className="space-y-2 mb-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/20 text-blue-600 dark:text-blue-400">
                    <KeyRound className="h-5 w-5" />
                </div>
                <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Lupa Kata Sandi?
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Masukkan alamat email akun yang terdaftar, dan kami akan mengirimkan tautan pengaturan ulang kata sandi ke email Anda.
                </p>
            </div>

            {status && (
                <div className="mb-4 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <InputLabel htmlFor="email" value="Email Akun Terdaftar" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        autoComplete="username"
                        placeholder="nama@perusahaan.co.id"
                        className="mt-1.5 block w-full text-sm"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <PrimaryButton className="w-full" disabled={processing}>
                    {processing ? 'Mengirim Tautan...' : 'Kirim Tautan Atur Ulang'}
                </PrimaryButton>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
                <Link
                    href={route('login')}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                    ← Kembali ke Halaman Masuk
                </Link>
            </div>
        </GuestLayout>
    );
}
