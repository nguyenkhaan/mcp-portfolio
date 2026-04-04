"use client";

import { motion } from "motion/react";
import { Code2, Cloud, Workflow } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Software Engineering",
      description:
        "Strong foundation in backend development with Python and Java",
    },
    {
      icon: Cloud,
      title: "Cloud Architecture",
      description:
        "Expertise in designing and deploying scalable AWS solutions",
    },
    {
      icon: Workflow,
      title: "DevOps Practices",
      description:
        "Implementing CI/CD pipelines and infrastructure automation",
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 id="about-heading" className="text-4xl md:text-5xl mb-4 text-white">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-500 mb-12" aria-hidden />

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                With{" "}
                <span className="text-blue-400">3.5 years of experience</span> in
                software engineering, I&apos;ve evolved from building backend
                systems to architecting cloud-native solutions on AWS. My
                journey has been driven by a passion for creating scalable,
                efficient infrastructure that solves real-world problems.
              </p>

              <p className="text-lg text-slate-300 leading-relaxed">
                I specialize in{" "}
                <span className="text-blue-400">serverless architectures</span>,{" "}
                <span className="text-blue-400">automated deployment pipelines</span>
                , and{" "}
                <span className="text-blue-400"> infrastructure as code</span>. My
                background in software development gives me a unique perspective
                on cloud engineering — I understand both the application layer
                and the infrastructure that powers it.
              </p>

              <p className="text-lg text-slate-300 leading-relaxed">
                Whether it&apos;s designing a high-throughput data pipeline,
                implementing zero-downtime deployments, or optimizing cloud
                costs, I focus on delivering solutions that are not just
                technically sound, but also maintainable and cost-effective.
              </p>
            </div>

            <div className="space-y-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex gap-4 p-6 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-blue-500/50 transition-colors"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-blue-400" aria-hidden />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl text-white mb-2">{item.title}</h3>
                      <p className="text-slate-400">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
