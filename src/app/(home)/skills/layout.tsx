import { Metadata } from "next";
import { SITE_URL, SITE_NAME, AUTHOR_NAME, DEFAULT_OG_IMAGE } from "@/lib/site";

const title = "Skills";
const description =
  "A comprehensive showcase of Mario Fransiskus Sitepu's technical skills, frameworks, tools, and AI engineering stack.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    title: `${title} | ${AUTHOR_NAME}`,
    description,
    url: `${SITE_URL}/skills`,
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

export default function SkillsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}/skills` },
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
