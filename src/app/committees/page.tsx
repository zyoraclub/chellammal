import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Association & Committees",
  description:
    "School Management Committee, Parent-Teacher Association, Discipline and Academic Committees at Chellammal Matric Hr. Sec. School.",
};

const committees = [
  {
    t: "School Management Committee",
    d: "Provides strategic direction and oversight for the institution.",
    members: ["Correspondent", "Principal", "Senior Teachers", "Parent Representatives"],
  },
  {
    t: "Parent-Teacher Association",
    d: "Fosters effective communication between parents and teachers for student progress.",
    members: ["Parent Members", "Class Teachers", "Principal Coordinator"],
  },
  {
    t: "Discipline Committee",
    d: "Ensures proper discipline, safety and overall well-being of students on campus.",
    members: ["Senior Faculty", "Class Mentors", "Student Counsellor"],
  },
  {
    t: "Academic Committee",
    d: "Monitors academic planning, examinations and educational activities.",
    members: ["Principal", "Subject Heads", "Senior Teachers"],
  },
];

export default function CommitteesPage() {
  return (
    <>
      <PageHero
        eyebrow="Association & Committees"
        title={<>Working together for<br/> student development.</>}
        description="Our committees bring together management, faculty and parents to guide the school's growth and the well-being of every student."
        photoClass="photo-6"
      />

      <section className="container-page py-20 md:py-28">
        <SectionHeader
          eyebrow="Our Committees"
          title={<>Shared responsibility.<br/> Shared progress.</>}
        />
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {committees.map((c, i) => (
            <div key={c.t} className="bg-white border border-ink-100 p-8 hover-lift relative">
              <div className="text-[11px] font-semibold tracking-[0.3em] text-accent-700">0{i + 1}</div>
              <h3 className="mt-3 text-2xl md:text-3xl font-display font-semibold text-ink-900">{c.t}</h3>
              <p className="mt-3 text-ink-600 leading-relaxed">{c.d}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {c.members.map((m) => (
                  <li key={m} className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700 bg-ink-50 border border-ink-100 px-3 py-1.5">
                    {m}
                  </li>
                ))}
              </ul>
              <div className="absolute top-0 left-0 h-1 w-16 bg-accent-500" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}