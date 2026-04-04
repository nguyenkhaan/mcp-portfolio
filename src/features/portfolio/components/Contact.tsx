"use client";

import { motion } from "motion/react";
import { Mail, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/lib/social-icons";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "harshini.kr@example.com",
      href: "mailto:harshini.kr@example.com",
      color: "blue",
      external: false,
    },
    {
      icon: LinkedInIcon,
      label: "LinkedIn",
      value: "linkedin.com/in/harshini-kr",
      href: "https://linkedin.com",
      color: "cyan",
      external: true,
    },
    {
      icon: GitHubIcon,
      label: "GitHub",
      value: "github.com/harshini-kr",
      href: "https://github.com",
      color: "violet",
      external: true,
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<
      string,
      { bg: string; border: string; text: string; hover: string }
    > = {
      blue: {
        bg: "bg-blue-500/10",
        border: "border-blue-500/20",
        text: "text-blue-400",
        hover: "hover:border-blue-500/50",
      },
      cyan: {
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/20",
        text: "text-cyan-400",
        hover: "hover:border-cyan-500/50",
      },
      violet: {
        bg: "bg-violet-500/10",
        border: "border-violet-500/20",
        text: "text-violet-400",
        hover: "hover:border-violet-500/50",
      },
    };
    return colors[color] ?? colors.blue;
  };

  return (
    <section
      id="contact"
      className="py-24 bg-slate-950"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 id="contact-heading" className="text-4xl md:text-5xl mb-4 text-white">
            Let&apos;s Connect
          </h2>
          <div className="w-20 h-1 bg-blue-500 mb-8 mx-auto" aria-hidden />

          <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
            I&apos;m always interested in hearing about new opportunities,
            interesting projects, or just having a conversation about cloud
            engineering and technology.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactLinks.map((link, index) => {
              const colors = getColorClasses(link.color);
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`p-6 bg-slate-900 border ${colors.border} rounded-lg ${colors.hover} transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
                >
                  <div
                    className={`w-12 h-12 rounded-lg ${colors.bg} border ${colors.border} flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className={`w-6 h-6 ${colors.text}`} aria-hidden />
                  </div>
                  <h3 className="text-white mb-2">{link.label}</h3>
                  <p className={`text-sm ${colors.text} break-all`}>
                    {link.value}
                  </p>
                </motion.a>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white group"
              type="button"
              onClick={() => {
                window.location.href = "mailto:harshini.kr@example.com";
              }}
            >
              <Send className="mr-2 w-5 h-5" aria-hidden />
              Send Message
            </Button>
          </motion.div>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm"
        >
          <p>
            © {new Date().getFullYear()} Harshini Kulandaisamy Ramesh. Built with
            Next.js, TypeScript, and Tailwind CSS.
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
