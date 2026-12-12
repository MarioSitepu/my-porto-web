import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getProjectsList } from "@/lib/projects";

export const revalidate = 3600;

const STATIC_LAST_MODIFIED = new Date("2026-04-01T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let latestProjectUpdate = STATIC_LAST_MODIFIED;
  let projectEntries: MetadataRoute.Sitemap = [];

  try {
    const projects = await getProjectsList();
    if (projects.length > 0) {
      const maxUpdated = projects.reduce((max, p) => {
        const d = new Date(p.updatedAt);
        return d > max ? d : max;
      }, STATIC_LAST_MODIFIED);
      latestProjectUpdate = maxUpdated;

      projectEntries = projects.map((project) => ({
        url: `${SITE_URL}/projects/${project.slug}`,
        lastModified: new Date(project.updatedAt),
        changeFrequency: "monthly",
        priority: 0.8,
      }));
    }
  } catch {
    // Fallback to static routes if database is unavailable during build
  }

  return [
    {
      url: SITE_URL,
      lastModified: latestProjectUpdate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: latestProjectUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/skills`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: new Date("2026-12-12T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    ...projectEntries,
  ];
}
