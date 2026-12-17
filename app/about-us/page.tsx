import About from "@/components/about-us/About";
import AboutUsHero from "@/components/about-us/AboutUsHero";
import MissionVisionSection from "@/components/about-us/MissionVisionSection";
import TeamSection from "@/components/home/TeamSection";


export default function AboutUs() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <AboutUsHero />
      <About />
      <MissionVisionSection />
      <TeamSection />
    </div>
  );
}
