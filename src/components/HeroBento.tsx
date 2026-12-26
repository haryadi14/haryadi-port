"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  GraduationCap,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  aboutMe,
  featuredVenture,
  personalInfo,
  profileData,
  skills,
  skillsData,
} from "@/data/portfolioData";
import { BentoCard } from "./BentoCard";

export function HeroBento() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const titles = profileData.professionalTitle;
  const primaryEducation = profileData.education[0];
  const waUrl = `https://wa.me/${profileData.contactAndLinks.whatsapp}?text=${encodeURIComponent(
    "Hello Haryadi, I'm interested in collaborating with you!"
  )}`;

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [titles.length]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = personalInfo.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="overview" className="scroll-mt-24 pt-6 sm:pt-10">
      {/* Row 1: Bento Hero & Profile */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Main Profile Card (2 cols) */}
        <BentoCard
          accent="emerald"
          className="md:col-span-2"
          innerClassName="flex flex-col justify-between p-6 sm:p-7"
        >
          <div className="space-y-5">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-emerald-500/35 via-transparent to-blue-500/35 blur-sm"
                />
                <img
                  src={personalInfo.heroImage}
                  alt={personalInfo.name}
                  className="relative h-full w-full rounded-2xl border border-[#27272A] object-cover object-top"
                  loading="eager"
                />
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Available for Work
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
                  {personalInfo.name}
                </h1>

                <div className="relative h-6 overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={titles[titleIndex]}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className="font-mono text-sm font-medium text-blue-400 sm:text-base"
                    >
                      {titles[titleIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
              {personalInfo.bio}
            </p>
          </div>

          {/* CTA Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#09090B] transition-all hover:bg-emerald-400 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all active:scale-[0.98] cursor-pointer ${
                copied
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300"
                  : "border-[#27272A] bg-[#18181c] text-[#FAFAFA] hover:border-blue-500/40 hover:bg-[#1f1f25]"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#A1A1AA]" />
                  <span className="truncate max-w-[200px] sm:max-w-none">
                    {personalInfo.email}
                  </span>
                </>
              )}
            </button>
          </div>
        </BentoCard>

        {/* Stats & Location Card (1 col) */}
        <BentoCard
          accent="blue"
          delay={0.06}
          innerClassName="flex flex-col justify-between p-6"
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-[#27272A] bg-[#18181c] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                WIB · GMT+7
              </span>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                Location
              </p>
              <p className="mt-1 text-base font-semibold text-[#FAFAFA]">
                {profileData.location.city}, {profileData.location.country}
              </p>
              <p className="text-xs text-[#A1A1AA]">
                {profileData.location.province}
              </p>
            </div>

            <div className="rounded-xl border border-[#27272A] bg-[#0e0e11] p-3">
              <div className="flex items-start gap-2.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-xs font-semibold text-[#FAFAFA]">
                    D4 Informatics Engineering
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#A1A1AA]">
                    ULBI Bandung · 2020–2024
                  </p>
                  {primaryEducation.honors && (
                    <p className="mt-1 font-mono text-[10px] text-emerald-400">
                      {primaryEducation.honors}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#27272A] pt-4">
            {aboutMe.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-lg font-bold tracking-tight text-[#FAFAFA] sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[10px] leading-tight text-[#A1A1AA]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* Featured Venture Card (1 col) */}
        <BentoCard
          accent="emerald"
          delay={0.12}
          innerClassName="flex flex-col justify-between"
        >
          <div className="relative h-36 w-full overflow-hidden border-b border-[#27272A]">
            <img
              src={featuredVenture.image}
              alt={featuredVenture.name}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#121215]/85 via-transparent to-transparent"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
                <Sparkles className="h-3 w-3" />
                {featuredVenture.badge}
              </span>
              <h2 className="mt-2.5 text-base font-bold text-[#FAFAFA]">
                {featuredVenture.name}
              </h2>
              <p className="text-xs font-medium text-emerald-400">
                {featuredVenture.role}
              </p>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#A1A1AA]">
                {featuredVenture.desc}
              </p>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {featuredVenture.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#27272A] bg-[#18181c] px-2 py-0.5 text-[10px] text-[#A1A1AA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={featuredVenture.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#27272A] bg-[#18181c] px-3 py-2 text-xs font-semibold text-[#FAFAFA] transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300"
              >
                <span>Visit Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </BentoCard>
      </div>

      {/* Core Stack Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#27272A] bg-[#121215]/70 px-5 py-3.5">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">
          Core Stack
        </span>
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {skills.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A]/80 bg-[#09090B]/70 px-2.5 py-1 text-xs font-medium text-[#FAFAFA]"
              >
                <Icon className={`h-3.5 w-3.5 ${item.color}`} />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 2: Tech Stack & Skills Grid (3 CV-Aligned Bento Cards) */}
      <div id="skills" className="scroll-mt-24 mt-14">
        <div className="mb-5">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Technical Skills
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#FAFAFA]">
            Stack &amp; Engineering Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {skillsData.map((group, idx) => {
            const Icon = group.icon;
            const isBlue = idx === 1;
            return (
              <BentoCard
                key={group.category}
                accent={isBlue ? "blue" : "emerald"}
                delay={idx * 0.06}
                innerClassName="p-5 sm:p-6 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                      isBlue
                        ? "border-blue-500/25 bg-blue-500/10 text-blue-400"
                        : "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#FAFAFA]">
                      {group.category}
                    </h3>
                    <p className="font-mono text-[10px] text-[#A1A1AA]">
                      {group.skills.length} skills
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-[#27272A] bg-[#18181c] px-2.5 py-1 text-xs font-medium text-[#FAFAFA]/90 transition-colors ${
                        isBlue
                          ? "group-hover:border-blue-500/25"
                          : "group-hover:border-emerald-500/25"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </BentoCard>
            );
          })}
        </div>
      </div>

      {/* Floating Copy Email Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-500/40 bg-[#121215]/95 px-4 py-2.5 text-xs font-medium text-emerald-300 shadow-2xl shadow-black/60 backdrop-blur-md"
          >
            <Check className="h-4 w-4" />
            <span>Copied {personalInfo.email} to clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
