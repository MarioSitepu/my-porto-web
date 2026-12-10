import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

export const getHomeProjects = unstable_cache(
  async () => {
    return prisma.project.findMany({
      orderBy: { order: "asc" },
      select: {
        id: true,
        title: true,
        titleEn: true,
        description: true,
        descriptionEn: true,
        image: true,
      },
    });
  },
  ["home-projects"],
  { revalidate: 300, tags: ["projects"] }
);

export const getProjectsList = unstable_cache(
  async () => {
    return prisma.project.findMany({
      orderBy: { order: "asc" },
      select: {
        id: true,
        title: true,
        titleEn: true,
        description: true,
        descriptionEn: true,
        image: true,
        technologies: true,
        github: true,
        demo: true,
      },
    });
  },
  ["projects-list"],
  { revalidate: 300, tags: ["projects"] }
);
