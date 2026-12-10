import { getHomeProjects } from "@/lib/projects";
import { HomeClient } from "./home-client";
import { Metadata } from "next";
import { SITE_URL, SITE_NAME, AUTHOR_NAME, DEFAULT_OG_IMAGE, buildPersonJsonLd } from "@/lib/site";
import { config } from "@/config";

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: `${AUTHOR_NAME} - Full Stack Developer & AI Engineer`,
  },
  description: "Welcome to the portfolio of Mario Fransiskus Sitepu, a Full Stack Developer and AI Engineer building scalable web and AI applications.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${AUTHOR_NAME} - Full Stack Developer & AI Engineer`,
    description: "Welcome to the portfolio of Mario Fransiskus Sitepu, a Full Stack Developer and AI Engineer building scalable web and AI applications.",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${AUTHOR_NAME} - Full Stack Developer & AI Engineer`,
    description: "Welcome to the portfolio of Mario Fransiskus Sitepu, a Full Stack Developer and AI Engineer building scalable web and AI applications.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const MAX_CAROUSEL_PROJECTS = 10;

function pickRandomProjects<T>(items: T[], count: number): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

export default async function HomePage() {
  const allProjects = await getHomeProjects();
  const projects = pickRandomProjects(allProjects, MAX_CAROUSEL_PROJECTS);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: "Full-stack developer and AI engineer creating digital experiences that respect humans and scale with clarity.",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
        inLanguage: "en-US",
      },
      buildPersonJsonLd(config.skills.map((skill) => skill.name)),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient projects={projects} />
    </>
  );
}
