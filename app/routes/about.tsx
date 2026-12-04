import { useEffect } from "react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Footer } from "../components/Footer";
import {
  ArrowRightIcon,
  BotIcon,
  CodeArchitectIcon,
  DatabaseIcon,
  IconTile,
  PaletteIcon,
} from "../components/Icons";
import { Navbar } from "../components/Navbar";
import { profile } from "../profile";

export function meta() {
  return [
    { title: `About — ${profile.name} | Full-Stack Developer & GenAI Engineer` },
    {
      name: "description",
      content:
        "Learn about Abdessalam Benkorichi — Full-Stack Developer & GenAI Engineer with 3+ years of experience building production web platforms, SaaS products, and AI agent systems.",
    },
    { property: "og:title", content: `About — ${profile.name}` },
    {
      property: "og:description",
      content:
        "Learn about Abdessalam Benkorichi — Full-Stack Developer & GenAI Engineer with 3+ years of experience building production web platforms, SaaS products, and AI agent systems.",
    },
  ];
}

export default function About() {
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
        aria-label="About header"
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
                <span>Engineering Background &amp; Philosophy</span>
              </Badge>
            </div>

            <h1 className="heading-1 text-white mb-6">
              About Me
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Full-Stack Developer &amp; GenAI Engineer with 3+ years of experience architecting scalable web platforms, SaaS products, and production AI agent systems.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Core Narrative Section ───────────────────────── */}
      <section className="py-20 bg-white" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Profile & Stats Card */}
            <div className="lg:col-span-5 reveal-init">
              <Card className="text-center">
                <div className="mb-5 flex justify-center">
                  <IconTile variant="primary">
                    <CodeArchitectIcon size={20} />
                  </IconTile>
                </div>

                <h3 className="heading-3 text-slate-900 mb-1">{profile.name}</h3>
                <p className="text-primary font-semibold text-sm mb-4">
                  Full-Stack Developer &amp; GenAI Engineer
                </p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Based in {profile.location} · Building full-stack systems, multi-agent workflows, and AI-native applications.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-6 border-t border-slate-100 text-start">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-2xl font-bold text-primary">3+</div>
                    <div className="text-xs font-semibold text-slate-600 mt-0.5">Years Experience</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-2xl font-bold text-primary">6+</div>
                    <div className="text-xs font-semibold text-slate-600 mt-0.5">Shipped Systems</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-2xl font-bold text-primary">Ship</div>
                    <div className="text-xs font-semibold text-slate-600 mt-0.5">First, Iterate Fast</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-2xl font-bold text-primary">MERN+AI</div>
                    <div className="text-xs font-semibold text-slate-600 mt-0.5">Full Stack Breadth</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Column: Narrative Story */}
            <div className="lg:col-span-7 space-y-6 reveal-init">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  The Journey
                </span>
                <h2 id="story-heading" className="heading-2 text-slate-900 mt-1 mb-6">
                  From Full-Stack Foundations to AI Agent Engineering
                </h2>
              </div>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                I am a self-taught software engineer who has spent the last 3+ years mastering the craft of building scalable web applications. My foundation is built on rigorous computer science principles (<span className="font-semibold text-slate-900">Harvard CS50x</span>), deep fluency with the <span className="font-semibold text-slate-900">MERN stack</span> (MongoDB, Express.js, React, Node.js), and modern frontend architecture using <span className="font-semibold text-slate-900">Next.js</span> and <span className="font-semibold text-slate-900">TypeScript</span>.
              </p>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                As the software landscape shifted toward AI-native systems, I evolved my skill set to encompass <span className="font-semibold text-slate-900">GenAI and Agentic Engineering</span>. Rather than treating LLMs as mere chat widgets, I build production systems: multi-agent orchestrations with <span className="font-semibold text-slate-900">LangGraph</span>, custom tool servers adhering to the <span className="font-semibold text-slate-900">Model Context Protocol (MCP)</span>, and <span className="font-semibold text-slate-900">Agentic RAG</span> pipelines using vector databases like <span className="font-semibold text-slate-900">Pinecone</span> and <span className="font-semibold text-slate-900">pgvector</span>.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button to="/portfolio" color="primary" variant="filled" size="md">
                  <span>View Flagship Projects</span>
                  <ArrowRightIcon size={16} />
                </Button>
                <Button to="/contact" variant="outline" size="md">
                  Get in Touch
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3 Core Pillars of Engineering ────────────────── */}
      <section className="py-20 bg-slate-50" aria-labelledby="pillars-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-init">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Technical Depth
            </span>
            <h2 id="pillars-heading" className="heading-2 text-slate-900 mt-1 mb-4">
              Core Engineering Capabilities
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
              How I architect and deliver production-grade applications from inception to deployment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="h-full flex flex-col justify-between reveal-init">
              <div>
                <div className="mb-6">
                  <IconTile variant="primary">
                    <PaletteIcon size={20} />
                  </IconTile>
                </div>
                <h3 className="heading-3 text-slate-900 mb-3">
                  Frontend Architecture &amp; UX
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Crafting accessible, pixel-perfect user interfaces with modern React paradigms. Focused on server-side rendering, bundle performance, responsive layouts, and fluid micro-interactions.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                {["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "shadcn/ui"].map((t) => (
                  <Badge key={t} variant="default">
                    {t}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="h-full flex flex-col justify-between reveal-init">
              <div>
                <div className="mb-6">
                  <IconTile variant="primary">
                    <DatabaseIcon size={20} />
                  </IconTile>
                </div>
                <h3 className="heading-3 text-slate-900 mb-3">
                  Backend, Data &amp; SaaS Scale
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Building fault-tolerant REST APIs, multi-tenant database models, role-based access control (RBAC), and recurring billing systems. Experienced packaging web apps for desktop with Electron and mobile with Capacitor.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                {["Node.js", "Express.js", "Python", "MongoDB", "Convex", "PostgreSQL", "Clerk", "Stripe", "Electron", "Capacitor"].map((t) => (
                  <Badge key={t} variant="default">
                    {t}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="h-full flex flex-col justify-between reveal-init">
              <div>
                <div className="mb-6">
                  <IconTile variant="primary">
                    <BotIcon size={20} />
                  </IconTile>
                </div>
                <h3 className="heading-3 text-slate-900 mb-3">
                  AI &amp; Agentic Systems
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Orchestrating stateful multi-agent workflows, tool execution, and contextual retrieval pipelines. Integrating real-time audio and text models with safety, caching, and streaming evaluation.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                {["LangGraph", "MCP Tool Servers", "Agentic RAG", "Pinecone", "Gemini 2.0 Flash", "OpenAI APIs", "Ollama"].map((t) => (
                  <Badge key={t} variant="default">
                    {t}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ─── Progression Timeline Section ─────────────────── */}
      <section className="py-20 bg-white" aria-labelledby="milestones-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-init">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Milestones
            </span>
            <h2 id="milestones-heading" className="heading-2 text-slate-900 mt-1 mb-4">
              Progression &amp; Key Milestones
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              A deliberate trajectory from fundamental software engineering to production AI agent systems.
            </p>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-y-0 before:start-5 before:w-0.5 before:bg-slate-200 before:hidden sm:before:block">
            <Card className="reveal-init relative sm:ms-14">
              <div className="hidden sm:flex absolute -start-14 top-7 w-10 h-10 rounded-xl bg-primary items-center justify-center text-white text-xs font-bold shadow-xs">
                1
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="heading-3 text-slate-900">
                  CS Foundations &amp; MERN Stack Engineering
                </h3>
                <Badge variant="primary">2022 – 2023</Badge>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Completed rigorous training through <span className="font-semibold text-slate-900">Harvard CS50x</span>, mastering C, Python, algorithms, memory management, and data structures. Transitioned into full-stack web development with the MERN stack (MongoDB, Express.js, React, Node.js), building relational models, REST APIs, and e-commerce stores.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["CS50x", "MERN Architecture", "REST API Design", "Authentication & JWT"].map((tag) => (
                  <Badge key={tag} variant="default">{tag}</Badge>
                ))}
              </div>
            </Card>

            <Card className="reveal-init relative sm:ms-14">
              <div className="hidden sm:flex absolute -start-14 top-7 w-10 h-10 rounded-xl bg-primary items-center justify-center text-white text-xs font-bold shadow-xs">
                2
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="heading-3 text-slate-900">
                  Production Full-Stack, SaaS &amp; Enterprise Systems
                </h3>
                <Badge variant="primary">2023 – 2025</Badge>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Architected and shipped commercial systems:
              </p>
              <ul className="list-disc list-inside text-slate-600 text-sm space-y-1.5 mb-4 leading-relaxed">
                <li><span className="font-semibold text-slate-900">Salama Public Works ERP:</span> Full-stack ERP for a real public works enterprise with offline-capable mobile deployment via Capacitor, worker attendance, and payroll.</li>
                <li><span className="font-semibold text-slate-900">Salama VET:</span> Veterinary clinic management system for inventory, billing, and treatment records with desktop packaging via Electron.</li>
                <li>Transitioned projects to <span className="font-semibold text-slate-900">Next.js</span>, <span className="font-semibold text-slate-900">TypeScript</span>, and reactive backend services like <span className="font-semibold text-slate-900">Convex</span>.</li>
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {["Next.js App Router", "TypeScript", "Electron Desktop", "Capacitor Mobile", "RBAC & Multi-Tenancy"].map((tag) => (
                  <Badge key={tag} variant="default">{tag}</Badge>
                ))}
              </div>
            </Card>

            <Card className="reveal-init relative sm:ms-14">
              <div className="hidden sm:flex absolute -start-14 top-7 w-10 h-10 rounded-xl bg-primary items-center justify-center text-white text-xs font-bold shadow-xs">
                3
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="heading-3 text-slate-900">
                  AI Agent Engineering &amp; Production GenAI Systems
                </h3>
                <Badge variant="primary">Early 2025</Badge>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Building production GenAI systems that connect state-of-the-art LLMs with real software infrastructure:
              </p>
              <ul className="list-disc list-inside text-slate-600 text-sm space-y-1.5 mb-4 leading-relaxed">
                <li><span className="font-semibold text-slate-900">AI Voice Agent:</span> Multi-tenant appointment booking with real-time Gemini 2.0 Flash voice conversations, Clerk auth, and Stripe billing.</li>
                <li><span className="font-semibold text-slate-900">Salama-AI-Travel:</span> Personalized AI travel planning and trip itinerary generation.</li>
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {["LangGraph", "MCP Tool Servers", "Agentic RAG", "Gemini 2.0 Flash", "Pinecone"].map((tag) => (
                  <Badge key={tag} variant="default">{tag}</Badge>
                ))}
              </div>
            </Card>

            <Card className="reveal-init relative sm:ms-14">
              <div className="hidden sm:flex absolute -start-14 top-7 w-10 h-10 rounded-xl bg-primary items-center justify-center text-white text-xs font-bold shadow-xs">
                4
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="heading-3 text-slate-900">
                  Freelance — Full-Stack, Mobile, Desktop &amp; AI Engineering
                </h3>
                <Badge variant="primary">Sep 2025 – Present</Badge>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Working independently with clients on full-stack web applications, cross-platform mobile and desktop builds, and AI-integrated systems. Projects span custom SaaS tools, internal dashboards, agentic workflows, and RAG-powered assistants.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["Next.js", "React Native / Capacitor", "Electron", "LangGraph", "Agentic RAG", "MCP Tool Servers"].map((tag) => (
                  <Badge key={tag} variant="default">{tag}</Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ─── Call to Action ───────────────────────────────── */}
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
              Let&apos;s Build Something Exceptional
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed">
              Available for full-time engineering roles, high-impact contract builds, and AI-native SaaS product architecture.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button to="/contact" color="amber" size="lg" ariaLabel="Contact Abdessalam">
                Get in Touch
              </Button>
              <Button
                to="/portfolio"
                variant="outline"
                color="outline-white"
                size="lg"
                ariaLabel="View portfolio"
              >
                View My Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
