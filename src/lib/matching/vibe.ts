// Client-safe function — no server dependencies
export function generateVibeDescription(subcultures: string[]): string {
  if (subcultures.length === 0) return "Mysterious vibes";

  const vibeMap: Record<string, string> = {
    booktok: "literary",
    gymtok: "fitness-obsessed",
    foodtok: "foodie",
    cleantok: "organized",
    fashiontok: "fashion-forward",
    cottagecore: "whimsical",
    "dark humor": "unhinged",
    beautytok: "glam",
    techtok: "nerdy",
    planttok: "plant parent",
    pettok: "animal lover",
    traveltok: "wanderlust",
    arttok: "creative",
    musictok: "music snob",
    gametok: "gamer",
    studytok: "academic",
    cartok: "car enthusiast",
    DIYtok: "maker",
    financetok: "money-minded",
    spiritualtok: "spiritual",
  };

  const vibes = subcultures
    .map((s) => vibeMap[s.toLowerCase()] ?? s.replace("tok", ""))
    .slice(0, 3);

  if (vibes.length === 1) return `Pure ${vibes[0]} energy`;
  if (vibes.length === 2) return `${vibes[0]} meets ${vibes[1]}`;
  return `${vibes[0]}, ${vibes[1]} with a touch of ${vibes[2]}`;
}
