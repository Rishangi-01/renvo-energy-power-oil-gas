import TeamHero from "@/components/team/TeamHero";
import TeamsCards from "@/components/team/TeamsCards";


export default function Team() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TeamHero />
      <TeamsCards />
    </div>
  );
}
