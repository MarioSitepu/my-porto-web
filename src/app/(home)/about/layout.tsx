import { Metadata } from "next";
import { SITE_URL, SITE_NAME, AUTHOR_NAME, DEFAULT_OG_IMAGE, buildPersonJsonLd } from "@/lib/site";
import { config } from "@/config";

const title = "About Me";
const description =
  "Learn more about Mario Fransiskus Sitepu, a Full Stack Developer and AI Engineer building modern digital experiences.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `${title} | ${AUTHOR_NAME}`,
    description,
    url: `${SITE_URL}/about`,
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

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: `${title} | ${AUTHOR_NAME}`,
        description,
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      buildPersonJsonLd(config.skills.map((skill) => skill.name)),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}/about` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
