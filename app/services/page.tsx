import ServiceHero from "@/components/services/ServiceHero";
import ServicesCards from "@/components/services/ServicesCards";


export default function Services() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ServiceHero />
      <ServicesCards />
    </div>
  );
}
