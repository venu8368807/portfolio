
function ProjectCard({ project }) {
  return (
    <div className="row project-card">
      <div className="col-lg-4 col-sm-12">
        <div className="project-wrapper__text">
          <h3 className="project-wrapper__text-title">{project.title}</h3>
          <p className="mb-4">{project.description}</p>
          <a className="cta-btn cta-btn--hero" >
            See Live
          </a>
          <a className="cta-btn text-color-main" >
            Source Code
          </a>
        </div>
      </div>
      
    </div>
  );
}

export default ProjectCard;
