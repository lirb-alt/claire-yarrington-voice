/** Resonant Editorial: coaching offers presented as numbered score movements rather than uniform sales cards. */
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/SiteLayout";
import { site } from "@/siteData";

const offers = [
  {
    number: "01",
    title: "Voice foundations",
    audience: "For any voice",
    copy: "Develop greater ease, consistency, flexibility, range, and dynamic control through work shaped around the way your voice functions now.",
  },
  {
    number: "02",
    title: "Speaking & presence",
    audience: "For speakers and coaches",
    copy: "Build a speaking voice that carries clearly, remains connected under pressure, and supports the message you intend to deliver.",
  },
  {
    number: "03",
    title: "Singing & performance",
    audience: "For singers and actors",
    copy: "Connect vocal choices to character, text, style, and truthful communication—without losing the technical foundation beneath them.",
  },
  {
    number: "04",
    title: "Audition coaching",
    audience: "For high-stakes moments",
    copy: "Prepare material, clarify intention, strengthen presentation, and understand how your choices read to the people on the other side of the table.",
  },
  {
    number: "05",
    title: "Artist development",
    audience: "For the longer arc",
    copy: "Bring voice, repertoire, performance practice, and professional goals into a focused development plan that grows with you.",
  },
];

/** Resonant Editorial: the Coaching chapter reads like a scored service register, not a card catalogue. */
export default function Coaching() {
  return (
    <>
      <PageHero
        index="02"
        eyebrow="Ways to work together"
        variant="coaching"
        title={<>Coaching for the voice you use <em>when it matters.</em></>}
        intro="Private work for speakers, singers, and actors—built around the demands of your voice, your material, and your next meaningful moment."
      />

      <section className="section coaching-list-section">
        <div className="shell">
          <div className="coaching-list">
            {offers.map((offer) => (
              <article key={offer.number} className="coaching-row">
                <p className="offer-number">{offer.number}</p>
                <div>
                  <p className="offer-audience">{offer.audience}</p>
                  <h2>{offer.title}</h2>
                </div>
                <p>{offer.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section coaching-note">
        <div className="shell note-grid">
          <div>
            <p className="eyebrow light-eyebrow"><span aria-hidden="true" /> A careful distinction</p>
            <h2>Support for healthy, sustainable voice use.</h2>
          </div>
          <div>
            <p>
              Coaching can help you notice patterns, reduce unnecessary effort, and rebuild reliable habits. It does not replace evaluation or treatment by a qualified medical professional. Persistent pain, sudden voice loss, or suspected injury should be assessed clinically.
            </p>
            <a className="button button-light" href={site.mailto}>
              Ask whether coaching fits <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
