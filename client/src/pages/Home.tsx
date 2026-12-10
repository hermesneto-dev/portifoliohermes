import { useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  CodeXml,
  Database,
  Github,
  Linkedin,
  Menu,
  MessageCircle,
  MoveUpRight,
  Smartphone,
  X,
} from "lucide-react";
import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siReact,
  siVite,
} from "simple-icons";

const projects = [
  {
    number: "01",
    name: "Serviço de Avaliação PlusMedia",
    area: "FRONT END",
    description: "Interface para um serviço de avaliação.",
    type: "web",
  },
  {
    number: "02",
    name: "Sistema Portuário Evereste",
    area: "FRONT END",
    description: "Experiência de interface para um sistema portuário.",
    type: "web",
  },
  {
    number: "03",
    name: "Sistema de Automatização de Clínicas",
    area: "BACK END",
    description: "Desenvolvimento do lado servidor de um sistema para clínicas.",
    type: "server",
  },
  {
    number: "04",
    name: "Loja Virtual OutfitMen",
    area: "BACK END + FRONT END",
    description: "Loja virtual de moda masculina, do front ao back end.",
    type: "web",
  },
  {
    number: "05",
    name: "Base do Clássico DayZ",
    area: "LAUNCHER MOBILE",
    description: "Desenvolvimento da base de um launcher mobile para o Clássico DayZ.",
    type: "mobile",
  },
];

const directions = [
  {
    number: "01",
    title: "Front End",
    description: "Interfaces para produtos e serviços digitais.",
    icon: CodeXml,
  },
  {
    number: "02",
    title: "Banco de dados",
    description: "Organização e estruturação de dados para aplicações.",
    icon: Database,
  },
  {
    number: "03",
    title: "Mobile",
    description: "Desenvolvimento da base de um launcher mobile.",
    icon: Smartphone,
  },
];

const technologyGroups = [
  { title: "Front End", items: [{ name: "HTML", icon: siHtml5 }, { name: "CSS", icon: siCss }, { name: "React", icon: siReact }, { name: "Vite", icon: siVite }] },
  { title: "Versionamento", items: [{ name: "Git", icon: siGit }, { name: "GitHub", icon: siGithub }] },
];

const contactLinks = [
  {
    label: "LinkedIn",
    detail: "Conecte-se comigo",
    href: "https://www.linkedin.com/in/hermes-neto",
    icon: Linkedin,
  },
  {
    label: "WhatsApp",
    detail: "(98) 98543-1601",
    href: "https://wa.me/5598985431601",
    icon: MessageCircle,
  },
  {
    label: "GitHub",
    detail: "hermesneto-dev",
    href: "https://github.com/hermesneto-dev",
    icon: Github,
  },
];

