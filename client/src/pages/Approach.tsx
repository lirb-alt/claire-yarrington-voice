/** Resonant Editorial: the coaching process unfolds as a breath line from listening through real-world transfer. */
/** Resonant Editorial: the Approach chapter behaves like a working notebook moving from observation to transfer. */
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/SiteLayout";
import { assets, site } from "@/siteData";

const steps = [
  ["01", "Listen", "Begin with the voice you have today, the experience behind it, and the outcome you are working toward."],
  ["02", "Observe", "Notice function, effort, range, habits, and the way technique changes when the material or pressure changes."],
  ["03", "Build", "Choose specific exercises and performance tools that create a clearer, more efficient path—not a generic routine."],
  ["04", "Transfer", "Apply the work to a song, speech, audition, interview, or rehearsal so the new choice becomes available in context."],
];

export default function Approach() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="The coaching process"
        variant="approach"
        title={<>Precise enough for technique. <em>Human enough for art.</em></>}
        intro="Claire’s approach combines close observation, practical experimentation, and performance application in a process shaped around the individual."
      />

      <section className="section approach-visual-section">
        <div className="shell approach-visual-grid">
          <div className="approach-copy">
            <p className="chapter-label">The through-line</p>
            <h2>From effort to choice.</h2>
            <p>
              A reliable voice is not one fixed sound. It is a responsive instrument: able to shift, communicate, recover, and stay connected to intention.
            </p>
            <p>
              The work is holistic without becoming vague. Technique is observed in action, adjustments are tested, and progress is tied to what you actually need to do.
            </p>
          </div>
          <figure className="editorial-image wide-image">
            <img src={assets.breath} alt="A rehearsal notebook with curved breath lines, a pencil, and a listening hand" />
            <figcaption>Listen first. Mark what changes. Build from what the voice reveals.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section process-section">
        <div className="shell process-grid">
          <div className="process-heading">
            <p className="eyebrow"><span aria-hidden="true" /> A session can move through</p>
            <h2>Four connected movements.</h2>
          </div>
          <div className="process-steps">
            {steps.map(([number, title, copy]) => (
              <article key={number} className="process-step">
                <p>{number}</p>
                <h3>{title}</h3>
                <span>{copy}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section ember-cta-section">
        <div className="shell ember-cta">
          <p className="page-index">04 / NEXT</p>
          <h2>Bring the voice you have. Bring the voice you need.</h2>
          <a className="button" href={site.mailto}>
            Tell Claire what you’re working toward <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
