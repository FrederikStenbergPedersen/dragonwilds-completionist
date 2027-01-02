// Site changelog, newest first. Shown in the "What's new" panel and written to CHANGELOG.md by tools/build_changelog.py.
// Keep entries spoiler-free: no boss, region, quest or item names a new player wouldn't know yet.
const CHANGELOG = [
  {
    date: "2026-12-31",
    title: "Game update 1.1",
    items: [
      "Updated for game version 1.1, including everything 1.0.2 added.",
      "Added the new skill, the new region, six new quests and two new activities. The quests and the skill import from your save.",
      "Added the new vestige recipes, crafting recipes, building pieces, lore scraps, plants and fish. All of them import from your save.",
      "The map now counts 34 regions, and the save import reads the two new ones.",
      "Added older journal entries that were missing: raw fish, some raid materials, and a few plants, fish and ore deposits. Your totals go up, and importing your save again ticks the ones you have.",
      "Recipes and building pieces from the new paid pack aren't counted.",
      "One older quest and two older building pieces now import from your save too, and four lore scraps that were thought unobtainable are listed.",
    ],
  },
  {
    date: "2026-10-14",
    title: "Small fix",
    items: [
      "Hide found no longer empties the item tabs when No spoilers is on. Those tabs already list only what you've found, so the filter steps aside there.",
    ],
  },
  {
    date: "2026-10-14",
    title: "Game patch 1.0.1 and No spoilers mode",
    items: [
      "Updated for game patch 1.0.1. The game version the site supports now shows under the title.",
      "Added what 1.0.1 brought: a new compost bin, two new skill tomes in two styles, a bigger compost bucket, a new crossbow part and three new lore scraps. All of them import from your save.",
      "Added three quest items that were missing from Crafting, and the two base mounts to the Mounts tab, so it now lists all 19.",
      "Removed a crafting recipe the game has retired.",
      "New No spoilers switch under the title. It hides hints, maps, quest names and regions you haven't reached, and the item tabs only list what you've found. Totals still count the whole game, and Show hint reveals anything early.",
      "Fixed Reset leaving some lore, gathering and factions ticks behind, and unticking those not sticking.",
      "Tidier page: What's new in the footer, fewer boxes, and remaining counts shown with each tab's stats.",
    ],
  },
  {
    date: "2026-10-11",
    title: "Launch",
    items: [
      "Tracks quests, skills, agility courses, recipes, crafting, building, mounts, urns, kebbit burrows, map regions, lore, gathering, factions and fauna, with three completion tiers on top.",
      "Import your progress from your PC save file, and move it between browsers with a backup code.",
    ],
  },
];
