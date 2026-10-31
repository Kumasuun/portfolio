import type { CaseStudy } from '@/data/portfolio';
import Image from 'next/image';
export function CaseStudyCard({project}: {project: CaseStudy}) {
 const content = <><div className="project-media">{project.image && <Image src={project.image} alt={project.title} fill sizes="(max-width: 600px) 85vw, 27vw" />}<ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div><h3>{project.title}</h3><p>{project.secondaryText}</p></>;
 return <article className="project">{project.destination ? <a href={project.destination}>{content}</a> : content}</article>;
}
