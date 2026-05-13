"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";

export function AdmissionPopup() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("admission-popup-dismissed")) return;
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const close = () => {
    setOpen(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("admission-popup-dismissed", "1");
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Admissions Open for 2026"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in"
    >
      {/* Backdrop */}
      <button
        aria-label="Close"
        onClick={close}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl animate-fade-up">
        <button
          onClick={close}
          aria-label="Close"
          className="absolute -top-3 -right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink-900 shadow-lg ring-1 ring-ink-200 hover:bg-ink-50 transition-colors"
        >
          <X className="h-5 w-5" strokeWidth={2.2} />
        </button>

        <Link
          href="/admissions"
          onClick={close}
          className="block overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-white/10"
        >
          <Image
            src="/open-2026.png"
            alt="Admissions Open for 2026"
            width={1200}
            height={1200}
            priority
            className="block h-auto w-full object-contain"
          />
        </Link>
      </div>
    </div>
  );
}
