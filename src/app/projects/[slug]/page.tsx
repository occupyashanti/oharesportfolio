import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, PROJECTS, SITE_CONFIG } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.name,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} · ${SITE_CONFIG.name}`,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter(
    (item) => item.category === project.category && item.slug !== project.slug
  );

  return (
    <div className="wrap detail-shell">
      <Link href="/#work" className="breadcrumb">
        Back to selected work
      </Link>

      <article>
        <div className="detail-header">
          <h1>{project.name}</h1>
          <p className="detail-lead">{project.overview}</p>
          <p className="detail-stack">{project.tags.join(" · ")}</p>

          <div className="hero-actions">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
            >
              View source on GitHub
            </a>
            <Link href="/#connect" className="text-link">
              Discuss this project
            </Link>
          </div>
        </div>

        <div className="detail-body">
          <div>
            <h2>Implementation focus</h2>
            <ul className="detail-list">
              {project.focusPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Related repositories</h2>
            <ul className="detail-list">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/projects/${item.slug}`}>{item.name}</Link> —{" "}
                  {item.summary}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
