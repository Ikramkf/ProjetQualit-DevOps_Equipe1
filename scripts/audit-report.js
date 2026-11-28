#!/usr/bin/env node
/**
 * Génère un rapport Markdown à partir de `npm audit`.
 *
 * Utilisation :
 *   node scripts/audit-report.js <dossier-de-sortie> [étiquette]
 *       → lance `npm audit --json` sur le dossier courant, puis écrit
 *         <dossier>/npm-audit-<étiquette>.json et <dossier>/npm-audit-<étiquette>.md
 *
 *   node scripts/audit-report.js <dossier-de-sortie> [étiquette] --from <rapport.json>
 *       → n'exécute pas npm audit : relit un rapport JSON déjà enregistré
 *         (utile pour la v0, mesurée sur le tag v0-baseline)
 *
 * Exemples :
 *   node scripts/audit-report.js docs/mesures/v0/securite v0 --from docs/mesures/v0/securite/npm-audit-v0.json
 *   node scripts/audit-report.js docs/mesures/v1/securite v1
 *
 * Aucune dépendance : seulement Node.js (fs, path, child_process).
 */
const fs = require("fs")
const path = require("path")
const { execSync } = require("child_process")

const args = process.argv.slice(2)
if (args.length === 0 || args.includes("--help")) {
  console.log("Usage : node scripts/audit-report.js <dossier-de-sortie> [étiquette] [--from rapport.json]")
  process.exit(args.length === 0 ? 1 : 0)
}

const fromIndex = args.indexOf("--from")
const fromFile = fromIndex >= 0 ? args[fromIndex + 1] : null
const positional = args.filter((a, i) => !(fromIndex >= 0 && (i === fromIndex || i === fromIndex + 1)))
const outDir = positional[0]
const label = positional[1] || "rapport"

const SEVERITIES = ["critical", "high", "moderate", "low", "info"]
const FR = { critical: "Critique", high: "Haute", moderate: "Moyenne", low: "Faible", info: "Info" }

// ---------------------------------------------------------------- 1. lire ou produire le JSON
function readJson(file) {
  // Out-File -Encoding utf8 (PowerShell 5) ajoute un BOM, et `>` écrit en UTF-16 : on gère les deux.
  const buf = fs.readFileSync(file)
  let text
  if (buf[0] === 0xff && buf[1] === 0xfe) text = buf.toString("utf16le")
  else text = buf.toString("utf8")
  return JSON.parse(text.replace(/^﻿/, ""))
}

let raw
if (fromFile) {
  raw = readJson(fromFile)
} else {
  let out
  try {
    out = execSync("npm audit --json", { encoding: "utf8", maxBuffer: 50 * 1024 * 1024 })
  } catch (e) {
    // npm audit sort avec un code d'erreur dès qu'il trouve une faille : le JSON est quand même sur stdout
    out = e.stdout
  }
  raw = JSON.parse(out)
}

fs.mkdirSync(outDir, { recursive: true })
const jsonOut = path.join(outDir, `npm-audit-${label}.json`)
if (!fromFile || path.resolve(fromFile) !== path.resolve(jsonOut)) {
  fs.writeFileSync(jsonOut, JSON.stringify(raw, null, 2) + "\n", "utf8")
}

// ---------------------------------------------------------------- 2. extraire les données
const vulns = Object.values(raw.vulnerabilities || {})
const meta = (raw.metadata && raw.metadata.vulnerabilities) || {}
const deps = (raw.metadata && raw.metadata.dependencies) || {}

const rows = vulns
  .map((v) => {
    const advisories = (v.via || []).filter((x) => typeof x === "object")
    const viaPackages = (v.via || []).filter((x) => typeof x === "string")
    const fix = v.fixAvailable === true
      ? "Oui"
      : v.fixAvailable && typeof v.fixAvailable === "object"
        ? `Oui (${v.fixAvailable.name}@${v.fixAvailable.version}${v.fixAvailable.isSemVerMajor ? ", version majeure" : ""})`
        : "Non"
    return {
      name: v.name,
      severity: v.severity,
      direct: v.isDirect ? "Oui" : "Non",
      range: v.range || "",
      count: advisories.length,
      via: viaPackages,
      advisories,
      fix,
    }
  })
  .sort((a, b) => SEVERITIES.indexOf(a.severity) - SEVERITIES.indexOf(b.severity) || a.name.localeCompare(b.name))

const esc = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ")

// ---------------------------------------------------------------- 3. écrire le Markdown
const date = new Date().toLocaleDateString("fr-FR")
const total = meta.total ?? rows.length
const lines = []
lines.push(`# npm audit — ${label}`)
lines.push("")
lines.push("> Fichier généré automatiquement par `scripts/audit-report.js`. Ne pas modifier à la main : relancer le script.")
lines.push("")
lines.push(`- Date de génération : ${date}`)
lines.push(`- Source : ${fromFile ? "`" + fromFile.replace(/\\/g, "/") + "`" : "`npm audit --json` sur le dossier courant"}`)
lines.push(`- Rapport complet : \`npm-audit-${label}.json\``)
if (deps.total) lines.push(`- Dépendances analysées : ${deps.total} (production : ${deps.prod ?? "?"}, développement : ${deps.dev ?? "?"})`)
lines.push("")
lines.push("## Résumé")
lines.push("")
lines.push("| Gravité | Nombre |")
lines.push("|---|---|")
for (const s of SEVERITIES) lines.push(`| ${FR[s]} | ${meta[s] ?? rows.filter((r) => r.severity === s).length} |`)
lines.push(`| **Total** | **${total}** |`)
lines.push("")
const fixable = rows.filter((r) => r.fix !== "Non").length
lines.push(`Paquets vulnérables : ${rows.length}, dont ${rows.filter((r) => r.direct === "Oui").length} dépendances directes. Correction disponible pour ${fixable} sur ${rows.length}.`)
lines.push("")
lines.push("## Détail par paquet")
lines.push("")
lines.push("| Gravité | Paquet | Dépendance directe | Versions touchées | Failles | Correction disponible |")
lines.push("|---|---|---|---|---|---|")
for (const r of rows) {
  lines.push(`| ${FR[r.severity] || r.severity} | ${esc(r.name)} | ${r.direct} | ${esc(r.range)} | ${r.count} | ${esc(r.fix)} |`)
}
lines.push("")
lines.push("## Liste des failles")
lines.push("")
for (const r of rows) {
  if (r.advisories.length === 0) continue
  lines.push(`### ${r.name} (${FR[r.severity] || r.severity})`)
  lines.push("")
  for (const a of r.advisories) lines.push(`- ${esc(a.title)}${a.url ? ` — [${a.url.split("/").pop()}](${a.url})` : ""}`)
  lines.push("")
}

const mdOut = path.join(outDir, `npm-audit-${label}.md`)
fs.writeFileSync(mdOut, lines.join("\n"), "utf8")
console.log(`Rapport écrit : ${mdOut} (${total} vulnérabilités)`)
