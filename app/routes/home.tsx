import { useEffect } from "react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Footer } from "../components/Footer";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  IconTile,
  ProjectIcon,
  SkillCategoryIcon,
} from "../components/Icons";
import { Navbar } from "../components/Navbar";
import { profile } from "../profile";

export function meta() {
  return [
    { title: "Abdessalam Benkorichi | Full-Stack Developer & GenAI Engineer" },
    {
      name: "description",
      content:
        "Full-Stack Developer & GenAI Engineer building scalable web apps and production AI agent systems with Next.js, TypeScript, LangGraph, and MCP.",
    },
  ];
}

export default function Home() {
  useEffect(() => {
    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal-init")
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (reduceMotion) {
      revealElements.forEach((el) => el.classList.add("reveal-show"));
    } else {
      revealElements.forEach((el) => observer.observe(el));
    }

    const parallaxNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );
    const onScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      parallaxNodes.forEach((node) => {
        const speed = parseFloat(node.getAttribute("data-parallax") || "0.1");
        node.style.transform = `translateY(${scrollY * speed}px)`;
      });
    };
    if (!reduceMotion) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (!reduceMotion) window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ─── Hero Section ─────────────────────────────────── */}
      <section className="pt-32 pb-24 hero-surface relative overflow-hidden" aria-label="Introduction">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div
            data-parallax="0.06"
            className="absolute top-10 start-10 w-20 h-20 bg-white rounded-full animate-pulse-slow"
          />
          <div
            data-parallax="0.1"
            className="absolute top-40 end-20 w-16 h-16 bg-white rounded-full animate-pulse-slow"
            style={{ animationDelay: "1s" }}
          />
          <div
            data-parallax="0.08"
            className="absolute bottom-20 start-1/4 w-12 h-12 bg-white rounded-full animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          />
          <div
            data-parallax="0.05"
            className="absolute top-1/2 end-1/3 w-8 h-8 bg-white rounded-full animate-pulse-slow"
            style={{ animationDelay: "0.5s" }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="reveal-init">
              <div className="mb-8 flex justify-center">
                <Badge variant="dark" className="px-4 py-1.5 text-sm">
                  <span className="w-2 h-2 rounded-full bg-primary-muted animate-pulse" aria-hidden="true" />
                  <span>Available for new projects</span>
                </Badge>
              </div>

              <h1 className="heading-1 text-white mb-5">
                Hello, I&apos;m{" "}
                <span className="text-accent">{profile.name}</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 mb-7 font-medium">
                {profile.role}
              </p>
              <p className="text-base sm:text-lg text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                {profile.tagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4 reveal-init">
              <Button to="/portfolio" color="white" size="lg" ariaLabel="View my portfolio">
                View My Work
              </Button>
              <Button to="/contact" variant="outline" color="outline-white" size="lg" ariaLabel="Contact Abdessalam">
                Contact Me
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Technical Skills Section ─────────────────────── */}
      <section className="py-24 bg-slate-50" aria-labelledby="skills-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-init">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Stack &amp; Tooling
            </span>
            <h2 id="skills-heading" className="heading-2 text-slate-900 mt-1 mb-4">
              Technical Expertise
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto">
              A curated toolkit across the full modern stack — from pixel to production AI.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {profile.skills.categories.map((category, catIdx) => (
              <Card
                key={category.label}
                className="reveal-init h-full flex flex-col"
                style={{ transitionDelay: `${catIdx * 80}ms` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <IconTile variant="primary">
                    <SkillCategoryIcon id={category.id} size={20} />
                  </IconTile>
                  <h3 className="heading-3 text-slate-900">
                    {category.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Projects Section ────────────────────── */}
      <section className="py-24 bg-white" aria-labelledby="projects-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-init">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Selected Work
            </span>
            <h2 id="projects-heading" className="heading-2 text-slate-900 mt-1 mb-4">
              Featured Projects
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto">
              Flagship systems I&apos;ve architected and shipped — from SaaS platforms to production AI pipelines.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {profile.featuredProjects.map((project, idx) => (
              <Card
                key={project.id}
                as="article"
                padding="none"
                className="reveal-init group h-full overflow-hidden flex flex-col"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-center group-hover:bg-primary-light/60 transition-colors duration-200">
                  <IconTile variant="primary">
                    <ProjectIcon id={project.id} size={20} />
                  </IconTile>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h3 className="heading-3 text-slate-900 mb-3 group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-1">
                    {project.impact}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {(project.liveUrl || project.sourceUrl) && (
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100 mt-auto">
                      {project.liveUrl && (
                        <Button
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="md"
                          color="primary"
                          className="flex-1"
                          ariaLabel={`Live demo of ${project.title}`}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRightIcon size={16} />
                        </Button>
                      )}
                      {project.sourceUrl && (
                        <Button
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="md"
                          variant="outline"
                          className="flex-1"
                          ariaLabel={`GitHub repository for ${project.title}`}
                        >
                          <GitHubIcon size={16} />
                          <span>GitHub Repo</span>
                          <ArrowUpRightIcon size={16} />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 reveal-init">
            <Button to="/portfolio" color="primary" variant="filled" size="md">
              <span>View All Projects</span>
              <ArrowRightIcon size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* ─── CTA Section ──────────────────────────────────── */}
      <section className="py-24 cta-surface relative overflow-hidden" aria-label="Call to action">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="reveal-init max-w-3xl mx-auto">
            <h2 className="heading-2 text-white mb-6">
              Got a project in mind?
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed">
              Whether it&apos;s a web app, an AI agent system, or a complex SaaS platform — let&apos;s build something remarkable together.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button to="/contact" color="amber" size="lg" ariaLabel="Start a project">
                Start Your Project
              </Button>
              <Button to="/services" variant="outline" color="outline-white" size="lg" ariaLabel="View services">
                View Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
