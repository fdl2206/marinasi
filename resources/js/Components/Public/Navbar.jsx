import { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    Menu,
    X,
    Home,
    Layers,
    Building2,
    Wrench,
    Briefcase,
    Phone,
    LogIn,
} from 'lucide-react';
import ThemeToggle from '@/Components/Common/ThemeToggle';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function Navbar() {
    const { url = '' } = usePage();
    const [isOpen, setIsOpen] = useState(false);
    const isHome = url === '/' || url === '';

    const navItems = [
        { name: 'Beranda', href: isHome ? '#' : '/', isAnchor: isHome, icon: Home },
        { name: 'Katalog', href: '/katalog', isAnchor: false, icon: Layers },
        { name: 'Tentang Kami', href: isHome ? '#tentang-kami' : '/#tentang-kami', isAnchor: isHome, icon: Building2 },
        { name: 'Layanan & Produk', href: isHome ? '#layanan' : '/#layanan', isAnchor: isHome, icon: Wrench },
        { name: 'Portofolio', href: '/portofolio', isAnchor: false, icon: Briefcase },
        { name: 'Kontak Kami', href: isHome ? '#kontak' : '/#kontak', isAnchor: isHome, icon: Phone },
    ];

    // Lock body scroll when mobile drawer is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Close menu when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [url]);

    // Close menu on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const handleNavClick = (e, item) => {
        if (item.isAnchor && item.href.startsWith('#')) {
            e.preventDefault();
            const wasOpen = isOpen;
            if (wasOpen) {
                setIsOpen(false);
                document.body.style.overflow = '';
            }
            const scrollToTarget = () => {
                if (item.href === '#') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    const target = document.querySelector(item.href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            };
            if (wasOpen) {
                window.requestAnimationFrame(scrollToTarget);
            } else {
                scrollToTarget();
            }
        }
    };

    const isActive = (item) => {
        if (item.name === 'Beranda') return isHome;
        if (!item.isAnchor && url.startsWith(item.href)) return true;
        return false;
    };

    return (
        <>
        <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#12161F]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-150">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-12 h-16 sm:h-20">
                {/* Brand Identity / Logo */}
                <Link 
                    href="/" 
                    onClick={(e) => {
                        if (isHome) {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                    }}
                    className="flex items-center group py-1"
                >
                    <ApplicationLogo className="h-9 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" />
                </Link>

                {/* Desktop Navigation Links */}
                <nav className="hidden md:flex items-center gap-6 lg:gap-8 whitespace-nowrap">
                    {navItems.map((item) => {
                        const active = isActive(item);
                        return item.isAnchor ? (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item)}
                                className={`text-sm font-medium transition-colors duration-150 ${
                                    active
                                        ? 'text-blue-600 dark:text-white font-semibold'
                                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                                }`}
                            >
                                {item.name}
                            </a>
                        ) : (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`text-sm font-medium transition-colors duration-150 ${
                                    active
                                        ? 'text-blue-600 dark:text-white font-semibold'
                                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                                }`}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right Action: Theme Toggle & Login Button (Desktop) */}
                <div className="hidden md:flex items-center gap-3 shrink-0">
                    <ThemeToggle />
                    <Link
                        href="/login"
                        className="px-4 py-2 rounded-xl border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-800 dark:border-slate-700/80 dark:hover:border-slate-500 dark:bg-slate-900/60 dark:hover:bg-slate-800 dark:text-white text-xs font-semibold transition-all active:scale-95 shadow-sm whitespace-nowrap"
                    >
                        Masuk/Daftar
                    </Link>
                </div>

                {/* Mobile Action Controls: Theme Toggle & Hamburger */}
                <div className="flex md:hidden items-center gap-2 shrink-0">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setIsOpen(true)}
                        aria-label="Buka navigasi"
                        aria-expanded={isOpen}
                        className="h-10 w-10 flex items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 hover:text-slate-900 dark:border-slate-800 dark:bg-[#171B26] dark:text-slate-200 dark:hover:text-white active:scale-95 transition-all shadow-sm"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </header>

        {/* ========================================================= */}
        {/* MOBILE SLIDE-OVER NAVIGATION DRAWER (< md)                */}
        {/* Selaras dengan drawer Buyer & Seller, header selalu ikut  */}
        {/* ========================================================= */}
        <div
            role="dialog"
            aria-modal="true"
            aria-hidden={!isOpen}
            aria-label="Navigasi Menu"
            className={`fixed inset-0 z-50 md:hidden flex justify-end transition-all duration-300 ${
                isOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
            }`}
        >
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ease-out ${
                    isOpen ? 'opacity-100' : 'opacity-0'
                }`}
                onClick={() => setIsOpen(false)}
            />

            {/* Slide-Over Panel */}
            <div
                className={`relative z-50 w-72 sm:w-80 max-w-[85vw] h-full bg-white dark:bg-[#12161F] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col justify-between overflow-y-auto transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                    <div className="p-4 space-y-4">
                        {/* Drawer Header (Logo/Label + Tombol X tetap di dalam drawer saat scroll) */}
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                                Menu Navigasi
                            </span>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Tutup navigasi"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Nav Links (Proportional & Selaras) */}
                        <nav className="flex flex-col gap-1">
                            {navItems.map((item) => {
                                const active = isActive(item);
                                const IconComponent = item.icon;
                                const itemClass = `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                                    active
                                        ? 'bg-blue-600 text-white shadow-sm'
                                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                                }`;

                                const content = (
                                    <span className="flex items-center gap-3 min-w-0">
                                        <IconComponent
                                            className={`h-4 w-4 shrink-0 ${
                                                active ? 'text-white' : 'text-slate-400 dark:text-slate-500'
                                            }`}
                                        />
                                        <span className="truncate">{item.name}</span>
                                    </span>
                                );

                                return item.isAnchor ? (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        onClick={(e) => handleNavClick(e, item)}
                                        className={itemClass}
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className={itemClass}
                                    >
                                        {content}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Bottom Action */}
                    <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0C0D12]/60">
                        <Link
                            href="/login"
                            onClick={() => setIsOpen(false)}
                            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition active:scale-[0.99] shadow-sm"
                        >
                            <LogIn className="h-4 w-4" />
                            <span>Masuk/Daftar</span>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
