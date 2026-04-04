"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/lib/social-icons";
import { Button } from "@/components/ui/button";
import { projects } from "@/constants/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-slate-900"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2
            id="projects-heading"
            className="text-4xl md:text-5xl mb-4 text-white"
          >
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-blue-500 mb-12" aria-hidden />

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden hover:border-blue-500/50 transition-all"
              >
                <div
                  className="h-2 bg-gradient-to-r from-blue-500 to-cyan-500"
                  aria-hidden
                />

                <div className="p-8">
                  <h3 className="text-2xl text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-2 mb-6 list-none p-0 m-0">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <li key={tech}>
                        <span className="inline-block px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-blue-400 text-xs">
                          {tech}
                        </span>
                      </li>
                    ))}
                    {project.techStack.length > 4 && (
                      <li>
                        <span className="inline-block px-2.5 py-1 bg-slate-700/50 border border-slate-600 rounded text-slate-400 text-xs">
                          +{project.techStack.length - 4} more
                        </span>
                      </li>
                    )}
                  </ul>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-slate-600 text-slate-300 hover:bg-blue-500 hover:text-white hover:border-blue-500 group/btn"
                      asChild
                    >
                      <Link href={`/project/${project.id}`}>
                        View Details
                        <ArrowRight
                          className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
                          aria-hidden
                        />
                      </Link>
                    </Button>

                    {project.githubUrl && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-slate-400 hover:text-white"
                        asChild
                      >
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <GitHubIcon className="mr-2 w-4 h-4" />
                          GitHub
                        </a>
                      </Button>
                    )}

                    {project.liveUrl && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-slate-400 hover:text-white"
                        asChild
                      >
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
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
