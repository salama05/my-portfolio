import { useEffect, useMemo, useState } from "react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Footer } from "../components/Footer";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  IconTile,
  ProjectIcon,
  StarIcon,
} from "../components/Icons";
import { Navbar } from "../components/Navbar";
import { profile, type ProjectCategory } from "../profile";

export function meta() {
  return [
    { title: `Portfolio — ${profile.name} | Full-Stack Developer & GenAI Engineer` },
    {
      name: "description",
      content:
        "A curated collection of full-stack web applications, SaaS products, and production AI agent systems built by Abdessalam Benkorichi.",
    },
    { property: "og:title", content: `Portfolio — ${profile.name}` },
    {
      property: "og:description",
      content:
        "A curated collection of full-stack web applications, SaaS products, and production AI agent systems built by Abdessalam Benkorichi.",
    },
  ];
}

type FilterOption = "All" | ProjectCategory;

export default function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("All");

  const filterOptions: FilterOption[] = ["All", "AI & Agents", "SaaS & Full-Stack"];

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "All") return profile.projects;
    return profile.projects.filter((p) => p.category === selectedFilter);
  }, [selectedFilter]);

  const counts = useMemo(() => {
    const allCount = profile.projects.length;
    const aiCount = profile.projects.filter((p) => p.category === "AI & Agents").length;
    const saasCount = profile.projects.filter((p) => p.category === "SaaS & Full-Stack").length;
    return {
      All: allCount,
      "AI & Agents": aiCount,
      "SaaS & Full-Stack": saasCount,
    };
  }, []);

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
      <section
        className="pt-32 pb-24 hero-surface relative overflow-hidden"
        aria-label="Portfolio header"
      >
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div
            data-parallax="0.06"
            className="absolute top-16 start-16 w-32 h-32 bg-white rounded-full animate-pulse-slow"
          />
          <div
            data-parallax="0.1"
            className="absolute top-40 end-24 w-20 h-20 bg-white rounded-full animate-pulse-slow"
            style={{ animationDelay: "1s" }}
          />
          <div
            data-parallax="0.08"
            className="absolute bottom-24 start-1/3 w-16 h-16 bg-white rounded-full animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          />
          <div
            data-parallax="0.05"
            className="absolute top-1/2 end-1/4 w-10 h-10 bg-white rounded-full animate-pulse-slow"
            style={{ animationDelay: "0.5s" }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto reveal-init">
            <div className="mb-6 flex justify-center">
              <Badge variant="dark" className="px-4 py-1.5 text-xs tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                <span>Engineering Showcase</span>
              </Badge>
            </div>

            <h1 className="heading-1 text-white mb-6">
              My Portfolio
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              A curated collection of full-stack web applications, SaaS products, and production AI agent systems I&apos;ve built.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Projects Section & Filter ────────────────────── */}
      <section className="py-20 bg-white" aria-labelledby="projects-list-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
            <div className="text-center sm:text-start">
              <h2 id="projects-list-heading" className="heading-2 text-slate-900">
                All Projects
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Showing {filteredProjects.length} of {profile.projects.length} systems
              </p>
            </div>

            <div
              className="flex flex-wrap items-center justify-center gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {filterOptions.map((filter) => {
                const isActive = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedFilter(filter)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer select-none ${
                      isActive
                        ? "bg-primary text-white border-primary shadow-xs"
                        : "bg-white text-slate-700 border-slate-200 hover:border-primary hover:text-primary"
                    }`}
                    aria-pressed={isActive}
                  >
                    <span>{filter}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {counts[filter]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={project.id}
                as="article"
                padding="none"
                className="group h-full overflow-hidden flex flex-col"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="p-6 min-h-[88px] bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 group-hover:bg-primary-light/60 transition-colors duration-200">
                  <div className="flex items-center gap-3 min-w-0">
                    <IconTile variant="primary">
                      <ProjectIcon id={project.id} size={20} />
                    </IconTile>
                    <Badge variant="default" className="truncate">
                      {project.category}
                    </Badge>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    {project.featured && (
                      <Badge variant="primary">
                        <StarIcon size={16} />
                        <span>Featured</span>
                      </Badge>
                    )}
                    <Badge variant="default">
                      {project.status}
                    </Badge>
                  </div>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h3 className="heading-3 text-slate-900 mb-3 group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                    {project.description}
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
        </div>
      </section>

      {/* ─── CTA Section ──────────────────────────────────── */}
      <section
        className="py-24 cta-surface relative overflow-hidden"
        aria-label="Contact call to action"
      >
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div
            data-parallax="0.07"
            className="absolute top-10 end-10 w-24 h-24 bg-white rounded-full animate-pulse-slow"
          />
          <div
            data-parallax="0.12"
            className="absolute bottom-10 start-10 w-16 h-16 bg-white rounded-full animate-pulse-slow"
            style={{ animationDelay: "1.5s" }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="reveal-init max-w-2xl mx-auto">
            <h2 className="heading-2 text-white mb-6">
              Like what you see?
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed">
              Let&apos;s collaborate on your next web application, SaaS product, or AI agent system.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button to="/contact" color="amber" size="lg" ariaLabel="Contact Abdessalam">
                Contact Me Now
              </Button>
              <Button
                to="/services"
                variant="outline"
                color="outline-white"
                size="lg"
                ariaLabel="Explore engineering services"
              >
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
