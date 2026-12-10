import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description: "A comprehensive showcase of Mario Fransiskus Sitepu's technical skills, frameworks, tools, and AI engineering stack.",
  alternates: {
    canonical: "/skills",
  },
};

export default function SkillsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
