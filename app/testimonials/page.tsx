import TestimonialSec from "@/components/testimonials/TestimonialSec";
import TestimonialsHero from "@/components/testimonials/TestimonialsHero";


export default function Testimonials() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TestimonialsHero />
      <TestimonialSec />
    </div>
  );
}
