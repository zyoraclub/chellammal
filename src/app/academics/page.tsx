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
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  BookOpen,
  Sparkles,
  GraduationCap,
  Rocket,
  CalendarCheck,
  ClipboardList,
  FlaskConical,
  PenLine,
  RefreshCw,
  FileText,
  Trophy,
  Music,
  Palette,
  Microscope,
  Globe2,
  ArrowRight,
  Phone,
} from "lucide-react";

const stages = [
  {
    id: "primary",
    label: "Primary",
    range: "Classes I – V",
    icon: BookOpen,
    accent: "bg-brand-50 text-brand-700",
    title: "Joyful early years.",
    d: "Activity-led learning that builds literacy, numeracy and curiosity in a warm, child-centred classroom.",
    highlights: [
      "Phonics & early reading",
      "Concept-based numeracy",
      "Storytelling & art",
      "Play-based discovery",
    ],
    photo: "photo-1",
  },
  {
    id: "middle",
    label: "Middle",
    range: "Classes VI – VIII",
    icon: Sparkles,
    accent: "bg-accent-50 text-accent-700",
    title: "Curious minds at work.",
    d: "Inquiry-based learning that sharpens analytical thinking, creativity and language across subjects.",
    highlights: [
      "Project-based science",
      "Language & literature",
      "Math reasoning",
      "Social studies & values",
    ],
    photo: "photo-2",
  },
  {
    id: "secondary",
    label: "Secondary",
    range: "Classes IX – X",
    icon: GraduationCap,
    accent: "bg-brand-50 text-brand-700",
    title: "Strong board foundations.",
    d: "Rigorous academic preparation aligned with the State Board, supported by mentoring and structured assessments.",
    highlights: [
      "Concept mastery",
      "Regular mock exams",
      "Personal mentoring",
      "Career awareness",
    ],
    photo: "photo-3",
  },
  {
    id: "hsc",
    label: "Higher Secondary",
    range: "Classes XI – XII",
    icon: Rocket,
    accent: "bg-accent-50 text-accent-700",
    title: "Ready for what's next.",
    d: "Stream-based learning that helps students refine career aspirations and step confidently into higher education.",
    highlights: [
      "Science & Commerce streams",
      "Subject specialists",
      "Entrance prep guidance",
      "Career counselling",
    ],
    photo: "photo-4",
  },
];

const planner = [
  { t: "Class Assessments", d: "Continuous in-class assessments throughout each unit.", icon: ClipboardList },
  { t: "Monthly Tests", d: "Topic-wise tests to track concept mastery month by month.", icon: CalendarCheck },
  { t: "Quarterly Examination", d: "Structured term examinations covering taught syllabus.", icon: FileText },
  { t: "Half-Yearly Examination", d: "Mid-year examination measuring progress against goals.", icon: FlaskConical },
  { t: "Revision Tests", d: "Targeted revision cycles before final examinations.", icon: RefreshCw },
  { t: "Annual Examination", d: "Final examination that reflects the year's learning.", icon: PenLine },
];

const cocurricular = [
  { t: "Sports Competitions", icon: Trophy, d: "Athletics, team games and inter-house tournaments." },
  { t: "Cultural Events", icon: Music, d: "Music, dance and theatre celebrating Indian traditions." },
  { t: "Science Fair", icon: Microscope, d: "Hands-on experiments and student-led innovation." },
  { t: "Drawing & Essay", icon: Palette, d: "Creative writing and visual arts competitions." },
  { t: "Awareness Programs", icon: Globe2, d: "Talks on health, environment and social responsibility." },
];

