export default function ApplicationLogo({
    className = 'h-8 sm:h-10 w-auto',
    variant = 'full',
    alt = 'CV. Putra Nugraha - Perdagangan Barang dan Jasa',
}) {
    const renderLockup = ({
        darkSurface = false,
        textContainerClass = 'flex flex-col text-left leading-none',
    } = {}) => (
        <>
            <img
                src="/images/logo-pn.png"
                alt={alt}
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg object-contain shrink-0"
            />
            <span className={textContainerClass}>
                <span
                    className={`font-extrabold text-[12px] sm:text-[15px] tracking-tight leading-tight whitespace-nowrap ${
                        darkSurface ? 'text-white' : 'text-[#0052B4] dark:text-white'
                    }`}
                >
                    CV. PUTRA NUGRAHA
                </span>
                <span
                    className={`text-[9.5px] sm:text-[11px] font-semibold tracking-wide leading-tight whitespace-nowrap ${
                        darkSurface ? 'text-slate-200' : 'text-slate-700 dark:text-slate-200'
                    }`}
                >
                    Perdagangan{' '}
                    <span
                        className={
                            darkSurface
                                ? 'text-red-400 font-bold'
                                : 'text-red-600 dark:text-red-400 font-bold'
                        }
                    >
                        Barang dan Jasa
                    </span>
                </span>
                {!darkSurface && (
                    <span
                        aria-hidden="true"
                        className="mt-0.5 block h-[2px] w-full rounded-full bg-[#0052B4] dark:bg-blue-400"
                    />
                )}
            </span>
        </>
    );

    if (variant === 'lockup-dark') {
        return (
            <span className={`!inline-flex items-center gap-2.5 shrink-0 ${className}`}>
                {renderLockup({ darkSurface: true })}
            </span>
        );
    }

    if (variant === 'icon') {
        return (
            <img
                src="/images/logo-pn.png"
                alt={alt}
                className={`rounded-lg object-contain ${className}`}
            />
        );
    }

    if (variant === 'responsive') {
        return (
            <span className={`!inline-flex items-center gap-2 sm:gap-2.5 shrink-0 ${className}`}>
                {renderLockup({
                    darkSurface: false,
                    textContainerClass: 'hidden sm:flex flex-col text-left leading-none',
                })}
            </span>
        );
    }

    // Default ('full'): Theme-aware Brand Lockup (Light / Dark Mode)
    return (
        <span className={`!inline-flex items-center gap-2 sm:gap-2.5 shrink-0 ${className}`}>
            {renderLockup({ darkSurface: false })}
        </span>
    );
}
