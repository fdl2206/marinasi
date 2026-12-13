import { Link, usePage } from '@inertiajs/react';
import {
    Building2,
    LayoutDashboard,
    Package,
    FileText,
    Receipt,
    Wrench,
    LogOut,
    CheckCircle2,
} from 'lucide-react';
import { getBuyerClientProfile } from '@/Utils/buyerProfile';

/**
 * Reusable B2B Buyer sidebar displaying the company verification card,
 * unified portal navigation links, and account logout action.
 */
export default function BuyerSidebar({
    active = 'overview',
    counts = {},
    companyNameOverride = null,
    showEmail = false,
}) {
    const { props } = usePage();
    const client = getBuyerClientProfile(props?.auth?.user);
    const displayCompanyName = companyNameOverride || client.company_name;

    const menuItems = [
        {
            id: 'overview',
            label: 'Ringkasan Dashboard',
            icon: LayoutDashboard,
            href: '/buyer/dashboard',
        },
        {
            id: 'orders',
            label: counts.orders !== undefined ? `Riwayat Pesanan (${counts.orders})` : 'Riwayat Pesanan & Pengiriman',
            icon: Package,
            href: '/buyer/orders',
        },
        {
            id: 'rfq',
            label: counts.rfq !== undefined ? `Status RFQ / SPH (${counts.rfq})` : 'Status Pengajuan RFQ / SPH',
            icon: FileText,
            href: '/buyer/quotations',
        },
        {
            id: 'invoices',
            label: counts.invoices !== undefined ? `Dokumen & Faktur (${counts.invoices})` : 'Dokumen & Faktur Pajak',
            icon: Receipt,
            href: '/buyer/invoices',
        },
        {
            id: 'services',
            label: counts.services !== undefined ? `Layanan & Servis (${counts.services})` : 'Jadwal Instalasi & Servis',
            icon: Wrench,
            href: '/buyer/services',
        },
        {
            id: 'company',
            label: 'Profil Perusahaan & Verifikasi',
            icon: Building2,
            href: '/buyer/profile',
        },
    ];

    return (
        <aside className="lg:col-span-3 space-y-5">
            {/* Company Identity & Verification Status Card */}
            <div className="rounded-2xl bg-[#0a2540] p-4 sm:p-5 space-y-3 text-white shadow-sm border border-[#0a2540]">
                <div className="flex items-center gap-1.5 text-slate-300 text-[10px] font-bold uppercase tracking-wider">
                    <Building2 className="h-3.5 w-3.5 text-white shrink-0" />
                    <span>Akun Perusahaan</span>
                </div>

                <div className="space-y-0.5 min-w-0">
                    <h2 className="text-sm sm:text-base font-bold text-white leading-tight truncate">
                        {displayCompanyName}
                    </h2>
                    <p className="text-xs text-slate-300 truncate">
                        PIC: {client.pic_name}
                    </p>
                    {showEmail && client.email && (
                        <p className="text-[11px] text-slate-400 truncate">
                            {client.email}
                        </p>
                    )}
                </div>

                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[10px] font-semibold w-full ${client.dark_badge_class}`}>
                    <CheckCircle2 className="h-3 w-3 shrink-0" />
                    <span className="truncate">{client.tax_status}</span>
                </div>
            </div>

            {/* Navigation Links */}
            <nav
                aria-label="Menu Portal Pembeli"
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#171B26] p-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1 shadow-sm"
            >
                {menuItems.map((item) => {
                    const IconComponent = item.icon;
                    const isActive = item.id === active;
                    return (
                        <Link
                            key={item.id}
                            href={item.href}
                            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
                                isActive
                                    ? 'bg-[#086f8e] text-white shadow-md shadow-[#086f8e]/20'
                                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                            }`}
                        >
                            <IconComponent
                                className={`h-4 w-4 shrink-0 ${
                                    isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'
                                }`}
                            />
                            <span className="truncate">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Logout */}
            <div className="pt-1 px-1">
                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Keluar Akun</span>
                </Link>
            </div>
        </aside>
    );
}
