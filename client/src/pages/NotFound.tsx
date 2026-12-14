import { Link, useRouteError } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const error = useRouteError();
  const message = error instanceof Error ? error.message : undefined;

  return (
    <div className="not-found page-wrap page-enter">
      <p className="section-kicker">404 / CAMINHO NÃO ENCONTRADO</p>
      <h1>Esta página<br /><span className="muted-heading">não existe.</span></h1>
      <p>{message ?? "O endereço pode ter mudado ou não estar disponível."}</p>
      <Link className="button-link button-primary" to="/"><ArrowLeft size={15} aria-hidden="true" /> Voltar ao início</Link>
    </div>
  );
}
