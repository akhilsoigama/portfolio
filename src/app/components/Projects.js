"use client";
import React, { memo, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Clock, ExternalLink, Wrench } from "lucide-react";
import { GitHubIcon } from "./SocialIcons";

const CATEGORY_FILTERS = [
  "All",
  "EdTech / LMS",
  "Research / Signal Processing",
  "Education / Business Website",
];

const STATUS_STYLES = {
  live: "border-emerald-200/90 bg-emerald-50/95 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/80 dark:text-emerald-300",
  prototype:
    "border-amber-200/90 bg-amber-50/95 text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/80 dark:text-amber-300",
  development:
    "border-indigo-200/90 bg-indigo-50/95 text-indigo-700 dark:border-cyan-500/30 dark:bg-cyan-950/80 dark:text-cyan-300",
};

const StatusIcon = ({ tone }) => {
  if (tone === "live") {
    return <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  if (tone === "prototype") {
    return <Wrench className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  return <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />;
};

const ProjectCard = memo(function ProjectCard({ project }) {
  const statusClass = STATUS_STYLES[project.statusTone] || STATUS_STYLES.development;
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/5">
      <div
        className={`relative h-44 w-full overflow-hidden sm:h-48 ${
          project.imageSurface || "bg-gray-100 dark:bg-gray-900"
        }`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className={`${
            project.imageFit === "contain"
              ? "object-contain p-7 transition-transform duration-500 group-hover:scale-105"
              : "object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          }`}
        />
        {project.imageFit !== "contain" && (
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/45 via-transparent to-transparent" />
        )}

        {project.status && (
          <span
            className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${statusClass}`}
          >
            <StatusIcon tone={project.statusTone} />
            <span>{project.status}</span>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-cyan-400">
          {project.category}
        </p>

        <h3 className="mt-1.5 text-xl font-semibold text-gray-900 dark:text-white">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5 text-xs text-gray-700 dark:text-gray-300">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-cyan-400"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-[11px] font-medium text-gray-700 dark:border-white/10 dark:bg-white/10 dark:text-gray-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-2.5 border-t border-gray-200/80 pt-4 dark:border-white/10">
            {hasLinks ? (
              <>
                {project.liveUrl && (
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:bg-cyan-500 dark:text-gray-950 dark:hover:bg-cyan-400"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </Link>
                )}
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-800 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </Link>
                )}
              </>
            ) : (
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                {project.footerNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
});

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const projects = useMemo(
    () => [
      {
        title: "RuralSpark",
        category: "EdTech / Learning Management System",
        filterGroup: "EdTech / LMS",
        status: "Live",
        statusTone: "live",
        image: "/projects/ruralspark-hero.webp",
        imageFit: "cover",
        imageAlt:
          "Students learning in a classroom supported by the RuralSpark AI-powered learning management platform",
        description:
          "AI-powered, offline-first LMS supporting students, teachers, and institutes in low-connectivity environments.",
        highlights: [
          "Offline PWA caching via Workbox & IndexedDB",
          "Groq AI chatbot, RAG courses & quiz generator",
          "Multi-institute RBAC & topic-wise tracking",
        ],
        techStack: [
          "React",
          "TypeScript",
          "AdonisJS 6",
          "PostgreSQL",
          "IndexedDB",
          "PWA",
        ],
        liveUrl: "https://ruralspark.me",
        githubUrl: "https://github.com/akhilsoigama/hackthon-web",
      },
      {
        title: "InfraSocket",
        category: "Research / Signal Processing",
        filterGroup: "Research / Signal Processing",
        status: "Software Prototype",
        statusTone: "prototype",
        image: "/projects/infrasocket-logo.png",
        imageFit: "contain",
        imageSurface:
          "bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950",
        imageAlt:
          "InfraSocket atmospheric infrasound transducer and waveform emblem",
        description:
          "Proposed low-cost infrasound monitoring prototype pairing a DSP waveform analyzer with planned sensor hardware.",
        highlights: [
          "Electron & Plotly.js live waveform UI + FFT / STFT",
          "MiniSEED (ObsPy) / CSV replay & IsolationForest demo",
          "Raspberry Pi 5 + DLVR sensor hardware planned",
        ],
        techStack: [
          "React",
          "TypeScript",
          "Python",
          "FastAPI",
          "NumPy",
          "SciPy",
          "Scikit-learn",
          "PostgreSQL",
        ],
        footerNote: "Software DSP implemented • Hardware & calibration pending",
      },
      {
        title: "Meraki Group Tuition Classes",
        category: "Education / Business Website",
        filterGroup: "Education / Business Website",
        status: "In Development",
        statusTone: "development",
        image: "/projects/meraki-logo.png",
        imageFit: "contain",
        imageSurface:
          "bg-gradient-to-br from-teal-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/50",
        imageAlt: "Meraki Group Tuition Classes brand emblem",
        description:
          "Responsive web platform & PWA for Meraki Group Tuition Classes (Classes 9–12), with an academic portal and upcoming public site.",
        highlights: [
          "Mobile-first Student & Admin PWA portals",
          "Attendance, fees, timetables & marksheets",
          "Public showcase & inquiry form in development",
        ],
        techStack: [
          "React",
          "TypeScript",
          "HeroUI",
          "tRPC",
          "Fastify",
          "Drizzle ORM",
          "PostgreSQL",
        ],
        footerNote: "In Development • Portal active; public site upcoming",
      },
    ],
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return projects;
    }
    return projects.filter((project) => project.filterGroup === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative overflow-hidden bg-gradient-to-b from-white via-gray-50/70 to-gray-50 px-4 py-20 sm:px-6 dark:from-gray-950/30 dark:via-gray-950/40 dark:to-black/40"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-12 h-80 w-[44rem] max-w-full -translate-x-1/2 rounded-full bg-indigo-200/30 blur-3xl dark:bg-cyan-500/10" />
      </div>

      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
            Projects
          </p>
          <h2
            id="projects-title"
            className="mt-4 text-3xl font-semibold text-gray-900 dark:text-white sm:text-4xl md:text-5xl"
          >
            Selected engineering &amp; product work
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 dark:text-gray-400 md:text-lg">
            Full-stack React, TypeScript, Node.js, and Python applications across EdTech, signal processing, and coaching platforms.
          </p>
        </header>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-9 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORY_FILTERS.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:text-sm ${
                  isActive
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-sm dark:border-cyan-400 dark:bg-cyan-400 dark:text-gray-950"
                    : "border-gray-200 bg-white/80 text-gray-700 hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
