import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Fee Structure",
  description:
    "Fee structure details for admission, tuition, transport and activities at Chellammal Matric Hr. Sec. School.",
};

const items = [
  { t: "Admission Fees", d: "One-time fees applicable at the time of admission for new students." },
  { t: "Tuition Fees", d: "Annual tuition fees vary by class and stream. Payable in instalments as scheduled." },
  { t: "Transport Fees", d: "Optional school transport with fees based on the pickup / drop route distance." },
  { t: "Special Activity Fees", d: "Charges for select co-curricular activities, tours and special programs." },
];

export default function FeesPage() {
  return (
    <>
      <PageHero
        eyebrow="Fee Structure"
        title={<>Transparent, simple<br/> and easy to understand.</>}
        description="Detailed fee information is available at the school office. Please contact the administration for the latest schedule."
        photoClass="photo-2"
      />

      <section className="container-page py-20 md:py-28 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <SectionHeader
            eyebrow="What You Pay For"
            title={<>Fee components at a glance.</>}
          />
          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {items.map((i, idx) => (
              <div key={i.t} className="bg-white border border-ink-100 p-7 hover-lift relative">
                <div className="text-[11px] font-semibold tracking-[0.3em] text-accent-700">0{idx + 1}</div>
                <h3 className="mt-3 text-xl font-display font-semibold text-ink-900">{i.t}</h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">{i.d}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="bg-ink-900 text-white p-8">
          <p className="section-eyebrow text-accent-300"><span className="eyebrow-rule bg-accent-400"/>Get Fee Details</p>
          <h3 className="mt-3 text-2xl font-display font-semibold">
            Contact the school office.
          </h3>
          <p className="mt-3 text-sm text-white/80 leading-relaxed">
            For detailed information regarding fees and payment schedules, please
            contact the school administration during working hours.
          </p>
          <div className="mt-6 space-y-3">
            <a href="tel:8754039345" className="inline-flex w-full items-center justify-center rounded-full bg-white text-ink-900 font-semibold px-5 py-3">
              Call 87540 39345
            </a>
            <Link href="/contact" className="inline-flex w-full items-center justify-center rounded-full border border-white/40 text-white font-semibold px-5 py-3 hover:bg-white/10">
              Enquire Online
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}