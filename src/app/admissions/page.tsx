"use client";

import * as React from "react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Send,
  Phone,
  MapPin,
  FileText,
  Calendar,
  CreditCard,
  GraduationCap,
  User,
  Users,
  ClipboardList,
  ArrowRight,
} from "lucide-react";

const steps = [
  { icon: ClipboardList, t: "Submit Enquiry", d: "Fill the admission form below or call our office." },
  { icon: Calendar, t: "Schedule a Visit", d: "Tour the campus and meet our teachers." },
  { icon: FileText, t: "Submit Documents", d: "Provide required certificates and ID proofs." },
  { icon: CreditCard, t: "Confirm Admission", d: "Pay admission fees and complete enrollment." },
];

const documents = [
  "Transfer Certificate (TC) from previous school",
  "Birth Certificate (original + photocopy)",
  "Previous year mark sheet / report card",
  "Aadhaar card (student & parents)",
  "Community Certificate (if applicable)",
  "Recent passport-size photographs (4 nos.)",
];

const classes = [
  "LKG", "UKG",
  "Class I", "Class II", "Class III", "Class IV", "Class V",
  "Class VI", "Class VII", "Class VIII",
  "Class IX", "Class X",
  "Class XI – Science", "Class XI – Commerce",
  "Class XII – Science", "Class XII – Commerce",
];

