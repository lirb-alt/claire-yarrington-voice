/** Resonant Editorial: direct, low-friction contact with clear regions and no decorative nonfunctional form. */
import { ArrowUpRight, Mail, MapPin, Monitor } from "lucide-react";
import { PageHero } from "@/components/SiteLayout";
import { site } from "@/siteData";

/** Resonant Editorial: the Contact chapter is an open correspondence field with direct, low-friction next steps. */
export default function Contact() {
  return (
    <>
      <PageHero
        index="04"
        eyebrow="Contact"
        variant="contact"
        title={<>Tell Claire what you’re <em>working toward.</em></>}
        intro="Share a little about your voice, the context in which you use it, and the change you want to make. Claire can then suggest a useful next conversation."
      />

      <section className="section contact-section">
        <div className="shell contact-grid">
          <div className="contact-primary">
            <p className="chapter-label">Direct email</p>
            <h2>Begin with a note.</h2>
            <p>
              Include your goals, whether you are primarily speaking, singing, or acting, and whether you prefer online or in-person coaching.
            </p>
            <a className="contact-email" href={`mailto:${site.email}`}>
              <Mail aria-hidden="true" />
              <span>{site.email}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="contact-details">
            <article>
              <Monitor aria-hidden="true" />
              <div>
                <h3>Online coaching</h3>
                <p>Remote work for speakers, singers, and actors, wherever your next room happens to be.</p>
              </div>
            </article>
            <article>
              <MapPin aria-hidden="true" />
              <div>
                <h3>Regional availability</h3>
                <p>Northern California and Oregon. Ask about current in-person availability when you email.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section inquiry-guide-section">
        <div className="shell inquiry-guide">
          <p className="eyebrow"><span aria-hidden="true" /> Helpful context</p>
          <h2>A useful first note can be simple.</h2>
          <div className="prompt-line"><span>01</span><p>What do you use your voice for now?</p></div>
          <div className="prompt-line"><span>02</span><p>What becomes difficult, inconsistent, or limiting?</p></div>
          <div className="prompt-line"><span>03</span><p>What would meaningful progress make possible?</p></div>
          <a className="button" href={site.mailto}>
            Write to Claire <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
