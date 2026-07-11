/** Resonant Editorial: asymmetric hero, chaptered expertise, and an ember-led invitation into coaching. */
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { Eyebrow } from "@/components/SiteLayout";
import { assets, site } from "@/siteData";

const audiences = [
  ["01", "Speakers", "Clarity, presence, stamina, and a voice that supports the message."],
  ["02", "Singers", "Efficient function, expressive range, and technique that remains available in performance."],
  ["03", "Actors", "Vocal freedom, truthful delivery, and preparation for auditions and demanding material."],
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <Eyebrow>Voice coaching for speakers, singers & actors</Eyebrow>
            <h1>Build the voice.<br /><em>Keep the truth.</em></h1>
            <p>
              Claire Yarrington helps people develop a voice that is clear, sustainable, expressive, and ready for the moments that matter.
            </p>
            <div className="hero-actions">
              <a className="button" href={site.mailto}>
                Start a conversation <ArrowUpRight aria-hidden="true" size={18} />
              </a>
              <Link className="text-link" href="/coaching">
                Explore coaching <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </div>
          <figure className="hero-visual">
            <img src={assets.hero} alt="Close view of a studio microphone in an atmospheric rehearsal space" />
            <figcaption><span>Technique</span><span>Expression</span><span>Presence</span></figcaption>
          </figure>
          <p className="hero-side-note">Private coaching · Online and regional</p>
        </div>
      </section>

      <section className="section audience-section">
        <div className="shell">
          <div className="section-heading split-heading">
            <Eyebrow>Three voices. One instrument.</Eyebrow>
            <h2>Work that begins with <em>how you need to be heard.</em></h2>
            <p>
              The technique changes with the person, the material, and the room. The aim remains the same: more reliable choices and less unnecessary effort.
            </p>
          </div>
          <div className="audience-list">
            {audiences.map(([number, title, copy]) => (
              <article className="audience-item" key={number}>
                <p>{number}</p>
                <h3>{title}</h3>
                <span>{copy}</span>
                <Link href="/coaching" aria-label={`Learn about coaching for ${title.toLowerCase()}`}>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section experience-section">
        <div className="shell experience-grid">
          <div className="experience-number" aria-hidden="true">40+</div>
          <div className="experience-copy">
            <Eyebrow>Deep performance perspective</Eyebrow>
            <h2>Four decades across the rehearsal room, stage, and studio.</h2>
            <p>
              Claire’s published career spans performing, directing, choreography, artistic leadership, instruction, and mentoring. She brings that whole-room perspective to the details of one voice.
            </p>
            <Link className="text-link light-link" href="/about">
              Meet Claire <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <div className="experience-facts">
            <div><strong>100+</strong><span>productions directed, produced, or choreographed</span></div>
            <div><strong>1984</strong><span>California Theatre Arts founded</span></div>
            <div><strong>1:1</strong><span>individual attention, shaped to the person</span></div>
          </div>
        </div>
      </section>

      <section className="section philosophy-section">
        <div className="shell philosophy-grid">
          <div className="resonance-rings" aria-hidden="true"><i /><i /><i /><b /></div>
          <div>
            <p className="chapter-label">A practical philosophy</p>
            <h2>Technique is the beginning—not the performance.</h2>
          </div>
          <div>
            <p>
              A useful adjustment should help you do something: stay connected under pressure, move through a register change, communicate a thought, recover from fatigue, or enter an audition with a clearer plan.
            </p>
            <Link className="text-link" href="/approach">
              See the approach <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-cta-section">
        <div className="shell home-cta">
          <div>
            <Eyebrow>Begin where you are</Eyebrow>
            <h2>What would a more reliable voice make possible?</h2>
          </div>
          <a className="button button-light" href={site.mailto}>
            Tell Claire what you’re working toward <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
