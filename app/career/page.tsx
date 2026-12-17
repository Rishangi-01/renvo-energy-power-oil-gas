import CareerHero from "@/components/career/CareerHero";
import CareerSection from "@/components/career/CareerSection";


export default function Career() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <CareerHero />
      <CareerSection />
    </div>
  );
}
