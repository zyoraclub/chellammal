import Link from "next/link";
import Image from "next/image";

const groups = [
  {
    title: "Quick Links",
    links: [
      { l: "Home", h: "/" },
      { l: "About", h: "/about" },
      { l: "Campus Life", h: "/facilities" },
      { l: "Gallery", h: "/gallery" },
      { l: "Contact", h: "/contact" },
    ],
  },
  {
    title: "Curriculum",
    links: [
      { l: "Primary (I – V)", h: "/academics" },
      { l: "Middle (VI – VIII)", h: "/academics" },
      { l: "Secondary (IX – X)", h: "/academics" },
      { l: "Higher Secondary (XI – XII)", h: "/academics" },
      { l: "Academic Planner", h: "/academics" },
    ],
  },
  {
    title: "School",
    links: [
      { l: "Committees", h: "/committees" },
      { l: "Fee Structure", h: "/fees" },
      { l: "Facilities", h: "/facilities" },
      { l: "Admissions Enquiry", h: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-ink-900 text-white">
      {/* Admissions banner */}
      <div className="border-b border-white/10">
        <div className="container-page py-12 grid lg:grid-cols-2 gap-6 items-center">
          <div>
            <p className="section-eyebrow text-accent-300">
              <span className="eyebrow-rule bg-accent-400" /> Admissions Open
            </p>
            <h3 className="mt-3 text-3xl md:text-4xl font-display font-semibold">
              Begin your child&apos;s journey at Chellammal.
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href="tel:8754039345" className="inline-flex items-center justify-center rounded-full bg-white text-ink-900 font-semibold px-6 py-3">
              Call 87540 39345
            </a>
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/40 font-semibold px-6 py-3 hover:bg-white/10">
              Enquire Online
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2 max-w-md">
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-xl bg-white p-1.5">
              <Image src="/logo.avif" alt="Chellammal logo" width={56} height={56} className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="text-lg font-semibold" style={{ fontFamily: "var(--font-display)" }}>Chellammal Matric</div>
              <div className="text-[10px] uppercase tracking-[0.24em] text-accent-300">Higher Secondary School</div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            Tirumalaiyanpatti, Manapparai, Tamil Nadu.<br/>
            Rooted in values. Rising with purpose.
          </p>
          <div className="mt-5 space-y-2 text-sm text-white/70">
            <div className="flex items-start gap-2">
              <svg className="mt-0.5 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"/></svg>
              <a href="tel:8754039345" className="hover:text-accent-300">+91 87540 39345</a>
            </div>
            <div className="flex items-start gap-2">
              <svg className="mt-0.5 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              Mon – Sat · 8:30 AM – 4:30 PM
            </div>
            <div className="flex items-start gap-2">
              <svg className="mt-0.5 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <a href="mailto:cmsmnp@gmail.com" className="hover:text-accent-300">cmsmnp@gmail.com</a>
            </div>
          </div>
        </div>

        {groups.map((g) => (
          <div key={g.title}>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-300">
              {g.title}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {g.links.map((x) => (
                <li key={x.l}>
                  <Link href={x.h} className="hover:text-white">{x.l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Chellammal Matric Higher Secondary School, Tirumalaiyanpatti, Manapparai. All Rights Reserved.</p>
          <p>Designed for excellence in education.</p>
        </div>
      </div>
    </footer>
  );
}
