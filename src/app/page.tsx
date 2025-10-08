import { Contact } from "@/components/sections/contact";
import { Courses } from "@/components/sections/courses";
import { Hero } from "@/components/sections/hero";
import { Mission } from "@/components/sections/mission";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <Courses />
      <Testimonials />
      <Contact />
    </>
  );
}
