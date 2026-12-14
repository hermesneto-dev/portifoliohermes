import { ArrowUpRight } from "lucide-react";
import Card from "../components/Card";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <div className="page-view page-wrap page-enter">
      <header className="page-heading">
        <p className="section-kicker"><span>02</span> / PROJETOS</p>
        <div className="page-heading-row">
          <div>
            <h1>Ideias em <span className="muted-heading">construção.</span></h1>
            <p className="page-lead">Uma seleção de projetos e estudos que fazem parte da minha trajetória em tecnologia.</p>
          </div>
          <span className="project-count">{String(projects.length).padStart(2, "0")} <small>PROJETOS</small></span>
        </div>
      </header>

      <div className="project-list" aria-label="Lista de projetos">
        {projects.map((project) => (
          <article key={project.number}>
            <Card className="project-card">
              <div className="project-card-top">
                <span className="project-number">{project.number} <span className="project-number-line" /></span>
                <span className="project-area">{project.area}</span>
              </div>
              <div className="project-card-bottom">
                <div>
                  <h2>{project.name}</h2>
                  <p>{project.description}</p>
                </div>
                <span className="project-mark" aria-hidden="true"><ArrowUpRight size={17} strokeWidth={1.5} /></span>
              </div>
            </Card>
          </article>
        ))}
      </div>
      <p className="projects-note"><span aria-hidden="true" /> Os projetos representam trabalhos e estudos em evolução.</p>
    </div>
  );
}
