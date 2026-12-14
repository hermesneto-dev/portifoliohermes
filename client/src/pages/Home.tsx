import { ArrowDownRight, ArrowUpRight, Code2, Database, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { focusAreas, profile, projects } from "../data/portfolio";

const focusIcons = [Code2, Database, Smartphone];

export default function Home() {
  return (
    <>
      <section className="hero page-wrap page-enter" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> PORTFÓLIO <span aria-hidden="true">/</span> ENGENHARIA DE COMPUTAÇÃO</p>
          <h1 id="hero-title">Olá, eu sou<br /><span>{profile.displayName}.</span></h1>
          <p className="hero-intro">
            <strong>{profile.fullName}</strong> — estudante de {profile.degree} na {profile.university}.
            Este espaço reúne meus projetos, estudos e caminhos em tecnologia.
          </p>
          <div className="hero-actions">
            <Link className="button-link button-primary" to="/projetos">Explorar projetos <ArrowDownRight size={16} aria-hidden="true" /></Link>
            <Link className="text-link" to="/sobre">Conheça minha jornada <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
        </div>

        <aside className="hero-aside" aria-label="Informações acadêmicas">
          <span className="hero-aside-index">01 / PERFIL</span>
          <span className="hero-aside-title">Estudante<br />em construção.</span>
          <span className="hero-aside-rule" />
          <span className="hero-aside-detail">{profile.degree}</span>
          <span className="hero-aside-detail">{profile.university} · {profile.period}</span>
          <Link className="hero-aside-link" to="/sobre" aria-label="Ver mais sobre Hermes"><ArrowDownRight size={18} /></Link>
        </aside>
      </section>

      <section className="home-section section-wrap" aria-labelledby="areas-title">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">EM DESENVOLVIMENTO</p>
            <h2 id="areas-title">Áreas que estou<br /><span className="muted-heading">explorando.</span></h2>
          </div>
          <Link className="section-link" to="/sobre">Sobre mim <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
        <div className="focus-grid">
          {focusAreas.map((area, index) => {
            const Icon = focusIcons[index];
            return (
              <Card className="focus-card" key={area.number}>
                <span className="card-index">{area.number}</span>
                <Icon className="focus-icon" size={21} strokeWidth={1.5} aria-hidden="true" />
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="home-section section-wrap home-projects" aria-labelledby="projects-title">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">TRABALHOS SELECIONADOS</p>
            <h2 id="projects-title">Feito em <span className="muted-heading">projeto.</span></h2>
          </div>
          <Link className="section-link" to="/projetos">Ver todos ({projects.length}) <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
        <div className="highlight-grid">
          {projects.slice(0, 3).map((project) => (
            <Card className="highlight-card" key={project.number}>
              <div className="project-card-top">
                <span className="project-number">{project.number} <span className="project-number-line" /></span>
                <span className="project-area">{project.area}</span>
              </div>
              <div className="highlight-card-bottom">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <ArrowUpRight className="project-mark" size={17} aria-hidden="true" />
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
