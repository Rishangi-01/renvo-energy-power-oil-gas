import ProjectDetailSec from "@/components/projects/ProjectDetailSec";
import ProjectDetailsHero from "@/components/projects/ProjectDetailsHero";

export default function ProjectDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ProjectDetailsHero />
      <ProjectDetailSec />
    </div>
  );
}
