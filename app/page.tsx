import Image from "next/image";
import { 
  GraduationCap, 
  Award, 
  Database, 
  Code, 
  Globe, 
  GitBranch, 
  MapPin, 
  ArrowUpRight
} from "lucide-react";
import { TechStackSection } from "@/components/tech-stack";
import { ProjectsSection } from "@/components/projects-section";
import { CertificatesDeck } from "@/components/certificates-deck";
import { ExperimentsSection } from "@/components/experiments-section";
import { ContactForm } from "@/components/contact-form";
import { Toaster } from "sonner";

export default function Home() {
  return (
    <div className="space-y-10 sm:space-y-14 pb-6 lg:pb-20">
      <Toaster position="bottom-right" theme="system" />
      
      {/* ─── SECTION 01: INTRODUCTION & HERO ─── */}
      <section id="intro" className="scroll-mt-6 pt-3 sm:pt-6 pb-2">
        <div className="flex flex-col lg:flex-row gap-5 lg:gap-10 items-start justify-between">
          <div className="space-y-4 sm:space-y-5 flex-1 min-w-0">
            {/* Compact Mobile & Tablet Identity Header (< 1024px) */}
            <div className="flex items-center gap-3.5 lg:hidden">
              <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-2xl border border-black/14 dark:border-white/12 overflow-hidden relative shadow-xs p-0.5 bg-white dark:bg-white/8">
                <div className="relative w-full h-full rounded-[13px] overflow-hidden">
                  <Image
                    src="/newprofile1.jpg"
                    alt="Christian Jude Profile - Light"
                    fill
                    sizes="80px"
                    className="object-cover object-top dark:opacity-0 transition-opacity duration-500"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <Image
                    src="/newprofile2.jpg"
                    alt="Christian Jude Profile - Dark"
                    fill
                    sizes="80px"
                    className="object-cover object-top opacity-0 dark:opacity-100 transition-opacity duration-500"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-[15px] md:text-[16px] font-semibold tracking-tight text-(--ink) leading-tight truncate">
                  Christian Jude Eraldo
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[12px] md:text-[13px] font-medium text-(--ink-secondary)">
                  <span
                    className="h-2 w-2 rounded-full bg-(--apple-green) animate-pulse-slow shrink-0"
                    aria-hidden="true"
                  />
                  <span>Computer Engineer</span>
                </p>
              </div>
            </div>
    
            <h1 className="font-sans text-[26px] sm:text-4xl md:text-5xl font-semibold text-(--ink) leading-[1.16] sm:leading-[1.12]">
              Hi, I’m Jude. I build modern full-stack web apps and{" "}
              <em className="type-accent">intelligent</em> workflow automations.
            </h1>
            
            <p className="text-[15px] sm:text-[17px] leading-relaxed text-(--ink-secondary) max-w-xl font-normal">
               Computer Engineering graduate crafting fast, reliable web platforms, API integrations, and automated systems that solve real-world problems.
            </p>

            <div className="flex flex-row items-center gap-2.5 pt-1 sm:pt-2 w-full sm:w-auto">
              <a
                href="#projects"
                className="apple-button-primary cursor-pointer text-[13px] py-2.5 px-4 justify-center text-center flex-1 sm:flex-initial min-h-11 lg:min-h-0 active:scale-[0.97] whitespace-nowrap"
              >
                Explore Work ↓
              </a>
              
              <a 
                href="/resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="apple-button-secondary gap-1.5 text-[13px] py-2.5 px-4 justify-center text-center flex-1 sm:flex-initial min-h-11 lg:min-h-0 active:scale-[0.97] whitespace-nowrap"
              >
                <span>Resume</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Apple Squircle Profile Image Container (Desktop >= 1024px) */}
          <div className="hidden lg:block w-36 h-36 shrink-0 rounded-[28px] border border-black/14 dark:border-white/12 overflow-hidden relative transition-all duration-300 shadow-md p-1 bg-white dark:bg-white/8 self-start">
            <div className="relative w-full h-full rounded-[20px] overflow-hidden">
              <Image 
                src="/newprofile1.jpg" 
                alt="Christian Jude Profile - Light" 
                fill 
                sizes="144px"
                className="object-cover object-top dark:opacity-0 transition-opacity duration-500"
                loading="eager"
                fetchPriority="high"
              />
              <Image 
                src="/newprofile2.jpg" 
                alt="Christian Jude Profile - Dark" 
                fill 
                sizes="144px"
                className="object-cover object-top opacity-0 dark:opacity-100 transition-opacity duration-500"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="bryl-hairline animate-fade-up stagger-2" />

      {/* ─── SECTION 02: BACKGROUND & CREDENTIALS ─── */}
      <section id="about" className="scroll-mt-6 animate-fade-up stagger-2 space-y-6">
        <div>
          <p className="bryl-label">Background & Credentials</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Degree & Pearson Certifications */}
          <article className="bryl-card flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-(--ink-secondary)">
                <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-(--apple-blue)/10 text-(--apple-blue)">
                  <GraduationCap size={18} strokeWidth={2} />
                </div>
                <span className="font-sans text-[13px] font-semibold text-(--ink)">
                  Academic Foundation
                </span>
              </div>
              
              <div>
                <h3 className="text-[17px] font-semibold tracking-tight text-(--ink)">
                  B.S. in Computer Engineering
                </h3>
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 dark:border-white/8 space-y-3">
              <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-3 gap-y-1.5">
                <div className="flex items-center gap-2.5 text-(--ink)">
                  <div className="text-(--ink-secondary)">
                    <Code size={16} strokeWidth={2} />
                  </div>
                  <p className="text-[14px] font-medium text-(--ink)">Python Programming</p>
                </div>
                <span className="rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap shrink-0 bg-(--apple-blue)/10 text-(--apple-blue) dark:bg-(--apple-blue)/15 dark:text-(--apple-blue)">
                  Pearson VUE Certified
                </span>
              </div>
              
              <div className="bryl-hairline opacity-50" />

              <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-3 gap-y-1.5">
                <div className="flex items-center gap-2.5 text-(--ink)">
                  <div className="text-(--ink-secondary)">
                    <Database size={16} strokeWidth={2} />
                  </div>
                  <p className="text-[14px] font-medium text-(--ink)">Database Management</p>
                </div>
                <span className="rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap shrink-0 bg-(--apple-blue)/10 text-(--apple-blue) dark:bg-(--apple-blue)/15 dark:text-(--apple-blue)">
                  Pearson VUE Certified
                </span>
              </div>
            </div>
          </article>

          {/* Specialization & Industry Focus */}
          <article className="bryl-card flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-(--ink-secondary)">
                <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Award size={18} strokeWidth={2} />
                </div>
                <span className="font-sans text-[13px] font-semibold text-(--ink)">
                  Core Competencies
                </span>
              </div>

              <div className="space-y-3 text-[13px] leading-relaxed">
                <div>
                  <span className="font-semibold text-(--ink)">Full-Stack Systems</span>
                  <span className="text-(--ink-secondary)"> — Next.js, React, TypeScript & relational databases</span>
                </div>
                
                <div className="pt-2 border-t border-black/10 dark:border-white/8">
                  <span className="font-semibold text-(--ink)">Applied AI / ML</span>
                  <span className="text-(--ink-secondary)"> — Computer vision (CNN) & LLM data pipelines</span>
                </div>

                <div className="pt-2 border-t border-black/10 dark:border-white/8">
                  <span className="font-semibold text-(--ink)">Experience</span>
                  <span className="text-(--ink-secondary)"> — 3+ years building academic research & production web apps</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <div className="bryl-hairline animate-fade-up stagger-3" />

      {/* ─── SECTION 03: TECH STACK & TOOLCHAIN ─── */}
      <section id="skills" className="scroll-mt-6 animate-fade-up stagger-3">
        <TechStackSection />
      </section>

      <div className="bryl-hairline animate-fade-up stagger-4" />

      {/* ─── SECTION 04: FEATURED WORK & PROJECTS ─── */}
      <ProjectsSection />

      <div className="bryl-hairline animate-fade-up stagger-5" />

      {/* ─── SECTION 05: CERTIFICATES & CREDENTIALS ─── */}
      <section id="certificates" className="scroll-mt-6 animate-fade-up stagger-5 space-y-4">
        <div className="flex items-center justify-between">
          <p className="bryl-label">Certificates</p>
        </div>
        <CertificatesDeck />
      </section>

      <div className="bryl-hairline animate-fade-up stagger-5" />

      {/* ─── SECTION 06: AGENTIC LAB ─── */}
      <ExperimentsSection />

      <div className="bryl-hairline animate-fade-up stagger-5" />

      {/* ─── SECTION 07: CONTACT & INQUIRIES ─── */}
      <section id="contact" className="scroll-mt-6 animate-fade-up stagger-5 space-y-6">
        <div>
          <p className="bryl-label">Contact</p>
          <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-(--ink) mt-1.5">
            Let&apos;s build something <em className="type-accent">meaningful</em>.
          </h2>
        </div>

        <div className="bryl-card">
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-0">
            {/* Left Column: Connect & Channels */}
            <div className="flex flex-col justify-between gap-5 pb-6 border-b border-black/10 dark:border-white/8 sm:pb-0 sm:pr-6 sm:border-b-0 sm:border-r">
              <div className="space-y-1.5">
                <p className="bryl-label">Connect</p>
                <p className="text-[13px] leading-relaxed text-(--ink-secondary)">
                  Have a project, opportunity, or question? Send a message or connect through the links below.
                </p>
              </div>

              <div className="-mx-2.5 divide-y divide-black/10 dark:divide-white/8 text-[13px]">
                <a
                  href="https://www.linkedin.com/in/christian-jude-eraldo-012718251/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 min-h-11 lg:min-h-0 px-2.5 py-3 first:rounded-t-xl transition-all active:scale-[0.99] lg:active:scale-100 hover:bg-black/[0.035] dark:hover:bg-white/3"
                >
                  <div className="flex items-center gap-3 text-(--ink)">
                    <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-(--apple-blue)/10 text-(--apple-blue)">
                      <Globe size={15} strokeWidth={2} />
                    </div>
                    <span className="font-medium text-(--ink)">LinkedIn</span>
                  </div>
                  <span className="text-[12px] text-(--ink-secondary) group-hover:text-(--apple-blue) transition-colors flex items-center gap-1">
                    Profile
                    <ArrowUpRight size={12} />
                  </span>
                </a>

                <a
                  href="https://github.com/ChristianJudeEraldo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 min-h-11 lg:min-h-0 px-2.5 py-3 transition-all active:scale-[0.99] lg:active:scale-100 hover:bg-black/[0.035] dark:hover:bg-white/3"
                >
                  <div className="flex items-center gap-3 text-(--ink)">
                    <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-(--apple-blue)/10 text-(--apple-blue)">
                      <GitBranch size={15} strokeWidth={2} />
                    </div>
                    <span className="font-medium text-(--ink)">GitHub</span>
                  </div>
                  <span className="text-[12px] text-(--ink-secondary) group-hover:text-(--apple-blue) transition-colors flex items-center gap-1">
                    @ChristianJudeEraldo
                    <ArrowUpRight size={12} />
                  </span>
                </a>

                <div className="flex items-center justify-between gap-3 min-h-11 lg:min-h-0 px-2.5 py-3">
                  <div className="flex items-center gap-3 text-(--ink)">
                    <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <MapPin size={15} strokeWidth={2} />
                    </div>
                    <span className="font-medium text-(--ink)">Location</span>
                  </div>
                  <span className="text-[12px] font-medium text-(--ink-secondary)">Philippines</span>
                </div>
              </div>
            </div>

            {/* Right Column: Send a Message Form */}
            <ContactForm />

          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="pt-8 border-t border-black/10 dark:border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <p className="text-[12px] text-(--ink-secondary)">
          &copy; {new Date().getFullYear()} Christian Jude Eraldo &middot; Built with Next.js & React 19
        </p>
        <a
          href="#intro"
          className="text-[12px] font-medium text-(--ink-secondary) hover:text-(--ink) transition-colors cursor-pointer"
        >
          Back to Top ↑
        </a>
      </footer>

    </div>
  );
}