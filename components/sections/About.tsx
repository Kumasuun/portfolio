import { about } from '@/data/portfolio';

export function About() {
  return (
    <section id="about" className="about">
      <div className="about-intro">
        <p className="label">About</p>
        <h2>{about.heading}</h2>
        <p>{about.body}</p>
      </div>
      <div className="experience">
        <h3 className="label">Experience</h3>
        <ol>
          {about.experience.map((job) => (
            <li key={job.role}>
              <p className="label">{job.dates}</p>
              <p className="experience-role">{job.role}</p>
              <p className="experience-detail">{job.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
