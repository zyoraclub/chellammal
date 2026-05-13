"use client";

import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  Monitor,
  FlaskConical,
  Laptop,
  BookOpen,
  Trophy,
  ShieldCheck,
  Droplets,
  Bus,
  Users,
  ArrowRight,
  Phone,
  CheckCircle2,
  Sparkles,
  HeartHandshake,
  Music,
} from "lucide-react";

const facilities = [
  { t: "Smart Classrooms", d: "Digitally enabled classrooms with interactive boards and curated learning content for every subject.", icon: Monitor, photo: "photo-1", group: "learning" },
  { t: "Science Laboratories", d: "Well-equipped Physics, Chemistry and Biology labs for hands-on experimentation and discovery.", icon: FlaskConical, photo: "photo-2", group: "learning" },
  { t: "Computer Lab", d: "Modern systems with up-to-date software and high-speed internet for IT and computer science.", icon: Laptop, photo: "photo-3", group: "learning" },
  { t: "Library", d: "A growing library of academic, reference and recreational books — a quiet space for readers of every age.", icon: BookOpen, photo: "photo-4", group: "learning" },
  { t: "Sports & Playground", d: "Spacious play areas for athletics, team sports and physical fitness activities.", icon: Trophy, photo: "photo-5", group: "wellness" },
  { t: "CCTV Surveillance", d: "Full-campus CCTV monitoring for student safety and security throughout the day.", icon: ShieldCheck, photo: "photo-6", group: "safety" },
  { t: "Drinking Water", d: "Purified RO drinking water is available across the campus for students and staff.", icon: Droplets, photo: "photo-2", group: "wellness" },
  { t: "School Transport", d: "Safe, reliable transport service covering routes around Manapparai and nearby villages.", icon: Bus, photo: "photo-1", group: "safety" },
  { t: "Experienced Faculty", d: "Qualified, caring teachers committed to bringing out the best in every child.", icon: Users, photo: "photo-3", group: "learning" },
];

const groups = [
  { id: "all", label: "All Facilities" },
  { id: "learning", label: "Learning" },
  { id: "wellness", label: "Wellness" },
  { id: "safety", label: "Safety" },
];

const lifeHighlights = [
  {
    icon: Sparkles,
    t: "Curious Classrooms",
    d: "Every classroom is designed for active learning — questions, discussions and projects make ideas come alive.",
  },
  {
    icon: HeartHandshake,
    t: "Caring Community",
    d: "Students, parents and teachers come together as one — celebrating progress and supporting growth.",
  },
  {
    icon: Music,
    t: "Festivals & Culture",
    d: "From Pongal to Independence Day, our calendar is filled with celebration, music and tradition.",
  },
];

