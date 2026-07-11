/** Resonant Editorial: persistent warm-bone shell, asymmetric brand lockup, crisp navigation, and ember actions. */
/** Resonant Editorial: shared chrome uses score lines, a crafted wordmark, and a reserved ember pulse. */
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { assets, navigation, site } from "@/siteData";

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Claire Yarrington Voice Coach, home">
      <img className="brand-mark" src={assets.mark} alt="" />
      <span className="brand-copy">
        <span className="brand-name"><span>Claire</span> <em>Yarrington</em></span>
        <span className="brand-role">Voice Coach</span>
      </span>
    </Link>
  );
}

function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [location]);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={location === item.href ? "nav-link active" : "nav-link"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a className="button button-small header-cta" href={site.mailto}>
          Start a conversation <ArrowUpRight aria-hidden="true" size={16} />
        </a>
        <button
          type="button"
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <div id="mobile-navigation" className={open ? "mobile-nav open" : "mobile-nav"}>
        <nav className="shell" aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={location === item.href ? "mobile-nav-link active" : "mobile-nav-link"}
            >
              <span>0{index + 1}</span> {item.label}
            </Link>
          ))}
          <a className="button" href={site.mailto}>
            Email Claire <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Brand />
          <p className="footer-note">
            Thoughtful voice coaching for speakers, singers, and actors.
          </p>
        </div>
        <div>
          <p className="footer-label">Work together</p>
          <a className="footer-email" href={`mailto:${site.email}`}>
            Write to Claire <ArrowUpRight aria-hidden="true" size={17} />
          </a>
          <p>{site.locations}</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Claire Yarrington</span>
        <span>Technique · Expression · Presence</span>
      </div>
    </footer>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span aria-hidden="true" /> {children}
    </p>
  );
}

export function PageHero({
  index,
  eyebrow,
  title,
  intro,
  variant = "standard",
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  variant?: "standard" | "about" | "coaching" | "approach" | "contact";
}) {
  return (
    <section className={`page-hero page-hero--${variant}`}>
      <div className="page-hero-score" aria-hidden="true">
        <i />
        <i />
        <i />
        <b />
      </div>
      <div className="shell page-hero-grid">
        <p className="page-index">{index}</p>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
        </div>
        <p className="page-intro">{intro}</p>
      </div>
    </section>
  );
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </div>
  );
}
