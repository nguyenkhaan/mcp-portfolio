"use client";

import { motion } from "motion/react";
import { Cloud, Code, Database, Wrench } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      color: "blue",
      skills: [
        "AWS EC2",
        "AWS S3",
        "AWS RDS",
        "AWS Lambda",
        "Docker",
        "CI/CD",
        "Terraform",
        "CloudFormation",
      ],
    },
    {
      icon: Code,
      title: "Backend",
      color: "cyan",
      skills: [
        "Python",
        "Java",
        "REST APIs",
        "Node.js",
        "Microservices",
        "Serverless",
      ],
    },
    {
      icon: Database,
      title: "Databases",
      color: "violet",
      skills: ["MySQL", "MongoDB", "DynamoDB", "PostgreSQL", "Redis"],
    },
    {
      icon: Wrench,
      title: "Tools",
      color: "emerald",
      skills: [
        "Git",
        "GitHub Actions",
        "Jenkins",
        "Linux",
        "Bash",
        "CloudWatch",
        "Grafana",
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string }> =
      {
        blue: {
          bg: "bg-blue-500/10",
          border: "border-blue-500/20",
          text: "text-blue-400",
        },
        cyan: {
          bg: "bg-cyan-500/10",
          border: "border-cyan-500/20",
          text: "text-cyan-400",
        },
        violet: {
          bg: "bg-violet-500/10",
          border: "border-violet-500/20",
          text: "text-violet-400",
        },
        emerald: {
          bg: "bg-emerald-500/10",
          border: "border-emerald-500/20",
          text: "text-emerald-400",
        },
      };
    return colors[color] ?? colors.blue;
  };

  return (
    <section
      id="skills"
      className="py-24 bg-slate-950"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 id="skills-heading" className="text-4xl md:text-5xl mb-4 text-white">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-blue-500 mb-12" aria-hidden />

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => {
              const colors = getColorClasses(category.color);
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-8 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`w-12 h-12 rounded-lg ${colors.bg} border ${colors.border} flex items-center justify-center`}
                    >
                      <Icon className={`w-6 h-6 ${colors.text}`} aria-hidden />
                    </div>
                    <h3 className="text-2xl text-white">{category.title}</h3>
                  </div>

                  <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                    {category.skills.map((skill) => (
                      <li key={skill}>
                        <span className="inline-block px-3 py-1.5 bg-slate-800 border border-slate-700 rounded text-slate-300 text-sm hover:border-blue-500/50 transition-colors">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
