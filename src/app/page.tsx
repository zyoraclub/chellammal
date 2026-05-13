import Link from "next/link";
import { HeroVideo } from "@/components/HeroVideo";
import { SectionHeader } from "@/components/SectionHeader";
import { AdmissionPopup } from "@/components/AdmissionPopup";
import { Card, CardContent } from "@/components/ui/card";
import {
  Award,
  Users,
  GraduationCap,
  Trophy,
  ShieldCheck,
  Sparkles,
  Scale,
  HeartHandshake,
  Target,
  Leaf,
} from "lucide-react";

const stats = [
  { value: "10+", label: "Years of Trust", icon: Award, accent: "bg-brand-50 text-brand-700" },
  { value: "1500+", label: "Students", icon: Users, accent: "bg-accent-50 text-accent-700" },
  { value: "60+", label: "Faculty", icon: GraduationCap, accent: "bg-brand-50 text-brand-700" },
  { value: "100%", label: "Board Results", icon: Trophy, accent: "bg-accent-50 text-accent-700" },
];

const values = [
  {
    t: "Integrity",
    d: "We hold honesty and responsibility above all else.",
    icon: ShieldCheck,
    grad: "from-sky-500 via-blue-600 to-indigo-700",
    ring: "ring-sky-200",
    glow: "bg-sky-300/30",
  },
  {
    t: "Self-Belief",
    d: "Confidence built through encouragement and effort.",
    icon: Sparkles,
    grad: "from-amber-400 via-orange-500 to-rose-500",
    ring: "ring-amber-200",
    glow: "bg-amber-300/30",
  },
  {
    t: "Equal Opportunity",
    d: "A fair platform for every learner to thrive.",
    icon: Scale,
    grad: "from-emerald-400 via-teal-500 to-cyan-600",
    ring: "ring-emerald-200",
    glow: "bg-emerald-300/30",
  },
  {
    t: "Diversity & Inclusion",
    d: "A respectful, welcoming community for all.",
    icon: HeartHandshake,
    grad: "from-pink-500 via-fuchsia-500 to-purple-600",
    ring: "ring-pink-200",
    glow: "bg-pink-300/30",
  },
  {
    t: "Discipline",
    d: "Habits of focus, punctuality and perseverance.",
    icon: Target,
    grad: "from-violet-500 via-indigo-600 to-blue-700",
    ring: "ring-violet-200",
    glow: "bg-violet-300/30",
  },
  {
    t: "Stewardship",
    d: "Care for self, society and the environment.",
    icon: Leaf,
    grad: "from-lime-400 via-green-500 to-emerald-600",
    ring: "ring-lime-200",
    glow: "bg-lime-300/30",
  },
];

const stages = [
  {
    t: "Primary Stage",
    range: "Classes I – V",
    d: "Joyful, activity-led learning that builds literacy, numeracy and curiosity in a warm, child-centred classroom.",
    photo: "photo-1",
  },
  {
    t: "Middle Stage",
    range: "Classes VI – VIII",
    d: "Inquiry-based learning that sharpens analytical thinking, creativity and language across subjects.",
    photo: "photo-2",
  },
  {
    t: "Secondary Stage",
    range: "Classes IX – X",
    d: "Rigorous academic preparation aligned with State Board, supported by mentoring and structured assessments.",
    photo: "photo-3",
  },
  {
    t: "Higher Secondary",
    range: "Classes XI – XII",
    d: "Stream-based learning that helps students refine career aspirations and step confidently into higher education.",
    photo: "photo-4",
  },
];

const facilities = [
  { t: "Smart Classrooms", d: "Interactive boards and digital content support every subject.", photo: "photo-1" },
  { t: "Science Laboratories", d: "Well-equipped Physics, Chemistry and Biology labs.", photo: "photo-2" },
  { t: "Computer Lab", d: "Modern systems and connectivity for IT and computer science.", photo: "photo-3" },
  { t: "Library", d: "A growing collection of books and reference materials.", photo: "photo-4" },
  { t: "Sports & Playground", d: "Spacious grounds for athletics, games and fitness.", photo: "photo-5" },
  { t: "Safe Transport", d: "Reliable transport and full-campus CCTV surveillance.", photo: "photo-6" },
];

