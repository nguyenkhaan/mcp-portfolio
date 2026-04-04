import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/layout/Navigation";
import About from "@/features/portfolio/components/About";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background in software engineering, cloud architecture, and DevOps — focused on scalable AWS solutions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <Navigation />
      <main className="pt-20">
        <About />
        <section className="pb-24 px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white"
              asChild
            >
              <Link href="/home#projects">View projects</Link>
            </Button>
            <Button variant="outline" className="border-slate-700 text-slate-300" asChild>
              <Link href="/home#contact">Get in touch</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
