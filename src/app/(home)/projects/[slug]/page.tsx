import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getProjectBySlug, getProjectsList } from "@/lib/projects";
import {
  SITE_URL,
  SITE_NAME,
  AUTHOR_NAME,
  DEFAULT_OG_IMAGE,
  buildPersonJsonLd,
} from "@/lib/site";
import { config } from "@/config";
import { ProjectDetailClient } from "./project-detail-client";

export const revalidate = 300;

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

function resolveAbsoluteImage(image?: string | null): string {
  if (!image || !image.trim()) return DEFAULT_OG_IMAGE.url;
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }
  return `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;
}

export async function generateStaticParams() {
  try {
    const projects = await getProjectsList();
    return projects.map((project) => ({ slug: project.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const title = project.titleEn || project.title;
  const description = project.descriptionEn || project.description;
  const url = `${SITE_URL}/projects/${project.slug}`;
  const ogImageUrl = resolveAbsoluteImage(project.image);

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${title} | ${AUTHOR_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${AUTHOR_NAME}`,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjectsList(),
  ]);

  if (!project) {
    notFound();
  }

  const hasGithub = isValidLink(project.github);
  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  const imageUrl = resolveAbsoluteImage(project.image);

  const relatedProjects = allProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${canonicalUrl}#project`,
        name: project.titleEn || project.title,
        description: project.descriptionEn || project.description,
        url: canonicalUrl,
        image: imageUrl,
        author: { "@id": `${SITE_URL}/#person` },
        datePublished: new Date(project.createdAt).toISOString(),
        dateModified: new Date(project.updatedAt).toISOString(),
        ...(project.technologies.length > 0
          ? { keywords: project.technologies.join(", ") }
          : {}),
        ...(hasGithub ? { sameAs: project.github } : {}),
      },
      buildPersonJsonLd(config.skills.map((skill) => skill.name)),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.titleEn || project.title,
            item: canonicalUrl,
          },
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
      <ProjectDetailClient
        project={project}
        relatedProjects={relatedProjects}
      />
    </div>
  );
}
