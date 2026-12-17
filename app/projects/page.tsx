import ProjectHero from "@/components/projects/ProjectHero";
import ProjectsCards from "@/components/projects/ProjectsCards";

export default function Projects() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ProjectHero />
      <ProjectsCards />
    </div>
  );
}
