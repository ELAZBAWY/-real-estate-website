"use client";

import dynamic from "next/dynamic";

const ProjectsMap = dynamic(
  () => import("@/components/map/ProjectsMap").then((module) => module.ProjectsMap),
  {
    ssr: false,
    loading: () => <div className="min-h-screen bg-bg pt-24 text-heading" />
  }
);

export default function MapPage() {
  return (
    <div className="pt-20">
      <ProjectsMap />
    </div>
  );
}
