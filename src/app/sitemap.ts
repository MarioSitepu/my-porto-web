import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600;

const STATIC_LAST_MODIFIED = new Date("2026-04-01T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let latestProjectUpdate = STATIC_LAST_MODIFIED;
  try {
    const latest = await prisma.project.findFirst({
      orderBy: { updatedAt: "desc" },
      select: { updatedAt: true },
    });
    if (latest?.updatedAt) {
      latestProjectUpdate = latest.updatedAt;
    }
  } catch {
    // Fallback to static date if database is unavailable during build
  }

  return [
    {
      url: `${SITE_URL}/`,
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
      url: `${SITE_URL}/contact`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