const faqs = [
  {
    q: "What syllabus does the school follow?",
    a: "Chellammal follows the Tamil Nadu State Board syllabus from Primary through Higher Secondary, with structured assessments aligned to board requirements.",
  },
  {
    q: "Which streams are offered in Higher Secondary?",
    a: "Higher Secondary (Classes XI–XII) offers Science and Commerce streams, supported by subject specialists and career-counselling sessions.",
  },
  {
    q: "How is student progress tracked?",
    a: "Through a combination of continuous class assessments, monthly tests, quarterly, half-yearly and annual examinations — with regular parent communication.",
  },
  {
    q: "Is mentoring available outside class hours?",
    a: "Yes. Class teachers and subject mentors offer focused support for students who need additional help, especially in Classes IX–XII.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title={<>Scholarly foundations.<br/> Thoughtful futures.</>}
        description="A balanced year of learning, growth and celebration — designed to keep curiosity at the heart of every classroom."
        photoClass="photo-2"
      />

      {/* STAGES — Tabbed */}
      <section className="container-page py-20 md:py-24">
        <div className="max-w-2xl">
          <Badge variant="outline" className="text-brand-700 border-brand-100 bg-brand-50">
            Curriculum & Stages
          </Badge>
          <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
            A structured journey from early years to higher secondary.
          </h2>
          <p className="mt-4 text-ink-600 leading-relaxed">
            Each stage is designed for how children learn at that age — joyful
            and curious in the early years, focused and ambitious as they grow.
          </p>
        </div>

        <Tabs defaultValue="primary" className="mt-10">
          <div className="flex justify-start overflow-x-auto pb-2 -mx-1 px-1">
            <TabsList>
              {stages.map((s) => (
                <TabsTrigger key={s.id} value={s.id}>
                  {s.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {stages.map((s) => {
            const Icon = s.icon;
            return (
              <TabsContent key={s.id} value={s.id}>
                <Card className="border-ink-100 overflow-hidden p-0">
                  <div className="grid lg:grid-cols-2">
                    <div className={`relative min-h-[280px] lg:min-h-full ${s.photo}`}>
                      <div aria-hidden className="absolute inset-0 photo-overlay" />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                        <Badge className="bg-white/15 text-white backdrop-blur">{s.range}</Badge>
                        <p className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight">
                          {s.label} Stage
                        </p>
                      </div>
                    </div>

                    <CardContent className="p-8 md:p-10">
                      <div className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${s.accent}`}>
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <h3 className="mt-5 text-2xl md:text-3xl font-semibold text-ink-900 tracking-tight">
                        {s.title}
                      </h3>
                      <p className="mt-3 text-ink-600 leading-relaxed">{s.d}</p>

                      <ul className="mt-7 grid sm:grid-cols-2 gap-3">
                        {s.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2.5 rounded-lg border border-ink-100 bg-ink-50/70 px-3.5 py-2.5 text-sm font-medium text-ink-800"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-500 shrink-0" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      </section>

      {/* PLANNER — timeline-style cards */}
      <section className="bg-ink-50 border-y border-ink-100">
        <div className="container-page py-20 md:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Badge variant="outline" className="text-brand-700 border-brand-100 bg-brand-50">
                Academic Planner
              </Badge>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
                A rhythm of learning, all year long.
              </h2>
              <p className="mt-4 text-ink-600 leading-relaxed">
                Continuous assessments and structured examinations keep
                learning steady — and progress visible.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid sm:grid-cols-2 gap-4">
                {planner.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <Card
                      key={p.t}
                      className="group border-ink-100 transition-all hover:border-ink-200 hover:shadow-sm"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                            <Icon className="h-5 w-5" strokeWidth={1.75} />
                          </span>
                          <span className="text-[10px] font-semibold tracking-[0.3em] text-ink-300">
                            STEP {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="mt-5 text-base md:text-lg font-semibold text-ink-900 tracking-tight">
                          {p.t}
                        </h3>
                        <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                          {p.d}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CO-CURRICULAR */}
      <section className="container-page py-20 md:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <Badge variant="outline" className="text-accent-700 border-accent-200 bg-accent-50">
            Beyond Academics
          </Badge>
          <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
            A school full of curiosity, creativity and play.
          </h2>
          <p className="mt-4 text-ink-600 leading-relaxed">
            Co-curricular activities help students develop confidence, teamwork
            and well-rounded interests.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {cocurricular.map((c) => {
            const Icon = c.icon;
            return (
              <Card
                key={c.t}
                className="group border-ink-100 transition-all hover:border-accent-200 hover:shadow-sm"
              >
                <CardContent className="p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-50 text-accent-700 transition-transform group-hover:scale-110">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-ink-900 tracking-tight">
                    {c.t}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                    {c.d}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink-50 border-y border-ink-100">
        <div className="container-page py-20 md:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">
              <Badge variant="outline" className="text-brand-700 border-brand-100 bg-brand-50">
                Quick Answers
              </Badge>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
                Frequently asked questions.
              </h2>
              <p className="mt-4 text-ink-600 leading-relaxed">
                Have more questions? Reach our office during working hours.
              </p>
              <a
                href="tel:8754039345"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink-900 hover:border-ink-300"
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                87540 39345
              </a>
            </div>

            <div className="lg:col-span-8">
              <Accordion defaultValue="0">
                {faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={String(i)}>
                    <AccordionTrigger>{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-20 md:py-24">
        <Card className="overflow-hidden border-0 bg-ink-900 text-white">
          <CardContent className="p-10 md:p-14 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="bg-accent-500 text-ink-900">Admissions Open</Badge>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight">
                Plan a visit. Meet our team.
              </h2>
              <p className="mt-3 text-white/80 max-w-md">
                Academic schedules are shared each term. Reach out to the
                office for current timelines.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white text-ink-900 font-semibold px-7 py-3 hover:bg-ink-50"
              >
                Contact Office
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
