# PolitikVäljaren

## Vad är det här?

PolitikVäljaren hjälper användare att förstå dagens politik och hitta rätt inför sitt val. Det är ett interaktivt verktyg som gör svensk politik begriplig, jämförbar och trovärdig — utan att ta ställning.

## Vem är det till för?

Alla i Sverige ska ha tillgång till tjänsten, men den typiska användaren är någon som inte har stenkoll på politiken och vill ha hjälp att förstå vilka de ska rösta på. De ställer sig frågor som:

* "Vad är skillnaden mellan Moderaterna och Socialdemokraterna egentligen?"
* "Hur långt ifrån varandra är partierna?"
* "Vilka partier passar mig om jag bryr mig mest om klimat och sjukvård?"
* "Har partiet faktiskt gjort det de lovat?"

## Designprinciper

Dessa principer ska genomsyra alla beslut om gränssnitt, innehåll och funktionalitet:

1. **Enkel ingång, djup vid behov.** Varje vy börjar med det enklaste svaret. Vill användaren veta mer klickar de sig djupare. Ingen ska mötas av en vägg av text.
2. **Jämförelser framför isolerad fakta.** Folk förstår politik bättre genom kontraster. "M vill sänka skatter, S vill höja dem" är mer begripligt än att läsa varje partis skattepolitik separat.
3. **Visa vad de gjort, inte bara vad de säger.** Löften bredvid resultat. Röstningshistorik bredvid vallöften. Trovärdighet byggs genom transparens.
4. **Ingen politisk jargong utan förklaring.** Ord som "reduktionsplikt", "proposition" eller "budgetreservation" ska antingen undvikas eller förklaras inline.
5. **Neutralitet som designprincip.** Partierna presenteras i samma format, med samma utrymme. Ingen favoriseras visuellt. Inga värdeladdade ord. AI-genererat innehåll markeras tydligt som sådant.
6. **Guidad upplevelse.** Användaren ska ledas stegvis — inte bara släppas framför åtta partikort. Flödet: Vad bryr du dig om? → Så här tycker partierna → Så nära varandra står de → Så har de faktiskt röstat.

## Teknik

* **Framework:** React (JavaScript, inte TypeScript) med Vite
* **Styling:** Inline styles + CSS-in-JS (inga separata CSS-filer)
* **AI-fördjupning:** Claude API (model: claude-sonnet-4-20250514) för dynamiskt innehåll
* **Design:** Mörkt tema, partifärgkodning, DM Serif Display + DM Sans typografi
* **Filstruktur:** Allt i src/App.jsx tills projektet växer till att behöva komponentuppdelning

## Funktioner — komplett översikt

### 1. Partiprofiler (✅ Fas 1 — klar)

Översikt av alla åtta riksdagspartier med:

* Partinamn, ledare, ideologi, grundat
* Politik per sakfråga: ekonomi, välfärd, migration, klimat, trygghet, utbildning
* Varje sakfråga har: övergripande hållning, sammanfattning, nyckelpunkter
* Klickbar detaljvy per parti
* AI-fördjupning per parti och sakfråga via Claude API

### 2. Jämförelseverktyg (✅ Fas 1 — klar)

Användaren väljer 2–4 partier och en sakfråga, ser dem sida vid sida:

* Varje partis hållning, sammanfattning och nyckelpunkter
* AI-genererad djupjämförelse på knapp

### 3. Samarbetsanalys (🔜 Fas 2)

En vy som visar hur nära partierna står varandra och sannolikheten att de samarbetar i regering. Ska beakta:

**Politisk och ideologisk närhet:**

* Hur partiernas faktiska politik överlappar per sakfråga
* Var på den ideologiska skalan (vänster–höger) de befinner sig
* Historiska blockgränser och hur de förskjutits

**Mjuka faktorer:**

* Hur media beskriver partiernas relationer
* Partiledares personliga dynamik och uttalanden om samarbete
* Historiska samarbeten och konflikter
* Kulturell och värderingsmässig närhet bortom sakfrågor

**Presentationsformat:**

* Visuell "karta" eller nätverksdiagram som visar avstånd mellan partier
* Klickbara par (t.ex. S+C, M+KD) med analys av samarbetspotential
* AI-genererade fördjupningar om specifika parrelationer

### 4. Alternativpartier — "Nära ditt val" (🔜 Fas 2)

Hjälper användare som lutar åt ett parti att hitta alternativ:

* Välj "ditt" parti → se vilka partier som ligger närmast i de frågor du bryr dig om
* Tydlig visualisering av likheter och skillnader
* Kopplat till samarbetsanalysen — "Om du gillar S kanske du också vill titta på C eller V, beroende på vilka frågor som är viktigast för dig"

### 5. Röstningshistorik & trovärdighetskoll (🔜 Fas 2)

Visar vad partier faktiskt gjort, inte bara vad de säger:

