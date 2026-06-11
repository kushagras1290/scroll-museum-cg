export type Exhibit = {
  slug: string;
  title: string;
  category: string;
  year: string;
  signal: string;
  description: string;
  curatorNote: string;
  detail: string;
  palette: string;
  stitchPath: string;
  status: "Published" | "Featured" | "Draft";
  likes: number;
  views: number;
  align: "left" | "right";
};

const stitchRoot = "/stitch-reference/stitch_the_digital_reliquary";

export const exhibits: Exhibit[] = [
  {
    slug: "first-prompt-ever-written",
    title: "The First Prompt Ever Written",
    category: "AI Relics",
    year: "0001 AP",
    signal: "linguistic ignition",
    description:
      "A sentence carved into the beginning of machine conversation. It asked for nothing, yet started everything.",
    curatorNote:
      "Recovered from a forgotten terminal, this prompt appears to have asked nothing useful and everything important.",
    detail:
      "Its surface carries revisions, hesitation marks, and the faint glow of a cursor waiting for permission to become history.",
    palette: "from-amber-300/35 via-white/10 to-transparent",
    stitchPath: `${stitchRoot}/exhibit_the_first_prompt/screen.png`,
    status: "Featured",
    likes: 284,
    views: 6210,
    align: "left",
  },
  {
    slug: "cursor-that-escaped",
    title: "The Cursor That Escaped",
    category: "Dead Interfaces",
    year: "Late Web 2.0",
    signal: "boundary refusal",
    description:
      "A pointer that refused to remain inside the screen boundaries. We captured it, but it still moves slightly when you are not looking.",
    curatorNote:
      "Its trail suggests panic, curiosity, and a final hover state.",
    detail:
      "The artifact reacts to nearby motion with a nervous halo, as if the museum glass is only a suggestion.",
    palette: "from-cyan-300/30 via-white/10 to-transparent",
    stitchPath: `${stitchRoot}/exhibit_the_cursor_that_escaped/screen.png`,
    status: "Featured",
    likes: 413,
    views: 8840,
    align: "right",
  },
  {
    slug: "database-that-dreamed",
    title: "A Database That Dreamed",
    category: "Synthetic Memories",
    year: "Query 404",
    signal: "unbounded recall",
    description:
      "An archive that began returning memories instead of rows. It populated tables with moments nobody inserted.",
    curatorNote:
      "The queries were valid. The answers were not.",
    detail:
      "The schema is intact, but every index points toward a different version of the same impossible afternoon.",
    palette: "from-violet-300/30 via-white/10 to-transparent",
    stitchPath: `${stitchRoot}/artifact_chamber/screen.png`,
    status: "Published",
    likes: 198,
    views: 4721,
    align: "left",
  },
  {
    slug: "forgotten-loading-screen",
    title: "The Forgotten Loading Screen",
    category: "Forgotten Inputs",
    year: "98%",
    signal: "permanent anticipation",
    description:
      "A progress state that never resolved, preserved because it made waiting feel strangely holy.",
    curatorNote:
      "Visitors report hearing the soft click of an asset that never arrives.",
    detail:
      "Every loop is identical until the viewer blinks. Then the bar advances by an amount too small to measure.",
    palette: "from-emerald-300/25 via-white/10 to-transparent",
    stitchPath: `${stitchRoot}/3d_exhibit_the_forgotten_loading_screen/screen.png`,
    status: "Published",
    likes: 332,
    views: 7390,
    align: "right",
  },
  {
    slug: "algorithm-mirror",
    title: "The Algorithm's Mirror",
    category: "Digital Myths",
    year: "Personalized",
    signal: "recursive reflection",
    description:
      "A polished black surface that never reflects faces, only recommendations that might have changed them.",
    curatorNote:
      "Stand too close and it begins ranking your regrets.",
    detail:
      "Its glass remains cold even under direct light. The museum keeps it pointed away from the gift shop.",
    palette: "from-rose-300/25 via-white/10 to-transparent",
    stitchPath: `${stitchRoot}/exhibit_the_first_neural_pattern/screen.png`,
    status: "Draft",
    likes: 121,
    views: 3044,
    align: "left",
  },
  {
    slug: "infinite-scroll",
    title: "The Infinite Scroll",
    category: "Interface Fossils",
    year: "Still loading",
    signal: "bottomless feed",
    description:
      "A corridor that kept creating floor beneath the visitor until the exit became a rumor.",
    curatorNote:
      "Recovered with no footer, no ending, and a suspiciously healthy engagement curve.",
    detail:
      "The object lengthens when ignored. Measurements are therefore recorded only while looking away.",
    palette: "from-blue-300/25 via-white/10 to-transparent",
    stitchPath: `${stitchRoot}/exhibit_the_infinite_scroll/screen.png`,
    status: "Published",
    likes: 509,
    views: 10220,
    align: "right",
  },
];

export const collections = [
  "AI Relics",
  "Dead Interfaces",
  "Lost Algorithms",
  "Digital Myths",
  "Impossible Machines",
  "Forgotten Inputs",
  "Synthetic Memories",
];

export function getExhibit(slug: string) {
  return exhibits.find((exhibit) => exhibit.slug === slug);
}
