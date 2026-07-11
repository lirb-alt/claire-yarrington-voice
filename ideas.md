# Design Direction — Claire Yarrington Voice Coaching

## Three Candidate Approaches

### Theme Name: Resonant Editorial
**Very Brief Intro:** A warm, intelligent editorial identity that treats the human voice as both craft and presence. Oversized typography, rhythmic lines, and performance-inspired imagery create authority without theatrical excess.

**Probability:** 0.034

### Theme Name: Quiet Virtuoso
**Very Brief Intro:** A restrained, gallery-like composition built from parchment, charcoal, and finely tuned spacing. The experience feels private, cultivated, and suited to serious one-to-one coaching.

**Probability:** 0.071

### Theme Name: Stage Electric
**Very Brief Intro:** A bolder performance-led direction using dramatic crops, bright spotlight color, and kinetic type. It feels energetic and contemporary, with stronger emphasis on auditions and public performance.

**Probability:** 0.019

## Chosen Approach: Resonant Editorial

### Design Movement

The site will follow **contemporary editorial modernism informed by mid-century arts publishing**. It will combine the clarity of a respected cultural journal with the physicality of breath, resonance, and stagecraft. The design should feel experienced and human rather than clinical, luxurious rather than precious, and current without chasing trends.

### Core Principles

| Principle | Application |
| --- | --- |
| Voice has shape | Layouts use arcs, expanding lines, waveform-like rules, and changing typographic scale to make resonance visible. |
| Authority without distance | Serif display typography conveys experience while plainspoken body copy and warm color keep Claire approachable. |
| Practice becomes presence | Pages move from quiet, close detail toward open, spacious compositions, mirroring the progression from technique to confident expression. |
| Editorial rhythm over component repetition | Sections alternate narrow reading columns, edge-aligned images, pull quotes, and offset panels rather than repeating uniform cards. |

### Color Philosophy

The foundation is **warm bone** rather than pure white, recalling paper, rehearsal rooms, and natural breath. **Near-black ink** provides confident editorial contrast. A deep **stage teal** adds concentration and calm. The ownable accent, **Resonant Ember**, gives key actions a pulse of warmth and courage without becoming loud. Pale apricot and muted sage may appear only as supporting tints. Gradients, if used, must be subtle tonal washes rather than synthetic purple-blue effects.

| Role | Color |
| --- | --- |
| Warm bone | `#F4EFE6` |
| Ink | `#17211F` |
| Stage teal | `#184C4B` |
| Resonant Ember | `#D95D45` |
| Pale apricot | `#F0C9B8` |
| Muted sage | `#A6B7A5` |

### Layout Paradigm

The site uses an **asymmetric editorial spine**. A slim vertical rail and recurring measure marks establish rhythm, while headlines and imagery cross an implied central axis. Hero compositions use a 5/7 split rather than centered stacking. Interior pages begin with compact title fields and then move into staggered reading columns. On mobile, the rail becomes a horizontal measure and layouts collapse into a deliberate single-column sequence without losing hierarchy.

### Signature Elements

The first signature is the **resonance arc**, a set of three imperfect concentric strokes that expands from a small origin point and becomes the brand mark. The second is the **breath line**, a fine rule that subtly thickens or changes color as it travels through a section. The third is the **editorial index**, small numbered labels such as `01 — Foundation` that organize services like chapters in a working score.

### Interaction Philosophy

Interactions should feel responsive and assured. Links reveal a short travelling underline; buttons compress slightly when pressed; navigation transitions are immediate but preserve scroll-to-top behavior. Service details open with short, controlled motion. The contact experience favors direct email and clearly framed next steps over a decorative but nonfunctional form.

### Animation

Initial page content enters in staggered groups with 30–60 ms offsets, using opacity and a maximum 16-pixel vertical translation. Resonance arcs may expand by a few percent once on first view, never loop continuously. Image masks reveal laterally in 450–600 ms only for major hero moments; all routine UI transitions stay below 250 ms. Hover effects use the project’s snappy ease-out curve. Motion must respect `prefers-reduced-motion` and remain fully optional to understanding or navigation.

### Typography System

**Fraunces** is the display face, using soft optical variation and occasional italic emphasis for emotionally important words. It appears in hero headlines, page titles, and short pull statements. **Source Sans 3** is the body and interface face, chosen for clarity, warmth, and strong small-size performance. Headlines should use tight leading and mixed weight rather than all caps. Navigation, labels, and indexes use Source Sans 3 at small sizes with controlled letter spacing. Body text stays between 17 and 20 pixels on desktop and uses generous line height.

### Brand Essence

**Claire Yarrington helps speakers, singers, and actors turn reliable technique into a voice that carries with confidence.**

Personality: **seasoned, perceptive, encouraging**.

### Brand Voice

Headlines should be concise, sensory, and grounded in action. Calls to action sound invitational rather than urgent. Microcopy should clarify the next step without marketing filler. Avoid inflated promises, medical claims, and generic phrases such as “unlock your potential” or “get started today.”

Example headline: **“Build the voice. Keep the truth.”**

Example call to action: **“Tell Claire what you’re working toward.”**

### Wordmark & Logo

The wordmark will pair a custom-feeling high-contrast **CY** monogram with the resonance-arc symbol. The mark itself is a bold, text-free graphic: three offset arcs opening toward a small ember-colored origin point, suggesting breath becoming projection. The header wordmark uses a deliberate typographic lockup rather than Claire’s name in an unmodified default font. The favicon uses only the resonance-arc symbol at a clearly visible scale.

### Signature Brand Color

**Resonant Ember — `#D95D45`**. It represents breath, courage, and the moment a prepared voice enters the room. It is reserved for primary actions, key punctuation, focus states, and the origin point of the resonance mark so it remains unmistakably associated with the brand.

## Site Experience Commitment

Every page and component must reinforce **Resonant Editorial** through asymmetry, typographic hierarchy, warm material color, and the visible metaphor of resonance. Uniform rounded cards, excessive centered layouts, purple gradients, and generic template sections are prohibited. When in doubt: **Does this choice reinforce or dilute our design philosophy?**

## Style Decisions

The resonance motif must work as structure, not decoration: every major page includes at least one arc, breath line, measure system, or score-like index that visibly organizes the composition.

**Resonant Ember `#D95D45` remains a reserved pulse.** It is used for primary actions, origin points, key punctuation, and compact editorial emphasis; large fields rely on warm bone, ink, and stage teal.

Imagery prioritizes intimate rehearsal and coaching cues—hands, notes, breath, posture, and room texture—over generic performance symbolism. Because no verified portrait of Claire is licensed for this project, generated imagery must never imply that a depicted person is Claire.

Interior pages behave as distinct chapters of one publication. About may use an image-led biography crossing; Coaching a scored service register; Approach a notebook-like working method; Contact an open correspondence field. Repetition of the same hero and section rhythm is intentionally avoided.