const stats = [
  { v: "9", l: "Facilities" },
  { v: "100%", l: "CCTV Coverage" },
  { v: "60+", l: "Faculty" },
  { v: "RO", l: "Drinking Water" },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Life"
        title={<>A campus built<br/> for curious minds.</>}
        description="Every part of our campus is built to help children learn, explore and grow with confidence."
        photoClass="photo-3"
      />

      {/* QUICK STATS STRIP */}
      <section className="container-page -mt-12 md:-mt-16 relative z-10">
        <Card className="border-ink-100 shadow-sm">
          <CardContent className="p-2 md:p-3">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-ink-100">
              {stats.map((s, i) => (
                <div
                  key={s.l}
                  className="px-5 py-5 md:py-6 text-center animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="text-2xl md:text-3xl font-semibold text-ink-900 tracking-tight leading-none">
                    {s.v}
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.22em] text-ink-500 font-semibold">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* INTRO + LIFE HIGHLIGHTS */}
      <section className="container-page py-20 md:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Badge variant="outline" className="text-brand-700 border-brand-100 bg-brand-50">
              Life at Chellammal
            </Badge>
            <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
              More than a school — a place to belong.
            </h2>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Beyond classrooms, our students live a full school life: friends,
              sports, festivals, art and the warm rhythm of a community campus
              that feels like home.
            </p>

            <div className="mt-8">
              <a
                href="tel:8754039345"
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink-900 hover:border-ink-300"
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                Schedule a Campus Visit
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {lifeHighlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <Card
                  key={h.t}
                  className="border-ink-100 group hover:border-ink-200 hover:shadow-sm transition-all animate-fade-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-transform group-hover:scale-110">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-5 text-base font-semibold text-ink-900 tracking-tight">
                      {h.t}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                      {h.d}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* FACILITIES — Tabbed gallery */}
      <section className="bg-ink-50 border-y border-ink-100">
        <div className="container-page py-20 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <Badge variant="outline" className="text-brand-700 border-brand-100 bg-brand-50">
                Our Facilities
              </Badge>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
                A campus that supports every kind of learner.
              </h2>
            </div>
          </div>

          <Tabs defaultValue="all" className="mt-8">
            <div className="overflow-x-auto pb-2 -mx-1 px-1">
              <TabsList>
                {groups.map((g) => (
                  <TabsTrigger key={g.id} value={g.id}>
                    {g.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {groups.map((g) => {
              const items =
                g.id === "all"
                  ? facilities
                  : facilities.filter((f) => f.group === g.id);
              return (
                <TabsContent key={g.id} value={g.id}>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((f, i) => {
                      const Icon = f.icon;
                      return (
                        <Card
                          key={f.t}
                          className="group border-ink-100 overflow-hidden p-0 transition-all hover:shadow-md hover:border-ink-200 animate-fade-up"
                          style={{ animationDelay: `${i * 60}ms` }}
                        >
                          <div className="relative aspect-[4/3] overflow-hidden">
                            <div className={`absolute inset-0 ${f.photo} transition-transform duration-700 group-hover:scale-105`} />
                            <div aria-hidden className="absolute inset-0 photo-overlay" />
                            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                            <div className="absolute top-4 left-4">
                              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-ink-900 shadow-sm backdrop-blur">
                                <Icon className="h-5 w-5" strokeWidth={1.75} />
                              </span>
                            </div>
                            <div className="absolute inset-x-0 bottom-0 p-5">
                              <h3 className="text-lg font-semibold text-white tracking-tight">
                                {f.t}
                              </h3>
                            </div>
                          </div>
                          <CardContent className="p-5">
                            <p className="text-sm text-ink-600 leading-relaxed">{f.d}</p>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>

      {/* SAFETY & CARE */}
      <section className="container-page py-20 md:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <Badge variant="outline" className="text-accent-700 border-accent-200 bg-accent-50">
              Safety & Care
            </Badge>
            <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
              A safe campus you can trust every day.
            </h2>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Safety is the foundation of everything we do. From transport to
              classrooms, every detail is designed with care.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "Full-campus CCTV surveillance",
                "Safe school transport with route monitoring",
                "Trained staff and visitor protocols",
                "Purified RO drinking water across campus",
                "Regular health & hygiene awareness",
              ].map((point, i) => (
                <li
                  key={point}
                  className="flex items-start gap-3 animate-fade-up"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <CheckCircle2 className="h-5 w-5 text-accent-600 mt-0.5 shrink-0" strokeWidth={2} />
                  <span className="text-ink-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <Card className="border-ink-100 overflow-hidden p-0">
              <div className="relative aspect-[4/3] photo-6">
                <div aria-hidden className="absolute inset-0 photo-overlay" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <Badge className="bg-white/15 text-white backdrop-blur">Campus Safety</Badge>
                  <p className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight">
                    Every child looked after, every day.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-20 md:pb-24">
        <Card className="overflow-hidden border-0 bg-brand-gradient text-white">
          <CardContent className="p-10 md:p-14 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="bg-white/15 text-white backdrop-blur">Admissions Open</Badge>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight">
                See the campus in person.
              </h2>
              <p className="mt-3 text-white/85 max-w-md">
                Walk our halls, meet our teachers and experience the warmth of
                Chellammal first-hand.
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
