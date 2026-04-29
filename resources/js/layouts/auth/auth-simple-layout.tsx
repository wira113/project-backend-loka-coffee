import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-[#fdfaf6] p-6 md:p-10">
            <div className="w-full max-w-sm rounded-[1.5rem] bg-white p-8 shadow-[0_4px_24px_rgba(140,107,93,0.06)] border border-[#e8dfd3]/60">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href={home()}
                            className="flex flex-col items-center gap-3 font-medium transition-transform hover:scale-105"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#8c6b5d] to-[#604940] text-white shadow-md">
                                <AppLogoIcon className="size-8 fill-current" />
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-1.5 text-center">
                            <h1 className="text-2xl font-semibold text-[#4a3b32] tracking-tight">{title}</h1>
                            <p className="text-center text-sm text-[#8c7a70]">
                                {description}
                            </p>
                        </div>
                    </div>
                    <div className="text-[#594a42]">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