export default function AdmissionsPage() {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <>
      <PageHero
        eyebrow="Admissions Open · 2026 – 27"
        title={<>Begin your child&apos;s<br/> Chellammal journey.</>}
        description="Admissions are now open for the academic year 2026 – 27. Submit the form below and our office will get in touch with the next steps."
        photoClass="photo-4"
      />

      {/* PROCESS */}
      <section className="container-page -mt-12 md:-mt-16 relative z-10">
        <Card className="border-ink-100 shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.t}
                    className="relative animate-fade-up"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="text-[10px] font-semibold tracking-[0.3em] text-ink-400">
                        STEP {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-ink-900 tracking-tight">
                      {s.t}
                    </h3>
                    <p className="mt-1 text-sm text-ink-600 leading-relaxed">
                      {s.d}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* FORM + SIDEBAR */}
      <section className="container-page py-20 md:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Form */}
          <div className="lg:col-span-8 order-2 lg:order-1">
            <Card className="border-ink-100">
              <CardContent className="p-8 md:p-10">
                {submitted ? (
                  <div className="py-12 text-center animate-fade-up">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent-50 text-accent-700">
                      <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold text-ink-900 tracking-tight">
                      Admission enquiry received.
                    </h3>
                    <p className="mt-2 text-ink-600 max-w-md mx-auto">
                      Thank you. Our admissions office will contact you within
                      1–2 working days. For anything urgent, please call
                      87540 39345.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink-200 px-5 py-2.5 text-sm font-semibold text-ink-900 hover:border-ink-300"
                    >
                      Submit another form
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-8"
                  >
                    <div className="flex items-center justify-between">
                      <Badge className="bg-ink-900 text-white">Admission Form · 2026 – 27</Badge>
                      <span className="text-xs text-ink-500">* required</span>
                    </div>

                    {/* Student details */}
                    <fieldset>
                      <legend className="flex items-center gap-2 text-sm font-semibold text-ink-900">
                        <User className="h-4 w-4 text-brand-700" strokeWidth={2} />
                        Student Details
                      </legend>
                      <div className="mt-5 grid sm:grid-cols-2 gap-5">
                        <Field label="Student Full Name" name="studentName" required />
                        <Field label="Date of Birth" name="dob" type="date" required />
                        <Select
                          label="Gender"
                          name="gender"
                          required
                          options={["Male", "Female", "Other"]}
                        />
                        <Select
                          label="Class Seeking Admission"
                          name="class"
                          required
                          options={classes}
                        />
                        <Field label="Previous School (if any)" name="prevSchool" />
                        <Field label="Last Class Studied" name="prevClass" />
                      </div>
                    </fieldset>

                    {/* Parent details */}
                    <fieldset>
                      <legend className="flex items-center gap-2 text-sm font-semibold text-ink-900">
                        <Users className="h-4 w-4 text-brand-700" strokeWidth={2} />
                        Parent / Guardian Details
                      </legend>
                      <div className="mt-5 grid sm:grid-cols-2 gap-5">
                        <Field label="Father's Name" name="fatherName" required />
                        <Field label="Father's Occupation" name="fatherJob" />
                        <Field label="Mother's Name" name="motherName" required />
                        <Field label="Mother's Occupation" name="motherJob" />
                        <Field label="Primary Mobile" name="phone" type="tel" required />
                        <Field label="Email Address" name="email" type="email" />
                        <div className="sm:col-span-2">
                          <Textarea label="Residential Address" name="address" required />
                        </div>
                      </div>
                    </fieldset>

                    {/* Other */}
                    <fieldset>
                      <legend className="flex items-center gap-2 text-sm font-semibold text-ink-900">
                        <GraduationCap className="h-4 w-4 text-brand-700" strokeWidth={2} />
                        Other Information
                      </legend>
                      <div className="mt-5 grid sm:grid-cols-2 gap-5">
                        <Select
                          label="School Transport Required?"
                          name="transport"
                          options={["Yes", "No"]}
                        />
                        <Select
                          label="How did you hear about us?"
                          name="source"
                          options={["Family / Friend", "Walk-in", "Website", "Social Media", "Other"]}
                        />
                        <div className="sm:col-span-2">
                          <Textarea
                            label="Any additional notes (optional)"
                            name="notes"
                          />
                        </div>
                      </div>
                    </fieldset>

                    <label className="flex items-start gap-3 text-sm text-ink-700">
                      <input
                        type="checkbox"
                        required
                        className="mt-1 h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
                      />
                      <span>
                        I confirm that the information provided is true and
                        agree to be contacted by Chellammal Matric Hr. Sec.
                        School regarding this admission enquiry.
                      </span>
                    </label>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-ink-100">
                      <p className="text-xs text-ink-500">
                        Or call our admissions office at{" "}
                        <a className="font-semibold text-brand-700" href="tel:8754039345">
                          87540 39345
                        </a>
                        .
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-ink-900 text-white font-semibold px-7 py-3 hover:bg-brand-700 transition-colors"
                      >
                        Submit Admission Form
                        <Send className="h-4 w-4" strokeWidth={2} />
                      </button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 order-1 lg:order-2 space-y-4 lg:sticky lg:top-32 self-start">
            <Card className="border-ink-100">
              <CardContent className="p-6">
                <Badge variant="brand">Documents Required</Badge>
                <h3 className="mt-4 text-lg font-semibold text-ink-900 tracking-tight">
                  What to bring at admission
                </h3>
                <ul className="mt-5 space-y-3">
                  {documents.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-ink-700">
                      <CheckCircle2 className="h-4 w-4 text-accent-600 mt-0.5 shrink-0" strokeWidth={2} />
                      {d}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-ink-900 bg-ink-900 text-white">
              <CardContent className="p-6">
                <Badge className="bg-accent-500 text-ink-900">Need Help?</Badge>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  Talk to our admissions office
                </h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  We&apos;re happy to walk you through the process and answer
                  any questions.
                </p>
                <div className="mt-5 space-y-3">
                  <a
                    href="tel:8754039345"
                    className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 hover:bg-white/15 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-accent-300" strokeWidth={2} />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.22em] text-white/60 font-semibold">Call</div>
                      <div className="font-semibold">87540 39345</div>
                    </div>
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Tirumalaiyanpatti+Manapparai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 hover:bg-white/15 transition-colors"
                  >
                    <MapPin className="h-4 w-4 text-accent-300" strokeWidth={2} />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.22em] text-white/60 font-semibold">Visit</div>
                      <div className="font-semibold">Tirumalaiyanpatti, Manapparai</div>
                    </div>
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="border-ink-100">
              <CardContent className="p-6">
                <Badge variant="accent">Important Dates</Badge>
                <h3 className="mt-4 text-lg font-semibold text-ink-900 tracking-tight">
                  Academic Year 2026 – 27
                </h3>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-3 border-b border-ink-100 pb-3">
                    <dt className="text-ink-600">Admissions Open</dt>
                    <dd className="font-semibold text-ink-900">Now</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-b border-ink-100 pb-3">
                    <dt className="text-ink-600">Office Hours</dt>
                    <dd className="font-semibold text-ink-900">Mon – Sat</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink-600">Timings</dt>
                    <dd className="font-semibold text-ink-900">8:30 AM – 4:30 PM</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="container-page pb-20 md:pb-24">
        <Card className="overflow-hidden border-0 bg-brand-gradient text-white">
          <CardContent className="p-10 md:p-14 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="bg-white/15 text-white backdrop-blur">Visit Campus</Badge>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight">
                See the school before you decide.
              </h2>
              <p className="mt-3 text-white/85 max-w-md">
                A guided campus tour is the best way to experience Chellammal.
                We&apos;d love to host your family.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white text-ink-900 font-semibold px-7 py-3 hover:bg-ink-50"
              >
                Schedule a Visit
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>
              <a
                href="tel:8754039345"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 font-semibold px-7 py-3 hover:bg-white/10"
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                87540 39345
              </a>
            </div>
          </CardContent>
        </Card>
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

function Textarea({
  label,
  name,
  required,
}: {
  label: string;
  name: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-700">
        {label}
        {required && <span className="text-accent-700"> *</span>}
      </span>
      <textarea
        name={name}
        required={required}
        rows={3}
        className="mt-2 w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-colors resize-none"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-700">
        {label}
        {required && <span className="text-accent-700"> *</span>}
      </span>
      <select
        name={name}
        defaultValue=""
        required={required}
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
