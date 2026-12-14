import { useEffect, useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigationItems } from "../data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="Hermes, página inicial">
          <img className="site-logo header-logo" src="/logo.png" alt="" />
          <span className="wordmark-name">HERMES</span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => isActive ? "nav-link is-active" : "nav-link"}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <a href="https://github.com/hermesneto-dev" target="_blank" rel="noreferrer" aria-label="GitHub de Hermes">
            <Github size={16} strokeWidth={1.7} />
          </a>
          <a href="https://www.linkedin.com/in/hermes-neto" target="_blank" rel="noreferrer" aria-label="LinkedIn de Hermes">
            <Linkedin size={16} strokeWidth={1.7} />
          </a>
          <ThemeToggle />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Navegação móvel">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => isActive ? "nav-link is-active" : "nav-link"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
