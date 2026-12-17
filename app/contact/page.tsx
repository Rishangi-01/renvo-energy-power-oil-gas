import ContactHero from "@/components/contact/ContactHero";
import ContactMap from "@/components/contact/ContactMap";
import ContactSection from "@/components/contact/ContactSection";



export default function Contact() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ContactHero />
      <ContactSection />
      <ContactMap />
    </div>
  );
}
