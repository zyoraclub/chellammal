import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Memorable moments from annual day, sports day, cultural programs, science exhibitions and more at Chellammal Matric Hr. Sec. School.",
};

const albums = [
  { t: "Annual Day Celebrations", photo: "photo-1" },
  { t: "Sports Day", photo: "photo-2" },
  { t: "Cultural Programs", photo: "photo-3" },
  { t: "Educational Tours", photo: "photo-4" },
  { t: "Science Exhibitions", photo: "photo-5" },
  { t: "Independence & Republic Day", photo: "photo-6" },
  { t: "School Activities", photo: "photo-2" },
  { t: "Student Achievements", photo: "photo-3" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>Snapshots of life<br/> at Chellammal.</>}
        description="A glimpse into the celebrations, achievements and everyday moments that make our school come alive."
        photoClass="photo-5"
      />

      <section className="container-page py-20 md:py-28">
        <SectionHeader
          eyebrow="Moments & Milestones"
          title={<>Memories that define us.</>}
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {albums.map((a) => (
            <div key={a.t} className="group relative aspect-[4/5] overflow-hidden rounded-sm">
              <div className={`absolute inset-0 ${a.photo} transition-transform duration-700 group-hover:scale-105`} />
              <div aria-hidden className="absolute inset-0 photo-overlay" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-lg font-display font-semibold text-white leading-snug">{a.t}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/70">Photos coming soon</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-sm text-ink-500 text-center">
          Photos from school events and activities will be added here regularly.
        </p>
      </section>
    </>
  );
}