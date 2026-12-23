import { ProjectRow } from '@/components/ui/ProjectRow';
import { projects } from '@/data/portfolio';

export function Work() {
  return (
    <section id="work" className="work">
      <h2 className="section-title">Problems I’ve helped solve</h2>
      <div className="project-list">
        {projects.map((project) => <ProjectRow key={project.id} project={project} />)}
      </div>
    </section>
  );
}
