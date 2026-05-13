"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

type Ctx = {
  open: string | null;
  setOpen: (v: string | null) => void;
};
const AccordionCtx = React.createContext<Ctx | null>(null);

export function Accordion({
  defaultValue = null,
  className,
  children,
}: {
  defaultValue?: string | null;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState<string | null>(defaultValue);
  return (
    <AccordionCtx.Provider
      value={{ open, setOpen: (v) => setOpen(v === open ? null : v) }}
    >
      <div className={cn("space-y-3", className)}>{children}</div>
    </AccordionCtx.Provider>
  );
}

const ItemCtx = React.createContext<string | null>(null);

export function AccordionItem({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <ItemCtx.Provider value={value}>
      <div
        className={cn(
          "rounded-xl border border-ink-100 bg-white overflow-hidden transition-colors hover:border-ink-200",
          className
        )}
      >
        {children}
      </div>
    </ItemCtx.Provider>
  );
}

export function AccordionTrigger({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const value = React.useContext(ItemCtx)!;
  const ctx = React.useContext(AccordionCtx)!;
  const isOpen = ctx.open === value;
  return (
    <button
      type="button"
      onClick={() => ctx.setOpen(value)}
      aria-expanded={isOpen}
      className={cn(
        "flex w-full items-center justify-between gap-4 px-6 py-5 text-left",
        className
      )}
    >
      <span className="text-base md:text-lg font-semibold text-ink-900">
        {children}
      </span>
      <ChevronDown
        className={cn(
          "h-5 w-5 text-ink-500 transition-transform shrink-0",
          isOpen && "rotate-180 text-ink-900"
        )}
        strokeWidth={2}
      />
    </button>
  );
}

export function AccordionContent({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const value = React.useContext(ItemCtx)!;
  const ctx = React.useContext(AccordionCtx)!;
  const isOpen = ctx.open === value;
  return (
    <div
      className={cn(
        "grid transition-all duration-300 ease-out",
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}
    >
      <div className="overflow-hidden">
        <div className={cn("px-6 pb-6 text-ink-600 leading-relaxed", className)}>
          {children}
        </div>
      </div>
    </div>
  );
}
