import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { navigationItems, profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <Link className="footer-brand" to="/" aria-label="Voltar para o início">HERMES</Link>
      <p className="footer-credit">
        {profile.degree} · {profile.university}
      </p>
      <nav className="footer-nav" aria-label="Links do rodapé">
        {navigationItems.slice(1).map((item) => (
          <Link key={item.to} to={item.to}>{item.label}</Link>
        ))}
      </nav>
      <a href="#main-content" className="back-top">
        VOLTAR AO TOPO <ArrowUpRight size={13} aria-hidden="true" />
      </a>
      <span className="footer-code">© {new Date().getFullYear()}</span>
    </footer>
  );
}
