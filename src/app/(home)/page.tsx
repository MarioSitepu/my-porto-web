import { getHomeProjects } from "@/lib/projects";
import { HomeClient } from "./home-client";
import { Metadata } from "next";

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: "Mario Fransiskus Sitepu - Full Stack Developer & AI Engineer",
  },
  description: "Welcome to the portfolio of Mario Fransiskus Sitepu, a Full Stack Developer and AI Engineer building scalable web and AI applications.",
  alternates: {
    canonical: "/",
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

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${appUrl}/#website`,
        url: appUrl,
        name: "Mario Fransiskus Sitepu Portfolio",
        description: "Full-stack developer and AI engineer creating digital experiences that respect humans and scale with clarity.",
        publisher: {
          "@id": `${appUrl}/#person`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": `${appUrl}/#person`,
        name: "Mario Fransiskus Sitepu",
        url: appUrl,
        image: `${appUrl}/imgpp.jpg`,
        sameAs: [
          "https://github.com/MarioSitepu",
          "https://www.linkedin.com/in/mariofransiskussitepu",
          "https://instagram.com/mario_stp_",
        ],
        jobTitle: "Full Stack Developer & AI Engineer",
        worksFor: {
          "@type": "Organization",
          name: "Freelance",
        },
      },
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
