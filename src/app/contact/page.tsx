"use client";

import * as React from "react";
import { PageHero } from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Send,
  CheckCircle2,
  CalendarHeart,
  GraduationCap,
  MessagesSquare,
  ArrowRight,
} from "lucide-react";

const contacts = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 87540 39345",
    href: "tel:8754039345",
    sub: "Mon – Sat · 8:30 AM – 4:30 PM",
    accent: "bg-brand-50 text-brand-700",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Tirumalaiyanpatti, Manapparai",
    href: "https://www.google.com/maps/search/?api=1&query=Tirumalaiyanpatti+Manapparai",
    sub: "Tamil Nadu, India",
    accent: "bg-accent-50 text-accent-700",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon – Sat · 8:30 AM – 4:30 PM",
    sub: "Closed on Sundays & public holidays",
    accent: "bg-brand-50 text-brand-700",
  },
  {
    icon: Mail,
    label: "Write to Us",
    value: "cmsmnp@gmail.com",
    href: "mailto:cmsmnp@gmail.com",
    sub: "We reply within 1–2 working days",
    accent: "bg-accent-50 text-accent-700",
  },
];

const reasons = [
  { icon: CalendarHeart, t: "Schedule a Campus Visit", d: "Tour our facilities and meet our teachers." },
  { icon: GraduationCap, t: "Admission Enquiry", d: "Learn about the admission process and seats." },
  { icon: MessagesSquare, t: "Any Other Question", d: "Fees, transport, timings — we’re happy to help." },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            We&apos;d love to<br /> hear from you.
          </>
        }
        description="For admission, campus visits and other enquiries — reach our office during working hours, or send us a message below."
        photoClass="photo-1"
      />

      {/* CONTACT CARDS — overlapping the hero */}
      <section className="container-page -mt-12 md:-mt-16 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            const inner = (
              <CardContent className="p-6">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${c.accent}`}>
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="mt-5 text-[10px] uppercase tracking-[0.22em] text-ink-500 font-semibold">
                  {c.label}
                </div>
                <div className="mt-2 text-base font-semibold text-ink-900 tracking-tight leading-snug">
                  {c.value}
                </div>
                <div className="mt-1 text-xs text-ink-500">{c.sub}</div>
              </CardContent>
            );
            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <Card className="border-ink-100 hover:border-ink-200 hover:shadow-md transition-all h-full">
                  {inner}
                </Card>
              </a>
            ) : (
              <Card
                key={c.label}
                className="border-ink-100 animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {inner}
              </Card>
            );
          })}
        </div>
      </section>

      {/* FORM + REASONS */}
      <section className="container-page py-20 md:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Reasons — left */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <Badge variant="outline" className="text-brand-700 border-brand-100 bg-brand-50">
              How can we help?
            </Badge>
            <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
              Start a conversation with us.
            </h2>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Whether you&apos;d like to schedule a tour, ask about admissions
              or simply learn more about our school — we&apos;d love to hear
              from you.
            </p>

            <div className="mt-8 space-y-3">
              {reasons.map((r, i) => {
                const Icon = r.icon;
                return (
                  <div
                    key={r.t}
                    className="flex items-start gap-4 rounded-xl border border-ink-100 bg-white p-4 transition-colors hover:border-ink-200 animate-fade-up"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700 shrink-0">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <div className="font-semibold text-ink-900">{r.t}</div>
                      <div className="text-sm text-ink-600 leading-relaxed">{r.d}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:8754039345"
                className="inline-flex items-center gap-2 rounded-full bg-ink-900 text-white font-semibold px-5 py-2.5 text-sm hover:bg-brand-700"
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                87540 39345
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Tirumalaiyanpatti+Manapparai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink-900 hover:border-ink-300"
              >
                <MapPin className="h-4 w-4" strokeWidth={2} />
                Get Directions
              </a>
            </div>
          </div>

          {/* Form — right */}
          <div className="lg:col-span-7">
            <Card className="overflow-hidden border-0 text-white relative">
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600"
              />
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
                  backgroundSize: "22px 22px",
                }}
              />
              <CardContent className="relative p-8 md:p-10">
                {submitted ? (
                  <div className="py-10 text-center animate-fade-up">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-white">
                      <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                      Thank you for reaching out.
                    </h3>
                    <p className="mt-2 text-white/80 max-w-md mx-auto">
                      Our office will get in touch with you shortly. For
                      anything urgent, please call 87540 39345.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-6 [&_label>span]:text-white/80 [&_input]:bg-white/10 [&_input]:border-white/25 [&_input]:text-white [&_input]:placeholder:text-white/50 [&_input:focus]:bg-white/15 [&_input:focus]:border-white [&_input:focus]:ring-white/30 [&_textarea]:bg-white/10 [&_textarea]:border-white/25 [&_textarea]:text-white [&_textarea]:placeholder:text-white/50 [&_textarea:focus]:bg-white/15 [&_textarea:focus]:border-white [&_textarea:focus]:ring-white/30 [&_select]:bg-white/10 [&_select]:border-white/25 [&_select]:text-white [&_select:focus]:bg-white/15 [&_select:focus]:border-white [&_select:focus]:ring-white/30 [&_select_option]:text-ink-900"
                  >
                    <div className="flex items-center justify-between">
                      <Badge className="bg-white/15 text-white backdrop-blur">Enquiry Form</Badge>
                      <span className="text-xs text-white/70">* required</span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                      Send us a message.
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Parent / Guardian Name" name="name" required />
                      <Field label="Mobile Number" name="phone" type="tel" required />
                      <Field label="Email Address" name="email" type="email" />
                      <Field label="Student Name" name="student" />
                      <Select
                        label="Class Seeking Admission"
                        name="class"
                        options={[
                          "LKG", "UKG",
                          "Class I", "Class II", "Class III", "Class IV", "Class V",
                          "Class VI", "Class VII", "Class VIII",
                          "Class IX", "Class X",
                          "Class XI", "Class XII",
                        ]}
                      />
                      <Select
                        label="Preferred Contact Time"
                        name="time"
                        options={[
                          "Morning (8 – 11 AM)",
                          "Mid-day (11 AM – 1 PM)",
                          "Afternoon (1 – 4 PM)",
                          "Any time",
                        ]}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        className="mt-2 w-full rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-colors resize-none"
                        placeholder="Tell us a little about your enquiry…"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/15">
                      <p className="text-xs text-white/70">
                        Or call us directly at{" "}
                        <a className="font-semibold text-white underline-offset-4 hover:underline" href="tel:8754039345">
                          87540 39345
                        </a>
                        .
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-white text-ink-900 font-semibold px-7 py-3 hover:bg-ink-50 transition-colors"
                      >
                        Send Enquiry
                        <Send className="h-4 w-4" strokeWidth={2} />
                      </button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* MAP / LOCATION */}
      <section className="bg-ink-50 border-y border-ink-100">
        <div className="container-page py-20 md:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <Badge variant="outline" className="text-accent-700 border-accent-200 bg-accent-50">
                Find Us
              </Badge>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
                Visit our campus in Manapparai.
              </h2>
              <p className="mt-4 text-ink-600 leading-relaxed">
                We&apos;re located in Tirumalaiyanpatti, easily reached from
                Manapparai and surrounding towns. Walk-ins are welcome — but
                a quick call ahead lets us prepare a proper tour for your family.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-start gap-3 text-ink-700">
                  <MapPin className="h-5 w-5 text-brand-700 mt-0.5 shrink-0" strokeWidth={2} />
                  <div>
                    <div className="font-semibold text-ink-900">Address</div>
                    Chellammal Matric Higher Secondary School,
                    <br /> Tirumalaiyanpatti, Manapparai, Tamil Nadu.
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Tirumalaiyanpatti+Manapparai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-900 text-white font-semibold px-5 py-2.5 text-sm hover:bg-brand-700"
                >
                  Open in Maps
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card className="border-ink-100 overflow-hidden p-0">
                <div className="relative aspect-[16/10]">
                  <iframe
                    title="Chellammal School location"
                    src="https://www.google.com/maps?q=Tirumalaiyanpatti+Manapparai&output=embed"
                    className="absolute inset-0 h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-700">
        {label}
        {required && <span className="text-accent-700"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-2 w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-700">
        {label}
      </span>
      <select
        name={name}
        defaultValue=""
        className="mt-2 w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
