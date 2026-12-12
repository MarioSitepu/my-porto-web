import { Metadata } from "next";
import { getProjectsList } from "@/lib/projects";
import { resumeData } from "@/data/resume";
import {
  SITE_URL,
  SITE_NAME,
  AUTHOR_NAME,
  DEFAULT_OG_IMAGE,
  buildPersonJsonLd,
} from "@/lib/site";
import { ResumeClient } from "./resume-client";

export const revalidate = 300;

const title = "Resume";
const description =
  "Resume of Mario Fransiskus Sitepu — Full Stack Developer & AI Engineer. Work experience, ITERA education, DBS Coding Camp award, and skills.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: `${title} | ${AUTHOR_NAME}`,
    description,
    url: `${SITE_URL}/resume`,
    siteName: SITE_NAME,
    type: "profile",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${AUTHOR_NAME}`,
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const FEATURED_KEYWORDS = [
  "healo",
  "candidate",
  "wholesale",
  "annel",
  "survey",
  "madu",
];

export default async function ResumePage() {
  const allProjects = await getProjectsList();

  const featuredProjects = FEATURED_KEYWORDS.map((kw) =>
    allProjects.find(
      (p) =>
        p.slug.includes(kw) ||
        p.title.toLowerCase().includes(kw) ||
        p.titleEn.toLowerCase().includes(kw)
    )
  )
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/resume#webpage`,
        url: `${SITE_URL}/resume`,
        name: `${title} | ${AUTHOR_NAME}`,
        description,
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        ...buildPersonJsonLd(resumeData.hardSkills),
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Institut Teknologi Sumatera (ITERA)",
          address: {
            "@type": "PostalAddress",
            addressLocality: "South Lampung",
            addressCountry: "ID",
          },
        },
        award: resumeData.achievements.map((a) => a.titleEn),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}/resume` },
        ],
      },
    ],
  };

  return (
    <div className="container mx-auto px-6 py-24 print:py-4 print:px-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ResumeClient featuredProjects={featuredProjects} />
    </div>
  );
}
