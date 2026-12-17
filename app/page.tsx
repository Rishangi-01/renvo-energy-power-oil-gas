import About from "@/components/home/About";
import BlogSection from "@/components/home/BlogSection";
import Hero from "@/components/home/Hero";
import Industries from "@/components/home/Industries";
import LatestProjects from "@/components/home/LatestProjects";
import Partners from "@/components/home/Partners";
import TeamSection from "@/components/home/TeamSection";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <About />
      <Industries />
      <Testimonials />
      <Partners />
      <LatestProjects />
      {/* <TeamSection /> */}
      <WhyChooseUs />
      <BlogSection />
    </div>
  );
}
