import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Portfolio } from "@/components/sections/Portfolio";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="mx-auto max-w-[120rem] bg-white">
      <Header />
      <Hero />
      <main>
        <About />
        <Portfolio />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
