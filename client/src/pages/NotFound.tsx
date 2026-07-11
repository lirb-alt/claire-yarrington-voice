/** Resonant Editorial: a clear, gracious dead-end with an immediate route back into the site. */
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="shell not-found-inner">
        <p className="page-index">404</p>
        <p className="eyebrow"><span aria-hidden="true" /> Off the page</p>
        <h1>This note isn’t in the score.</h1>
        <p>The page may have moved, or the address may be incomplete.</p>
        <Link className="button" href="/">
          <ArrowLeft aria-hidden="true" size={18} /> Return home
        </Link>
      </div>
    </section>
  );
}
