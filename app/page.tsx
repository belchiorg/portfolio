import Nav from "@/components/Nav";
import Hero from "@/components/hero/Hero";
import SystemsMap from "@/components/sections/SystemsMap";
import CaseStudies from "@/components/sections/CaseStudies";
import Reliability from "@/components/sections/Reliability";
import Philosophy from "@/components/sections/Philosophy";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <SystemsMap />
      <CaseStudies />
      <Reliability />
      <Philosophy />
      <About />
      <Contact />
    </main>
  );
}
