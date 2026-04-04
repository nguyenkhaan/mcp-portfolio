"use client";

import { motion } from "motion/react";
import { FileDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/lib/social-icons";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]"
        aria-hidden
      />

      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"
        aria-hidden
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse [animation-delay:1s]"
        aria-hidden
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-4 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full">
            <span className="text-blue-400 text-sm">Available for opportunities</span>
          </div>

          <h1
            id="hero-heading"
            className="text-5xl md:text-7xl mb-4 bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent"
          >
            Harshini Kulandaisamy Ramesh
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-300 mb-6">
            Cloud Engineer (AWS) | Software Engineering Background
          </h2>

          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto">
            Building scalable, cloud-native applications and automated systems
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="bg-blue-600 hover:bg-blue-700 text-white group"
            >
              View Projects
              <ArrowRight
                className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                aria-hidden
              />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
              type="button"
            >
              <FileDown className="mr-2 w-4 h-4" aria-hidden />
              Download Resume
            </Button>
          </div>

          <div className="flex gap-4 justify-center">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-700 border border-slate-700 hover:border-blue-500 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="GitHub profile"
            >
              <GitHubIcon className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-700 border border-slate-700 hover:border-blue-500 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1,
            duration: 0.6,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          aria-hidden
        >
          <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-blue-500 rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
