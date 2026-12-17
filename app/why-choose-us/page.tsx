import FAQSection from "@/components/faqs/FAQSection";
import WhyChooseUSec from "@/components/why-choose-us/WhyChooseUSec";
import WhyChooseUsHero from "@/components/why-choose-us/WhyChooseUsHero";


export default function WhyChooseUs() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <WhyChooseUsHero />
      <WhyChooseUSec />
      <FAQSection />
    </div>
  );
}
