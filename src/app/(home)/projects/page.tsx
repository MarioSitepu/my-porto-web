import { getProjectsList } from "@/lib/projects";
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import * as motion from "motion/react-client";
import { getTranslations } from "@/locales/utils";
import { AnimatedText } from "@/components/animated-text";

import { Metadata } from "next";
import { SITE_URL, SITE_NAME, AUTHOR_NAME, DEFAULT_OG_IMAGE } from "@/lib/site";

const title = "Projects";
const description =
  "Explore the portfolio of web and AI engineering projects built by Mario Fransiskus Sitepu using Next.js, React, TypeScript, and Flutter.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `${title} | ${AUTHOR_NAME}`,
    description,
    url: `${SITE_URL}/projects`,
    siteName: SITE_NAME,
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${AUTHOR_NAME}`,
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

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

export default async function ProjectsPage() {
  const { t, language } = await getTranslations();
  const projects = await getProjectsList();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#webpage`,
        url: `${SITE_URL}/projects`,
        name: `${title} | ${AUTHOR_NAME}`,
        description,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              name: project.titleEn || project.title,
              description: project.descriptionEn || project.description,
              url: `${SITE_URL}/projects/${project.slug}`,
              ...(project.technologies.length > 0
                ? { keywords: project.technologies.join(", ") }
                : {}),
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}/projects` },
        ],
      },
    ],
  };

  return (
    <div className="container mx-auto px-6 py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <AnimatedText>{t.projects.title}</AnimatedText>
          </h1>
          <p className="text-muted-foreground mb-12 text-lg">
            <AnimatedText delay={0.05}>{t.projects.subtitle}</AnimatedText>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {projects.map((project: any, index: number) => {
            const hasGithub = isValidLink(project.github);
            const hasDemo = isValidLink(project.demo);
            const hasAnyLink = hasGithub || hasDemo;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.05, 0.3), duration: 0.4 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-xl bg-card border border-border/50 hover:border-border hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative aspect-video overflow-hidden shrink-0">
                  <Image
                    src={project.image || "/projects/project-1.webp"}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {hasAnyLink && (
                    <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      {hasGithub && (
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                          title="GitHub Repository"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <FaGithub className="w-5 h-5" aria-hidden="true" />
                        </motion.a>
                      )}
                      {hasDemo && (
                        <motion.a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
                          title="Live Demo"
                          aria-label={`Open ${project.title} live demo`}
                        >
                          <FaExternalLinkAlt className="w-5 h-5" aria-hidden="true" />
                        </motion.a>
                      )}
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {language === "en" && project.titleEn ? project.titleEn : project.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                    {language === "en" && project.descriptionEn ? project.descriptionEn : project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4 mt-auto">
                    {project.technologies.slice(0, 3).map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className="text-xs px-2.5 py-1 bg-muted border border-border/50 rounded-md text-foreground/70 group-hover:border-border group-hover:text-foreground transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs px-2.5 py-1 bg-muted border border-border/50 rounded-md text-foreground/70">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-4 mt-2 border-t border-border/50">
                    <div className="flex gap-4">
                      {hasGithub && (
                        <Link
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300 group/link"
                        >
                          <FaGithub className="w-4 h-4 group-hover/link:scale-110 transition-transform duration-300" aria-hidden="true" />
                          <AnimatedText>
                            <span>{t.projects.code}</span>
                          </AnimatedText>
                        </Link>
                      )}
                      {hasDemo && (
                        <Link
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300 group/link"
                        >
                          <FaExternalLinkAlt className="w-4 h-4 group-hover/link:scale-110 transition-transform duration-300" aria-hidden="true" />
                          <AnimatedText>
                            <span>{t.projects.demo}</span>
                          </AnimatedText>
                        </Link>
                      )}
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-300 ml-auto"
                    >
                      {language === "en" ? "Details →" : "Detail →"}
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
