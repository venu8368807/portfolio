
import projects from '../data/projectsData';
import ProjectCard from './ProjectCard';

function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title dark-blue-text">Projects</h2>
        {projects.map((proj, index) => (
          <ProjectCard key={index} project={proj} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
