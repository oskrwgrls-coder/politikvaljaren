/**
 * Fact-check script for PolitikVäljaren
 *
 * Verifies that party data in App.jsx is current and correct.
 * Run periodically (e.g. daily) to catch outdated information.
 *
 * Usage: node scripts/fact-check.mjs
 * Requires: ANTHROPIC_API_KEY environment variable
 */

import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const APP_PATH = join(__dirname, "..", "src", "App.jsx");

// Extract party data from App.jsx
function extractParties(source) {
  const parties = [];
  const partyRegex = /\{\s*id:\s*"(\w+)",\s*name:\s*"([^"]+)",\s*short:\s*"([^"]+)",\s*color:\s*"[^"]+",\s*leader:\s*"([^"]+)",\s*founded:\s*(\d+),\s*ideology:\s*"([^"]+)"/g;
  let match;
  while ((match = partyRegex.exec(source)) !== null) {
    parties.push({
      id: match[1],
      name: match[2],
      short: match[3],
      leader: match[4],
      founded: parseInt(match[5]),
      ideology: match[6]
    });
  }
  return parties;
}

async function verifyParties(parties) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error("Error: ANTHROPIC_API_KEY environment variable is required");
    process.exit(1);
  }

  const partySummary = parties.map(p =>
    `- ${p.name} (${p.short}): Ledare: ${p.leader}, Ideologi: ${p.ideology}, Grundat: ${p.founded}`
  ).join("\n");

  console.log("=== PolitikVäljaren Fact Check ===");
  console.log(`Datum: ${new Date().toISOString().split("T")[0]}`);
  console.log(`Antal partier: ${parties.length}\n`);
  console.log("Skickar data till verifiering...\n");

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        system: "Du är en faktakontrollant för svensk politik. Använd web search för att verifiera all information. Svara på svenska.",
        messages: [{
          role: "user",
          content: `Verifiera följande uppgifter om Sveriges riksdagspartier. Använd web search för att kontrollera att informationen är aktuell (${new Date().toISOString().split("T")[0]}).\n\n${partySummary}\n\nFör varje parti, kontrollera:\n1. Är partiledaren korrekt? (Partiledare kan bytas — detta är viktigast att verifiera)\n2. Är ideologibeskrivningen rimlig?\n3. Stämmer grundandsåret?\n\nSvara med en tydlig rapport. Markera varje parti med:\n- ✅ KORREKT — om all info stämmer\n- ⚠️ UPPDATERA — om något behöver ändras (ange vad)\n- ❓ OSÄKERT — om du inte kan verifiera\n\nAvsluta med en sammanfattning av eventuella åtgärder.`
        }]
      })
    });

    const data = await res.json();
    const text = data.content?.map(b => b.text || "").join("\n") || "Inget svar mottaget.";

    console.log("=== VERIFIERINGSRAPPORT ===\n");
    console.log(text);
    console.log("\n=== SLUT PÅ RAPPORT ===");

    // Check if any updates are needed
    if (text.includes("UPPDATERA")) {
      console.log("\n⚠️  Åtgärd krävs — uppdatera App.jsx med korrekta uppgifter.");
      process.exit(1);
    } else {
      console.log("\n✅ Alla uppgifter verkar korrekta.");
    }
  } catch (e) {
    console.error("Fel vid API-anrop:", e.message);
    process.exit(1);
  }
}

// Run
const source = readFileSync(APP_PATH, "utf-8");
const parties = extractParties(source);

if (parties.length === 0) {
  console.error("Kunde inte hitta partidata i App.jsx");
  process.exit(1);
}

verifyParties(parties);
