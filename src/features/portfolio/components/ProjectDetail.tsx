"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ExternalLink, CheckCircle2, AlertCircle } from "lucide-react";
import { GitHubIcon } from "@/lib/social-icons";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/project";
import Navigation from "@/components/layout/Navigation";

type ProjectDetailProps = {
  project: Project | undefined;
};

export default function ProjectDetail({ project }: ProjectDetailProps) {
  if (!project) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-4xl text-white mb-4">Project Not Found</h1>
          <Button
            variant="outline"
            className="border-slate-700 text-slate-300"
            asChild
          >
            <Link href="/home">
              <ArrowLeft className="mr-2 w-4 h-4" aria-hidden />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />

      <div className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/home#projects"
              className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
            >
              <ArrowLeft className="mr-2 w-4 h-4" aria-hidden />
              Back to Projects
            </Link>

            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl text-white mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-slate-400 mb-6">{project.description}</p>

              <div className="flex flex-wrap gap-3">
                {project.githubUrl && (
                  <Button
                    variant="outline"
                    className="border-slate-700 text-slate-300 hover:bg-slate-800"
                    asChild
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitHubIcon className="mr-2 w-4 h-4" />
                      View on GitHub
                    </a>
                  </Button>
                )}
                {project.liveUrl && (
                  <Button className="bg-blue-600 hover:bg-blue-700" asChild>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 w-4 h-4" aria-hidden />
                      Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
            aria-labelledby="tech-stack-heading"
          >
            <h2 id="tech-stack-heading" className="text-2xl text-white mb-4">
              Tech Stack
            </h2>
            <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <span className="inline-block px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded text-blue-400">
                    {tech}
                  </span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
            aria-labelledby="problem-heading"
          >
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-amber-400" aria-hidden />
                </div>
                <h2 id="problem-heading" className="text-2xl text-white">
                  Problem Statement
                </h2>
              </div>
              <p className="text-slate-300 leading-relaxed">{project.problem}</p>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
            aria-labelledby="architecture-heading"
          >
            <h2 id="architecture-heading" className="text-2xl text-white mb-4">
              Architecture
            </h2>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-8 mb-6">
              <p className="text-slate-300 leading-relaxed mb-6">
                {project.architecture}
              </p>

              <div className="bg-slate-800 border border-slate-700 rounded-lg p-12 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-slate-700 border border-slate-600 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-slate-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z"
                      />
                    </svg>
                  </div>
                  <p className="text-slate-500">Architecture Diagram Placeholder</p>
                  <p className="text-sm text-slate-600 mt-2">
                    AWS Architecture diagram would be displayed here
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
            aria-labelledby="decisions-heading"
          >
            <h2 id="decisions-heading" className="text-2xl text-white mb-4">
              Key Technical Decisions
            </h2>
            <ul className="space-y-4 list-none p-0 m-0">
              {project.keyDecisions.map((decision) => (
                <li
                  key={decision}
                  className="flex gap-4 p-4 bg-slate-900 border border-slate-800 rounded-lg"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5"
                    aria-hidden
                  />
                  <p className="text-slate-300">{decision}</p>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-12"
            aria-labelledby="challenges-heading"
          >
            <h2 id="challenges-heading" className="text-2xl text-white mb-4">
              Challenges &amp; Solutions
            </h2>
            <div className="space-y-6">
              {project.challenges.map((item, index) => (
                <div
                  key={item.challenge}
                  className="bg-slate-900 border border-slate-800 rounded-lg p-6"
                >
                  <h3 className="text-lg text-white mb-3 flex items-start gap-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-red-400">Challenge:</span>
                  </h3>
                  <p className="text-slate-400 mb-4 ml-8">{item.challenge}</p>

                  <h3 className="text-lg text-white mb-3 flex items-start gap-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-green-400">Solution:</span>
                  </h3>
                  <p className="text-slate-300 ml-8">{item.solution}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
            aria-labelledby="outcome-heading"
          >
            <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-lg p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-blue-400" aria-hidden />
                </div>
                <h2 id="outcome-heading" className="text-2xl text-white">
                  Outcome &amp; Impact
                </h2>
              </div>
              <p className="text-slate-300 leading-relaxed text-lg">
                {project.outcome}
              </p>
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-center pt-8"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
              asChild
            >
              <Link href="/home#projects">
                <ArrowLeft className="mr-2 w-4 h-4" aria-hidden />
                View All Projects
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
