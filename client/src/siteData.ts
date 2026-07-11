/** Resonant Editorial: factual site data, concise language, and an ember-led visual rhythm. */
export const site = {
  name: "Claire Yarrington",
  descriptor: "Voice Coach",
  email: "Claire@bestlifecoach.online",
  mailto:
    "mailto:Claire@bestlifecoach.online?subject=Voice%20coaching%20inquiry",
  locations: "Online · Northern California · Oregon",
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/coaching", label: "Coaching" },
  { href: "/approach", label: "Approach" },
  { href: "/contact", label: "Contact" },
];

const githubPages = window.location.hostname.endsWith("github.io");
const visual = (githubFile: string, managedPath: string) =>
  githubPages ? `./assets/${githubFile}` : managedPath;

export const assets = {
  mark: visual(
    "claire-resonance-mark.png",
    "/manus-storage/claire-resonance-mark_d1420cac.png",
  ),
  hero: visual(
    "claire-hero-microphone.webp",
    "/manus-storage/claire-hero-microphone-v2_254e5e62.jpg",
  ),
  studio: visual(
    "claire-rehearsal-room.webp",
    "/manus-storage/claire-rehearsal-room-v2_b3aee472.jpg",
  ),
  breath: visual(
    "claire-breath-texture.webp",
    "/manus-storage/claire-breath-texture-v2_25939c84.jpg",
  ),
};