* Genomförd politik: Viktiga beslut och reformer partiet drivit igenom
* Misslyckanden: Politik de lovat men inte levererat
* Riksdagsröstningar: Hur partiet röstat i viktiga frågor
* Löften vs verklighet: Jämförelse mellan valplattform och faktiskt agerande
* Data hämtas via AI (Claude API) med tydlig markering att det bör verifieras

### 6. Nyhetshistorik (🔜 Fas 3)

Stora händelser per parti sedan senaste valet (2022):

* Positiva händelser (genomslag, reformer, framgångar)
* Negativa händelser (skandaler, misslyckanden, interna konflikter)
* Neutral presentation — fakta, inte värdering
* AI-genererat med websökning för aktuell data

### 6b. Aktuellt nyhetsflöde per parti (✅ Klar)

Visar viktiga händelser direkt i partivyn — enbart stora saker:

* Partiledarbyte, stora politiska kursändringar, avgörande riksdagsbeslut, allvarliga skandaler
* Data lagras i `src/partyNews.json`, hämtas av `scripts/fetch-news.mjs` (körs dagligen)
* Visas automatiskt i partivyn — ingen knapp, ingen laddning
* Om inga stora händelser finns visas sektionen inte alls
* Kort format: rubrik + sammanfattning + datum
* Markerat som AI-sammanfattat med senast-uppdaterad-datum

### 6c. Fact check-system (✅ Klar)

Bakgrundsverifiering av grundfakta — inte en användarfunktion utan en underhållsprocess:

* Verifieringsskript (`scripts/fact-check.mjs`) som kan köras periodiskt (t.ex. dagligen)
* Kontrollerar partiledare, ideologi, politiska hållningar och nyckelpunkter mot aktuella källor via Claude API med web search
* Genererar rapport med status per parti och flaggar inaktuell information
* AI-fördjupningar i appen använder web search för att ge aktuell information
* Syftet: säkerställa att informationen besökaren ser alltid är korrekt och uppdaterad

### 7. Framtidsscenarier & koalitionsanalys (🔜 Fas 3)

AI-genererade scenarion baserade på olika regeringskonstellationer:

* Vad händer om S+C+MP bildar regering?
* Vad händer om M+SD+KD fortsätter?
* Vilka politikområden påverkas mest?
* Tydligt markerat som spekulativt AI-innehåll
* Användaren väljer partikombination → får en analys

**Vilka koalitioner är mest troliga?**

* Analys av vilka regeringskonstellationer som är realistiska efter nästa val
* Baserat på: opinionsmätningar, historiska mönster, partiernas egna uttalanden om samarbete, och samarbetsanalysens data (punkt 3)
* Rangordning av koalitioner efter sannolikhet med motivering
* Koppling till framtidsscenarier — "Den mest troliga koalitionen är X, och det skulle innebära..."

### 8. "Hitta ditt parti"-quiz (🔜 Fas 3)

Interaktiv frågeserie som matchar användarens åsikter mot partierna:

* 10–15 frågor om sakfrågor (ej ja/nej, utan glidande skala)
* Resultatet visar procentuell matchning mot alla partier
* Möjlighet att vikta frågor ("detta är extra viktigt för mig")
* Kopplad till partiprofiler — klicka på resultat → se detaljer
* Guidad upplevelse: tänkt som en naturlig startpunkt för nya användare

## Fasindelning

**Fas 1 — MVP (✅ klar)**

* Partiprofiler per sakfråga
* Jämförelseverktyg (2–4 partier sida vid sida)
* Claude API-fördjupning

**Fas 2 — Samarbete, alternativ och trovärdighet**

* Samarbetsanalys (politisk + mjuk analys)
* Alternativpartier — "Nära ditt val"
* Röstningshistorik & trovärdighetskoll

**Fas 3 — Nyheter, framtid och quiz**

* Nyhetshistorik per parti
* Aktuellt nyhetsflöde per parti (✅ klar)
* Fact check-system (✅ klar)
* Framtidsscenarier
* "Hitta ditt parti"-quiz

**Fas 4 — Skalning**

* Uppdelning i separata komponenter/filer
* Flytt till Next.js med routing
* Databas för nyheter och uppdateringar
* Deploy (göra appen tillgänglig på webben)
* Eventuellt användarinloggning och sparade resultat

## Regler för AI-genererat innehåll

* All AI-genererat text ska markeras tydligt med "⚠ AI-genererat — verifiera mot officiella källor"
* AI-svar ska vara sakliga, balanserade och politiskt neutrala
* System prompt för alla Claude API-anrop: "Du är en neutral, kunnig svensk politisk analytiker. Svara på svenska. Var saklig, balanserad och undvik att ta ställning. Ge konkreta exempel. Håll svaret koncist men informativt."
* Framtidsscenarier ska markeras som spekulativa

## Noteringar

* Layout och UX kommer justeras löpande när fler funktioner är på plats
* Partipolitiken baseras på partiprogram, riksdagsbeslut och offentliga uttalanden
* Partiledare och annan fakta kan behöva uppdateras — verifiera vid behov