const initiatives = [
  { t: "Annual Day", d: "A celebration of student talent across music, dance and theatre.", photo: "photo-2" },
  { t: "Sports Day", d: "Athletics, team games and inter-house competitions.", photo: "photo-1" },
  { t: "Science Exhibition", d: "Hands-on projects, experiments and innovation showcases.", photo: "photo-3" },
  { t: "Cultural Programs", d: "Festivals and performances rooted in Indian traditions.", photo: "photo-4" },
];

export default function Home() {
  return (
    <>
      <AdmissionPopup />
      {/* HERO */}
      <section className="relative w-full h-[calc(100svh-112px)] min-h-[560px] overflow-hidden bg-black">
        <HeroVideo videoId="2wnGO93EmYI" />
      </section>

      {/* INTRO */}
      <section className="relative container-page py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="About the School"
              title={<>Rooted in Indian values.<br/> Guided by a global outlook.</>}
              description="Chellammal Matric Higher Secondary School, Tirumalaiyanpatti is a trusted institution in Manapparai — combining strong academic systems, modern infrastructure and a culture of continuous improvement to empower every learner to grow with purpose."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="inline-flex items-center justify-center rounded-full bg-ink-900 text-white font-semibold px-6 py-3 hover:bg-brand-700">
                About the School
              </Link>
              <Link href="/academics" className="inline-flex items-center justify-center rounded-full border border-ink-300 text-ink-900 font-semibold px-6 py-3 hover:bg-ink-50">
                Academic Planner
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.label} className="hover-lift transition-shadow hover:shadow-md">
                  <CardContent className="p-7">
                    <div className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${s.accent}`}>
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <div className="mt-5 text-4xl md:text-5xl font-display font-semibold text-ink-900 leading-none">
                      {s.value}
                    </div>
                    <div className="mt-2 text-[11px] uppercase tracking-[0.22em] text-ink-500 font-semibold">
                      {s.label}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="relative bg-ink-50 border-y border-ink-100 overflow-hidden">
        <div aria-hidden className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #101820 1px, transparent 0)", backgroundSize: "24px 24px" }} />
        <div className="relative container-page py-20 md:py-28">
          <SectionHeader
            align="center"
            eyebrow="Our Philosophy"
            title={<>Rooted in Ethics.<br/> Rising with Purpose.</>}
            description="Our philosophy shapes not just what we teach but how we teach — creating an environment where knowledge, character and curiosity grow together."
          />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.t}
                  className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${v.grad} text-white shadow-lg shadow-ink-900/10 hover-lift transition-all duration-500 hover:shadow-2xl hover:shadow-ink-900/20`}
                >
                  {/* decorative glows */}
                  <div aria-hidden className={`absolute -top-16 -right-16 h-40 w-40 rounded-full blur-3xl ${v.glow}`} />
                  <div aria-hidden className="absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-white/10 blur-3xl" />
                  <div aria-hidden className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "18px 18px" }} />

                  <div className="relative p-7">
                    <div className="flex items-start justify-between">
                      <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur ring-1 ring-inset ring-white/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                        <Icon className="h-6 w-6 text-white drop-shadow" strokeWidth={2} />
                      </div>
                      <span className="text-[11px] font-semibold tracking-[0.3em] text-white/70">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl font-display font-semibold text-white drop-shadow-sm">
                      {v.t}
                    </h3>
                    <p className="mt-2 text-white/85 leading-relaxed">{v.d}</p>

                    <div className="mt-6 h-px w-12 bg-white/40 group-hover:w-24 transition-all duration-500" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STAGES */}
      <section className="container-page py-20 md:py-28">
        <SectionHeader
          eyebrow="Curriculum & Stages"
          title={<>Scholarly Foundations.<br/> Thoughtful Futures.</>}
          description="A structured journey from joyful early years to confident higher secondary — designed to bring out the best in every learner."
        />

        <div className="mt-14 grid md:grid-cols-2 gap-8">
          {stages.map((s) => (
            <article key={s.t} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <div className={`absolute inset-0 ${s.photo} transition-transform duration-700 group-hover:scale-105`} />
                <div aria-hidden className="absolute inset-0 photo-overlay" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-accent-300 font-semibold">{s.range}</p>
                  <h3 className="mt-2 text-3xl md:text-4xl font-display font-semibold text-white">{s.t}</h3>
                </div>
              </div>
              <p className="mt-5 text-ink-600 leading-relaxed max-w-xl">{s.d}</p>
              <Link href="/academics" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
                View curriculum
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* FACILITIES */}
      <section className="bg-ink-900 text-white">
        <div className="container-page py-20 md:py-28">
          <SectionHeader
            align="center"
            eyebrow="Campus & Facilities"
            title={<span className="text-white">Designed for Exploration.<br/> Built for Growth.</span>}
            description={<span className="text-white/75">Every facility on our campus is purposefully designed to enable growth, comfort and all-round development.</span>}
          />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {facilities.map((f) => (
              <div key={f.t} className="group relative overflow-hidden rounded-sm aspect-[4/5]">
                <div className={`absolute inset-0 ${f.photo} transition-transform duration-700 group-hover:scale-105`} />
                <div aria-hidden className="absolute inset-0 photo-overlay" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-2xl font-display font-semibold">{f.t}</h3>
                  <p className="mt-2 text-sm text-white/85 leading-relaxed">{f.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/facilities" className="inline-flex items-center justify-center rounded-full bg-white text-ink-900 font-semibold px-7 py-3 hover:bg-accent-100">
              Explore all facilities
            </Link>
          </div>
        </div>
      </section>

      {/* INITIATIVES */}
      <section className="container-page py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader
            eyebrow="Initiatives & Events"
            title={<>Traditions that celebrate identity,<br/> and cultivate belonging.</>}
          />
          <Link href="/gallery" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
            View Gallery
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </Link>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {initiatives.map((e) => (
            <div key={e.t} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <div className={`absolute inset-0 ${e.photo} transition-transform duration-700 group-hover:scale-105`} />
                <div aria-hidden className="absolute inset-0 photo-overlay" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
                <h3 className="absolute inset-x-0 bottom-0 p-5 text-xl font-display font-semibold text-white">{e.t}</h3>
              </div>
              <p className="mt-3 text-sm text-ink-600 leading-relaxed">{e.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MESSAGE FROM MANAGEMENT */}
      <section className="bg-ink-50 border-y border-ink-100">
        <div className="container-page py-20 md:py-28 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="A Message from the Management"
              title={<>Education that builds character,<br/> confidence and capability.</>}
              description="Chellammal Matric Higher Secondary School was established with the vision of providing quality education to students in and around Tirumalaiyanpatti, Manapparai. We provide a safe, supportive environment where students can learn, grow and achieve success — preparing them not just for exams, but for life."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="inline-flex items-center justify-center rounded-full bg-ink-900 text-white font-semibold px-6 py-3 hover:bg-brand-700">
                About Our School
              </Link>
              <Link href="/committees" className="inline-flex items-center justify-center rounded-full border border-ink-300 text-ink-900 font-semibold px-6 py-3 hover:bg-white">
                Our Committees
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-ink-100 p-8">
              <p className="section-eyebrow text-brand-700"><span className="eyebrow-rule"/>Our Pillars</p>
              <ul className="mt-5 space-y-3">
                {[
                  "Academic Excellence",
                  "Discipline and Moral Values",
                  "Student-Centered Learning",
                  "Leadership Development",
                  "Holistic Growth",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-3 border-b border-ink-100 last:border-0 pb-3 last:pb-0">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-white">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                    </span>
                    <span className="text-ink-800 font-medium">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENTS / CTA */}
      <section className="container-page py-20 md:py-28">
        <div className="relative overflow-hidden bg-brand-gradient text-white">
          <div aria-hidden className="absolute inset-0 photo-overlay" />
          <div className="relative grid md:grid-cols-2 gap-10 items-center p-10 md:p-16">
            <div>
              <p className="section-eyebrow text-accent-300">
                <span className="eyebrow-rule bg-accent-400" /> Announcements
              </p>
              <h2 className="mt-4 text-3xl md:text-5xl font-display font-semibold leading-[1.1] text-balance">
                Admissions Open 2026 – 27
              </h2>
              <p className="mt-5 text-white/85 max-w-xl leading-relaxed">
                Enrol your child at Chellammal for joyful learning, creativity,
                values and confidence. For admission and other enquiries,
                please contact the school office during working hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a href="tel:8754039345" className="inline-flex items-center justify-center rounded-full bg-white text-ink-900 font-semibold px-7 py-3">
                Call 87540 39345
              </a>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/40 font-semibold px-7 py-3 hover:bg-white/10">
                Enquire Online
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
