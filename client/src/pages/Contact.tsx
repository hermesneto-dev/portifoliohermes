import { Github, Linkedin, MessageCircle, MoveUpRight } from "lucide-react";
import Card from "../components/Card";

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

export default function Contact() {
  return (
    <div className="page-view page-wrap page-enter contact-page">
      <header className="page-heading">
        <p className="section-kicker"><span>03</span> / CONTATO</p>
        <h1>Uma boa ideia<br />começa com um <span className="muted-heading">oi.</span></h1>
        <p className="page-lead">Estou por aqui para trocar ideias sobre tecnologia, estudos e projetos.</p>
      </header>

      <section className="contact-grid" aria-label="Canais de contato">
        {contactLinks.map(({ label, detail, href, icon: Icon }) => (
          <Card className="contact-card" key={label}>
            <a href={href} target="_blank" rel="noreferrer" aria-label={`${label}: ${detail}`}>
              <span className="contact-link-icon"><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
              <span className="contact-link-copy"><strong>{label}</strong><small>{detail}</small></span>
              <MoveUpRight className="contact-link-arrow" size={17} aria-hidden="true" />
            </a>
          </Card>
        ))}
      </section>

      <p className="contact-note">Prefere conversar diretamente? <a href="https://wa.me/5598985431601" target="_blank" rel="noreferrer">Me chame pelo WhatsApp <MoveUpRight size={13} aria-hidden="true" /></a></p>
    </div>
  );
}
