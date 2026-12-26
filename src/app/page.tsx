import { Navbar } from "@/components/Navbar";
import { HeroBento } from "@/components/HeroBento";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
      {/* Subtle fixed ambient background layers */}
      <div
        aria-hidden="true"
        className="bg-bento-grid pointer-events-none fixed inset-0 z-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(16,185,129,0.09),rgba(59,130,246,0.05)_45%,transparent_75%)]"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
          <HeroBento />
          <ProjectsGrid />
          <ExperienceSection />
          <CertificatesSection />
          <Footer />
        </main>
      </div>
    </div>
  );
}
