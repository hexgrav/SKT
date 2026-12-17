import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PACKS_DIR = path.join(REPO, "packs");
const meta = JSON.parse(fs.readFileSync(path.join(REPO, "packs.json"), "utf8")).packs;
function readInfo(mdPath) {
  const t = fs.readFileSync(mdPath, "utf8");
  const fm = t.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) return { name: "", description: "" };
  const get = (k) => { const m = fm[1].match(new RegExp("^" + k + ":\\s*\"?([^\\r\\n]*?)\"?\\s*$", "m")); return m ? m[1].trim() : ""; };
  return { name: get("name"), description: get("description") };
}
const sections = [];
let total = 0;
let packCount = 0;
for (const [pack, m] of Object.entries(meta)) {
  const dir = path.join(PACKS_DIR, pack);
  if (!fs.existsSync(dir)) continue;
  packCount++;
  const ids = fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, "SKILL.md"))).map((d) => d.name).sort();
  const rows = ids.map((id) => { const i = readInfo(path.join(dir, id, "SKILL.md")); return "| \`" + id + "\` | " + (i.description || "—").replace(/\|/g, "\\|") + " |"; });
  total += ids.length;
  sections.push("## " + m.title + " — \`" + pack + "\` (" + ids.length + " skills)\n\n" + m.description + "\n\nAgente: [\`agents/" + pack + ".md\`](agents/" + pack + ".md) — \`mode: all\`, carrega só as skills deste pack.\n\n| Skill | Descrição |\n|---|---|\n" + rows.join("\n") + "\n");
}
const header = ["# Catálogo de skills", "", "Gerado por \`node scripts/build-catalog.mjs\`. Não edite à mão.", "", "Total: **" + total + " skills** em " + packCount + " packs.", ""].join("\n");
fs.writeFileSync(path.join(REPO, "CATALOG.md"), header + "\n" + sections.join("\n"), "utf8");
console.log(JSON.stringify({ total, packs: packCount }));
