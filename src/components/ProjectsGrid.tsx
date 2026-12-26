"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Lock,
  X,
} from "lucide-react";
import {
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolioData";
import { BentoCard } from "./BentoCard";
import { ParallaxFrame } from "./ParallaxFrame";

type FilterOption = "All" | ProjectCategory;

const categories: FilterOption[] = [
  "All",
  "Web App",
  "System & Automation",
  "UI/UX",
  "AI & Data",
];

function getHostnameLabel(url?: string) {
  if (!url) return "internal-system";
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return "preview.app";
  }
}

function isRepositoryLink(url?: string) {
  return Boolean(url && url.includes("github.com"));
}

function isFigmaLink(url?: string) {
  return Boolean(url && url.includes("figma.com"));
}

export function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(
    () => ({
      All: projects.length,
      "Web App": projects.filter((p) => p.category === "Web App").length,
      "System & Automation": projects.filter(
        (p) => p.category === "System & Automation"
      ).length,
      "UI/UX": projects.filter((p) => p.category === "UI/UX").length,
      "AI & Data": projects.filter((p) => p.category === "AI & Data").length,
    }),
    []
  );

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="scroll-mt-24 mt-20">
      {/* Header & Filter Tabs */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
            Selected Work
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
            Projects Showcase
          </h2>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Led by Barokah Store (01) and IRC Research Community Platform (02), followed by systems, web apps, UI/UX designs, and research.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex w-fit shrink-0 flex-wrap items-center gap-1 rounded-xl border border-[#27272A] bg-[#121215] p-1"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-[#FAFAFA]"
                    : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg border border-emerald-500/35 bg-emerald-500/10"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-[#1b1b20] text-[#A1A1AA]"
                    }`}
                  >
                    {counts[category]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Bento Project Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const isLive = project.status === "Live";
            const isBlue =
              project.category === "AI & Data" ||
              project.category === "System & Automation" ||
              project.category === "UI/UX";
            const targetUrl = project.liveUrl ?? project.link;

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(idx * 0.03, 0.18),
                }}
              >
                <BentoCard
                  accent={isBlue ? "blue" : "emerald"}
                  className="h-full"
                  innerClassName="flex h-full flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="flex h-full w-full cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
                  >
                    {/* Dark Browser Mockup Frame with Parallax */}
                    <div className="w-full overflow-hidden border-b border-[#27272A] bg-[#0b0b0e]">
                      <div className="flex items-center justify-between border-b border-[#27272A]/80 px-3 py-2">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-zinc-700 transition-colors group-hover:bg-rose-400/80" />
                            <span className="h-2 w-2 rounded-full bg-zinc-700 transition-colors group-hover:bg-amber-400/80" />
                            <span className="h-2 w-2 rounded-full bg-zinc-700 transition-colors group-hover:bg-emerald-400/80" />
                          </div>
                          <span className="font-mono text-[10px] font-semibold text-[#A1A1AA]">
                            {project.index}
                          </span>
                        </div>
                        <span className="max-w-[155px] truncate rounded-md border border-[#27272A] bg-[#121215] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                          {getHostnameLabel(targetUrl)}
                        </span>
                      </div>

                      <ParallaxFrame
                        src={project.coverImage ?? project.image}
                        alt={project.coverAlt}
                        loading={project.index === "01" ? "eager" : "lazy"}
                        imagePosition={project.imagePosition ?? "object-center"}
                        aspectClass="aspect-[16/9]"
                        fallbackLabel={project.scopeTag}
                        fallbackTags={project.tags}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121215]/70 via-transparent to-transparent opacity-55 transition-opacity duration-300 group-hover:opacity-25"
                        />
                        <span
                          className={`absolute right-2.5 top-2.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium backdrop-blur-sm ${
                            isLive
                              ? "border-emerald-400/35 bg-[#09090B]/85 text-emerald-300"
                              : "border-blue-400/35 bg-[#09090B]/85 text-blue-300"
                          }`}
                        >
                          {project.status}
                        </span>
                      </ParallaxFrame>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                          {project.scopeTag}
                        </p>
                        <div className="mt-1 flex items-start justify-between gap-2">
                          <h3 className="line-clamp-2 text-base font-bold leading-snug text-[#FAFAFA] transition-colors group-hover:text-emerald-300">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                          {project.desc}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#27272A] bg-[#18181c] px-2 py-0.5 font-mono text-[10px] text-[#FAFAFA]/80"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="rounded-md border border-[#27272A] bg-[#18181c] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                            +{project.tags.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                </BentoCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Compact Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#27272A] bg-[#121215] shadow-2xl shadow-black/80"
            >
              {/* Sticky Top Bar */}
              <div className="flex shrink-0 items-center justify-between border-b border-[#27272A] bg-[#121215] px-5 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#A1A1AA]">
                    {selectedProject.index}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      selectedProject.status === "Live"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-blue-500/30 bg-blue-500/10 text-blue-300"
                    }`}
                  >
                    {selectedProject.status}
                  </span>
                  <span className="hidden font-mono text-[11px] text-[#A1A1AA] sm:inline">
                    {selectedProject.role}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#27272A] bg-[#18181c] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#FAFAFA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto">
                {(selectedProject.coverImage ?? selectedProject.image) && (
                  <div className="border-b border-[#27272A] bg-[#09090B]">
                    <img
                      src={selectedProject.coverImage ?? selectedProject.image}
                      alt={selectedProject.coverAlt}
                      className={`max-h-[260px] w-full object-contain sm:max-h-[300px] ${
                        selectedProject.imagePosition ?? "object-top"
                      }`}
                    />
                  </div>
                )}

                <div className="space-y-4 p-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                      {selectedProject.scopeTag}
                    </p>
                    <h3
                      id="project-modal-title"
                      className="mt-1 text-xl font-bold tracking-tight text-[#FAFAFA]"
                    >
                      {selectedProject.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {selectedProject.overview}
                    </p>
                  </div>

                  {selectedProject.architectureNotes.length > 0 && (
                    <div className="rounded-xl border border-[#27272A] bg-[#0d0d10] p-3.5">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Architecture &amp; Scope Notes
                      </p>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#FAFAFA]/85">
                        {selectedProject.architectureNotes.map((note) => (
                          <li key={note} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70"
                            />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#27272A] bg-[#18181c] px-2.5 py-1 font-mono text-[11px] text-[#FAFAFA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Footer Actions — always visible on 1280x800 */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#27272A] bg-[#121215] px-5 py-3">
                <span className="truncate font-mono text-[11px] text-[#A1A1AA]">
                  {getHostnameLabel(selectedProject.liveUrl ?? selectedProject.link)}
                </span>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="cursor-pointer rounded-xl border border-[#27272A] bg-[#18181c] px-3.5 py-2 text-xs font-semibold text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
                  >
                    Close
                  </button>

                  {selectedProject.liveUrl || selectedProject.link ? (
                    <a
                      href={selectedProject.liveUrl ?? selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:bg-emerald-400"
                    >
                      {isRepositoryLink(
                        selectedProject.liveUrl ?? selectedProject.link
                      ) ? (
                        <>
                          <FolderGit2 className="h-3.5 w-3.5" />
                          <span>View Repository</span>
                        </>
                      ) : isFigmaLink(
                          selectedProject.liveUrl ?? selectedProject.link
                        ) ? (
                        <>
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Open Figma Prototype</span>
                        </>
                      ) : (
                        <>
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Open Live Site</span>
                        </>
                      )}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#27272A] bg-[#18181c] px-3.5 py-2 text-xs font-medium text-[#A1A1AA]">
                      <Lock className="h-3.5 w-3.5" />
                      <span>Internal / Private</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
