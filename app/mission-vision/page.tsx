import FAQSection from "@/components/faqs/FAQSection";
import MissionVisionHero from "@/components/mission-vision/MissionVisionHero";
import MissionVisionSec from "@/components/mission-vision/MissionVisionSec";

export default function MissionVision() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <MissionVisionHero />
      <MissionVisionSec />
      <FAQSection />
    </div>
  );
}
