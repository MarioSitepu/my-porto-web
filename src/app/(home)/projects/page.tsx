import { Metadata } from "next";
import { getProjectsList } from "@/lib/projects";
import { SITE_URL, SITE_NAME, AUTHOR_NAME, DEFAULT_OG_IMAGE } from "@/lib/site";
import { ProjectsClient } from "./projects-client";

export const revalidate = 300;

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

export default async function ProjectsPage() {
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
      <ProjectsClient projects={projects} />
    </div>
  );
}
