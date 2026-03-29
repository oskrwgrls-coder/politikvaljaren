/**
 * Fetches major news/events for all parties and saves to src/partyNews.json
 *
 * Run daily: node scripts/fetch-news.mjs
 * Requires: ANTHROPIC_API_KEY environment variable
 */

import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = join(__dirname, "..", "src", "partyNews.json");

const PARTIES = [
  { id: "s", name: "Socialdemokraterna" },
  { id: "m", name: "Moderaterna" },
  { id: "sd", name: "Sverigedemokraterna" },
  { id: "v", name: "Vänsterpartiet" },
  { id: "c", name: "Centerpartiet" },
  { id: "kd", name: "Kristdemokraterna" },
  { id: "l", name: "Liberalerna" },
  { id: "mp", name: "Miljöpartiet" },
];

async function fetchNewsForParty(party, apiKey) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1200,
      system: "Du är en neutral svensk politisk analytiker. Svara ENBART med giltig JSON — ingen text före eller efter. Använd web search för att hitta aktuell information.",
      messages: [{
        role: "user",
        content: `Lista de 3–5 viktigaste och mest betydande händelserna för ${party.name} de senaste månaderna (fram till idag ${new Date().toISOString().split("T")[0]}). Fokusera på:

- Partiledarbyte eller ledarskapskris
- Stora politiska kursändringar (t.ex. om partiet byter ståndpunkt i en profilfråga)
- Avgörande riksdagsbeslut där partiet spelat en nyckelroll
- Allvarliga skandaler som påverkat partiet väsentligt
- Stora koalitionsförändringar eller samarbetsbrott
- Viktiga opinionsmässiga skiften

Returnera en JSON-array med 3–5 händelser. Om det verkligen inte finns tillräckligt med stora händelser, returnera färre.
Varje händelse:
{ "headline": "Kort rubrik", "summary": "1-2 meningar som förklarar varför detta är betydande", "date": "YYYY-MM-DD eller 'Mars 2026'" }

Sortera med senaste först. Var neutral och saklig.`
      }]
    })
  });
  const data = await res.json();
  const text = data.content?.map(b => b.text || "").join("") || "[]";
  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
  } catch {
    console.error(`  Kunde inte tolka svar för ${party.name}`);
    return [];
  }
}

async function main() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error("Error: ANTHROPIC_API_KEY environment variable is required");
    process.exit(1);
  }

  console.log("=== Hämtar nyheter för PolitikVäljaren ===");
  console.log(`Datum: ${new Date().toISOString().split("T")[0]}\n`);

  const news = { lastUpdated: new Date().toISOString().split("T")[0], parties: {} };

  for (const party of PARTIES) {
    process.stdout.write(`Hämtar ${party.name}...`);
    try {
      const events = await fetchNewsForParty(party, apiKey);
      news.parties[party.id] = events;
      console.log(` ${events.length} händelse(r)`);
    } catch (e) {
      console.log(` FEL: ${e.message}`);
      news.parties[party.id] = [];
    }
  }

  writeFileSync(OUTPUT_PATH, JSON.stringify(news, null, 2), "utf-8");
  console.log(`\nSparat till ${OUTPUT_PATH}`);

  const total = Object.values(news.parties).reduce((sum, arr) => sum + arr.length, 0);
  console.log(`Totalt: ${total} händelse(r) över ${PARTIES.length} partier`);
}

main();
