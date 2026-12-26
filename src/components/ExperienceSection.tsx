"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  GraduationCap,
  MapPin,
  Users,
  X,
} from "lucide-react";
import {
  aboutMe,
  experiences,
  leadership,
  profileData,
  publications,
} from "@/data/portfolioData";
import { BentoCard } from "./BentoCard";

export function ExperienceSection() {
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  useEffect(() => {
    if (!previewImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewImage]);

  return (
    <section id="experience" className="scroll-mt-24 mt-20">
      <div className="mb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Career &amp; Background
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
          Experience &amp; Education
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left (2 cols): Experience Timeline */}
        <BentoCard
          tilt={false}
          accent="emerald"
          className="lg:col-span-2"
          innerClassName="p-6 sm:p-7"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
              <Briefcase className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#FAFAFA]">
                Work Experience
              </h3>
              <p className="text-xs text-[#A1A1AA]">
                Synced with latest CV across software development, data systems &amp; NOC.
              </p>
            </div>
          </div>

          <div className="relative space-y-5 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-[#27272A]">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative pl-9"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border bg-[#09090B] ${
                    idx === 0 ? "border-emerald-400/70" : "border-[#27272A]"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      idx === 0 ? "bg-emerald-400" : "bg-zinc-600"
                    }`}
                  />
                </span>

                <div className="rounded-xl border border-[#27272A]/80 bg-[#0d0d10]/80 p-4 transition-colors hover:border-emerald-500/30 sm:p-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-[#FAFAFA] sm:text-base">
                        {exp.role}
                      </h4>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A1A1AA]">
                        <span className="inline-flex items-center gap-1 font-medium text-blue-400">
                          <Building2 className="h-3.5 w-3.5 shrink-0" />
                          <span>{exp.company}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#27272A] bg-[#18181c] px-2.5 py-0.5 font-mono text-[11px] text-[#FAFAFA]/90">
                        <Calendar className="h-3 w-3 text-emerald-400" />
                        {exp.period}
                      </span>
                      <span className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-300">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {exp.description.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/60"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#27272A] bg-[#18181c] px-2 py-0.5 font-mono text-[10px] text-[#FAFAFA]/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </BentoCard>

        {/* Right (1 col): Education & Mini Gallery */}
        <div className="flex flex-col gap-5">
          {/* Education Card */}
          <BentoCard accent="blue" innerClassName="p-6">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="text-base font-bold text-[#FAFAFA]">Education</h3>
            </div>

            <div className="space-y-4">
              {profileData.education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-[#27272A] bg-[#0d0d10] p-4"
                >
                  <span
                    className={`inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                      idx === 0
                        ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                        : "border-[#27272A] bg-[#18181c] text-[#A1A1AA]"
                    }`}
                  >
                    {edu.year}
                  </span>
                  <h4 className="mt-2 text-sm font-bold text-[#FAFAFA]">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    {edu.institution}
                  </p>
                  {edu.honors && (
                    <p className="mt-2 inline-block rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                      {edu.honors}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Mini Photo Gallery Card */}
          <BentoCard
            accent="emerald"
            delay={0.08}
            innerClassName="p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-base font-bold text-[#FAFAFA]">Snapshots</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                {aboutMe.story}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {aboutMe.images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setPreviewImage(src)}
                  aria-label={`Preview portrait ${idx + 1}`}
                  className="group/img relative aspect-square cursor-pointer overflow-hidden rounded-xl border border-[#27272A] bg-[#09090B] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
                >
                  <img
                    src={src}
                    alt={`Haryadi Yusuf portrait ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-emerald-500/0 transition-colors duration-300 group-hover/img:bg-emerald-500/10"
                  />
                </button>
              ))}
            </div>
          </BentoCard>
        </div>
      </div>

      {/* Publications & Organizational Leadership Row */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <BentoCard accent="blue" innerClassName="p-6">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
              <BookOpen className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold text-[#FAFAFA]">Publications</h3>
          </div>

          <div className="space-y-3">
            {publications.map((pub) => (
              <div
                key={pub.id}
                className="rounded-xl border border-[#27272A] bg-[#0d0d10] p-4"
              >
                <span className="inline-block rounded-md border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] text-blue-300">
                  {pub.type}
                </span>
                <h4 className="mt-2 text-sm font-semibold text-[#FAFAFA]">
                  {pub.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  {pub.detail}
                </p>
              </div>
            ))}
          </div>
        </BentoCard>

        <BentoCard accent="emerald" innerClassName="p-6">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
              <Users className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold text-[#FAFAFA]">
              Leadership &amp; Organization
            </h3>
          </div>

          <div className="space-y-3">
            {leadership.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-1.5 rounded-xl border border-[#27272A] bg-[#0d0d10] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h4 className="text-sm font-semibold text-[#FAFAFA]">
                    {item.role}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {item.organization}
                  </p>
                </div>
                <span className="inline-flex w-fit shrink-0 rounded-full border border-[#27272A] bg-[#18181c] px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </BentoCard>
      </div>

      {/* Lightbox for Mini Gallery */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo preview"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-2xl overflow-hidden rounded-2xl border border-[#27272A] bg-[#121215]"
            >
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                aria-label="Close photo preview"
                className="absolute right-3 top-3 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#09090B]/80 text-[#FAFAFA] backdrop-blur-sm transition-colors hover:bg-[#18181c]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={previewImage}
                alt="Haryadi Yusuf snapshot"
                className="max-h-[85vh] w-auto object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
