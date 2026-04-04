import type { Metadata } from "next";
import Navigation from "@/components/layout/Navigation";
import Hero from "@/features/portfolio/components/Hero";
import About from "@/features/portfolio/components/About";
import Skills from "@/features/portfolio/components/Skills";
import Projects from "@/features/portfolio/components/Projects";
import Contact from "@/features/portfolio/components/Contact";

export const metadata: Metadata = {
  title: "Home",
  alternates: { canonical: "/home" },
};

export default function HomePage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
