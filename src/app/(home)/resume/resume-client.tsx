"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Briefcase,
  GraduationCap,
  Trophy,
  Printer,
  MapPin,
  Mail,
  Sparkles,
  Code2,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { PiArrowUpRight } from "react-icons/pi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AnimatedText } from "@/components/animated-text";
import { config } from "@/config";
import { resumeData } from "@/data/resume";
import { useLanguage } from "@/contexts/language-context";

interface FeaturedProject {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  technologies: string[];
}

export function ResumeClient({
  featuredProjects,
}: {
  featuredProjects: FeaturedProject[];
}) {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <article className="max-w-5xl mx-auto space-y-12 print:space-y-6">
      {/* Page Header — matches Projects / Skills / Contact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 print:hidden"
      >
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
            <AnimatedText>{isEn ? "Resume" : "Resume"}</AnimatedText>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            <AnimatedText delay={0.05}>
              {isEn
                ? "Work experience, education, achievements, and technical stack."
                : "Pengalaman kerja, pendidikan, pencapaian, dan keahlian teknis."}
            </AnimatedText>
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all shadow-sm hover:shadow-md shrink-0 cursor-pointer"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>{isEn ? "Print / Save PDF" : "Cetak / Simpan PDF"}</span>
        </button>
      </motion.div>

      {/* Profile Summary Bento Card — matches ProfileCard & AboutPage */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="relative overflow-hidden p-6 md:p-8 rounded-xl bg-card border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 print:border-0 print:p-0 print:shadow-none"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
          <Avatar className="size-20 ring-4 ring-border/50 shrink-0 print:hidden">
            <AvatarImage src={config.developer.avatar} alt={config.developer.name} />
            <AvatarFallback className="text-2xl">
              {config.developer.name.charAt(0)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              {config.developer.name}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mt-0.5">
              {isEn ? config.developer.titleEn : config.developer.titleId}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-muted border border-border/50 text-muted-foreground">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {isEn ? config.social.locationEn : config.social.locationId}
              </span>
              <a
                href={`mailto:${config.social.email}`}
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-muted border border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                {config.social.email}
              </a>
              <a
                href="https://www.linkedin.com/in/mariofransiskussitepu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-muted border border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-colors"
              >
                <FaLinkedinIn className="w-3 h-3" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`https://github.com/${config.social.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-muted border border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        <p className="text-muted-foreground leading-relaxed text-sm md:text-base pt-5 border-t border-border/50">
          <AnimatedText>
            {isEn ? resumeData.summaryEn : resumeData.summaryId}
          </AnimatedText>
        </p>
      </motion.header>

      {/* Work Experience Timeline */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        aria-labelledby="experience-heading"
        className="space-y-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-lg bg-muted border border-border/50 flex items-center justify-center print:hidden">
              <Briefcase className="w-4 h-4 text-foreground" aria-hidden="true" />
            </div>
            <h2 id="experience-heading" className="text-2xl font-semibold tracking-tight">
              {isEn ? "Work Experience" : "Pengalaman Kerja & Organisasi"}
            </h2>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-muted border border-border/50 text-muted-foreground print:hidden">
            {resumeData.experiences.length} {isEn ? "roles" : "peran"}
          </span>
        </div>

        <div className="relative space-y-4 md:pl-7 md:before:content-[''] md:before:absolute md:before:left-[9px] md:before:top-3 md:before:bottom-3 md:before:w-px md:before:bg-border/70 print:pl-0 print:before:hidden">
          {resumeData.experiences.map((exp, idx) => (
            <div
              key={idx}
              className="group relative p-6 rounded-xl bg-card border border-border/50 hover:border-border hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 print:break-inside-avoid print:p-4 print:shadow-none print:translate-y-0"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="hidden md:block absolute -left-[25px] top-7 size-3 rounded-full bg-background border-2 border-muted-foreground/50 group-hover:border-primary group-hover:scale-125 transition-all duration-300 print:hidden"
              />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {isEn ? exp.roleEn : exp.roleId}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    <span className="font-medium text-foreground/90">
                      {exp.organization}
                    </span>
                    <span className="mx-1.5 text-border">·</span>
                    <span>{exp.location}</span>
                  </p>
                </div>
                <span className="inline-flex items-center self-start text-xs font-medium px-3 py-1 rounded-full bg-muted border border-border/50 text-muted-foreground shrink-0">
                  {isEn ? exp.periodEn : exp.periodId}
                </span>
              </div>

              <ul className="mt-3 space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-4 marker:text-muted-foreground/60">
                {(isEn ? exp.highlightsEn : exp.highlightsId).map((item, hIdx) => (
                  <li key={hIdx}>{item}</li>
                ))}
              </ul>

              {exp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border/40">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs px-2.5 py-1 rounded-md bg-muted border border-border/50 text-foreground/75 group-hover:border-border transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.section>

      {/* Education & Achievements Bento Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <section
          aria-labelledby="education-heading"
          className="p-6 md:p-7 rounded-xl bg-card border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 flex flex-col justify-between print:break-inside-avoid print:shadow-none"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-lg bg-muted border border-border/50 flex items-center justify-center print:hidden">
                <GraduationCap className="w-4 h-4 text-foreground" aria-hidden="true" />
              </div>
              <h2 id="education-heading" className="text-xl font-semibold">
                {isEn ? "Education" : "Pendidikan"}
              </h2>
            </div>

            {resumeData.education.map((edu, idx) => (
              <div key={idx} className="space-y-2 pt-1">
                <h3 className="text-base font-semibold text-foreground">
                  {edu.institution}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {isEn ? edu.degreeEn : edu.degreeId}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-muted border border-border/50 text-foreground/85">
                    GPA {edu.gpa}
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-md bg-muted border border-border/50 text-muted-foreground">
                    {isEn ? edu.periodEn : edu.periodId}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground pt-1">{edu.location}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="achievements-heading"
          className="p-6 md:p-7 rounded-xl bg-card border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 flex flex-col justify-between print:break-inside-avoid print:shadow-none"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-lg bg-muted border border-border/50 flex items-center justify-center print:hidden">
                <Trophy className="w-4 h-4 text-foreground" aria-hidden="true" />
              </div>
              <h2 id="achievements-heading" className="text-xl font-semibold">
                {isEn ? "Achievements" : "Pencapaian"}
              </h2>
            </div>

            {resumeData.achievements.map((ach, idx) => (
              <div key={idx} className="space-y-2 pt-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-foreground leading-snug">
                    {isEn ? ach.titleEn : ach.titleId}
                  </h3>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-muted border border-border/50 text-muted-foreground shrink-0">
                    {ach.year}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {isEn ? ach.descriptionEn : ach.descriptionId}
                </p>
                {ach.projectSlug && (
                  <Link
                    href={`/projects/${ach.projectSlug}`}
                    className="print:hidden inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary pt-1 group/ach"
                  >
                    <span className="underline underline-offset-4">
                      {isEn ? "View project case study" : "Lihat studi kasus proyek"}
                    </span>
                    <PiArrowUpRight
                      className="w-4 h-4 group-hover/ach:translate-x-0.5 group-hover/ach:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      </motion.div>

      {/* Technical Skills */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        aria-labelledby="skills-heading"
        className="p-6 md:p-7 rounded-xl bg-card border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300 space-y-4 print:break-inside-avoid print:shadow-none"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-lg bg-muted border border-border/50 flex items-center justify-center print:hidden">
              <Code2 className="w-4 h-4 text-foreground" aria-hidden="true" />
            </div>
            <h2 id="skills-heading" className="text-xl font-semibold">
              {isEn ? "Technical Skills" : "Keahlian Teknis"}
            </h2>
          </div>
          <Link
            href="/skills"
            className="print:hidden text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {isEn ? "All skills →" : "Semua keahlian →"}
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {resumeData.hardSkills.map((skill, idx) => (
            <span
              key={idx}
              className="text-xs md:text-sm px-3 py-1.5 rounded-lg bg-muted border border-border/50 text-foreground/85 hover:border-border hover:text-foreground transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.section>

      {/* Selected Projects — signature ProfileCard hover arrow */}
      {featuredProjects.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          aria-labelledby="featured-projects-heading"
          className="space-y-5 print:hidden"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-lg bg-muted border border-border/50 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-foreground" aria-hidden="true" />
              </div>
              <h2
                id="featured-projects-heading"
                className="text-2xl font-semibold tracking-tight"
              >
                {isEn ? "Selected Projects" : "Proyek Pilihan"}
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {isEn ? "View all projects →" : "Lihat semua proyek →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredProjects.map((project) => {
              const pTitle =
                isEn && project.titleEn ? project.titleEn : project.title;
              const pDesc =
                isEn && project.descriptionEn
                  ? project.descriptionEn
                  : project.description;

              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group relative overflow-hidden p-5 rounded-xl bg-card border border-border/50 hover:border-border hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-4"
                >
                  <div className="pr-8">
                    <h3 className="font-semibold text-base group-hover:text-primary transition-colors">
                      {pTitle}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                      {pDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2.5 py-0.5 rounded-md bg-muted border border-border/50 text-foreground/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="absolute top-5 right-5 size-8 rounded-full bg-primary/10 flex items-center justify-center opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    <PiArrowUpRight className="w-4 h-4 text-primary" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.section>
      )}
    </article>
  );
}
