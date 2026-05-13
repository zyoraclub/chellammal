import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  ShieldCheck,
  Users,
  Compass,
  Sparkles,
  HeartHandshake,
  Eye,
  Flag,
  Quote,
  Phone,
  ArrowRight,
  GraduationCap,
  Award,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Chellammal Matric Higher Secondary School — providing quality education in Tirumalaiyanpatti, Manapparai.",
};

const stats = [
  { v: "10+", l: "Years of Trust", icon: Award },
  { v: "1500+", l: "Students", icon: Users },
  { v: "60+", l: "Faculty", icon: GraduationCap },
];

const pillars = [
  { t: "Academic Excellence", d: "A future-ready curriculum supported by structured assessments and continuous mentoring.", icon: BookOpen },
  { t: "Discipline & Values", d: "We cultivate integrity, respect and responsibility in every student.", icon: ShieldCheck },
  { t: "Student-Centered Learning", d: "Lessons designed around how children learn best — actively and joyfully.", icon: Users },
  { t: "Leadership Development", d: "Clubs, events and responsibilities that build real-world confidence.", icon: Compass },
  { t: "Holistic Growth", d: "Sports, arts and culture that nurture creativity, teamwork and well-being.", icon: Sparkles },
  { t: "Community & Belonging", d: "A welcoming environment where every child feels seen and supported.", icon: HeartHandshake },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the School"
        title={<>Educating with vision.<br/> Inspiring with values.</>}
        description="Chellammal Matric Higher Secondary School was established with the vision of providing quality education to students in and around Tirumalaiyanpatti, Manapparai."
        photoClass="photo-4"
      />

      {/* OUR STORY */}
      <section className="container-page py-20 md:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <Badge variant="outline" className="text-brand-700 border-brand-100 bg-brand-50">
              Our Story
            </Badge>
            <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
              A trusted name for families across Manapparai.
            </h2>
            <div className="mt-6 space-y-4 text-ink-600 leading-relaxed">
              <p className="text-lg text-ink-700">
                Born from a simple yet powerful idea — that every child in our
                community deserves a strong educational foundation — Chellammal
                has grown into a trusted name for families across Manapparai
                and the surrounding region.
              </p>
              <p>
                We believe in academic excellence, discipline and moral values,
                student-centered learning, leadership development and holistic
                growth. We provide a safe and supportive environment where
                students learn, grow and achieve.
              </p>
              <p>
                Our structured curriculum, dedicated faculty and modern
                facilities ensure that every student leaves us with knowledge,
                confidence and the character to lead.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <Card key={s.l} className="border-ink-100">
                    <CardContent className="p-5">
                      <Icon className="h-5 w-5 text-brand-700" strokeWidth={1.75} />
                      <div className="mt-3 text-2xl md:text-3xl font-semibold text-ink-900 tracking-tight leading-none">
                        {s.v}
                      </div>
                      <div className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-ink-500 font-semibold">
                        {s.l}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-32 space-y-4">
            <Card className="border-ink-100">
              <CardContent className="p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <Eye className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <Badge variant="brand">Our Vision</Badge>
                </div>
                <p className="mt-5 text-ink-700 leading-relaxed">
                  To nurture confident, responsible and talented students who
                  are ready to face the future with knowledge and integrity.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-ink-900 border-ink-900 text-white">
              <CardContent className="p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-accent-300">
                    <Flag className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <Badge className="bg-accent-500 text-ink-900">Our Mission</Badge>
                </div>
                <p className="mt-5 text-white/85 leading-relaxed">
                  To deliver quality education that balances academic rigour
                  with strong values, discipline and overall personal
                  development.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>

      {/* CORRESPONDENT'S DESK */}
      <section className="bg-ink-50 border-y border-ink-100">
        <div className="container-page py-20 md:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <Card className="overflow-hidden border-ink-100 p-0">
                <div className="relative aspect-[4/5] photo-2">
                  <div aria-hidden className="absolute inset-0 photo-overlay" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <Badge className="bg-white/15 text-white backdrop-blur">Correspondent</Badge>
                    <p className="mt-3 text-xl md:text-2xl font-semibold tracking-tight">
                      Chellammal Matric Hr. Sec. School
                    </p>
                    <p className="mt-1 text-sm text-white/75">
                      Tirumalaiyanpatti, Manapparai
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-7">
              <Badge variant="outline" className="text-accent-700 border-accent-200 bg-white">
                Correspondent&apos;s Desk
              </Badge>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
                A message of welcome, trust and purpose.
              </h2>

              <Card className="mt-8 border-ink-100">
                <CardContent className="p-7 md:p-9">
                  <Quote className="h-9 w-9 text-accent-300" strokeWidth={1} />
                  <div className="mt-4 space-y-4 text-ink-700 leading-relaxed">
                    <p>
                      Every child is unique and full of promise. Our role as
                      educators is to nurture that promise — academically,
                      ethically and emotionally — and prepare each student for
                      a life of confidence and contribution.
                    </p>
                    <p>
                      We are grateful for the trust families place in us. In
                      return, we are committed to a campus where discipline,
                      dedication and care guide every classroom and every
                      interaction.
                    </p>
                    <p>
                      On behalf of our management and faculty, I warmly invite
                      you to visit our campus, meet our team and become part of
                      the Chellammal family.
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-ink-100 flex flex-wrap items-center gap-4 justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 rounded-full bg-brand-gradient text-white inline-flex items-center justify-center font-semibold">
                        C
                      </div>
                      <div className="leading-tight">
                        <div className="font-semibold text-ink-900">The Correspondent</div>
                        <div className="text-sm text-ink-500">Chellammal Matric Hr. Sec. School</div>
                      </div>
                    </div>
                    <a
                      href="tel:8754039345"
                      className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink-900 hover:border-ink-300"
                    >
                      <Phone className="h-4 w-4" strokeWidth={2} />
                      87540 39345
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="container-page py-20 md:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <Badge variant="outline" className="text-brand-700 border-brand-100 bg-brand-50">
            Our Beliefs
          </Badge>
          <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-ink-900 tracking-tight leading-[1.15]">
            The pillars that guide us.
          </h2>
          <p className="mt-4 text-ink-600 leading-relaxed">
            Every decision we make is grounded in a set of beliefs that shape
            who our students become.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            const isAccent = i % 2 === 1;
            return (
              <Card
                key={p.t}
                className="group border-ink-100 transition-all hover:border-ink-200 hover:shadow-sm"
              >
                <CardContent className="p-7">
                  <div className="flex items-start justify-between">
                    <span
                      className={cnBadge(isAccent)}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.3em] text-ink-300">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink-900 tracking-tight">
                    {p.t}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                    {p.d}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-20 md:pb-24">
        <Card className="overflow-hidden border-0 bg-brand-gradient text-white">
          <CardContent className="p-10 md:p-14 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="bg-white/15 text-white backdrop-blur">Admissions Open</Badge>
              <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight">
                Visit our campus.
              </h2>
              <p className="mt-3 text-white/85 max-w-md">
                We&apos;d love to show you around. Schedule a tour and meet our
                team.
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

function cnBadge(isAccent: boolean) {
  return [
    "inline-flex h-11 w-11 items-center justify-center rounded-lg",
    isAccent ? "bg-accent-50 text-accent-700" : "bg-brand-50 text-brand-700",
  ].join(" ");
}
