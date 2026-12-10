import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

export function slugifyProjectTitle(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
}

export function getProjectSlug(project: {
  id: string;
  title: string;
  titleEn?: string | null;
}): string {
  const base = slugifyProjectTitle(project.titleEn || project.title);
  return base || project.id;
}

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
    const projects = await prisma.project.findMany({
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
        updatedAt: true,
      },
    });

    const seen = new Map<string, number>();
    return projects.map((project) => {
      const baseSlug = getProjectSlug(project);
      const count = seen.get(baseSlug) ?? 0;
      seen.set(baseSlug, count + 1);
      const slug = count === 0 ? baseSlug : `${baseSlug}-${project.id.slice(-6)}`;
      return { ...project, slug };
    });
  },
  ["projects-list"],
  { revalidate: 300, tags: ["projects"] }
);

export const getProjectBySlug = unstable_cache(
  async (slug: string) => {
    const projects = await getProjectsList();
    const matched = projects.find((p) => p.slug === slug || p.id === slug);
    if (!matched) return null;

    const detail = await prisma.project.findUnique({
      where: { id: matched.id },
      select: {
        id: true,
        title: true,
        titleEn: true,
        description: true,
        descriptionEn: true,
        content: true,
        image: true,
        technologies: true,
        github: true,
        demo: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!detail) return null;
    return { ...detail, slug: matched.slug };
  },
  ["project-detail"],
  { revalidate: 300, tags: ["projects"] }
);
