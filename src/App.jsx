import { useState, useEffect, useRef } from "react";
import partyNewsData from "./partyNews.json";
const PARTIES = [
  {
    id: "s",
    name: "Socialdemokraterna",
    short: "S",
    color: "#E8112D",
    leader: "Magdalena Andersson",
    founded: 1889,
    ideology: "Socialdemokrati",
    tagline: "Trygghet, jämlikhet och välfärd för alla",
    positions: {
      ekonomi: {
        label: "Ekonomi & Skatter",
        stance: "Vänster",
        summary: "Förespråkar en stark offentlig sektor finansierad genom progressiva skatter. Vill ha höjda skatter på höga inkomster och kapital för att finansiera välfärden.",
        keyPoints: [
          "Progressiv beskattning — högre skatt för högre inkomster",
          "Starka offentliga investeringar i infrastruktur och bostäder",
          "Reglering av marknaden för att motverka ojämlikhet",
          "Fokus på full sysselsättning som ekonomiskt mål"
        ]
      },
      valfard: {
        label: "Välfärd & Sjukvård",
        stance: "Stark offentlig välfärd",
        summary: "Kärnan i S-politik. Vill stärka den offentligt finansierade vården, skolan och omsorgen. Kritisk till privatiseringar som drivs av vinstintresse.",
        keyPoints: [
          "Begränsa vinstuttag i välfärden",
          "Stärkt bemanning i vård och omsorg",
          "Allmän tandvård som del av sjukvården",
          "Ökade resurser till psykiatrin"
        ]
      },
      migration: {
        label: "Migration & Integration",
        stance: "Restriktiv (skärpt sedan 2015)",
        summary: "Har gått från en öppen till en betydligt mer restriktiv migrationspolitik. Fokus på integration och språkkrav.",
        keyPoints: [
          "Begränsat antal asylsökande",
          "Skärpta krav på språk och samhällskunskap för medborgarskap",
          "Fokus på arbetslinjen för integration",
          "Tidsbegränsade uppehållstillstånd som huvudregel"
        ]
      },
      klimat: {
        label: "Klimat & Miljö",
        stance: "Ambitiös men pragmatisk",
        summary: "Vill att Sverige ska vara fossilfritt till 2045. Satsar på grön industriomställning och förnybar energi, men balanserar mot jobb och tillväxt.",
        keyPoints: [
          "Fossilfritt Sverige 2045",
          "Stora investeringar i grön omställning (Hybrit, batterifabriker)",
          "Utbyggnad av förnybar energi",
          "Klimatpolitik kopplad till jobbskapande"
        ]
      },
      trygghet: {
        label: "Lag & Ordning",
        stance: "Skärpt hållning",
        summary: "Har skärpt sin kriminalpolitik markant. Stödjer hårdare straff, utökade polisbefogenheter och gängbekämpning.",
        keyPoints: [
          "Utökat antal poliser",
          "Strängare straff för gängkriminalitet",
          "Visitationszoner",
          "Sociala insatser parallellt med hårdare tag"
        ]
      },
      utbildning: {
        label: "Utbildning",
        stance: "Offentlig skola i fokus",
        summary: "Vill stärka den kommunala skolan och begränsa friskolors vinstuttag. Fokus på likvärdighet och lärarbehörighet.",
        keyPoints: [
          "Begränsa vinster i friskolor",
          "Stärkt likvärdighet mellan skolor",
          "Höjda lärarlöner",
          "Satsning på yrkes- och vuxenutbildning"
        ]
      }
    }
  },
  {
    id: "m",
    name: "Moderaterna",
    short: "M",
    color: "#52BDEC",
    leader: "Ulf Kristersson",
    founded: 1904,
    ideology: "Liberalkonservatism",
    tagline: "Frihet, ansvar och möjligheter",
    positions: {
      ekonomi: {
        label: "Ekonomi & Skatter",
        stance: "Höger",
        summary: "Förespråkar sänkta skatter, särskilt på arbete och företagande. Vill ha en mindre stat och mer utrymme för privat sektor.",
        keyPoints: [
          "Sänkt inkomstskatt — det ska löna sig att arbeta",
          "Lägre företagsskatter för att stärka konkurrenskraften",
          "Minskat bidragsberoende",
          "Budgetdisciplin och kontrollerad statlig utgiftstillväxt"
        ]
      },
      valfard: {
        label: "Välfärd & Sjukvård",
        stance: "Valfrihet och konkurrens",
        summary: "Positiv till privata aktörer i välfärden. Menar att konkurrens höjer kvaliteten. Vill ha valfrihet för medborgarna.",
        keyPoints: [
          "Värna valfriheten inom vård, skola och omsorg",
          "Privata och offentliga aktörer på lika villkor",
          "Kortare vårdköer genom fler utförare",
          "Kvalitetskrav snarare än vinstförbud"
        ]
      },
      migration: {
        label: "Migration & Integration",
        stance: "Restriktiv",
        summary: "Driver en tydligt restriktiv migrationspolitik med fokus på kontroll, krav och återvandring.",
        keyPoints: [
          "Kraftigt minskat flyktingmottagande",
          "Skärpta försörjningskrav",
          "Språk- och samhällskrav för uppehållstillstånd",
          "Effektivare avvisningar och återvandring"
        ]
      },
      klimat: {
        label: "Klimat & Miljö",
        stance: "Teknikoptimistisk",
        summary: "Betonar kärnkraft och tekniska lösningar framför skatter och förbud. Kritisk till klimatpolitik som hotar konkurrenskraft.",
        keyPoints: [
          "Satsa på ny kärnkraft",
          "Teknik och innovation framför regleringar",
          "Klimatomställning utan att hota jobb",
          "Sänkt reduktionsplikt (bensinpris)"
        ]
      },
      trygghet: {
        label: "Lag & Ordning",
        stance: "Hård linje",
        summary: "Kriminalpolitik är en profilfråga. Förespråkar kraftigt skärpta straff, anonyma vittnen och utökade tvångsmedel.",
        keyPoints: [
          "Dubbla straff för gängkriminella",
          "Anonyma vittnen",
          "Utökad kameraövervakning",
          "Visitationszoner och preventiva tvångsmedel"
        ]
      },
      utbildning: {
        label: "Utbildning",
        stance: "Valfrihet och kunskapsfokus",
        summary: "Värnar friskolesystemet och betygssystemet. Fokus på kunskap, ordning och reda i skolan.",
        keyPoints: [
          "Värna friskolor och valfrihet",
          "Tidigare betyg och nationella prov",
          "Fokus på baskunskaper",
          "Stärkt ordning och trygghet i skolan"
        ]
      }
    }
  },
  {
    id: "sd",
    name: "Sverigedemokraterna",
    short: "SD",
    color: "#DDDD00",
    leader: "Jimmie Åkesson",
    founded: 1988,
    ideology: "Socialkonservatism, nationalism",
    tagline: "Trygghet och tradition",
    positions: {
      ekonomi: {
        label: "Ekonomi & Skatter",
        stance: "Mittenposition",
        summary: "Blandar höger- och vänsterpolitik ekonomiskt. Vill sänka skatter för låg- och medelinkomsttagare men behålla en stark välfärd.",
        keyPoints: [
          "Sänkta skatter för pensionärer och låginkomsttagare",
          "Sänkt bensin- och dieselskatt",
          "Värna välfärdens finansiering",
          "Ekonomisk politik kopplad till minskad invandring"
        ]
      },
      valfard: {
        label: "Välfärd & Sjukvård",
        stance: "Stark välfärd för medborgare",
        summary: "Vill ha en stark välfärd men kopplar det till begränsad invandring. Menar att välfärden inte klarar högt mottagande.",
        keyPoints: [
          "Välfärd primärt för svenska medborgare",
          "Ökade resurser till äldreomsorgen",
          "Kortare vårdköer",
          "Begränsa invandringens kostnad för välfärden"
        ]
      },
      migration: {
        label: "Migration & Integration",
        stance: "Mycket restriktiv (profilfråga)",
        summary: "Kärnfrågan för SD. Vill ha ett moratorium (stopp) för asylinvandring och aktivt verka för återvandring.",
        keyPoints: [
          "Stopp för asylinvandring (moratorium)",
          "Aktivt främjande av återvandring",
          "Nej till mångkulturalism som samhällsmodell",
          "Kraftigt skärpta krav för medborgarskap"
        ]
      },
      klimat: {
        label: "Klimat & Miljö",
        stance: "Skeptisk till nuvarande klimatpolitik",
        summary: "Anser att svensk klimatpolitik är för dyr och ineffektiv. Prioriterar kärnkraft och inhemsk energisäkerhet.",
        keyPoints: [
          "Bygga ny kärnkraft",
          "Avveckla vindkraftssubventioner",
          "Sänkt reduktionsplikt",
          "Sverige ska inte gå före internationellt"
        ]
      },
      trygghet: {
        label: "Lag & Ordning",
        stance: "Mycket hård linje",
        summary: "Kopplar kriminalitet till invandring. Förespråkar kraftiga straffskärpningar och utvisningar av kriminella.",
        keyPoints: [
          "Utvisa kriminella utländska medborgare",
          "Kraftigt höjda straff",
          "Mer resurser till polis och rättsväsende",
          "Begränsa straffrabatter"
        ]
      },
      utbildning: {
        label: "Utbildning",
        stance: "Traditionell kunskapsskola",
        summary: "Vill stärka kunskapsfokus och svenska värderingar i skolan. Kritisk till friskolor med religiös inriktning.",
        keyPoints: [
          "Förbjud religiösa friskolor",
          "Stärk svenska språket och kulturen i skolan",
          "Ordning och disciplin",
          "Mer resurser till specialpedagogik"
        ]
      }
    }
  },
  {
    id: "v",
    name: "Vänsterpartiet",
    short: "V",
    color: "#DA291C",
    leader: "Nooshi Dadgostar",
    founded: 1917,
    ideology: "Demokratisk socialism, feminism",
    tagline: "Jämlikhet, rättvisa och solidaritet",
    positions: {
      ekonomi: {
        label: "Ekonomi & Skatter",
        stance: "Vänster",
        summary: "Vill omfördela genom kraftigt höjda skatter på kapital, förmögenheter och höga inkomster. Motståndare till privatiseringar.",
        keyPoints: [
          "Återinför förmögenhetsskatt",
          "Höjda kapitalskatter",
          "Förstatliga apotek, el och järnväg",
          "Stärkt arbetsrätt och facklig makt"
        ]
      },
      valfard: {
        label: "Välfärd & Sjukvård",
        stance: "Helt offentlig välfärd",
        summary: "Vill förbjuda vinstuttag i välfärden helt. All vård, skola och omsorg ska drivas offentligt eller ideellt.",
        keyPoints: [
          "Totalförbud mot vinster i välfärden",
          "Förstatliga sjukvården",
          "Gratis tandvård för alla",
          "Kraftigt ökade resurser till psykiatrin"
        ]
      },
      migration: {
        label: "Migration & Integration",
        stance: "Öppen och humanitär",
        summary: "Mest generösa migrationspolitiken bland riksdagspartierna. Vill stärka asylrätten och underlätta integration.",
        keyPoints: [
          "Stärkt asylrätt",
          "Permanenta uppehållstillstånd som huvudregel",
          "Nej till språkkrav för medborgarskap",
          "Amnesti för vissa grupper"
        ]
      },
      klimat: {
        label: "Klimat & Miljö",
        stance: "Radikal omställning",
        summary: "Vill ha den mest ambitiösa klimatpolitiken. Systemkritisk — menar att kapitalismen driver klimatkrisen.",
        keyPoints: [
          "100% förnybar energi, nej till kärnkraft",
          "Gratis kollektivtrafik",
          "Massiva offentliga klimatinvesteringar",
          "Klimaträttvisa — rika ska betala mer"
        ]
      },
      trygghet: {
        label: "Lag & Ordning",
        stance: "Sociala insatser före straff",
        summary: "Betonar sociala orsaker till kriminalitet. Skeptisk till ökad övervakning och hårdare straff som lösning.",
        keyPoints: [
          "Fokus på förebyggande socialt arbete",
          "Mot utökad övervakning och visitationszoner",
          "Stärkt socialtjänst och fritidsverksamhet",
          "Motverka ojämlikhet som brottsorsak"
        ]
      },
      utbildning: {
        label: "Utbildning",
        stance: "Offentlig och likvärdig",
        summary: "Vill avskaffa friskolesystemet helt och satsa på en likvärdig offentlig skola för alla.",
        keyPoints: [
          "Avskaffa friskolesystemet",
          "Kraftigt ökade resurser till skolan",
          "Gratis skolmat, läromedel och fritids",
          "Sänkt klasstorlek"
        ]
      }
    }
  },
  {
    id: "c",
    name: "Centerpartiet",
    short: "C",
    color: "#009933",
    leader: "Elisabeth Thand Ringqvist",
    founded: 1913,
    ideology: "Socialliberalism, grön politik",
    tagline: "Decentralisering, företagande och hållbarhet",
    positions: {
      ekonomi: {
        label: "Ekonomi & Skatter",
        stance: "Mitten-höger",
        summary: "Vill sänka skatter för småföretag och entreprenörer. Stark förespråkare av marknadsekonomi med gröna och sociala inslag.",
        keyPoints: [
          "Sänkta arbetsgivaravgifter för små företag",
          "Förenklade regler för företagande",
          "Grön skatteväxling",
          "Avregleringar för att öka konkurrens"
        ]
      },
      valfard: {
        label: "Välfärd & Sjukvård",
        stance: "Valfrihet med kvalitetskrav",
        summary: "Positiv till privata välfärdsaktörer. Betonar valfrihet, särskilt på landsbygden där kommunal service kan vara begränsad.",
        keyPoints: [
          "Värna valfriheten i välfärden",
          "Stärkt primärvård och nära vård",
          "Digital vård och hälsotjänster",
          "Bättre villkor för landsbygdens välfärd"
        ]
      },
      migration: {
        label: "Migration & Integration",
        stance: "Öppnare än högerblocket",
        summary: "Mer liberal migrationspolitik än M och SD. Betonar arbetskraftsinvandring och integration genom jobb.",
        keyPoints: [
          "Underlätta arbetskraftsinvandring",
          "Integration genom arbete och språk",
          "Motstånd mot volymmål för invandring",
          "Spårbyte från asyl till arbete"
        ]
      },
      klimat: {
        label: "Klimat & Miljö",
        stance: "Profilfråga — grön marknad",
        summary: "Klimat och miljö är centralt. Förespråkar marknadsbaserade lösningar som koldioxidskatt och utsläppshandel.",
        keyPoints: [
          "Höjd koldioxidskatt",
          "Grön skatteväxling",
          "Ja till både förnybart och kärnkraft",
          "Hållbart jordbruk och biologisk mångfald"
        ]
      },
      trygghet: {
        label: "Lag & Ordning",
        stance: "Balanserad",
        summary: "Vill bekämpa brott men värnar rättssäkerhet och integritet. Mer skeptisk till övervakning än M och SD.",
        keyPoints: [
          "Fler poliser, särskilt på landsbygden",
          "Värna rättssäkerhet och integritet",
          "Förebyggande arbete parallellt med straff",
          "Skeptisk till massövervakning"
        ]
      },
      utbildning: {
        label: "Utbildning",
        stance: "Valfrihet och decentralisering",
        summary: "Värnar friskolor och lokal anpassning. Vill stärka yrkesutbildningar och landsbygdsskolor.",
        keyPoints: [
          "Värna friskolor med kvalitetskrav",
          "Stärkt yrkesutbildning",
          "Digitalisering av skolan",
          "Bevara landsbygdsskolor"
        ]
      }
    }
  },
  {
    id: "kd",
    name: "Kristdemokraterna",
    short: "KD",
    color: "#000077",
    leader: "Ebba Busch",
    founded: 1964,
    ideology: "Kristdemokrati, konservatism",
    tagline: "Familjen, friheten och tryggheten",
    positions: {
      ekonomi: {
        label: "Ekonomi & Skatter",
        stance: "Mitten-höger",
        summary: "Vill sänka skatter, särskilt för familjer och pensionärer. Förespråkar en stark privat sektor med familjen som samhällets grund.",
        keyPoints: [
          "Sänkt skatt för pensionärer",
          "Förstärkt jobbskatteavdrag",
          "Familjepolitiska ekonomiska reformer",
          "Budgetdisciplin"
        ]
      },
      valfard: {
        label: "Välfärd & Sjukvård",
        stance: "Valfrihet + familj",
        summary: "Profilfråga inom sjukvården — vill förstatliga sjukvården från regionerna. Stark familjepolitik.",
        keyPoints: [
          "Förstatliga sjukvården (ta från regionerna)",
          "Kortare vårdköer via vårdgaranti",
          "Valfrihet att välja vårdgivare",
          "Stärkt äldreomsorg"
        ]
      },
      migration: {
        label: "Migration & Integration",
        stance: "Restriktiv",
        summary: "Restriktiv migrationspolitik med fokus på krav och kontroll. Del av Tidöavtalet med M, SD och L.",
        keyPoints: [
          "Begränsad asylinvandring",
          "Skärpta krav för familjeåterförening",
          "Integration genom jobb och språkkrav",
          "Effektivare återvändande"
        ]
      },
      klimat: {
        label: "Klimat & Miljö",
        stance: "Kärnkraft och teknik",
        summary: "Stark förespråkare av kärnkraft. Pragmatisk klimatpolitik — teknik framför skatter och förbud.",
        keyPoints: [
          "Massiv satsning på kärnkraft",
          "Teknikoptimistisk klimatpolitik",
          "Sänkt bensinskatt",
          "Balans mellan klimat och ekonomi"
        ]
      },
      trygghet: {
        label: "Lag & Ordning",
        stance: "Hård linje",
        summary: "Hård kriminalpolitik. Del av Tidöavtalet med fokus på gängbekämpning.",
        keyPoints: [
          "Skärpta straff",
          "Utökade polisbefogenheter",
          "Stärkt stöd till brottsoffer",
          "Fokus på unga kriminella"
        ]
      },
      utbildning: {
        label: "Utbildning",
        stance: "Valfrihet och värdegrund",
        summary: "Värnar friskolor och föräldrarnas rätt att välja skola. Betonar bildning och värdegrund.",
        keyPoints: [
          "Värna friskolor och valfrihet",
          "Stärkt bildningstradition",
          "Trygghet och ordning i skolan",
          "Stöd till barn med särskilda behov"
        ]
      }
    }
  },
  {
    id: "l",
    name: "Liberalerna",
    short: "L",
    color: "#006AB3",
    leader: "Simona Mohamsson",
    founded: 1934,
    ideology: "Socialliberalism",
    tagline: "Kunskap, frihet och möjligheter",
    positions: {
      ekonomi: {
        label: "Ekonomi & Skatter",
        stance: "Mitten-höger",
        summary: "Liberal ekonomisk politik med fokus på fri marknad, företagande och sänkta skatter.",
        keyPoints: [
          "Sänkta marginalskatter",
          "Stärkt företagsklimat",
          "Frihandel och öppenhet",
          "Reformer för arbetsmarknaden"
        ]
      },
      valfard: {
        label: "Välfärd & Sjukvård",
        stance: "Valfrihet och kvalitet",
        summary: "Positiv till privata aktörer. Profilfråga: skolan — vill ha höga krav och tydlig kunskapsfokus.",
        keyPoints: [
          "Valfrihet i välfärden",
          "Kvalitetskrav på alla utförare",
          "Stärkt primärvård",
          "Fokus på tidiga insatser"
        ]
      },
      migration: {
        label: "Migration & Integration",
        stance: "Restriktiv med integrationsfokus",
        summary: "Del av Tidöavtalet. Har skärpt sin migrationspolitik markant. Stark betoning på integration och krav.",
        keyPoints: [
          "Begränsad asylinvandring",
          "Språkkrav och samhällsorientering",
          "Integration genom utbildning och arbete",
          "Del av Tidöavtalets migrationspolitik"
        ]
      },
      klimat: {
        label: "Klimat & Miljö",
        stance: "Teknik och marknad",
        summary: "Förespråkar marknadsbaserade lösningar och kärnkraft. Klimatpolitik genom innovation.",
        keyPoints: [
          "Ja till kärnkraft",
          "Marknadsbaserade klimatlösningar",
          "Utsläppshandel framför subventioner",
          "Teknikneutral energipolitik"
        ]
      },
      trygghet: {
        label: "Lag & Ordning",
        stance: "Hård men rättssäker",
        summary: "Vill bekämpa gängkriminalitet men betonar rättssäkerhet som liberal grundprincip.",
        keyPoints: [
          "Skärpta straff för gängbrott",
          "Värna rättssäkerhet",
          "Sociala insatser och prevention",
          "Utökade polisresurser"
        ]
      },
      utbildning: {
        label: "Utbildning",
        stance: "Profilfråga — kunskapsskolan",
        summary: "Utbildning är L:s viktigaste fråga. Vill ha en kunskapsfokuserad skola med höga krav.",
        keyPoints: [
          "Kunskapsfokus och höga krav",
          "Stärkt lärarutbildning och status",
          "Betyg från årskurs 4",
          "Värna friskolor med kvalitetskontroll"
        ]
      }
    }
  },
  {
    id: "mp",
    name: "Miljöpartiet",
    short: "MP",
    color: "#83CF39",
    leader: "Daniel Helldén & Amanda Lind",
    founded: 1981,
    ideology: "Grön politik, ekologism",
    tagline: "Klimat, natur och rättvisa",
    positions: {
      ekonomi: {
        label: "Ekonomi & Skatter",
        stance: "Vänster-mitten",
        summary: "Vill ha grön skatteväxling — högre skatt på utsläpp och miljöförstöring, lägre på arbete.",
        keyPoints: [
          "Grön skatteväxling",
          "Cirkulär ekonomi och hållbar konsumtion",
          "Sänkt skatt på reparationer",
          "Investeringar i grön infrastruktur"
        ]
      },
      valfard: {
        label: "Välfärd & Sjukvård",
        stance: "Offentlig välfärd med grönt fokus",
        summary: "Vill stärka välfärden med fokus på psykisk hälsa och förebyggande insatser.",
        keyPoints: [
          "Stärkt psykisk hälsa, särskilt för unga",
          "Förebyggande folkhälsoarbete",
          "Begränsa vinster i välfärden",
          "Jämlik vård"
        ]
      },
      migration: {
        label: "Migration & Integration",
        stance: "Öppen och humanitär",
        summary: "Förespråkar en human migrationspolitik med stärkt asylrätt och lättare vägar till integration.",
        keyPoints: [
          "Stärkt asylrätt",
          "Permanenta uppehållstillstånd",
          "Enklare vägar till arbete för nyanlända",
          "Mot diskriminering och rasism"
        ]
      },
      klimat: {
        label: "Klimat & Miljö",
        stance: "Kärnfråga — radikal omställning",
        summary: "Klimat och miljö är hela partiets existensberättigande. Vill ha snabb och genomgripande omställning.",
        keyPoints: [
          "100% förnybar energi, starkt nej till kärnkraft",
          "Stopp för nya fossila projekt",
          "Skydda 30% av naturen till 2030",
          "Klimatlag med skärpta utsläppsmål"
        ]
      },
      trygghet: {
        label: "Lag & Ordning",
        stance: "Prevention och socialt fokus",
        summary: "Betonar förebyggande arbete och sociala insatser. Skeptisk till övervakning och hårdare straff.",
        keyPoints: [
          "Sociala insatser mot grundorsaker",
          "Stärkt stöd till utsatta områden",
          "Mot massövervakning",
          "Fokus på rehabilitering"
        ]
      },
      utbildning: {
        label: "Utbildning",
        stance: "Hållbar och likvärdig",
        summary: "Vill ha en skola som lär ut hållbarhet och kritiskt tänkande. Fokus på likvärdighet.",
        keyPoints: [
          "Hållbar utveckling i läroplanen",
          "Stärkt likvärdighet",
          "Mer utomhuspedagogik och kreativitet",
          "Begränsa vinster i friskolor"
        ]
      }
    }
  }
];
const TOPICS = [
  { id: "ekonomi", label: "Ekonomi & Skatter", icon: "💰" },
  { id: "valfard", label: "Välfärd & Sjukvård", icon: "🏥" },
  { id: "migration", label: "Migration & Integration", icon: "🌍" },
  { id: "klimat", label: "Klimat & Miljö", icon: "🌱" },
  { id: "trygghet", label: "Lag & Ordning", icon: "🔒" },
  { id: "utbildning", label: "Utbildning", icon: "📚" }
];
const STANCE_SPECTRUM = {
  "Vänster": 1, "Radikal omställning": 1, "Helt offentlig välfärd": 1,
  "Öppen och humanitär": 1, "Offentlig och likvärdig": 1,
  "Sociala insatser före straff": 1.5, "Prevention och socialt fokus": 1.5,
  "Stark offentlig välfärd": 2, "Offentlig skola i fokus": 2,
  "Ambitiös men pragmatisk": 2.5, "Vänster-mitten": 2.5,
  "Offentlig välfärd med grönt fokus": 2.5, "Hållbar och likvärdig": 2.5,
  "Kärnfråga — radikal omställning": 1.5,
  "Mittenposition": 3, "Balanserad": 3,
  "Mitten-höger": 3.5, "Öppnare än högerblocket": 3,
  "Valfrihet med kvalitetskrav": 3.5, "Valfrihet och decentralisering": 3.5,
  "Profilfråga — grön marknad": 2.5, "Valfrihet + familj": 3.5,
  "Valfrihet och kvalitet": 3.5, "Teknik och marknad": 3.5,
  "Hård men rättssäker": 3.5, "Profilfråga — kunskapsskolan": 3.5,
  "Valfrihet och värdegrund": 3.5,
  "Höger": 4, "Valfrihet och konkurrens": 4, "Teknikoptimistisk": 3.5,
  "Kärnkraft och teknik": 4, "Valfrihet och kunskapsfokus": 4,
  "Restriktiv": 4, "Restriktiv (skärpt sedan 2015)": 3.5,
  "Restriktiv med integrationsfokus": 3.5,
  "Hård linje": 4.5, "Skärpt hållning": 3.5,
  "Mycket restriktiv (profilfråga)": 5, "Mycket hård linje": 5,
  "Skeptisk till nuvarande klimatpolitik": 4.5,
  "Traditionell kunskapsskola": 4
};
const COLLABORATION_DATA = {
  "s-v": { label: "S + V", history: "Vänsterpartiet har historiskt stöttat S-ledda regeringar utan att ingå i dem. V var budgetstöd åt Löfven och Andersson.", dynamic: "Nära i välfärd och ekonomi, men V är mer radikalt. S håller V på armlängds avstånd för att inte skrämma mittenväljare.", likelihood: "Hög" },
  "s-mp": { label: "S + MP", history: "Regeringspartners 2014–2022. MP ingick i båda Löfvens och Anderssons regeringar.", dynamic: "Naturliga partners i klimat och migration (historiskt). MP:s låga opinionssiffror gör dem till en osäker partner.", likelihood: "Hög" },
  "s-c": { label: "S + C", history: "Januariavtalet 2019–2021 — C stöttade S-regeringen mot löften om liberal reformpolitik. Historiskt ovanligt samarbete över blockgränsen.", dynamic: "C har sedan dess återvänt till högerblocket under Thand Ringqvist. Samarbete möjligt men politiskt kostsamt för båda.", likelihood: "Medel" },
  "m-kd": { label: "M + KD", history: "Nära allianspartners sedan 2006. Ingick i Reinfeldts och nu Kristerssons regeringar.", dynamic: "Starkt ideologiskt band i ekonomi, familj och trygghet. KD:s sjukvårdsfokus kompletterar M.", likelihood: "Mycket hög" },
  "m-sd": { label: "M + SD", history: "Historiskt avstånd, men Tidöavtalet 2022 innebar att SD blev stödparti till M-ledd regering. Paradigmskifte i svensk politik.", dynamic: "SD har stort inflytande på migration och kriminalpolitik. M balanserar mellan SD:s krav och liberala värden.", likelihood: "Hög" },
  "m-l": { label: "M + L", history: "Allianspartners sedan 2004. L ingår i Tidöavtalet och Kristerssons regering.", dynamic: "L slits mellan lojalitet till M och obehag inför SD-samarbetet. Utbildning är L:s profilfråga inom samarbetet.", likelihood: "Hög" },
  "m-c": { label: "M + C", history: "Allianspartners 2006–2019. C bröt med alliansen genom Januariavtalet men har återvänt under Thand Ringqvist.", dynamic: "Delar synen på företagande och marknad. Skiljer sig i klimat, landsbygd och delvis migration.", likelihood: "Medel-hög" },
  "kd-sd": { label: "KD + SD", history: "Samarbetar via Tidöavtalet sedan 2022. Delar konservativ värdegrund.", dynamic: "Närmare varandra ideologiskt än vad som ofta framställs — familj, tradition, trygghet. KD mer EU-positiv.", likelihood: "Hög" },
  "v-mp": { label: "V + MP", history: "Stödjer ofta samma S-ledda regeringar men har sällan direkt samarbete.", dynamic: "Delar klimatambition och humanitär migrationssyn. V mer systemkritiskt ekonomiskt.", likelihood: "Medel" },
  "s-sd": { label: "S + SD", history: "Inget formellt samarbete. S har konsekvent avvisat SD-samarbete.", dynamic: "Delar vissa välfärdspositioner och har i praktiken närmat sig i migrationsfrågan. Samarbete politiskt otänkbart för S i nuläget.", likelihood: "Mycket låg" },
  "c-l": { label: "C + L", history: "Allianspartners. Delar liberal grundsyn men C har varit mer öppet för blocköverskridande samarbete.", dynamic: "Båda liberala men L har gått med i Tidöavtalet medan C stod utanför. Olika strategiska val.", likelihood: "Medel" },
  "l-sd": { label: "L + SD", history: "L har historiskt tagit mest avstånd från SD men accepterade Tidöavtalet 2022.", dynamic: "Spänningsfylld relation. L betonar rättssäkerhet medan SD vill gå längre i tvångsmedel.", likelihood: "Låg-medel" },
};
function getPartyDistance(p1, p2) {
  let total = 0, count = 0;
  for (const topic of TOPICS) {
    const s1 = STANCE_SPECTRUM[p1.positions[topic.id]?.stance];
    const s2 = STANCE_SPECTRUM[p2.positions[topic.id]?.stance];
    if (s1 != null && s2 != null) {
      total += Math.abs(s1 - s2);
      count++;
    }
  }
  return count > 0 ? total / count : 999;
}
function getDistanceLabel(dist) {
  if (dist < 0.5) return { text: "Mycket nära", color: "#4ade80" };
  if (dist < 1.0) return { text: "Nära", color: "#86efac" };
  if (dist < 1.5) return { text: "Ganska nära", color: "#fbbf24" };
  if (dist < 2.0) return { text: "Visst avstånd", color: "#fb923c" };
  if (dist < 2.5) return { text: "Stort avstånd", color: "#f87171" };
  return { text: "Mycket stort avstånd", color: "#ef4444" };
}
function getLikelihoodColor(likelihood) {
  const map = { "Mycket hög": "#4ade80", "Hög": "#86efac", "Medel-hög": "#a3e635", "Medel": "#fbbf24", "Låg-medel": "#fb923c", "Låg": "#f87171", "Mycket låg": "#ef4444" };
  return map[likelihood] || "#888";
}
const QUIZ_QUESTIONS = [
  { id: 1, topic: "ekonomi", question: "Staten bör ha en stor roll i ekonomin och omfördela resurser genom skatter",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 1.5, m: 4.5, sd: 3, v: 1, c: 4, kd: 3.5, l: 4, mp: 2.5 } },
  { id: 2, topic: "ekonomi", question: "Det ska löna sig mer att arbeta — sänk skatten på arbete",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 4, m: 1, sd: 2.5, v: 5, c: 2, kd: 2, l: 1.5, mp: 3.5 } },
  { id: 3, topic: "valfard", question: "Vinster i välfärden (skola, vård, omsorg) bör förbjudas",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 2, m: 5, sd: 3, v: 1, c: 4.5, kd: 4, l: 4.5, mp: 2.5 } },
  { id: 4, topic: "valfard", question: "Valfrihet att välja skola och vårdgivare är viktigt",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 4, m: 1, sd: 3, v: 5, c: 1.5, kd: 1.5, l: 1, mp: 4 } },
  { id: 5, topic: "migration", question: "Sverige bör ha en generös flyktingpolitik och stärka asylrätten",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 3.5, m: 4.5, sd: 5, v: 1, c: 2.5, kd: 4.5, l: 4, mp: 1.5 } },
  { id: 6, topic: "migration", question: "Uppehållstillstånd och medborgarskap bör kräva språkkunskaper och samhällskunskap",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 2.5, m: 1.5, sd: 1, v: 5, c: 3, kd: 2, l: 2, mp: 4.5 } },
  { id: 7, topic: "klimat", question: "Kärnkraft är en viktig del av klimatomställningen",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 3.5, m: 1.5, sd: 1.5, v: 5, c: 2.5, kd: 1, l: 2, mp: 5 } },
  { id: 8, topic: "klimat", question: "Vi behöver ställa om snabbare till fossilfritt — även om det kostar mer",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 2.5, m: 4, sd: 5, v: 1.5, c: 2.5, kd: 4, l: 3.5, mp: 1 } },
  { id: 9, topic: "trygghet", question: "Hårdare straff är det bästa sättet att minska brottsligheten",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 3, m: 1.5, sd: 1, v: 5, c: 3.5, kd: 2, l: 3, mp: 5 } },
  { id: 10, topic: "trygghet", question: "Förebyggande socialt arbete är viktigare än fler poliser och hårdare straff",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 3, m: 4.5, sd: 5, v: 1, c: 3, kd: 4, l: 3.5, mp: 1.5 } },
  { id: 11, topic: "utbildning", question: "Friskolor bör finnas kvar och föräldrar ska ha rätt att välja skola",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 4, m: 1, sd: 3.5, v: 5, c: 1.5, kd: 1.5, l: 1.5, mp: 4 } },
  { id: 12, topic: "utbildning", question: "En likvärdig skola för alla barn är viktigare än valfrihet",
    left: "Håller helt med", right: "Håller inte alls med",
    scores: { s: 2, m: 5, sd: 3, v: 1, c: 4, kd: 4, l: 4.5, mp: 2 } },
];
const COALITION_PRESETS = [
  { id: "tido", label: "Tidöavtalet (M+KD+L+SD)", parties: ["m","kd","l","sd"], desc: "Nuvarande regeringsunderlag sedan 2022" },
  { id: "rödgröna", label: "Rödgröna (S+V+MP)", parties: ["s","v","mp"], desc: "Traditionellt vänsterblock" },
  { id: "mitt", label: "Mittsamarbete (S+C+MP)", parties: ["s","c","mp"], desc: "Likt Januariavtalet" },
  { id: "storkoal", label: "Storkoalition (S+M)", parties: ["s","m"], desc: "Blocköverskridande — aldrig testat" },
  { id: "bred", label: "Bred vänster (S+V+MP+C)", parties: ["s","v","mp","c"], desc: "Maximalt vänster-mitt-block" },
  { id: "höger", label: "Allians utan SD (M+KD+L+C)", parties: ["m","kd","l","c"], desc: "Gammal alliansmodell" },
];
function App() {
  const [view, setView] = useState("overview");
  const [selectedParty, setSelectedParty] = useState(null);
  const [compareParties, setCompareParties] = useState([]);
  const [compareTopic, setCompareTopic] = useState("ekonomi");
  const [deepDiveLoading, setDeepDiveLoading] = useState(false);
  const [deepDiveContent, setDeepDiveContent] = useState("");
  const [deepDiveContext, setDeepDiveContext] = useState(null);
  const [collabPair, setCollabPair] = useState(null);
  const [altParty, setAltParty] = useState(null);
  const [altTopics, setAltTopics] = useState(TOPICS.map(t => t.id));
  const [credParty, setCredParty] = useState(null);
  const [credLoading, setCredLoading] = useState(false);
  const [credContent, setCredContent] = useState("");
  const [newsParty, setNewsParty] = useState(null);
  const [newsLoading, setNewsLoading] = useState(false);
  const [newsContent, setNewsContent] = useState("");
  const [scenarioParties, setScenarioParties] = useState([]);
  const [scenarioLoading, setScenarioLoading] = useState(false);
  const [scenarioContent, setScenarioContent] = useState("");
  const [quizStep, setQuizStep] = useState(-1);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizWeights, setQuizWeights] = useState({});
  const [quizResults, setQuizResults] = useState(null);
  const chatEndRef = useRef(null);
  const fetchNews = async (party) => {
    setNewsParty(party);
    setNewsLoading(true);
    setNewsContent("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          system: "Du är en neutral, kunnig svensk politisk analytiker. Svara på svenska. Var saklig, balanserad och undvik att ta ställning. Ge konkreta exempel. Håll svaret koncist men informativt.",
          messages: [{ role: "user", content: `Sammanfatta de viktigaste händelserna för ${party.name} sedan riksdagsvalet 2022. Strukturera i:\n\n1. FRAMGÅNGAR OCH GENOMSLAG: Reformer, politiska vinster, opinionsmässiga framgångar\n2. MOTGÅNGAR OCH SKANDALER: Misslyckanden, interna konflikter, skandaler\n3. VIKTIGA VÄNDPUNKTER: Händelser som förändrat partiets kurs eller ställning\n\nVara neutral — presentera fakta utan värdering. Ange ungefärliga datum/månader.` }]
        })
      });
      const data = await res.json();
      setNewsContent(data.content?.map(b => b.text || "").join("\n") || "Kunde inte hämta svar.");
    } catch (e) {
      setNewsContent("Fel vid API-anrop. Kontrollera att du har tillgång till Claude API.");
    }
    setNewsLoading(false);
  };
  const fetchScenario = async (partyIds) => {
    setScenarioLoading(true);
    setScenarioContent("");
    const names = partyIds.map(id => PARTIES.find(p => p.id === id)?.name).filter(Boolean).join(" + ");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          system: "Du är en neutral, kunnig svensk politisk analytiker. Svara på svenska. Var saklig, balanserad och undvik att ta ställning. Ge konkreta exempel. Håll svaret koncist men informativt. Markera tydligt att scenarion är spekulativa.",
          messages: [{ role: "user", content: `Analysera detta regeringsscenario: ${names} bildar regering.\n\nStrukturera svaret i:\n\n1. SANNOLIKHET: Hur realistiskt är detta scenario? Basera på historiska mönster, partiernas uttalanden och politisk logik.\n2. POLITISK PLATTFORM: Vilken politik skulle denna koalition troligen driva? Gå igenom de viktigaste sakfrågorna.\n3. KOMPROMISSER: Var måste partierna kompromissa? Vilka interna spänningar uppstår?\n4. KONSEKVENSER: Vad skulle detta innebära för Sverige — ekonomi, välfärd, klimat, migration, trygghet?\n5. OPPOSITION: Hur skulle oppositionen se ut och agera?\n\nVar specifik och ge konkreta exempel på trolig politik.` }]
        })
      });
      const data = await res.json();
      setScenarioContent(data.content?.map(b => b.text || "").join("\n") || "Kunde inte hämta svar.");
    } catch (e) {
      setScenarioContent("Fel vid API-anrop. Kontrollera att du har tillgång till Claude API.");
    }
    setScenarioLoading(false);
  };
  const toggleScenarioParty = (pid) => {
    setScenarioParties(prev => prev.includes(pid) ? prev.filter(p => p !== pid) : [...prev, pid]);
  };
  const calculateQuizResults = (answers, weights) => {
    const results = {};
    for (const party of PARTIES) {
      let totalScore = 0, totalWeight = 0;
      for (const q of QUIZ_QUESTIONS) {
        if (answers[q.id] == null) continue;
        const userVal = answers[q.id];
        const partyVal = q.scores[party.id];
        const closeness = 1 - Math.abs(userVal - partyVal) / 4;
        const w = weights[q.topic] || 1;
        totalScore += closeness * w;
        totalWeight += w;
      }
      results[party.id] = totalWeight > 0 ? Math.round((totalScore / totalWeight) * 100) : 0;
    }
    return results;
  };
  const toggleAltTopic = (tid) => {
    setAltTopics(prev => prev.includes(tid) ? prev.filter(t => t !== tid) : [...prev, tid]);
  };
  const fetchCredibility = async (party) => {
    setCredParty(party);
    setCredLoading(true);
    setCredContent("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          system: "Du är en neutral, kunnig svensk politisk analytiker. Svara på svenska. Var saklig, balanserad och undvik att ta ställning. Ge konkreta exempel. Håll svaret koncist men informativt.",
          messages: [{ role: "user", content: `Gör en trovärdighetskoll av ${party.name}. Strukturera svaret i dessa delar:\n\n1. GENOMFÖRD POLITIK: Viktiga beslut och reformer partiet faktiskt drivit igenom (senaste 10 åren)\n2. BRUTNA LÖFTEN: Politik de lovat men inte levererat\n3. VIKTIGA RIKSDAGSRÖSTNINGAR: Hur de röstat i kontroversiella frågor\n4. LÖFTEN VS VERKLIGHET: Övergripande bedömning av hur väl deras vallöften matchar deras faktiska agerande\n\nVar specifik med årtal och konkreta exempel.` }]
        })
      });
      const data = await res.json();
      setCredContent(data.content?.map(b => b.text || "").join("\n") || "Kunde inte hämta svar.");
    } catch (e) {
      setCredContent("Fel vid API-anrop. Kontrollera att du har tillgång till Claude API.");
    }
    setCredLoading(false);
  };
  const toggleCompare = (partyId) => {
    setCompareParties(prev =>
      prev.includes(partyId)
        ? prev.filter(p => p !== partyId)
        : prev.length < 4 ? [...prev, partyId] : prev
    );
  };
  const fetchDeepDive = async (prompt, context) => {
    setDeepDiveLoading(true);
    setDeepDiveContent("");
    setDeepDiveContext(context);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "Du är en neutral, kunnig svensk politisk analytiker. Svara på svenska. Var saklig, balanserad och undvik att ta ställning. Ge konkreta exempel. Håll svaret koncist men informativt (max 3-4 stycken). Använd web search för att verifiera fakta och ge aktuell information.",
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("\n") || "Kunde inte hämta svar.";
      setDeepDiveContent(text);
    } catch (e) {
      setDeepDiveContent("Fel vid API-anrop. Kontrollera att du har tillgång till Claude API.");
    }
    setDeepDiveLoading(false);
  };
  return (
    <div style={{
      fontFamily: "'Söhne', 'Helvetica Neue', sans-serif",
      background: "#0a0a0f",
      color: "#e8e6e3",
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: .4; } 50% { opacity: 1; } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
          cursor: pointer;
        }
        .card:hover {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.12);
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        }
        .nav-btn {
          padding: 10px 20px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.03);
          color: #e8e6e3;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.2s;
        }
        .nav-btn:hover { background: rgba(255,255,255,0.08); }
        .nav-btn.active { background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.25); }
        .chip {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.3px;
        }
        .topic-btn {
          padding: 8px 16px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.08);
          background: transparent;
          color: #999;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          transition: all 0.2s;
        }
        .topic-btn:hover { color: #e8e6e3; border-color: rgba(255,255,255,0.2); }
        .topic-btn.active { color: #e8e6e3; background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.2); }
        .deep-btn {
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.05);
          color: #ccc;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          transition: all 0.2s;
        }
        .deep-btn:hover { background: rgba(255,255,255,0.1); color: #fff; }
        .compare-check {
          width: 18px; height: 18px; border-radius: 5px;
          border: 2px solid rgba(255,255,255,0.2);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: all 0.2s; font-size: 11px;
          flex-shrink: 0;
        }
        .compare-check.checked { border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.15); }
        .shimmer-line {
          height: 14px; border-radius: 7px; margin-bottom: 10px;
          background: linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 100%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
      `}</style>
      {/* Subtle grid bg */}
      <div style={{
        position: "fixed", inset: 0, opacity: 0.03,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "60px 60px", pointerEvents: "none", zIndex: 0
      }}/>
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "20px 24px 40px" }}>
        {/* Header */}
        <header style={{ marginBottom: 32, animation: "fadeIn 0.5s ease-out" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg, #2a5cff, #7c3aed)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18
            }}>🗳</div>
            <h1 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 26, fontWeight: 400, color: "#fff",
              letterSpacing: "-0.5px"
            }}>PolitikVäljaren</h1>
          </div>
          <p style={{ color: "#666", fontSize: 14, marginLeft: 48, fontFamily: "'DM Sans', sans-serif" }}>
            Förstå, jämför och utforska svensk politik
          </p>
        </header>
        {/* Nav */}
        <nav style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap", animation: "fadeIn 0.5s ease-out 0.1s both" }}>
          <button className={`nav-btn ${view === "overview" ? "active" : ""}`} onClick={() => setView("overview")}>
            Partiöversikt
          </button>
          <button
            className={`nav-btn ${view === "compare" ? "active" : ""}`}
            onClick={() => setView("compare")}
            style={{ position: "relative" }}
          >
            Jämför partier
            {compareParties.length > 0 && (
              <span style={{
                position: "absolute", top: -6, right: -6,
                background: "#7c3aed", color: "#fff",
                width: 20, height: 20, borderRadius: "50%",
                fontSize: 11, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>{compareParties.length}</span>
            )}
          </button>
          <button className={`nav-btn ${view === "collaboration" ? "active" : ""}`} onClick={() => setView("collaboration")}>
            Samarbetsanalys
          </button>
          <button className={`nav-btn ${view === "alternatives" ? "active" : ""}`} onClick={() => setView("alternatives")}>
            Nära ditt val
          </button>
          <button className={`nav-btn ${view === "credibility" ? "active" : ""}`} onClick={() => setView("credibility")}>
            Trovärdighetskoll
          </button>
          <button className={`nav-btn ${view === "news" ? "active" : ""}`} onClick={() => setView("news")}>
            Nyhetshistorik
          </button>
          <button className={`nav-btn ${view === "scenarios" ? "active" : ""}`} onClick={() => setView("scenarios")}>
            Framtidsscenarier
          </button>
          <button className={`nav-btn ${view === "quiz" ? "active" : ""}`} onClick={() => { setView("quiz"); if (quizStep === -1) setQuizStep(-1); }}
            style={view !== "quiz" ? { background: "rgba(124,58,237,0.15)", borderColor: "rgba(124,58,237,0.3)", color: "#c4b5fd" } : undefined}>
            Hitta ditt parti
          </button>
          <button className={`nav-btn ${view === "deepdive" ? "active" : ""}`} onClick={() => setView("deepdive")}>
            🤖 AI-fördjupning
          </button>
        </nav>
        {/* === OVERVIEW VIEW === */}
        {view === "overview" && !selectedParty && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
              {PARTIES.map((p, i) => (
                <div
                  key={p.id}
                  className="card"
                  onClick={() => setSelectedParty(p)}
                  style={{ padding: 20, animation: `fadeIn 0.4s ease-out ${i * 0.05}s both` }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: `linear-gradient(135deg, ${p.color}33, ${p.color}11)`,
                      border: `1px solid ${p.color}44`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 16, fontWeight: 700, color: p.color
                    }}>{p.short}</div>
                    <div
                      className={`compare-check ${compareParties.includes(p.id) ? "checked" : ""}`}
                      onClick={(e) => { e.stopPropagation(); toggleCompare(p.id); }}
                      title="Lägg till i jämförelse"
                    >{compareParties.includes(p.id) ? "✓" : ""}</div>
                  </div>
                  <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 4 }}>
                    {p.name}
                  </h3>
                  <p style={{ fontSize: 12, color: "#888", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>
                    {p.leader} · {p.ideology}
                  </p>
                  <p style={{ fontSize: 12, color: "#666", lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif", fontStyle: "italic" }}>
                    "{p.tagline}"
                  </p>
                </div>
              ))}
            </div>
            {compareParties.length >= 2 && (
              <div style={{
                position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
                background: "rgba(124,58,237,0.9)", backdropFilter: "blur(12px)",
                padding: "12px 24px", borderRadius: 14, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
                color: "#fff", boxShadow: "0 8px 32px rgba(124,58,237,0.4)",
                animation: "slideUp 0.3s ease-out", zIndex: 10
              }} onClick={() => setView("compare")}>
                Jämför {compareParties.length} partier →
              </div>
            )}
          </div>
        )}
        {/* === PARTY DETAIL VIEW === */}
        {view === "overview" && selectedParty && (
          <div style={{ animation: "fadeIn 0.4s ease-out" }}>
            <button className="nav-btn" onClick={() => setSelectedParty(null)} style={{ marginBottom: 20, fontSize: 13 }}>
              ← Tillbaka
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: `linear-gradient(135deg, ${selectedParty.color}44, ${selectedParty.color}11)`,
                border: `1px solid ${selectedParty.color}55`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'DM Sans', sans-serif", fontSize: 22, fontWeight: 700, color: selectedParty.color
              }}>{selectedParty.short}</div>
              <div>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "#fff", marginBottom: 2 }}>
                  {selectedParty.name}
                </h2>
                <p style={{ fontSize: 13, color: "#888", fontFamily: "'DM Sans', sans-serif" }}>
                  {selectedParty.leader} · Grundat {selectedParty.founded} · {selectedParty.ideology}
                </p>
              </div>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {TOPICS.map((topic, i) => {
                const pos = selectedParty.positions[topic.id];
                if (!pos) return null;
                return (
                  <div key={topic.id} className="card" style={{
                    padding: 20, cursor: "default",
                    animation: `fadeIn 0.4s ease-out ${i * 0.06}s both`
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 18 }}>{topic.icon}</span>
                        <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: "#fff" }}>
                          {pos.label}
                        </h3>
                      </div>
                      <span className="chip" style={{
                        background: `${selectedParty.color}22`,
                        color: selectedParty.color,
                        border: `1px solid ${selectedParty.color}33`
                      }}>{pos.stance}</span>
                    </div>
                    <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.6, marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>
                      {pos.summary}
                    </p>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                      {pos.keyPoints.map((kp, j) => (
                        <li key={j} style={{
                          fontSize: 13, color: "#999", padding: "5px 0", fontFamily: "'DM Sans', sans-serif",
                          borderTop: j > 0 ? "1px solid rgba(255,255,255,0.04)" : "none",
                          display: "flex", gap: 8, alignItems: "flex-start"
                        }}>
                          <span style={{ color: selectedParty.color, fontSize: 8, marginTop: 5, flexShrink: 0 }}>●</span>
                          {kp}
                        </li>
                      ))}
                    </ul>
                    <button className="deep-btn" style={{ marginTop: 10 }} onClick={() => {
                      setView("deepdive");
                      fetchDeepDive(
                        `Fördjupa dig i ${selectedParty.name}s politik inom ${pos.label}. Beskriv deras ställningstaganden, hur de skiljer sig från andra partier, och ge konkreta exempel på förslag eller genomförd politik.`,
                        { type: "party-topic", party: selectedParty.name, topic: pos.label }
                      );
                    }}>
                      🤖 Fördjupa med AI
                    </button>
                  </div>
                );
              })}
            </div>
            {/* === AKTUELLA NYHETER === */}
            <div style={{ marginTop: 24 }}>
              <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 600, color: "#fff", marginBottom: 14 }}>
                📰 Aktuella nyheter
              </h3>
              {partyNewsData.parties[selectedParty.id]?.length > 0 ? (
                <div style={{ display: "grid", gap: 10 }}>
                  {partyNewsData.parties[selectedParty.id].map((news, i) => (
                    <div key={i} className="card" style={{ padding: 16, cursor: "default", animation: `fadeIn 0.4s ease-out ${i * 0.08}s both` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                        <div>
                          <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: "#e8e6e3", marginBottom: 4 }}>
                            {news.headline}
                          </h4>
                          <p style={{ fontSize: 13, color: "#999", lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif" }}>
                            {news.summary}
                          </p>
                        </div>
                        {news.date && (
                          <span style={{ fontSize: 11, color: "#555", fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap", flexShrink: 0 }}>
                            {news.date}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  <p style={{ fontSize: 11, color: "#555", fontStyle: "italic", fontFamily: "'DM Sans', sans-serif", textAlign: "center", marginTop: 4 }}>
                    ⚠ AI-sammanfattat · Senast uppdaterad: {partyNewsData.lastUpdated || "–"} · Verifiera mot nyhetsmedier
                  </p>
                </div>
              ) : (
                <div className="card" style={{ padding: 20, cursor: "default" }}>
                  <p style={{ fontSize: 13, color: "#666", fontFamily: "'DM Sans', sans-serif", textAlign: "center" }}>
                    Inga stora händelser rapporterade just nu.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
        {/* === COMPARE VIEW === */}
        {view === "compare" && (
          <div style={{ animation: "fadeIn 0.4s ease-out" }}>
            {compareParties.length < 2 ? (
              <div style={{ textAlign: "center", padding: 60 }}>
                <p style={{ color: "#666", fontSize: 15, fontFamily: "'DM Sans', sans-serif", marginBottom: 16 }}>
                  Välj minst 2 partier att jämföra
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                  {PARTIES.map(p => (
                    <button
                      key={p.id}
                      className="nav-btn"
                      onClick={() => toggleCompare(p.id)}
                      style={{
                        borderColor: compareParties.includes(p.id) ? p.color : undefined,
                        color: compareParties.includes(p.id) ? p.color : undefined,
                        background: compareParties.includes(p.id) ? `${p.color}11` : undefined
                      }}
                    >
                      {p.short} {p.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                {/* Party selector chips */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                  {PARTIES.map(p => (
                    <button
                      key={p.id}
                      className="nav-btn"
                      onClick={() => toggleCompare(p.id)}
                      style={{
                        padding: "6px 14px", fontSize: 13,
                        borderColor: compareParties.includes(p.id) ? `${p.color}88` : undefined,
                        color: compareParties.includes(p.id) ? p.color : "#888",
                        background: compareParties.includes(p.id) ? `${p.color}11` : undefined
                      }}
                    >
                      {compareParties.includes(p.id) ? "✓ " : ""}{p.short}
                    </button>
                  ))}
                </div>
                {/* Topic selector */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {TOPICS.map(t => (
                    <button
                      key={t.id}
                      className={`topic-btn ${compareTopic === t.id ? "active" : ""}`}
                      onClick={() => setCompareTopic(t.id)}
                    >
                      {t.icon} {t.label}
                    </button>
                  ))}
                </div>
                {/* Comparison grid */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${Math.min(compareParties.length, 4)}, 1fr)`,
                  gap: 12
                }}>
                  {compareParties.map((pid, i) => {
                    const p = PARTIES.find(x => x.id === pid);
                    const pos = p.positions[compareTopic];
                    if (!p || !pos) return null;
                    return (
                      <div key={pid} className="card" style={{
                        padding: 18, cursor: "default",
                        borderTop: `3px solid ${p.color}`,
                        animation: `fadeIn 0.4s ease-out ${i * 0.08}s both`
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                          <div style={{
                            width: 32, height: 32, borderRadius: 8,
                            background: `${p.color}22`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 13, fontWeight: 700, color: p.color,
                            fontFamily: "'DM Sans', sans-serif"
                          }}>{p.short}</div>
                          <span style={{ fontSize: 14, fontWeight: 600, color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
                            {p.name}
                          </span>
                        </div>
                        <span className="chip" style={{
                          background: `${p.color}18`, color: p.color,
                          border: `1px solid ${p.color}33`, marginBottom: 10, display: "inline-block"
                        }}>{pos.stance}</span>
                        <p style={{
                          fontSize: 12, color: "#aaa", lineHeight: 1.6, marginBottom: 10,
                          fontFamily: "'DM Sans', sans-serif"
                        }}>{pos.summary}</p>
                        <ul style={{ listStyle: "none", padding: 0 }}>
                          {pos.keyPoints.map((kp, j) => (
                            <li key={j} style={{
                              fontSize: 12, color: "#888", padding: "4px 0",
                              fontFamily: "'DM Sans', sans-serif",
                              display: "flex", gap: 6, alignItems: "flex-start"
                            }}>
                              <span style={{ color: p.color, fontSize: 7, marginTop: 5, flexShrink: 0 }}>●</span>
                              {kp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
                {/* AI comparison */}
                <button className="deep-btn" style={{ marginTop: 16, padding: "10px 20px", fontSize: 13 }} onClick={() => {
                  const names = compareParties.map(pid => PARTIES.find(x => x.id === pid)?.name).join(", ");
                  const topicLabel = TOPICS.find(t => t.id === compareTopic)?.label;
                  setView("deepdive");
                  fetchDeepDive(
                    `Jämför dessa partiers politik inom ${topicLabel}: ${names}. Lyft fram de viktigaste likheterna och skillnaderna. Var specifik och ge konkreta exempel.`,
                    { type: "compare", parties: names, topic: topicLabel }
                  );
                }}>
                  🤖 Djupare AI-jämförelse av {TOPICS.find(t => t.id === compareTopic)?.label}
                </button>
              </div>
            )}
          </div>
        )}
        {/* === COLLABORATION VIEW === */}
        {view === "collaboration" && (
          <div style={{ animation: "fadeIn 0.4s ease-out" }}>
            <p style={{ color: "#888", fontSize: 13, marginBottom: 20, fontFamily: "'DM Sans', sans-serif", maxWidth: 600 }}>
              Hur nära står partierna varandra — och hur troligt är det att de samarbetar? Klicka på ett partipar för att se detaljer.
            </p>
            {!collabPair ? (
              <div>
                {/* Distance matrix */}
                <div style={{ overflowX: "auto", marginBottom: 24 }}>
                  <table style={{ borderCollapse: "collapse", fontFamily: "'DM Sans', sans-serif", fontSize: 12, width: "100%" }}>
                    <thead>
                      <tr>
                        <th style={{ padding: 8, textAlign: "left", color: "#666", fontSize: 11 }}></th>
                        {PARTIES.map(p => (
                          <th key={p.id} style={{ padding: 8, textAlign: "center", color: p.color, fontWeight: 600, fontSize: 12 }}>{p.short}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {PARTIES.map((p1, i) => (
                        <tr key={p1.id}>
                          <td style={{ padding: 8, color: p1.color, fontWeight: 600, fontSize: 12 }}>{p1.short}</td>
                          {PARTIES.map((p2, j) => {
                            if (j <= i) return <td key={p2.id} style={{ padding: 4 }}></td>;
                            const dist = getPartyDistance(p1, p2);
                            const dl = getDistanceLabel(dist);
                            const pairKey = [p1.id, p2.id].sort().join("-");
                            const collab = COLLABORATION_DATA[pairKey];
                            return (
                              <td key={p2.id} style={{ padding: 4, textAlign: "center" }}>
                                <div
                                  onClick={() => setCollabPair({ p1, p2, dist, collab })}
                                  style={{
                                    background: `${dl.color}15`, border: `1px solid ${dl.color}33`,
                                    borderRadius: 8, padding: "6px 4px", cursor: "pointer",
                                    transition: "all 0.2s", minWidth: 60
                                  }}
                                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.borderColor = `${dl.color}66`; }}
                                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = `${dl.color}33`; }}
                                >
                                  <div style={{ fontSize: 11, color: dl.color, fontWeight: 600 }}>{dist.toFixed(1)}</div>
                                  <div style={{ fontSize: 9, color: "#888", marginTop: 2 }}>{dl.text}</div>
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* Notable partnerships */}
                <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 12 }}>
                  Kända samarbeten & relationer
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
                  {Object.entries(COLLABORATION_DATA).map(([key, collab], i) => {
                    const [id1, id2] = key.split("-");
                    const p1 = PARTIES.find(p => p.id === id1);
                    const p2 = PARTIES.find(p => p.id === id2);
                    if (!p1 || !p2) return null;
                    const dist = getPartyDistance(p1, p2);
                    return (
                      <div key={key} className="card" onClick={() => setCollabPair({ p1, p2, dist, collab })}
                        style={{ padding: 16, animation: `fadeIn 0.4s ease-out ${i * 0.04}s both` }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ color: p1.color, fontWeight: 700, fontSize: 13 }}>{p1.short}</span>
                            <span style={{ color: "#555", fontSize: 11 }}>+</span>
                            <span style={{ color: p2.color, fontWeight: 700, fontSize: 13 }}>{p2.short}</span>
                          </div>
                          <span className="chip" style={{
                            background: `${getLikelihoodColor(collab.likelihood)}18`,
                            color: getLikelihoodColor(collab.likelihood),
                            border: `1px solid ${getLikelihoodColor(collab.likelihood)}33`,
                            fontSize: 10
                          }}>{collab.likelihood}</span>
                        </div>
                        <p style={{ fontSize: 12, color: "#999", lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif" }}>
                          {collab.dynamic.length > 100 ? collab.dynamic.slice(0, 100) + "..." : collab.dynamic}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div style={{ animation: "fadeIn 0.4s ease-out" }}>
                <button className="nav-btn" onClick={() => setCollabPair(null)} style={{ marginBottom: 20, fontSize: 13 }}>
                  ← Tillbaka till översikt
                </button>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: `linear-gradient(135deg, ${collabPair.p1.color}33, ${collabPair.p2.color}33)`,
                    border: `1px solid rgba(255,255,255,0.1)`,
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
                    fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700
                  }}>
                    <span style={{ color: collabPair.p1.color }}>{collabPair.p1.short}</span>
                    <span style={{ color: "#555", fontSize: 10 }}>+</span>
                    <span style={{ color: collabPair.p2.color }}>{collabPair.p2.short}</span>
                  </div>
                  <div>
                    <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "#fff", marginBottom: 2 }}>
                      {collabPair.p1.name} & {collabPair.p2.name}
                    </h2>
                    <p style={{ fontSize: 13, color: "#888", fontFamily: "'DM Sans', sans-serif" }}>
                      Politiskt avstånd: <span style={{ color: getDistanceLabel(collabPair.dist).color, fontWeight: 600 }}>{collabPair.dist.toFixed(2)} — {getDistanceLabel(collabPair.dist).text}</span>
                    </p>
                  </div>
                </div>
                {/* Per-topic breakdown */}
                <div className="card" style={{ padding: 20, cursor: "default", marginBottom: 14 }}>
                  <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 14 }}>
                    Avstånd per sakfråga
                  </h3>
                  {TOPICS.map(topic => {
                    const s1 = STANCE_SPECTRUM[collabPair.p1.positions[topic.id]?.stance];
                    const s2 = STANCE_SPECTRUM[collabPair.p2.positions[topic.id]?.stance];
                    const topicDist = (s1 != null && s2 != null) ? Math.abs(s1 - s2) : null;
                    const dl = topicDist != null ? getDistanceLabel(topicDist) : { text: "—", color: "#555" };
                    const maxDist = 4;
                    const pct1 = s1 != null ? ((s1 - 1) / maxDist) * 100 : 50;
                    const pct2 = s2 != null ? ((s2 - 1) / maxDist) * 100 : 50;
                    return (
                      <div key={topic.id} style={{ marginBottom: 14 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                          <span style={{ fontSize: 13, color: "#ccc", fontFamily: "'DM Sans', sans-serif" }}>{topic.icon} {topic.label}</span>
                          <span style={{ fontSize: 11, color: dl.color, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{dl.text}</span>
                        </div>
                        <div style={{ position: "relative", height: 24, background: "rgba(255,255,255,0.04)", borderRadius: 12, overflow: "hidden" }}>
                          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 6px", fontSize: 9, color: "#555" }}>
                            <span>Vänster</span><span>Höger</span>
                          </div>
                          <div style={{
                            position: "absolute", left: `${pct1}%`, top: 3, width: 18, height: 18, borderRadius: "50%",
                            background: collabPair.p1.color, display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 8, fontWeight: 700, color: "#fff", transform: "translateX(-50%)", zIndex: 2,
                            border: "2px solid rgba(0,0,0,0.3)"
                          }}>{collabPair.p1.short}</div>
                          <div style={{
                            position: "absolute", left: `${pct2}%`, top: 3, width: 18, height: 18, borderRadius: "50%",
                            background: collabPair.p2.color, display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 8, fontWeight: 700, color: "#fff", transform: "translateX(-50%)", zIndex: 2,
                            border: "2px solid rgba(0,0,0,0.3)"
                          }}>{collabPair.p2.short}</div>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 11, color: "#777", fontFamily: "'DM Sans', sans-serif" }}>
                          <span style={{ color: collabPair.p1.color }}>{collabPair.p1.positions[topic.id]?.stance}</span>
                          <span style={{ color: collabPair.p2.color }}>{collabPair.p2.positions[topic.id]?.stance}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {/* Historical context */}
                {collabPair.collab && (
                  <div className="card" style={{ padding: 20, cursor: "default", marginBottom: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: "#fff" }}>
                        Samarbetshistorik
                      </h3>
                      <span className="chip" style={{
                        background: `${getLikelihoodColor(collabPair.collab.likelihood)}18`,
                        color: getLikelihoodColor(collabPair.collab.likelihood),
                        border: `1px solid ${getLikelihoodColor(collabPair.collab.likelihood)}33`
                      }}>Sannolikhet: {collabPair.collab.likelihood}</span>
                    </div>
                    <div style={{ marginBottom: 12 }}>
                      <p style={{ fontSize: 11, color: "#7c3aed", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 4 }}>Historik</p>
                      <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{collabPair.collab.history}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 11, color: "#7c3aed", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 4 }}>Nuvarande dynamik</p>
                      <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{collabPair.collab.dynamic}</p>
                    </div>
                  </div>
                )}
                <button className="deep-btn" style={{ padding: "10px 20px", fontSize: 13 }} onClick={() => {
                  setView("deepdive");
                  fetchDeepDive(
                    `Analysera samarbetspotentialen mellan ${collabPair.p1.name} och ${collabPair.p2.name}. Beakta: 1) Politisk och ideologisk närhet per sakfråga, 2) Historiska samarbeten och konflikter, 3) Partiledares personliga dynamik, 4) Hur media och väljare ser på ett sådant samarbete. Var konkret och ge exempel.`,
                    { type: "collab", label: `Samarbetsanalys: ${collabPair.p1.name} + ${collabPair.p2.name}` }
                  );
                }}>
                  🤖 Djupare AI-analys av samarbetet
                </button>
              </div>
            )}
          </div>
        )}
        {/* === ALTERNATIVES VIEW === */}
        {view === "alternatives" && (
          <div style={{ animation: "fadeIn 0.4s ease-out" }}>
            <p style={{ color: "#888", fontSize: 13, marginBottom: 20, fontFamily: "'DM Sans', sans-serif", maxWidth: 600 }}>
              Välj det parti du lutar åt — och se vilka andra partier som ligger närmast i de frågor som är viktigast för dig.
            </p>
            {/* Party selector */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
              {PARTIES.map(p => (
                <button key={p.id} className="nav-btn" onClick={() => setAltParty(p)}
                  style={{
                    padding: "8px 16px", fontSize: 13,
                    borderColor: altParty?.id === p.id ? p.color : undefined,
                    color: altParty?.id === p.id ? p.color : "#888",
                    background: altParty?.id === p.id ? `${p.color}15` : undefined,
                    borderWidth: altParty?.id === p.id ? 2 : 1
                  }}>
                  {p.short} {p.name}
                </button>
              ))}
            </div>
            {altParty && (
              <div style={{ animation: "fadeIn 0.3s ease-out" }}>
                {/* Topic filter */}
                <p style={{ fontSize: 12, color: "#666", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>
                  Vilka frågor är viktigast för dig? (klicka för att filtrera)
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {TOPICS.map(t => (
                    <button key={t.id}
                      className={`topic-btn ${altTopics.includes(t.id) ? "active" : ""}`}
                      onClick={() => toggleAltTopic(t.id)}
                      style={{ opacity: altTopics.includes(t.id) ? 1 : 0.4 }}>
                      {t.icon} {t.label}
                    </button>
                  ))}
                </div>
                {/* Results */}
                <div style={{ display: "grid", gap: 12 }}>
                  {PARTIES
                    .filter(p => p.id !== altParty.id)
                    .map(p => {
                      const activeTops = TOPICS.filter(t => altTopics.includes(t.id));
                      let total = 0, count = 0;
                      const topicDists = [];
                      for (const topic of activeTops) {
                        const s1 = STANCE_SPECTRUM[altParty.positions[topic.id]?.stance];
                        const s2 = STANCE_SPECTRUM[p.positions[topic.id]?.stance];
                        if (s1 != null && s2 != null) {
                          const d = Math.abs(s1 - s2);
                          total += d;
                          count++;
                          topicDists.push({ topic, dist: d });
                        }
                      }
                      const avg = count > 0 ? total / count : 999;
                      return { party: p, avg, topicDists };
                    })
                    .sort((a, b) => a.avg - b.avg)
                    .map(({ party: p, avg, topicDists }, i) => {
                      const dl = getDistanceLabel(avg);
                      return (
                        <div key={p.id} className="card" style={{
                          padding: 18, cursor: "default",
                          borderLeft: `3px solid ${p.color}`,
                          animation: `fadeIn 0.4s ease-out ${i * 0.06}s both`
                        }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <div style={{
                                width: 36, height: 36, borderRadius: 10,
                                background: `${p.color}22`, display: "flex", alignItems: "center", justifyContent: "center",
                                fontSize: 14, fontWeight: 700, color: p.color, fontFamily: "'DM Sans', sans-serif"
                              }}>{p.short}</div>
                              <div>
                                <span style={{ fontSize: 14, fontWeight: 600, color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>{p.name}</span>
                                <div style={{ fontSize: 11, color: "#777", fontFamily: "'DM Sans', sans-serif" }}>{p.ideology}</div>
                              </div>
                            </div>
                            <div style={{ textAlign: "right" }}>
                              <div style={{ fontSize: 20, fontWeight: 700, color: dl.color, fontFamily: "'DM Sans', sans-serif" }}>{avg.toFixed(1)}</div>
                              <div style={{ fontSize: 11, color: dl.color }}>{dl.text}</div>
                            </div>
                          </div>
                          {/* Per-topic bars */}
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            {topicDists.map(({ topic, dist: d }) => {
                              const tdl = getDistanceLabel(d);
                              return (
                                <div key={topic.id} style={{
                                  flex: "1 1 calc(50% - 6px)", minWidth: 140,
                                  background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "6px 10px",
                                  display: "flex", justifyContent: "space-between", alignItems: "center"
                                }}>
                                  <span style={{ fontSize: 11, color: "#999", fontFamily: "'DM Sans', sans-serif" }}>{topic.icon} {topic.label}</span>
                                  <span style={{ fontSize: 11, fontWeight: 600, color: tdl.color, fontFamily: "'DM Sans', sans-serif" }}>{d.toFixed(1)}</span>
                                </div>
                              );
                            })}
                          </div>
                          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                            <button className="deep-btn" onClick={() => {
                              setView("collaboration");
                              const dist = getPartyDistance(altParty, p);
                              const pairKey = [altParty.id, p.id].sort().join("-");
                              setCollabPair({ p1: altParty, p2: p, dist, collab: COLLABORATION_DATA[pairKey] || null });
                            }}>Samarbetsanalys</button>
                            <button className="deep-btn" onClick={() => {
                              setView("deepdive");
                              fetchDeepDive(
                                `Jag lutar åt att rösta på ${altParty.name}. Jämför dem med ${p.name} — vad är de viktigaste likheterna och skillnaderna? I vilka frågor skulle jag vara nöjd med båda, och var skiljer de sig mest? Ge konkreta exempel.`,
                                { type: "alternative", label: `${altParty.name} vs ${p.name} — vad skiljer dem?` }
                              );
                            }}>🤖 AI-jämförelse</button>
                          </div>
                        </div>
                      );
                    })
                  }
                </div>
              </div>
            )}
          </div>
        )}
        {/* === CREDIBILITY VIEW === */}
        {view === "credibility" && (
          <div style={{ animation: "fadeIn 0.4s ease-out", maxWidth: 750 }}>
            <p style={{ color: "#888", fontSize: 13, marginBottom: 20, fontFamily: "'DM Sans', sans-serif" }}>
              Vad har partierna faktiskt gjort — inte bara lovat? Välj ett parti för att se AI-genererad trovärdighetskoll med genomförd politik, brutna löften och röstningshistorik.
            </p>
            {/* Party selector */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
              {PARTIES.map(p => (
                <button key={p.id} className="nav-btn"
                  onClick={() => fetchCredibility(p)}
                  style={{
                    padding: "8px 16px", fontSize: 13,
                    borderColor: credParty?.id === p.id ? p.color : undefined,
                    color: credParty?.id === p.id ? p.color : "#888",
                    background: credParty?.id === p.id ? `${p.color}15` : undefined,
                    borderWidth: credParty?.id === p.id ? 2 : 1
                  }}>
                  {p.short} {p.name}
                </button>
              ))}
            </div>
            {/* Response */}
            {(credLoading || credContent) && credParty && (
              <div className="card" style={{ padding: 24, cursor: "default", animation: "slideUp 0.4s ease-out" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: `${credParty.color}22`, display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 15, fontWeight: 700, color: credParty.color, fontFamily: "'DM Sans', sans-serif"
                  }}>{credParty.short}</div>
                  <div>
                    <span style={{ fontSize: 11, color: "#7c3aed", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5, textTransform: "uppercase" }}>
                      Trovärdighetskoll
                    </span>
                    <p style={{ fontSize: 15, color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>{credParty.name}</p>
                  </div>
                </div>
                {credLoading ? (
                  <div>
                    <div className="shimmer-line" style={{ width: "90%" }}/>
                    <div className="shimmer-line" style={{ width: "70%" }}/>
                    <div className="shimmer-line" style={{ width: "80%" }}/>
                    <div className="shimmer-line" style={{ width: "60%" }}/>
                    <div className="shimmer-line" style={{ width: "85%" }}/>
                    <div className="shimmer-line" style={{ width: "50%" }}/>
                    <p style={{ fontSize: 12, color: "#555", marginTop: 12, fontFamily: "'DM Sans', sans-serif", animation: "pulse 1.5s infinite" }}>
                      Analyserar {credParty.name}s trovärdighet...
                    </p>
                  </div>
                ) : (
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#ccc", lineHeight: 1.7 }}>
                    {credContent.split("\n").map((para, i) => {
                      const trimmed = para.trim();
                      if (!trimmed) return null;
                      const isHeading = /^#{1,3}\s/.test(trimmed) || /^\d+\.\s*[A-ZÄÖÅ]/.test(trimmed) || /^[A-ZÄÖÅ\s&:]{5,}$/.test(trimmed);
                      if (isHeading) {
                        return <h4 key={i} style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginTop: 16, marginBottom: 6 }}>
                          {trimmed.replace(/^#{1,3}\s*/, "")}
                        </h4>;
                      }
                      return <p key={i} style={{ marginBottom: 10 }}>{trimmed}</p>;
                    })}
                    <p style={{ fontSize: 11, color: "#555", marginTop: 20, fontStyle: "italic", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                      ⚠ AI-genererat innehåll — verifiera mot officiella källor, riksdagens protokoll och partiernas egna publikationer
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        {/* === NEWS VIEW === */}
        {view === "news" && (
          <div style={{ animation: "fadeIn 0.4s ease-out", maxWidth: 750 }}>
            <p style={{ color: "#888", fontSize: 13, marginBottom: 20, fontFamily: "'DM Sans', sans-serif" }}>
              Vad har hänt sedan valet 2022? Välj ett parti för att se de viktigaste händelserna — framgångar, motgångar och vändpunkter.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
              {PARTIES.map(p => (
                <button key={p.id} className="nav-btn" onClick={() => fetchNews(p)}
                  style={{
                    padding: "8px 16px", fontSize: 13,
                    borderColor: newsParty?.id === p.id ? p.color : undefined,
                    color: newsParty?.id === p.id ? p.color : "#888",
                    background: newsParty?.id === p.id ? `${p.color}15` : undefined,
                    borderWidth: newsParty?.id === p.id ? 2 : 1
                  }}>
                  {p.short} {p.name}
                </button>
              ))}
            </div>
            {(newsLoading || newsContent) && newsParty && (
              <div className="card" style={{ padding: 24, cursor: "default", animation: "slideUp 0.4s ease-out" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: `${newsParty.color}22`, display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 15, fontWeight: 700, color: newsParty.color, fontFamily: "'DM Sans', sans-serif"
                  }}>{newsParty.short}</div>
                  <div>
                    <span style={{ fontSize: 11, color: "#7c3aed", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5, textTransform: "uppercase" }}>
                      Nyhetshistorik sedan valet 2022
                    </span>
                    <p style={{ fontSize: 15, color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>{newsParty.name}</p>
                  </div>
                </div>
                {newsLoading ? (
                  <div>
                    <div className="shimmer-line" style={{ width: "90%" }}/>
                    <div className="shimmer-line" style={{ width: "70%" }}/>
                    <div className="shimmer-line" style={{ width: "85%" }}/>
                    <div className="shimmer-line" style={{ width: "60%" }}/>
                    <div className="shimmer-line" style={{ width: "75%" }}/>
                    <p style={{ fontSize: 12, color: "#555", marginTop: 12, fontFamily: "'DM Sans', sans-serif", animation: "pulse 1.5s infinite" }}>
                      Sammanställer nyhetshistorik...
                    </p>
                  </div>
                ) : (
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#ccc", lineHeight: 1.7 }}>
                    {newsContent.split("\n").map((para, i) => {
                      const trimmed = para.trim();
                      if (!trimmed) return null;
                      const isHeading = /^#{1,3}\s/.test(trimmed) || /^\d+\.\s*[A-ZÄÖÅ]/.test(trimmed) || /^[A-ZÄÖÅ\s&:]{5,}$/.test(trimmed);
                      if (isHeading) return <h4 key={i} style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginTop: 16, marginBottom: 6 }}>{trimmed.replace(/^#{1,3}\s*/, "")}</h4>;
                      return <p key={i} style={{ marginBottom: 10 }}>{trimmed}</p>;
                    })}
                    <p style={{ fontSize: 11, color: "#555", marginTop: 20, fontStyle: "italic", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                      ⚠ AI-genererat innehåll — verifiera mot nyhetsarkiv och officiella källor
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        {/* === SCENARIOS VIEW === */}
        {view === "scenarios" && (
          <div style={{ animation: "fadeIn 0.4s ease-out", maxWidth: 800 }}>
            <p style={{ color: "#888", fontSize: 13, marginBottom: 20, fontFamily: "'DM Sans', sans-serif" }}>
              Vad händer om olika partier bildar regering? Välj en koalition — eller bygg din egen — och se AI-genererad analys av sannolikhet, politik och konsekvenser.
            </p>
            {/* Preset coalitions */}
            <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 12 }}>
              Färdiga scenarier
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10, marginBottom: 24 }}>
              {COALITION_PRESETS.map((preset, i) => (
                <div key={preset.id} className="card" style={{
                  padding: 16, animation: `fadeIn 0.4s ease-out ${i * 0.05}s both`
                }} onClick={() => { setScenarioParties(preset.parties); fetchScenario(preset.parties); }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
                    {preset.parties.map(pid => {
                      const p = PARTIES.find(x => x.id === pid);
                      return p ? <span key={pid} style={{
                        background: `${p.color}22`, color: p.color, padding: "2px 8px",
                        borderRadius: 6, fontSize: 11, fontWeight: 700, fontFamily: "'DM Sans', sans-serif"
                      }}>{p.short}</span> : null;
                    })}
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#fff", fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>{preset.label}</p>
                  <p style={{ fontSize: 12, color: "#888", fontFamily: "'DM Sans', sans-serif" }}>{preset.desc}</p>
                </div>
              ))}
            </div>
            {/* Custom coalition builder */}
            <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 12 }}>
              Bygg egen koalition
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
              {PARTIES.map(p => (
                <button key={p.id} className="nav-btn" onClick={() => toggleScenarioParty(p.id)}
                  style={{
                    padding: "6px 14px", fontSize: 13,
                    borderColor: scenarioParties.includes(p.id) ? `${p.color}88` : undefined,
                    color: scenarioParties.includes(p.id) ? p.color : "#888",
                    background: scenarioParties.includes(p.id) ? `${p.color}11` : undefined
                  }}>
                  {scenarioParties.includes(p.id) ? "✓ " : ""}{p.short}
                </button>
              ))}
            </div>
            {scenarioParties.length >= 2 && (
              <button className="deep-btn" style={{ padding: "10px 20px", fontSize: 13, marginBottom: 24 }}
                onClick={() => fetchScenario(scenarioParties)}>
                🤖 Analysera denna koalition ({scenarioParties.map(pid => PARTIES.find(p => p.id === pid)?.short).join("+")})
              </button>
            )}
            {/* Result */}
            {(scenarioLoading || scenarioContent) && (
              <div className="card" style={{ padding: 24, cursor: "default", animation: "slideUp 0.4s ease-out" }}>
                <div style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 11, color: "#7c3aed", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5, textTransform: "uppercase" }}>
                    Framtidsscenario (spekulativt)
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                    {scenarioParties.map(pid => {
                      const p = PARTIES.find(x => x.id === pid);
                      return p ? <span key={pid} style={{
                        background: `${p.color}22`, color: p.color, padding: "3px 10px",
                        borderRadius: 8, fontSize: 12, fontWeight: 700, fontFamily: "'DM Sans', sans-serif"
                      }}>{p.name}</span> : null;
                    })}
                  </div>
                </div>
                {scenarioLoading ? (
                  <div>
                    <div className="shimmer-line" style={{ width: "90%" }}/>
                    <div className="shimmer-line" style={{ width: "70%" }}/>
                    <div className="shimmer-line" style={{ width: "85%" }}/>
                    <div className="shimmer-line" style={{ width: "60%" }}/>
                    <div className="shimmer-line" style={{ width: "80%" }}/>
                    <p style={{ fontSize: 12, color: "#555", marginTop: 12, fontFamily: "'DM Sans', sans-serif", animation: "pulse 1.5s infinite" }}>
                      Bygger framtidsscenario...
                    </p>
                  </div>
                ) : (
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#ccc", lineHeight: 1.7 }}>
                    {scenarioContent.split("\n").map((para, i) => {
                      const trimmed = para.trim();
                      if (!trimmed) return null;
                      const isHeading = /^#{1,3}\s/.test(trimmed) || /^\d+\.\s*[A-ZÄÖÅ]/.test(trimmed) || /^[A-ZÄÖÅ\s&:]{5,}$/.test(trimmed);
                      if (isHeading) return <h4 key={i} style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginTop: 16, marginBottom: 6 }}>{trimmed.replace(/^#{1,3}\s*/, "")}</h4>;
                      return <p key={i} style={{ marginBottom: 10 }}>{trimmed}</p>;
                    })}
                    <p style={{ fontSize: 11, color: "#555", marginTop: 20, fontStyle: "italic", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                      ⚠ Spekulativt AI-genererat scenario — inte en förutsägelse. Verifiera mot aktuell politisk analys.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        {/* === QUIZ VIEW === */}
        {view === "quiz" && (
          <div style={{ animation: "fadeIn 0.4s ease-out", maxWidth: 700 }}>
            {quizStep === -1 && !quizResults && (
              <div style={{ textAlign: "center", padding: "40px 0", animation: "slideUp 0.5s ease-out" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🗳</div>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#fff", marginBottom: 8 }}>
                  Hitta ditt parti
                </h2>
                <p style={{ color: "#888", fontSize: 14, fontFamily: "'DM Sans', sans-serif", marginBottom: 8, maxWidth: 500, margin: "0 auto 8px" }}>
                  Svara på 12 frågor om sakfrågor som är viktiga i svensk politik. Du får se hur väl dina åsikter matchar varje parti.
                </p>
                <p style={{ color: "#666", fontSize: 12, fontFamily: "'DM Sans', sans-serif", marginBottom: 24, maxWidth: 500, margin: "0 auto 24px" }}>
                  Du kan vikta vilka frågor som är extra viktiga för dig. Alla svar stannar i din webbläsare — inget skickas någonstans.
                </p>
                <button className="nav-btn" style={{
                  background: "rgba(124,58,237,0.2)", borderColor: "rgba(124,58,237,0.4)",
                  color: "#c4b5fd", padding: "12px 32px", fontSize: 15, fontWeight: 600
                }} onClick={() => { setQuizStep(0); setQuizAnswers({}); setQuizWeights({}); setQuizResults(null); }}>
                  Starta quiz
                </button>
              </div>
            )}
            {quizStep >= 0 && quizStep < QUIZ_QUESTIONS.length && (
              <div style={{ animation: "fadeIn 0.3s ease-out" }}>
                {/* Progress bar */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                  <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{
                      width: `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                      height: "100%", background: "linear-gradient(90deg, #7c3aed, #2a5cff)",
                      borderRadius: 2, transition: "width 0.3s ease"
                    }}/>
                  </div>
                  <span style={{ fontSize: 12, color: "#666", fontFamily: "'DM Sans', sans-serif", flexShrink: 0 }}>
                    {quizStep + 1}/{QUIZ_QUESTIONS.length}
                  </span>
                </div>
                {(() => {
                  const q = QUIZ_QUESTIONS[quizStep];
                  const topic = TOPICS.find(t => t.id === q.topic);
                  const currentAnswer = quizAnswers[q.id];
                  const currentWeight = quizWeights[q.topic] ?? 1;
                  return (
                    <div className="card" style={{ padding: 28, cursor: "default" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                        <span style={{ fontSize: 16 }}>{topic?.icon}</span>
                        <span style={{ fontSize: 12, color: "#888", fontFamily: "'DM Sans', sans-serif" }}>{topic?.label}</span>
                      </div>
                      <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 600, color: "#fff", marginBottom: 24, lineHeight: 1.4 }}>
                        {q.question}
                      </h3>
                      {/* Scale */}
                      <div style={{ marginBottom: 20 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                          <span style={{ fontSize: 12, color: "#4ade80", fontFamily: "'DM Sans', sans-serif", maxWidth: "40%" }}>{q.left}</span>
                          <span style={{ fontSize: 12, color: "#f87171", fontFamily: "'DM Sans', sans-serif", maxWidth: "40%", textAlign: "right" }}>{q.right}</span>
                        </div>
                        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                          {[1, 2, 3, 4, 5].map(val => (
                            <button key={val} onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: val }))}
                              style={{
                                width: 52, height: 52, borderRadius: 12,
                                border: currentAnswer === val ? "2px solid #7c3aed" : "1px solid rgba(255,255,255,0.1)",
                                background: currentAnswer === val ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)",
                                color: currentAnswer === val ? "#c4b5fd" : "#888",
                                cursor: "pointer", fontSize: 16, fontWeight: 600,
                                fontFamily: "'DM Sans', sans-serif",
                                transition: "all 0.2s",
                                display: "flex", alignItems: "center", justifyContent: "center"
                              }}>
                              {val}
                            </button>
                          ))}
                        </div>
                        <div style={{ display: "flex", justifyContent: "center", gap: 4, marginTop: 6 }}>
                          {["Helt enig", "", "Neutral", "", "Helt oenig"].map((label, i) => (
                            <span key={i} style={{ width: 52, textAlign: "center", fontSize: 9, color: "#555", fontFamily: "'DM Sans', sans-serif" }}>{label}</span>
                          ))}
                        </div>
                      </div>
                      {/* Weight */}
                      <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "10px 14px", marginBottom: 20 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                          <span style={{ fontSize: 12, color: "#888", fontFamily: "'DM Sans', sans-serif" }}>Hur viktig är denna fråga för dig?</span>
                          <span style={{ fontSize: 12, color: "#aaa", fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>
                            {currentWeight === 0.5 ? "Mindre viktig" : currentWeight === 1 ? "Normal" : currentWeight === 2 ? "Viktig" : "Mycket viktig"}
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: 6 }}>
                          {[{ val: 0.5, label: "Mindre" }, { val: 1, label: "Normal" }, { val: 2, label: "Viktig" }, { val: 3, label: "Mycket" }].map(w => (
                            <button key={w.val} onClick={() => setQuizWeights(prev => ({ ...prev, [q.topic]: w.val }))}
                              style={{
                                flex: 1, padding: "6px 0", borderRadius: 6, fontSize: 11,
                                border: currentWeight === w.val ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.08)",
                                background: currentWeight === w.val ? "rgba(124,58,237,0.15)" : "transparent",
                                color: currentWeight === w.val ? "#c4b5fd" : "#777",
                                cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s"
                              }}>
                              {w.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      {/* Nav */}
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <button className="nav-btn" style={{ fontSize: 13, opacity: quizStep === 0 ? 0.3 : 1 }}
                          onClick={() => quizStep > 0 && setQuizStep(quizStep - 1)} disabled={quizStep === 0}>
                          ← Föregående
                        </button>
                        {quizStep < QUIZ_QUESTIONS.length - 1 ? (
                          <button className="nav-btn" style={{ fontSize: 13, opacity: currentAnswer == null ? 0.3 : 1 }}
                            onClick={() => currentAnswer != null && setQuizStep(quizStep + 1)} disabled={currentAnswer == null}>
                            Nästa →
                          </button>
                        ) : (
                          <button className="nav-btn" style={{
                            fontSize: 13, background: "rgba(124,58,237,0.2)", borderColor: "rgba(124,58,237,0.4)",
                            color: "#c4b5fd", opacity: currentAnswer == null ? 0.3 : 1
                          }} onClick={() => {
                            if (currentAnswer == null) return;
                            setQuizResults(calculateQuizResults(quizAnswers, quizWeights));
                            setQuizStep(-1);
                          }} disabled={currentAnswer == null}>
                            Visa resultat
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
            {quizResults && quizStep === -1 && (
              <div style={{ animation: "slideUp 0.5s ease-out" }}>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: "#fff", marginBottom: 8 }}>
                  Ditt resultat
                </h2>
                <p style={{ color: "#888", fontSize: 13, fontFamily: "'DM Sans', sans-serif", marginBottom: 20 }}>
                  Baserat på dina svar — så väl matchar du med varje parti.
                </p>
                <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
                  {PARTIES
                    .map(p => ({ party: p, score: quizResults[p.id] }))
                    .sort((a, b) => b.score - a.score)
                    .map(({ party: p, score }, i) => {
                      const isTop = i === 0;
                      return (
                        <div key={p.id} className="card" style={{
                          padding: isTop ? 20 : 16, cursor: "pointer",
                          borderLeft: `3px solid ${p.color}`,
                          background: isTop ? "rgba(124,58,237,0.06)" : undefined,
                          border: isTop ? `1px solid rgba(124,58,237,0.2)` : undefined,
                          borderLeft: `3px solid ${p.color}`,
                          animation: `fadeIn 0.4s ease-out ${i * 0.06}s both`
                        }} onClick={() => { setSelectedParty(p); setView("overview"); }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                              {isTop && <span style={{ fontSize: 20 }}>🏆</span>}
                              <div style={{
                                width: isTop ? 40 : 32, height: isTop ? 40 : 32, borderRadius: 10,
                                background: `${p.color}22`, display: "flex", alignItems: "center", justifyContent: "center",
                                fontSize: isTop ? 15 : 13, fontWeight: 700, color: p.color, fontFamily: "'DM Sans', sans-serif"
                              }}>{p.short}</div>
                              <div>
                                <span style={{ fontSize: isTop ? 16 : 14, fontWeight: 600, color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>{p.name}</span>
                                {isTop && <div style={{ fontSize: 11, color: "#7c3aed", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>Bästa matchning</div>}
                              </div>
                            </div>
                            <div style={{ textAlign: "right" }}>
                              <div style={{
                                fontSize: isTop ? 28 : 20, fontWeight: 700, fontFamily: "'DM Sans', sans-serif",
                                color: score >= 75 ? "#4ade80" : score >= 60 ? "#fbbf24" : score >= 45 ? "#fb923c" : "#f87171"
                              }}>{score}%</div>
                            </div>
                          </div>
                          {/* Match bar */}
                          <div style={{ marginTop: 8, height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                            <div style={{
                              width: `${score}%`, height: "100%",
                              background: `linear-gradient(90deg, ${p.color}, ${p.color}88)`,
                              borderRadius: 2, transition: "width 0.5s ease"
                            }}/>
                          </div>
                        </div>
                      );
                    })
                  }
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button className="nav-btn" onClick={() => { setQuizStep(0); setQuizResults(null); }} style={{ fontSize: 13 }}>
                    Gör om quiz
                  </button>
                  <button className="nav-btn" onClick={() => { setQuizStep(-1); setQuizResults(null); setQuizAnswers({}); setQuizWeights({}); }} style={{ fontSize: 13 }}>
                    Börja från noll
                  </button>
                  <button className="deep-btn" style={{ fontSize: 13, padding: "10px 16px" }} onClick={() => {
                    const sorted = PARTIES.map(p => ({ name: p.name, score: quizResults[p.id] })).sort((a, b) => b.score - a.score);
                    const top3 = sorted.slice(0, 3).map(x => `${x.name} (${x.score}%)`).join(", ");
                    setView("deepdive");
                    fetchDeepDive(
                      `En person har gjort ett politiskt quiz och fått dessa resultat (matchning): ${sorted.map(x => `${x.name}: ${x.score}%`).join(", ")}. De tre bästa matchningarna är ${top3}. Analysera vad detta säger om personens politiska profil. Vilka sakfrågor verkar viktigast? Var på den politiska skalan hamnar personen? Hur skiljer sig topp 3 partierna och vad bör personen tänka på?`,
                      { type: "quiz-result", label: `Din politiska profil — topp 3: ${top3}` }
                    );
                  }}>
                    🤖 AI-analys av ditt resultat
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        {/* === DEEP DIVE VIEW === */}
        {view === "deepdive" && (
          <div style={{ animation: "fadeIn 0.4s ease-out", maxWidth: 700 }}>
            <p style={{ color: "#888", fontSize: 13, marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>
              Ställ en fråga om svensk politik eller klicka på ett förslag nedan.
              AI-svaren genereras via Claude och är avsedda som diskussionsunderlag — verifiera alltid mot officiella källor.
            </p>
            {/* Quick prompts */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
              {[
                { label: "S vs M i ekonomisk politik", prompt: "Jämför Socialdemokraternas och Moderaternas ekonomiska politik i detalj. Hur skiljer de sig i synen på skatter, offentliga utgifter och statens roll?" },
                { label: "Vem är mest klimatambitiös?", prompt: "Rangordna riksdagspartierna efter klimatambition. Vilka vill gå längst och varför? Vilka bromsar?" },
                { label: "Migrationspolitikens utveckling", prompt: "Hur har migrationspolitiken förändrats hos de svenska riksdagspartierna sedan 2015? Vilka har gjort störst kursändringar?" },
                { label: "Höger vs vänster i skolfrågan", prompt: "Jämför höger- och vänsterblocken i skolpolitiken. Friskolor, likvärdighet, betyg — var går skiljelinjerna?" }
              ].map((q, i) => (
                <button key={i} className="deep-btn" onClick={() => fetchDeepDive(q.prompt, { type: "quick", label: q.label })}>
                  {q.label}
                </button>
              ))}
            </div>
            {/* Custom question */}
            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
              <input
                id="ai-question"
                type="text"
                placeholder="Ställ din egen fråga om svensk politik..."
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.target.value.trim()) {
                    fetchDeepDive(e.target.value.trim(), { type: "custom", label: e.target.value.trim() });
                    e.target.value = "";
                  }
                }}
                style={{
                  flex: 1, padding: "10px 14px", borderRadius: 10,
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.03)", color: "#e8e6e3",
                  fontFamily: "'DM Sans', sans-serif", fontSize: 13,
                  outline: "none"
                }}
              />
              <button className="nav-btn" onClick={() => {
                const input = document.getElementById("ai-question");
                if (input.value.trim()) {
                  fetchDeepDive(input.value.trim(), { type: "custom", label: input.value.trim() });
                  input.value = "";
                }
              }}>Fråga</button>
            </div>
            {/* Response area */}
            {(deepDiveLoading || deepDiveContent) && (
              <div className="card" style={{ padding: 24, cursor: "default", animation: "slideUp 0.4s ease-out" }}>
                {deepDiveContext && (
                  <div style={{ marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <span style={{ fontSize: 11, color: "#7c3aed", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5, textTransform: "uppercase" }}>
                      AI-analys
                    </span>
                    <p style={{ fontSize: 14, color: "#ccc", fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>
                      {deepDiveContext.label || `${deepDiveContext.party} — ${deepDiveContext.topic}`}
                    </p>
                  </div>
                )}
                {deepDiveLoading ? (
                  <div>
                    <div className="shimmer-line" style={{ width: "90%" }}/>
                    <div className="shimmer-line" style={{ width: "75%" }}/>
                    <div className="shimmer-line" style={{ width: "85%" }}/>
                    <div className="shimmer-line" style={{ width: "60%" }}/>
                    <p style={{ fontSize: 12, color: "#555", marginTop: 12, fontFamily: "'DM Sans', sans-serif", animation: "pulse 1.5s infinite" }}>
                      Analyserar...
                    </p>
                  </div>
                ) : (
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#ccc", lineHeight: 1.7 }}>
                    {deepDiveContent.split("\n").map((para, i) => (
                      para.trim() ? <p key={i} style={{ marginBottom: 12 }}>{para}</p> : null
                    ))}
                    <p style={{ fontSize: 11, color: "#555", marginTop: 16, fontStyle: "italic" }}>
                      ⚠ AI-genererat svar — verifiera mot officiella partikällor
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
export default App;
