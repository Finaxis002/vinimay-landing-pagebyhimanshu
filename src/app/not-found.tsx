"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  const handleGoBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <main className="min-h-screen w-full bg-black flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[460px] rounded-2xl bg-[#161616] border border-white/[0.06] px-7 py-8 sm:px-9 sm:py-10 shadow-2xl">
        {/* Top-left brand lockup */}
        <Link href="/" className="inline-flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-white/10 p-1 border border-white/15 flex items-center justify-center shrink-0">
            <Image
              src="/logo.webp"
              alt="Vinimay Logo"
              width={28}
              height={28}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="h-7 w-px bg-white/25" aria-hidden="true" />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-white/95 group-hover:text-white transition-colors">
              Vinimay
            </span>
            <span className="text-xs font-medium text-white/70">
              Billing &amp; Accounting
            </span>
          </div>
        </Link>

        {/* Center 404 & message */}
        <div className="mt-8 text-center">
          <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight text-primary leading-none">
            404
          </h1>
          <h2 className="mt-2.5 text-xl sm:text-2xl font-bold text-white tracking-tight">
            Page Not Found
          </h2>
          <p className="mt-3 text-sm text-[#9e9e9e] leading-relaxed max-w-[310px] mx-auto">
            Oops! The page you are looking for does not exist or has been moved.
          </p>
        </div>

        {/* Action buttons */}
        <div className="mt-8 grid grid-cols-2 gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-primary hover:bg-primary-hover text-white font-semibold text-sm py-3 px-4 transition-colors active:scale-[0.98]"
          >
            Go to Home
          </Link>
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center justify-center rounded-lg bg-[#9e9e9e] hover:bg-[#8a8a8a] text-white font-semibold text-sm py-3 px-4 transition-colors cursor-pointer active:scale-[0.98]"
          >
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
}
