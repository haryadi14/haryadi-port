"use client";

import { useRef } from "react";
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { activities, certificates } from "@/data/portfolioData";
import { BentoCard } from "./BentoCard";

export function CertificatesSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollActivities = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const distance = direction === "left" ? -340 : 340;
    carouselRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <>
      {/* Certificates Section */}
      <section id="certificates" className="scroll-mt-24 mt-20">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
              Credentials
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
              Certificates &amp; Licenses
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#27272A] bg-[#121215] px-3 py-1 font-mono text-xs text-[#A1A1AA]">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            {certificates.length} Verified Records
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, idx) => (
            <BentoCard
              key={cert.id}
              accent={idx % 2 === 0 ? "emerald" : "blue"}
              delay={Math.min(idx * 0.04, 0.24)}
              innerClassName="flex h-full flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#27272A] bg-[#0b0b0e]">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121215]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#09090B]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#FAFAFA] backdrop-blur-sm">
                  <Calendar className="h-3 w-3 text-blue-400" />
                  {cert.date}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-start gap-2">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[#FAFAFA]">
                      {cert.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-6 text-xs text-[#A1A1AA]">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#27272A] pt-3">
                  <span className="truncate font-mono text-[10px] text-[#A1A1AA]">
                    {cert.idCredential ? `ID: ${cert.idCredential}` : cert.date}
                  </span>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#27272A] bg-[#18181c] px-2.5 py-1.5 text-[11px] font-medium text-[#FAFAFA] transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300"
                  >
                    <span>Open</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
      </section>

      {/* Activities Horizontal Scroll Gallery */}
      <section id="activities" className="scroll-mt-24 mt-20">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Beyond Code
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
              Activities &amp; Milestones
            </h2>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollActivities("left")}
              aria-label="Scroll activities left"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#27272A] bg-[#121215] text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-[#FAFAFA]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollActivities("right")}
              aria-label="Scroll activities right"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#27272A] bg-[#121215] text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-[#FAFAFA]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0"
        >
          {activities.map((item, idx) => (
            <div
              key={item.id}
              className="w-[82%] shrink-0 snap-start sm:w-[320px] md:w-[340px]"
            >
              <BentoCard
                accent={idx % 2 === 0 ? "blue" : "emerald"}
                tilt={false}
                delay={Math.min(idx * 0.05, 0.25)}
                innerClassName="flex h-full flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#27272A] bg-[#0b0b0e]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#121215]/75 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/10 bg-[#09090B]/85 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300 backdrop-blur-sm">
                    {item.date}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-sm font-bold text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {item.desc}
                  </p>
                </div>
              </BentoCard>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