const navItems = [
  { label: "Sobre", href: "#sobre" },
  { label: "Atuação", href: "#atuacao" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Hermes, início">
          <img className="site-logo header-logo" src="/logo.png" alt="" />
          <span className="wordmark-name">HERMES</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="header-socials">
          <a href="https://github.com/hermesneto-dev" target="_blank" rel="noreferrer" aria-label="GitHub de Hermes">
            <Github size={17} strokeWidth={1.7} />
          </a>
          <a href="https://www.linkedin.com/in/hermes-neto" target="_blank" rel="noreferrer" aria-label="LinkedIn de Hermes">
            <Linkedin size={17} strokeWidth={1.7} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navegação móvel">
            {navItems.map((item) => (
              <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">PORTFÓLIO <span aria-hidden="true">/</span> ENGENHARIA DE COMPUTAÇÃO</p>
            <h1>Olá, eu sou<br /><span>Hermes.</span></h1>
            <p className="hero-intro">
              <strong>Hermes de Almeida Martins Neto</strong><br />
              Estudante de Engenharia de Computação na Universidade Ceuma. Este portfólio apresenta meus projetos, áreas de atuação e tecnologias que utilizo.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#projetos">Ver projetos <ArrowDownRight size={16} /></a>
              <a className="text-link" href="#contato">Contato <MoveUpRight size={14} /></a>
            </div>
          </div>
          <div className="hero-meta">
            <span>ESTUDANTE · 2º PERÍODO</span>
            <span>UNIVERSIDADE CEUMA</span>
            <a href="#sobre" aria-label="Rolar para a seção Sobre"><ArrowDown size={16} /></a>
          </div>
        </section>

        <section className="intro section-wrap" id="sobre">
          <div className="section-index"><span>01</span><span className="index-line" /> SOBRE</div>
          <div className="intro-content">
            <p className="section-kicker">UM POUCO SOBRE MIM</p>
            <h2>Aprendizado em movimento.<br /><span className="muted-heading">Código com propósito.</span></h2>
            <div className="intro-bottom">
              <p>
                Atualmente curso <strong>Engenharia de Computação</strong> na <strong>Universidade Ceuma</strong> e estou no <strong>2º período</strong>. Neste espaço reúno projetos em Front End, banco de dados e desenvolvimento mobile.
              </p>
              <div className="study-card">
                <span className="study-card-label">FORMAÇÃO ATUAL</span>
                <span className="study-degree">Engenharia de<br />Computação</span>
                <span className="study-university">Universidade Ceuma <span>·</span> 2º Período</span>
                <span className="study-index">2026</span>
              </div>
            </div>
          </div>
        </section>

        <section className="capabilities section-wrap" id="atuacao">
          <div className="section-index"><span>02</span><span className="index-line" /> ATUAÇÃO</div>
          <div className="capabilities-content">
            <div className="section-heading-row">
              <div>
                <p className="section-kicker">ÁREAS DE DESENVOLVIMENTO</p>
                <h2>O que eu <span className="muted-heading">faço.</span></h2>
              </div>
              <p className="section-side-note">Diferentes frentes.<br />Um caminho em evolução.</p>
            </div>
            <div className="capability-list">
              {directions.map(({ number, title, description, icon: Icon }) => (
                <article className="capability-row" key={number}>
                  <span className="capability-number">{number}</span>
                  <Icon className="capability-icon" size={21} strokeWidth={1.5} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ArrowDownRight className="capability-arrow" size={18} />
                </article>
              ))}
            </div>
            <div className="technology-module" aria-labelledby="technology-title">
              <div className="technology-heading">
                <p className="section-kicker">STACK & FERRAMENTAS</p>
                <h3 id="technology-title">Tecnologias que <span className="muted-heading">utilizo.</span></h3>
              </div>
              <div className="technology-groups">
                {technologyGroups.map((group) => (
                  <div className="technology-group" key={group.title}>
                    <h4>{group.title}</h4>
                    <div className="technology-list">
                      {group.items.map(({ name, icon }) => (
                        <span className="technology-chip" key={`${group.title}-${name}`} title={name}>
                          <svg className="technology-icon" viewBox="0 0 24 24" role="img" aria-label={name}>
                            <path d={icon.path} />
                          </svg>
                          <span>{name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="projects section-wrap" id="projetos">
          <div className="section-index"><span>03</span><span className="index-line" /> PROJETOS</div>
          <div className="projects-content">
            <div className="section-heading-row projects-heading">
              <div>
                <p className="section-kicker">TRABALHOS SELECIONADOS</p>
                <h2>Feito em <span className="muted-heading">projeto.</span></h2>
              </div>
              <span className="project-count">05 <span>PROJETOS</span></span>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className={`project-card project-${project.type}`} key={project.number}>
                  <div className="project-card-top">
                    <span className="project-number">{project.number} <span className="project-number-line" /></span>
                    <span className="project-area">{project.area}</span>
                  </div>
                  <div className="project-card-bottom">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                    </div>
                    <span className="project-mark" aria-hidden="true"><ArrowDownRight size={19} strokeWidth={1.4} /></span>
                  </div>
                </article>
              ))}
            </div>
            <p className="projects-note"><span /> Descrições e tecnologias podem ser ampliadas junto com cada projeto.</p>
          </div>
        </section>

        <section className="contact section-wrap" id="contato">
          <div className="section-index"><span>04</span><span className="index-line" /> CONTATO</div>
          <div className="contact-content">
            <p className="section-kicker">VAMOS CONVERSAR?</p>
            <h2>Uma boa ideia<br />começa com um <span className="silver-word">oi.</span></h2>
            <div className="contact-bottom">
              <p>Me encontre nas plataformas abaixo. Estou por aqui para trocar ideias sobre tecnologia e projetos.</p>
              <div className="contact-links">
                {contactLinks.map(({ label, detail, href, icon: Icon }) => (
                  <a className="contact-link" href={href} target="_blank" rel="noreferrer" key={label}>
                    <span className="contact-link-icon"><Icon size={20} strokeWidth={1.6} /></span>
                    <span className="contact-link-copy"><strong>{label}</strong><small>{detail}</small></span>
                    <MoveUpRight className="contact-link-arrow" size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-brand" href="#inicio" aria-label="Voltar ao início">
          <img className="site-logo footer-logo" src="/logo.png" alt="" />
        </a>
        <p>Hermes<br /><span>Engenharia de Computação · Universidade Ceuma</span></p>
        <a href="#inicio" className="back-top">VOLTAR AO TOPO <ArrowDown size={14} /></a>
        <span className="footer-code">© 2026</span>
      </footer>
    </div>
  );
}
