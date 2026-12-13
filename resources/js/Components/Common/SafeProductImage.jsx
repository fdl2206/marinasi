import { useState } from 'react';
import { Package, Wrench } from 'lucide-react';

/**
 * Product image component with automatic error fallback and dark/light placeholder.
 * Resets error state naturally whenever `src` changes without useEffect flicker.
 */
export default function SafeProductImage({
    src,
    alt = '',
    className = '',
    loading = 'lazy',
    fallback = null,
    icon = 'package',
    fallbackLabel = 'Foto belum tersedia',
    compact = false,
}) {
    const [failedSrc, setFailedSrc] = useState(null);
    const hasValidImage = Boolean(src) && failedSrc !== src;

    if (hasValidImage) {
        return (
            <img
                src={src}
                alt={alt}
                className={className}
                loading={loading}
                onError={() => setFailedSrc(src)}
            />
        );
    }

    if (fallback !== null && fallback !== undefined) {
        return fallback;
    }

    const IconComponent = icon === 'wrench' ? Wrench : Package;

    if (compact) {
        return (
            <div
                className="flex h-full w-full items-center justify-center rounded-lg bg-slate-100/80 dark:bg-[#1E2434] text-slate-500 dark:text-slate-400"
                title={fallbackLabel || alt || undefined}
            >
                <IconComponent className="h-4 w-4 shrink-0" />
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center text-center gap-2">
            <div className="h-12 w-12 rounded-2xl bg-white dark:bg-[#1E2434] border border-slate-200 dark:border-slate-700/80 flex items-center justify-center text-slate-500 dark:text-slate-400 shadow-sm">
                <IconComponent className="h-5 w-5" />
            </div>
            {fallbackLabel && (
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight">
                    {fallbackLabel}
                </span>
            )}
        </div>
    );
}
