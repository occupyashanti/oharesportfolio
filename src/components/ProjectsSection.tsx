"use client";

import Link from "next/link";
import { useState } from "react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  SITE_CONFIG,
  type ProjectCategory,
} from "@/data/portfolio";

type FilterKey = "all" | ProjectCategory;

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="work"
      className="section-band"
      aria-labelledby="work-heading"
    >
      <p className="section-kicker">Open source</p>
      <h2 id="work-heading">Selected work</h2>

      <div className="filters" role="group" aria-label="Filter projects">
        {PROJECT_FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={filter === item.key}
            onClick={() => setFilter(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="projects">
        {visibleProjects.map((project) => (
          <article key={project.slug} className="proj">
            <h3>
              <Link
                href={`/projects/${project.slug}`}
                className="proj-title-link"
              >
                {project.name}
              </Link>
            </h3>

            <p className="proj-summary">{project.summary}</p>
            <p className="proj-stack">{project.tags.join(" · ")}</p>

            <div className="proj-links">
              <Link href={`/projects/${project.slug}`}>Details</Link>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-link"
              >
                GitHub repository
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="more">
        <a
          className="text-link"
          href={SITE_CONFIG.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View all repositories on GitHub
        </a>
      </p>
    </section>
  );
}
