import Image from 'next/image';
import type { Project } from '@/data/portfolio';

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className="project-thumb">
        <Image src={project.image} alt={project.imageAlt} width={1466} height={960} sizes="(max-width: 1099px) 100vw, 56vw" />
      </div>
      <div className="project-text">
        <p className="project-meta">
          <strong>{project.company}</strong>
          <span>{project.role}</span>
          <span>{project.status}</span>
        </p>
        <h3>
          {project.headline.map((line) => <span key={line}>{line} </span>)}
        </h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-outcomes">
          {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
        </ul>
        {project.href ? (
          <a className="project-link" href={project.href}>
            View case study <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <p className="project-link is-pending">Case study coming soon</p>
        )}
      </div>
    </article>
  );
}
