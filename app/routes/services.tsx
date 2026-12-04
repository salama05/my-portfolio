import { useEffect } from "react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Footer } from "../components/Footer";
import {
  ArrowRightIcon,
  CheckIcon,
  IconTile,
  ServicePillarIcon,
  WorkflowStepIcon,
} from "../components/Icons";
import { Navbar } from "../components/Navbar";
import { profile } from "../profile";

export function meta() {
  return [
    { title: `Services — ${profile.name} | Full-Stack Developer & GenAI Engineer` },
    {
      name: "description",
      content:
        "End-to-end engineering services spanning full-stack web apps, SaaS platforms, and production AI agent systems.",
    },
    { property: "og:title", content: `Services — ${profile.name}` },
    {
      property: "og:description",
      content:
        "End-to-end engineering services spanning full-stack web apps, SaaS platforms, and production AI agent systems.",
    },
  ];
}

const workflowSteps = [
  {
    step: "01",
    title: "Discovery & Architecture",
    description:
      "Clarifying functional requirements, user journeys, data modeling, API contracts, security boundaries, and choosing the optimal tech stack for scalability.",
  },
  {
    step: "02",
    title: "Iterative Build & Integration",
    description:
      "Rapid sprint delivery with clean TypeScript code, modular components, reactive state management, and continuous progress demonstrations.",
  },
  {
    step: "03",
    title: "Testing & Reliability",
    description:
      "Rigorous end-to-end validation, edge-case hardening, authentication flow testing, mobile responsiveness checks, and AI prompt/workflow evaluation.",
  },
  {
    step: "04",
    title: "Launch & Handover",
    description:
      "Smooth production deployment with health checks, error monitoring setup, clean technical documentation, code handover, and ongoing support.",
  },
];

export default function Services() {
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
        aria-label="Services header"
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
                <span>Engineering Capabilities</span>
              </Badge>
            </div>

            <h1 className="heading-1 text-white mb-6">
              Engineering Services
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              End-to-end engineering services spanning full-stack web apps, SaaS platforms, and production AI agent systems.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 3 Core Service Pillars ───────────────────────── */}
      <section className="py-20 bg-white" aria-labelledby="services-pillars-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-init">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              What I Deliver
            </span>
            <h2 id="services-pillars-heading" className="heading-2 text-slate-900 mt-1 mb-4">
              Core Engineering Pillars
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
              Production-focused technical services tailored for founders, startups, and growing enterprises.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {profile.services.map((pillar, idx) => (
              <Card
                key={pillar.id}
                as="article"
                padding="none"
                className="h-full flex flex-col justify-between reveal-init overflow-hidden group"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div>
                  <div className="p-7 pb-5 border-b border-slate-200 bg-slate-50">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <IconTile variant="primary">
                        <ServicePillarIcon id={pillar.id} size={20} />
                      </IconTile>
                      <Badge variant="primary">{pillar.badge}</Badge>
                    </div>
                    <h3 className="heading-3 text-slate-900 group-hover:text-primary transition-colors duration-200">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="p-7">
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-3">
                        Key Deliverables:
                      </h4>
                      <ul className="space-y-2.5">
                        {pillar.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs text-slate-600 leading-normal">
                            <CheckIcon size={16} className="text-primary mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2.5">
                        Technologies:
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {pillar.technologies.map((tech) => (
                          <Badge key={tech} variant="default">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-7 pt-0">
                  <Button
                    to="/contact"
                    size="md"
                    color="primary"
                    className="w-full"
                    ariaLabel={`Inquire about ${pillar.title}`}
                  >
                    <span>Start a Project</span>
                    <ArrowRightIcon size={16} />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How I Work (Process Section) ─────────────────── */}
      <section className="py-20 bg-slate-50" aria-labelledby="process-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-init">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Methodology
            </span>
            <h2 id="process-heading" className="heading-2 text-slate-900 mt-1 mb-4">
              How I Work
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
              A transparent, reliable 4-step workflow turning complex requirements into production reality.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step, idx) => (
              <Card
                key={step.step}
                padding="md"
                className="h-full flex flex-col justify-between reveal-init relative"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-primary/40 font-heading">
                      {step.step}
                    </span>
                    <IconTile variant="primary">
                      <WorkflowStepIcon step={step.step} size={20} />
                    </IconTile>
                  </div>
                  <h3 className="heading-3 text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Closing Call to Action ───────────────────────── */}
      <section
        className="py-24 cta-surface relative overflow-hidden"
        aria-label="Collaboration call to action"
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
              Ready to Build Your Next Product?
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed">
              Whether you need a full-stack platform, an MVP SaaS, or an autonomous AI agent workflow, let&apos;s turn your vision into production-ready software.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button to="/contact" color="amber" size="lg" ariaLabel="Start a conversation">
                Start a Conversation
              </Button>
              <Button
                to="/portfolio"
                variant="outline"
                color="outline-white"
                size="lg"
                ariaLabel="Inspect real builds"
              >
                Inspect Real Builds
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
