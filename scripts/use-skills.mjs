#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PACKS_DIR = path.join(REPO, "packs");
const PROFILES_DIR = path.join(REPO, "profiles");
const META = JSON.parse(fs.readFileSync(path.join(REPO, "packs.json"), "utf8"));
const PACK_NAMES = Object.keys(META.packs).filter((n) => fs.existsSync(path.join(PACKS_DIR, n)));
const HOME = os.homedir();
const DEFAULT_CONFIG = path.join(HOME, ".config", "opencode", "opencode.json");

const HELP = `use-skills - escolha quais packs de skills o OpenCode carrega

Uso (dentro da pasta kore-skills):
  .\\use-skills.cmd list                lista packs, contagem e selecao atual
  .\\use-skills.cmd status              mostra a selecao configurada
  .\\use-skills.cmd use <pack...>       seleciona exatamente esses packs
  .\\use-skills.cmd add <pack...>       adiciona packs a selecao
  .\\use-skills.cmd remove <pack...>    remove packs da selecao
  .\\use-skills.cmd profile [nome]      aplica um perfil (sem nome, lista os perfis)
  .\\use-skills.cmd on                  ativa todos os packs (perfil full)
  .\\use-skills.cmd off                 desliga todas as skills

Opcoes:
  --config <arquivo>   edita outro opencode.json (padrao: ~/.config/opencode/opencode.json)

O script preserva o restante da configuracao, faz backup em opencode.json.bak
e altera apenas a chave "skills". Abra uma nova sessao depois de mudar.`;

