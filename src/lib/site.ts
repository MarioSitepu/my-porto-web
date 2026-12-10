const DEFAULT_SITE_URL = "https://www.mariooo.is-a.dev";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured && !configured.includes("localhost")) {
    return configured.replace(/\/+$/, "");
  }
  return DEFAULT_SITE_URL;
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Mario Fransiskus Sitepu Portfolio";
export const AUTHOR_NAME = "Mario Fransiskus Sitepu";
export const AUTHOR_JOB_TITLE = "Full Stack Developer & AI Engineer";
export const AUTHOR_SAME_AS = [
  "https://github.com/MarioSitepu",
  "https://www.linkedin.com/in/mariofransiskussitepu",
  "https://instagram.com/mario_stp_",
];
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: `${AUTHOR_NAME} - ${AUTHOR_JOB_TITLE}`,
};

export function buildPersonJsonLd(knowsAbout: string[]) {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: AUTHOR_NAME,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/imgpp.jpg`,
    sameAs: AUTHOR_SAME_AS,
    jobTitle: AUTHOR_JOB_TITLE,
    knowsAbout,
  };
}
