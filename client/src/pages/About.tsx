/** Resonant Editorial: biography as a measured arts profile, with archival facts and a quiet rehearsal-room image. */
/** Resonant Editorial: the About chapter crosses intimate rehearsal imagery with an offset career narrative. */
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Eyebrow, PageHero } from "@/components/SiteLayout";
import { assets } from "@/siteData";

export default function About() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="About Claire"
        variant="about"
        title={<>A life in <em>performance</em>—and in helping others find theirs.</>}
        intro="Claire brings the perspective of a performer, director, artistic leader, and teacher to every coaching conversation."
      />

      <section className="section about-profile">
        <div className="shell about-grid">
          <figure className="editorial-image portrait-image">
            <img src={assets.studio} alt="Hands making notes beside a vocal score in a softly lit rehearsal room" />
            <figcaption>Craft is built in the room: one observation, one adjustment, one honest repetition at a time.</figcaption>
          </figure>
          <div className="long-copy">
            <Eyebrow>Four decades across the performing arts</Eyebrow>
            <h2>Experience that sees the whole performer.</h2>
            <p className="lead-copy">
              Claire Yarrington’s published biography traces a career spanning performance, directing, choreography, instruction, and mentoring.
            </p>
            <p>
              She founded California Theatre Arts in Walnut Creek in 1984, creating an integrated program of theatre, voice, and dance. She later served for eight years as Artistic Director of CTA Crossroads Theatre and guided seven regional-theatre seasons.
            </p>
            <p>
              Across more than one hundred musicals, plays, showcases, and revues, Claire has worked from both sides of the rehearsal room—as director and performer. That range gives her a practical understanding of what technique must do when the lights come up, the room changes, or the stakes rise.
            </p>
            <p>
              A summa cum laude graduate of Brigham Young University and formerly with the Royal Academy of Dancing, Claire has spent decades helping performers connect disciplined preparation with expressive freedom.
            </p>
            <Link className="text-link" href="/approach">
              Explore Claire’s approach <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="shell statement-grid">
          <p className="statement-index">A / 01</p>
          <blockquote>
            “Technique should make expression more available—not less human.”
          </blockquote>
          <p>
            Claire’s work is grounded in integrity, close listening, efficient use of time, and practical tools that can travel from the lesson into real performance.
          </p>
        </div>
      </section>
    </>
  );
}