function fail(msg) { console.error("erro: " + msg); process.exit(1); }
function parseArgs(argv) {
  const out = { config: DEFAULT_CONFIG, positional: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--config" || a === "-c") { const v = argv[++i]; if (!v) fail("falta o caminho depois de --config"); out.config = path.resolve(v); }
    else if (a === "--help" || a === "-h" || a === "help") out.positional.push("help");
    else out.positional.push(a);
  }
  return out;
}
function skillCount(pack) {
  const dir = path.join(PACKS_DIR, pack);
  return fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, "SKILL.md"))).length;
}
function packEntry(pack) {
  const rel = path.relative(HOME, REPO);
  if (rel && !rel.startsWith("..") && !path.isAbsolute(rel)) return "~/" + rel.split(path.sep).join("/") + "/packs/" + pack;
  return path.join(REPO, "packs", pack).split(path.sep).join("/");
}
function packFromEntry(entry) {
  const m = String(entry).replace(/\\/g, "/").match(/\/packs\/([^/]+)\/?$/);
  return m ? m[1] : null;
}
function loadConfig(configPath) {
  if (!fs.existsSync(configPath)) fail("config nao encontrado: " + configPath);
  const raw = fs.readFileSync(configPath, "utf8");
  try { return { raw, json: JSON.parse(raw) }; }
  catch (e) { fail("nao consegui ler " + configPath + " como JSON: " + e.message); }
}
function activePacks(json) { return Array.isArray(json.skills) ? json.skills.map(packFromEntry).filter(Boolean) : []; }
function otherEntries(json) { return Array.isArray(json.skills) ? json.skills.filter((e) => !packFromEntry(e)) : []; }
function saveSelection(configPath, packs) {
  const { raw, json } = loadConfig(configPath);
  const unique = [...new Set(packs)];
  const bad = unique.filter((p) => !PACK_NAMES.includes(p));
  if (bad.length) fail("pack(s) desconhecido(s): " + bad.join(", ") + "\nDisponiveis: " + PACK_NAMES.join(", "));
  if (raw.trim() !== "") fs.writeFileSync(configPath + ".bak", raw, "utf8");
  json.skills = unique.map(packEntry);
  let out = JSON.stringify(json, null, 2);
  if (raw.endsWith("\n")) out += "\n";
  fs.writeFileSync(configPath, out, "utf8");
  console.log("Config: " + configPath);
  console.log("Ativos (" + unique.length + " packs, " + unique.reduce((s, p) => s + skillCount(p), 0) + " skills): " + (unique.join(", ") || "(nenhum)"));
  console.log("Abra uma nova sessao do OpenCode para recarregar as skills.");
}
function readProfile(name) {
  const clean = String(name).replace(/\.txt$/i, "");
  const file = path.join(PROFILES_DIR, clean + ".txt");
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, "utf8").split(/\r?\n/).map((l) => l.replace(/#.*$/, "").trim()).filter(Boolean);
}
function profileNames() {
  if (!fs.existsSync(PROFILES_DIR)) return [];
  return fs.readdirSync(PROFILES_DIR).filter((f) => f.endsWith(".txt")).map((f) => f.replace(/\.txt$/, "")).sort();
}
function defaultFolderCount() {
  const p = path.join(HOME, ".config", "opencode", "skills");
  if (!fs.existsSync(p)) return 0;
  return fs.readdirSync(p, { withFileTypes: true }).filter((d) => d.isDirectory()).length;
}
function showList(configPath) {
  const { json } = loadConfig(configPath);
  const active = new Set(activePacks(json));
  console.log("Packs em " + REPO + ":");
  for (const name of PACK_NAMES) {
    const m = META.packs[name];
    console.log((active.has(name) ? "  [x] " : "  [ ] ") + name.padEnd(17) + String(skillCount(name)).padStart(3) + "  " + m.title + " - " + m.description);
  }
  console.log("Total: " + PACK_NAMES.length + " packs, " + PACK_NAMES.reduce((s, p) => s + skillCount(p), 0) + " skills. Ativos agora: " + (active.size ? [...active].join(", ") : "nenhum"));
}
function showStatus(configPath) {
  const { json } = loadConfig(configPath);
  const active = activePacks(json);
  console.log("Config: " + configPath);
  console.log("Packs ativos (" + active.length + "): " + (active.join(", ") || "(nenhum)"));
  console.log("Skills ativas: " + active.reduce((s, p) => s + (PACK_NAMES.includes(p) ? skillCount(p) : 0), 0));
  const other = otherEntries(json);
  if (other.length) console.log("Outras entradas em skills: " + other.join(", "));
  const extra = defaultFolderCount();
  if (extra > 0) console.log("AVISO: ~/.config/opencode/skills ainda tem " + extra + " pastas; elas sempre carregam alem dos packs.");
}

const opts = parseArgs(process.argv.slice(2));
const [cmd = "help", ...rest] = opts.positional;
if (cmd === "help") { console.log(HELP); process.exit(0); }
if (cmd === "list") { showList(opts.config); process.exit(0); }
if (cmd === "status") { showStatus(opts.config); process.exit(0); }
if (cmd === "off") { saveSelection(opts.config, []); process.exit(0); }
if (cmd === "on") { saveSelection(opts.config, PACK_NAMES); process.exit(0); }
if (cmd === "profile") {
  if (!rest.length) {
    console.log("Perfis em " + PROFILES_DIR + ":");
    for (const n of profileNames()) { const list = readProfile(n) || []; console.log("  " + n.padEnd(10) + " " + list.length + " packs: " + list.join(", ")); }
    process.exit(0);
  }
  const list = readProfile(rest[0]);
  if (!list) { console.log("perfil nao encontrado: " + rest[0] + ". Disponiveis: " + profileNames().join(", ")); process.exit(1); }
  saveSelection(opts.config, list);
  process.exit(0);
}
if (cmd === "use" || cmd === "add" || cmd === "remove") {
  if (!rest.length) fail("informe pelo menos um pack. Ex: use core frontend");
  const { json } = loadConfig(opts.config);
  const current = activePacks(json);
  let next;
  if (cmd === "use") next = rest;
  else if (cmd === "add") next = [...current, ...rest];
  else next = current.filter((p) => !rest.includes(p));
  saveSelection(opts.config, next);
  process.exit(0);
}
fail("comando desconhecido: " + cmd + " (use help para ver os comandos)");
