import { useState, useEffect } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { 
    Search, 
    ShoppingCart, 
    User, 
    LogOut, 
    LayoutDashboard, 
    Building2,
    HelpCircle,
    Layers,
    Menu,
    X,
    Package,
    FileText,
    Receipt,
    Wrench,
    Plus
} from 'lucide-react';
import ThemeToggle from '@/Components/Common/ThemeToggle';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function BuyerNavbar({ 
    searchQuery: initialSearch = '', 
    cartCount: customCartCount = null 
}) {
    const { url = '', props } = usePage();
    const auth = props?.auth;
    const cartCount = customCartCount !== null ? customCartCount : (props?.cartCount || 0);
    const isCatalogActive = url.startsWith('/portal') || url.startsWith('/buyer/products');

    const [searchQuery, setSearchQuery] = useState(initialSearch);
    const [accountMenuOpen, setAccountMenuOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        setSearchQuery(initialSearch);
    }, [initialSearch]);

    useEffect(() => {
        setAccountMenuOpen(false);
        setMobileMenuOpen(false);
    }, [url]);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setMobileMenuOpen(false);
                setAccountMenuOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        router.get('/portal', { search: searchQuery || undefined });
    };

    const mobileNavItems = [
        { name: 'Katalog Produk', href: '/portal', icon: Layers, active: isCatalogActive },
        { name: 'Keranjang Belanja', href: '/buyer/cart', icon: ShoppingCart, active: url.startsWith('/buyer/cart'), badge: cartCount > 0 ? cartCount : null },
        { name: 'Dashboard Pengadaan', href: '/buyer/dashboard', icon: LayoutDashboard, active: url.startsWith('/buyer/dashboard') },
        { name: 'Riwayat Pesanan & PO', href: '/buyer/orders', icon: Package, active: url.startsWith('/buyer/orders') },
        { name: 'Status RFQ / SPH', href: '/buyer/quotations', icon: FileText, active: url.startsWith('/buyer/quotations') },
        { name: 'Dokumen & Faktur Pajak', href: '/buyer/invoices', icon: Receipt, active: url.startsWith('/buyer/invoices') },
        { name: 'Jadwal Instalasi & Servis', href: '/buyer/services', icon: Wrench, active: url.startsWith('/buyer/services') },
        { name: 'Profil Perusahaan', href: '/buyer/profile', icon: Building2, active: url.startsWith('/buyer/profile') },
        { name: 'Pusat Bantuan (FAQ)', href: '/buyer/help', icon: HelpCircle, active: url.startsWith('/buyer/help') },
    ];

    return (
        <header className="sticky top-0 z-50 w-full bg-[#0a2540] dark:bg-[#071d33] border-b border-[#12365c] shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 md:gap-4 lg:gap-6 px-4 sm:px-6 lg:px-8 h-16 sm:h-20">
                
                {/* Brand Identity / Logo */}
                <Link href="/portal" className="flex items-center shrink-0 min-w-0">
                    <ApplicationLogo variant="lockup-dark" />
                </Link>

                {/* Search Bar (Desktop & Tablet >= md) */}
                <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 min-w-[160px] max-w-md lg:max-w-lg mx-1 lg:mx-4">
                    <div className="flex items-center w-full bg-white rounded-lg overflow-hidden shadow-xs border border-transparent focus-within:ring-2 focus-within:ring-[#f59e0b]">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari produk hardware, perangkat jaringan, atau layanan servis..."
                            className="flex-1 min-w-0 h-10 px-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 border-0 focus:outline-none focus:ring-0 bg-transparent"
                        />
                        <button
                            type="submit"
                            aria-label="Cari"
                            className="h-10 px-4 bg-[#f59e0b] hover:bg-[#d97706] text-slate-950 flex items-center justify-center transition-colors shrink-0 font-bold"
                        >
                            <Search className="h-4 w-4 stroke-[2.5]" />
                        </button>
                    </div>
                </form>

                {/* Mobile Actions (< md): ThemeToggle, Cart, Hamburger */}
                <div className="flex md:hidden items-center gap-2 shrink-0">
                    <ThemeToggle />

                    <Link
                        href="/buyer/cart"
                        aria-label="Keranjang Belanja"
                        className="relative flex items-center justify-center h-9 w-9 rounded-xl text-white hover:text-amber-300 hover:bg-white/10 transition-colors"
                    >
                        <ShoppingCart className="h-4 w-4" />
                        {cartCount > 0 && (
                            <span className="absolute top-0.5 right-0.5 flex items-center justify-center h-4 min-w-[16px] px-1 rounded-full bg-[#f59e0b] text-[9px] font-bold text-slate-950">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(true)}
                        aria-label="Buka Menu Navigasi"
                        aria-expanded={mobileMenuOpen}
                        className="h-10 w-10 rounded-xl bg-[#0f345e] hover:bg-[#144275] border border-white/20 text-white flex items-center justify-center transition-all active:scale-95 shadow-xs"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                </div>

                {/* Desktop & Tablet Actions (>= md) */}
                <div className="hidden md:flex items-center gap-2.5 lg:gap-4 shrink-0">
                    <ThemeToggle />

                    {/* Katalog Button */}
                    <Link
                        href="/portal"
                        aria-label="Katalog Produk"
                        className={`flex items-center gap-1.5 transition-colors py-2 px-1 ${
                            isCatalogActive
                                ? 'text-amber-300'
                                : 'text-white hover:text-amber-300'
                        }`}
                    >
                        <Layers className="h-4 w-4 shrink-0" />
                        <span className="text-xs font-semibold hidden lg:inline">Katalog</span>
                    </Link>

                    {/* Keranjang Button */}
                    <Link
                        href="/buyer/cart"
                        aria-label="Keranjang Belanja"
                        className="flex items-center gap-1.5 text-white hover:text-amber-300 transition-colors py-2 px-1"
                    >
                        <div className="relative">
                            <ShoppingCart className="h-4 w-4 text-white" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1.5 -right-2 flex items-center justify-center h-3.5 min-w-[14px] px-1 rounded-full bg-[#f59e0b] text-[9px] font-bold text-slate-950">
                                    {cartCount}
                                </span>
                            )}
                        </div>
                        <span className="text-xs font-semibold hidden lg:inline">Keranjang</span>
                    </Link>

                    {/* + Ajukan RFQ Button */}
                    <Link
                        href="/buyer/rfq/create"
                        className="flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#f59e0b] hover:bg-[#d97706] text-slate-950 text-xs font-bold transition-all shadow-sm active:scale-95 shrink-0 whitespace-nowrap"
                    >
                        <span>+ Ajukan RFQ</span>
                    </Link>

                    {/* Akun Button */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                            aria-label="Menu Akun"
                            className="flex items-center gap-1.5 px-3 lg:px-3.5 py-2 rounded-lg bg-[#0f345e] hover:bg-[#144275] border border-white/20 text-white text-xs font-semibold transition-all shadow-xs shrink-0"
                        >
                            <User className="h-3.5 w-3.5 text-white" />
                            <span className="hidden lg:inline">Akun</span>
                        </button>

                        {/* Dropdown Menu */}
                        {accountMenuOpen && (
                            <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1E2434] p-2 shadow-2xl space-y-1 text-xs z-50 animate-modal">
                                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                                    <div className="font-bold text-slate-900 dark:text-white truncate">{auth?.user?.name || 'Klien B2B'}</div>
                                    <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{auth?.user?.email || 'klien@instansi.co.id'}</div>
                                </div>
                                <Link
                                    href="/portal"
                                    onClick={() => setAccountMenuOpen(false)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white transition"
                                >
                                    <Layers className="h-3.5 w-3.5 text-[#086f8e] dark:text-[#38bdf8]" />
                                    <span>Katalog Produk</span>
                                </Link>
                                <Link
                                    href="/buyer/dashboard"
                                    onClick={() => setAccountMenuOpen(false)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white transition"
                                >
                                    <LayoutDashboard className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                                    <span>Dashboard Pengadaan</span>
                                </Link>
                                <Link
                                    href="/buyer/profile"
                                    onClick={() => setAccountMenuOpen(false)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white transition"
                                >
                                    <Building2 className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                                    <span>Profil Perusahaan</span>
                                </Link>
                                <Link
                                    href="/buyer/help"
                                    onClick={() => setAccountMenuOpen(false)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white transition"
                                >
                                    <HelpCircle className="h-3.5 w-3.5 text-amber-500" />
                                    <span>Pusat Bantuan (FAQ)</span>
                                </Link>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition text-left"
                                >
                                    <LogOut className="h-3.5 w-3.5" />
                                    <span>Keluar (Logout)</span>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

            </div>

            {/* ========================================================= */}
            {/* MOBILE SLIDE-OVER HAMBURGER DRAWER (< md)                 */}
            {/* ========================================================= */}
            <div
                role="dialog"
                aria-modal="true"
                aria-hidden={!mobileMenuOpen}
                aria-label="Menu Navigasi Portal Buyer"
                className={`fixed inset-0 z-50 md:hidden flex justify-end transition-all duration-300 ${
                    mobileMenuOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
                }`}
            >
                <div
                    className={`fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity duration-300 ease-out ${
                        mobileMenuOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                />

                <div
                    className={`relative z-50 w-80 max-w-[85vw] bg-white dark:bg-[#12161F] h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between overflow-y-auto transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
                >
                        <div className="p-4 space-y-4">
                            {/* Drawer Header */}
                            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                                    Menu Portal Buyer
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen(false)}
                                    aria-label="Tutup Menu"
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            {/* Account Identity Card */}
                            <div className="rounded-2xl bg-[#0a2540] text-white p-4 space-y-1 border border-[#12365c] shadow-sm">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                                    Akun Klien B2B
                                </div>
                                <div className="text-sm font-bold text-white truncate">
                                    {auth?.user?.company_name || auth?.user?.name || 'Klien B2B'}
                                </div>
                                <div className="text-[11px] text-slate-300 truncate">
                                    {auth?.user?.name || 'PIC Instansi'} &bull; {auth?.user?.email || 'klien@instansi.co.id'}
                                </div>
                            </div>

                            {/* Search Bar Inside Drawer */}
                            <form onSubmit={handleSearchSubmit}>
                                <div className="flex items-center w-full bg-slate-100 dark:bg-[#171B26] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 focus-within:ring-2 focus-within:ring-[#f59e0b]">
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Cari produk atau layanan..."
                                        className="flex-1 min-w-0 h-10 px-3.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 border-0 focus:outline-none focus:ring-0 bg-transparent"
                                    />
                                    <button
                                        type="submit"
                                        aria-label="Cari Produk"
                                        className="h-10 px-3.5 bg-[#f59e0b] hover:bg-[#d97706] text-slate-950 flex items-center justify-center transition-colors shrink-0 font-bold"
                                    >
                                        <Search className="h-4 w-4 stroke-[2.5]" />
                                    </button>
                                </div>
                            </form>

                            {/* Primary Action CTA: Ajukan RFQ */}
                            <Link
                                href="/buyer/rfq/create"
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-full flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#f59e0b] hover:bg-[#d97706] text-slate-950 text-xs font-bold shadow-sm transition active:scale-[0.99]"
                            >
                                <Plus className="h-4 w-4 stroke-[2.5]" />
                                <span>Ajukan RFQ / Penawaran Harga</span>
                            </Link>

                            {/* Navigation Items */}
                            <nav className="flex flex-col gap-1 pt-1">
                                {mobileNavItems.map((item) => {
                                    const IconComponent = item.icon;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                                                item.active
                                                    ? 'bg-[#0a2540] text-white shadow-sm'
                                                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                                            }`}
                                        >
                                            <span className="flex items-center gap-3 min-w-0">
                                                <IconComponent className={`h-4 w-4 shrink-0 ${item.active ? 'text-amber-300' : 'text-slate-400'}`} />
                                                <span className="truncate">{item.name}</span>
                                            </span>
                                            {item.badge !== null && item.badge !== undefined && (
                                                <span className="px-2 py-0.5 rounded-full bg-[#f59e0b] text-slate-950 text-[10px] font-bold shrink-0">
                                                    {item.badge}
                                                </span>
                                            )}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>

                        {/* Drawer Footer: Logout */}
                        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0C0D12]/60">
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold hover:bg-rose-100 dark:hover:bg-rose-500/20 transition"
                            >
                                <LogOut className="h-4 w-4" />
                                <span>Keluar Akun (Logout)</span>
                            </Link>
                        </div>
                    </div>
                </div>
        </header>
    );
}
