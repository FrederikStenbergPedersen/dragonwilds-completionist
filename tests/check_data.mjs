// Checks the rules in AGENTS.md that a machine can verify. Runs in CI next to the smoke test.
//
//   node tests/check_data.mjs                    check everything
//   node tests/check_data.mjs --update-baseline  add new ids to tests/id-baseline.json (never removes or changes one)
//
// tests/id-baseline.json lists every id the site has shipped, with its save-file id(s) and crafting station.
// Ticks are stored by id and imports match by save-file id, so an id that disappears or changes its save-file id
// silently loses people's progress. Taking an id out of the baseline is a maintainer decision, made by hand.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BASELINE = path.join(ROOT, "tests", "id-baseline.json");
const DATA = ["quests", "recipes", "urns", "lore", "journal", "crafting", "buildings", "mounts", "agility", "maps", "skills", "import", "changelog"];

// Load the data files the way the page does: as scripts sharing one scope.
const src = DATA.map(f => fs.readFileSync(path.join(ROOT, "data", f + ".js"), "utf8")).join("\n;\n") +
  "\n;({ MAIN, TERT, SIDE, EXTRA, RECIPES, URNS, LORE, PLANTS, FACTIONS, FAUNA, CRAFTING, BUILDINGS, MOUNTS, COURSES, SKILLS, IMPORT_MAP, CHANGELOG })";
const D = vm.runInNewContext(src, {});

const errors = [];
const fail = (rule, msg) => errors.push(`[${rule}] ${msg}`);

// ---- every tracked entry: id -> { section, name, saveIds, station }
const entries = new Map();
function add(section, id, name, saveIds, station) {
  if (entries.has(id)) fail("unique ids", `${id} is used twice (${entries.get(id).section} and ${section})`);
  entries.set(id, { section, name, saveIds: saveIds.filter(Boolean), station });
}
const grouped = (section, data, withStation) => data.forEach(r => r.g.forEach(g => g.i.forEach(([id, n, , pid]) =>
  add(section, id, n, [pid], withStation ? (g.s || "") : undefined))));
[...D.MAIN, ...D.SIDE.flatMap(s => s.items), ...D.TERT.flatMap(c => c.items), ...D.EXTRA]
  .forEach(q => add("Quests", q.id, q.n, D.IMPORT_MAP.q[q.id] || []));
D.RECIPES.forEach(g => g.items.forEach(r => add("Recipes", r.id, r.unl || r.n, D.IMPORT_MAP.r[r.id] || [])));
grouped("Crafting", D.CRAFTING, true);
grouped("Building", D.BUILDINGS);
grouped("Lore", D.LORE);
grouped("Gathering", D.PLANTS);
grouped("Factions", D.FACTIONS);
grouped("Fauna", D.FAUNA);
grouped("Mounts", D.MOUNTS);
D.COURSES.forEach(c => add("Agility", c.id, c.n, [c.pid]));
D.SKILLS.forEach(s => add("Skills", s.id, s.n, [s.pid]));

// ---- rule: ids and save-file ids are permanent
let base = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, "utf8")) : {};
if (process.argv.includes("--update-baseline")) {
  let added = 0;
  for (const [id, e] of entries) {
    const b = base[id];
    if (!b) { base[id] = { s: e.saveIds, ...(e.station !== undefined ? { st: e.station } : {}) }; added++; continue; }
    for (const p of e.saveIds) if (!b.s.includes(p)) b.s.push(p);                  // extra older save ids are fine
    if (e.station !== undefined && !b.st && e.station && e.station !== "No station") b.st = e.station;
  }
  base = Object.fromEntries(Object.entries(base).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(BASELINE, JSON.stringify(base, null, 0).replace(/\},"/g, '},\n"') + "\n");
  console.log(`Baseline: ${added} new ids added, ${Object.keys(base).length} in total. Nothing was removed or changed.`);
}
for (const [id, b] of Object.entries(base)) {
  const e = entries.get(id);
  if (!e) { fail("permanent ids", `${id} was removed or renamed. Keep the id: ticks are stored under it.`); continue; }
  const lost = b.s.filter(p => !e.saveIds.includes(p));
  if (lost.length) fail("permanent ids", `${id} (${e.name}) lost save-file id ${lost.join(", ")}. Imports match on it.`);
  if (b.st && b.st !== "No station" && (!e.station || e.station === "No station"))
    fail("crafting stations", `${id} (${e.name}) lost its station "${b.st}". Check where the game stores it now.`);
}

// ---- rule: Deluxe Edition and paid-pack content isn't counted as buildable
for (const [id, e] of entries) {
  if (e.section === "Building" && /deluxe|edition|-de2-/.test(id)) fail("no paid content", `${id} (${e.name}) is Deluxe Edition or paid-pack content.`);
}

// ---- rule: README totals match the data
const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
const count = s => [...entries.values()].filter(e => e.section === s).length;
const totals = [["Crafting", /\| Crafting \| All (\d+) /], ["Building", /\| Building \| All (\d+) /], ["Lore", /\| Lore \| All (\d+) /],
  ["Gathering", /\| Gathering \| All (\d+) /], ["Factions", /\| Factions \| All (\d+) /], ["Fauna", /\| Fauna \| All (\d+) /],
  ["Mounts", /\| Mounts \| All (\d+) /], ["Skills", /\| Skills \| All (\d+) /]];
for (const [s, re] of totals) {
  const m = readme.match(re);
  if (!m) fail("readme totals", `README has no "${s}" row in the expected form.`);
  else if (+m[1] !== count(s)) fail("readme totals", `README says ${m[1]} for ${s}, the data has ${count(s)}.`);
}
const urns = D.URNS.reduce((t, r) => t + r.areas.reduce((a, [, n]) => a + n, 0), 0);
const um = readme.match(/\| Urns \| All (\d+) /);
if (um && +um[1] !== urns) fail("readme totals", `README says ${um[1]} urns, the data has ${urns}.`);

// ---- rule: changelog entries are spoiler-free (no quest, region, lore, enemy or mount names)
const names = new Set();
[...D.MAIN.slice(1), ...D.SIDE.flatMap(s => s.items), ...D.TERT.flatMap(c => c.items), ...D.EXTRA].forEach(q => names.add(q.n));
D.SIDE.forEach(s => s.region !== "Brynmoor" && names.add(s.region));
[...D.LORE].forEach(r => { if (!/Brynmoor/.test(r.r)) names.add(r.r); r.g.forEach(g => { if (g.s) names.add(g.s); g.i.forEach(i => names.add(i[1])); }); });
[...D.FACTIONS, ...D.MOUNTS].forEach(r => r.g.forEach(g => g.i.forEach(i => names.add(i[1]))));
// Ordinary words (and early-game names) that happen to be names too.
["Quest", "Castle", "Optional", "Travellers", "Goblin", "Zombie", "Brynmoor"].forEach(w => names.delete(w));
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
D.CHANGELOG.forEach(e => [e.title, ...e.items].forEach(t => {
  for (const n of names) if (n.length >= 4 && new RegExp(`(^|\\W)${esc(n)}(\\W|$)`, "i").test(t))
    fail("spoiler-free changelog", `${e.date} "${t.slice(0, 60)}…" names "${n}".`);
}));

if (errors.length) {
  console.log(errors.join("\n"));
  console.log(`\n${errors.length} problem(s). See AGENTS.md for the rules.`);
  process.exit(1);
}
console.log(`Data checks passed: ${entries.size} entries, ${Object.keys(base).length} in the id baseline.`);
