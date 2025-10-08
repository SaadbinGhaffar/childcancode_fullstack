import { Contact } from "@/components/sections/contact";
import { Courses } from "@/components/sections/courses";
import { Hero } from "@/components/sections/hero";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Courses />
      <Testimonials />
      <Contact />
    </>
  );
}
