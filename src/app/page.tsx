import { Hero } from "@/components/sections/Hero";
import { Catalog } from "@/components/sections/Catalog";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { InstagramShowcase } from "@/components/sections/Instagram";
import { Newsletter } from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Catalog />
      <About />
      <Testimonials />
      <InstagramShowcase />
      <Newsletter />
    </>
  );
}
