import { ArrowUpRight, CodeXml, Database, Smartphone } from "lucide-react";
import Card from "../components/Card";
import { focusAreas, profile, technologyGroups } from "../data/portfolio";

const focusIcons = [CodeXml, Database, Smartphone];

export default function About() {
  return (
    <div className="page-view page-wrap page-enter">
      <header className="page-heading">
        <p className="section-kicker"><span>01</span> / SOBRE</p>
        <h1>Aprendizado em movimento.<br /><span className="muted-heading">Código com propósito.</span></h1>
        <p className="page-lead">
          Sou {profile.fullName}, estudante de {profile.degree}. Aqui registro o que estou aprendendo e os projetos que desenvolvo ao longo da graduação.
        </p>
      </header>

      <section className="about-overview" aria-label="Formação">
        <div className="about-copy">
          <p className="section-kicker">MINHA FORMAÇÃO</p>
          <h2>Uma base para<br /><span className="muted-heading">seguir criando.</span></h2>
          <p>
            Atualmente curso {profile.degree} na {profile.university} e estou no {profile.period}. Meu foco é transformar cada etapa de estudo em experiências práticas e projetos que possam evoluir com o tempo.
          </p>
        </div>
        <Card className="study-card">
          <span className="study-card-label">FORMAÇÃO ATUAL</span>
          <span className="study-degree">{profile.degree}</span>
          <span className="study-university">{profile.university} <span aria-hidden="true">·</span> {profile.period}</span>
          <span className="study-index">01</span>
        </Card>
      </section>

      <section className="about-section" aria-labelledby="focus-title">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">ÁREAS DE DESENVOLVIMENTO</p>
            <h2 id="focus-title">O que estou <span className="muted-heading">explorando.</span></h2>
          </div>
          <p className="section-side-note">Diferentes frentes.<br />Um caminho em evolução.</p>
        </div>
        <div className="about-focus-list">
          {focusAreas.map((area, index) => {
            const Icon = focusIcons[index];
            return (
              <article className="about-focus-row" key={area.number}>
                <span className="card-index">{area.number}</span>
                <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <ArrowUpRight className="about-focus-arrow" size={14} aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-section technology-module" aria-labelledby="technology-title">
        <div className="technology-heading">
          <div>
            <p className="section-kicker">STACK & FERRAMENTAS</p>
            <h2 id="technology-title">Tecnologias que <span className="muted-heading">utilizo.</span></h2>
          </div>
          <p className="section-side-note">Ferramentas aplicadas<br />em estudos e projetos.</p>
        </div>
        <div className="technology-groups">
          {technologyGroups.map((group) => (
            <div className="technology-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="technology-list">
                {group.items.map(({ name, icon }) => (
                  <span className="technology-chip" key={name}>
                    <svg className="technology-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={icon.path} />
                    </svg>
                    <span>{name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
