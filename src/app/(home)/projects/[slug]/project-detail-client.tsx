"use client";

import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from "react-icons/fa";
import { useLanguage } from "@/contexts/language-context";

export interface ProjectDetailData {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  content: string | null;
  image: string;
  technologies: string[];
  github: string;
  demo: string;
}

export interface RelatedProjectData {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  image: string;
}

const isValidLink = (url?: string | null): boolean => {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed !== "" &&
    trimmed !== "#" &&
    trimmed !== "-" &&
    trimmed.toLowerCase() !== "null" &&
    trimmed.toLowerCase() !== "undefined"
  );
};

export function ProjectDetailClient({
  project,
  relatedProjects,
}: {
  project: ProjectDetailData;
  relatedProjects: RelatedProjectData[];
}) {
  const { language } = useLanguage();

  const displayTitle =
    language === "en" && project.titleEn ? project.titleEn : project.title;
  const displayDescription =
    language === "en" && project.descriptionEn
      ? project.descriptionEn
      : project.description;

  const hasGithub = isValidLink(project.github);
  const hasDemo = isValidLink(project.demo);

  return (
    <article className="max-w-4xl mx-auto">
      {/* Breadcrumb & Back Link */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center justify-between gap-4 flex-wrap"
      >
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <FaArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{language === "en" ? "Back to Projects" : "Kembali ke Projects"}</span>
        </Link>
        <ol className="flex items-center gap-2 text-xs text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/projects" className="hover:text-foreground transition-colors">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li
            aria-current="page"
            className="text-foreground font-medium truncate max-w-[200px]"
          >
            {displayTitle}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          {displayTitle}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
          {displayDescription}
        </p>

        {/* Action Buttons */}
        {(hasDemo || hasGithub) && (
          <div className="flex flex-wrap gap-3">
            {hasDemo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
              >
                <FaExternalLinkAlt className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{language === "en" ? "Live Demo" : "Lihat Demo"}</span>
              </a>
            )}
            {hasGithub && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card border border-border hover:bg-muted font-medium text-sm transition-colors"
              >
                <FaGithub className="w-4 h-4" aria-hidden="true" />
                <span>{language === "en" ? "Source Code" : "Kode Sumber"}</span>
              </a>
            )}
          </div>
        )}
      </header>

      {/* Hero Image */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/50 bg-muted mb-10">
        <Image
          src={project.image || "/projects/project-1.webp"}
          alt={displayTitle}
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      {/* Tech Stack */}
      {project.technologies.length > 0 && (
        <section className="mb-10" aria-labelledby="tech-stack-heading">
          <h2 id="tech-stack-heading" className="text-xl font-semibold mb-4">
            {language === "en" ? "Technologies Used" : "Teknologi yang Digunakan"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="text-sm px-3 py-1.5 bg-muted border border-border/50 rounded-md text-foreground/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Detailed Content / README (plain text rendering to prevent XSS) */}
      {project.content && project.content.trim().length > 0 && (
        <section
          className="mb-14 p-6 md:p-8 rounded-xl bg-card border border-border/50"
          aria-labelledby="overview-heading"
        >
          <h2 id="overview-heading" className="text-xl font-semibold mb-4">
            {language === "en" ? "Project Overview" : "Detail Project"}
          </h2>
          <div className="text-muted-foreground leading-relaxed whitespace-pre-line break-words text-sm md:text-base">
            {project.content.trim()}
          </div>
        </section>
      )}

      {/* Related Projects (Internal Linking) */}
      {relatedProjects.length > 0 && (
        <section
          className="pt-10 border-t border-border/50"
          aria-labelledby="more-projects-heading"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 id="more-projects-heading" className="text-2xl font-semibold">
              {language === "en" ? "More Projects" : "Project Lainnya"}
            </h2>
            <Link
              href="/projects"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {language === "en" ? "View all" : "Lihat semua"}
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedProjects.map((item) => {
              const itemTitle =
                language === "en" && item.titleEn ? item.titleEn : item.title;
              const itemDesc =
                language === "en" && item.descriptionEn
                  ? item.descriptionEn
                  : item.description;
              return (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="group rounded-xl bg-card border border-border/50 hover:border-border overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col"
                >
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <Image
                      src={item.image || "/projects/project-1.webp"}
                      alt={itemTitle}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold text-base mb-1.5 group-hover:text-primary transition-colors line-clamp-1">
                      {itemTitle}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {itemDesc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
