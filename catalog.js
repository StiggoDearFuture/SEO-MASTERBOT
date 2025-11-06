(function () {
  const SHEET_ID = "11oJf3ESLBT8lLmbgvAhRyrInl9fuC9rwSODUdQA6UQg";
  const SHEET_GID = "0";
  const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${SHEET_GID}`;

  const OWNER_LINKEDIN = {
    Frederik: "https://www.linkedin.com/in/frederik-rosenb%C3%A6k-pedersen-30b653222/",
    Jonas: "https://www.linkedin.com/in/jmn95/",
    Line: "https://www.linkedin.com/in/linesandkristoffersen/",
    Martin: "https://www.linkedin.com/in/martinrytteralbertsen/",
    Lasse: "https://www.linkedin.com/in/lasse-nielsen-a7911436/",
    Max: "https://www.linkedin.com/in/maxmartinussen/",
    Stig: "https://www.linkedin.com/in/kristianstighenriksen/",
    Giuditta: "https://www.linkedin.com/in/giuditta-pieroni/",
  };

  const FALLBACK_CATALOG = [
  {
    "name": "FAQ + Schema generator",
    "owner": "Frederik",
    "description": "Creation of 5 FAQs and schema based on current content. Can be made in bulk aswell",
    "tool": "ChatGPT + Make",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/frederik-rosenb%C3%A6k-pedersen-30b653222/",
    "link": "https://docs.google.com/spreadsheets/d/1x9fxurP8bNiwAWmjdg6pGOyTepMGxbX_5Xe4N9-A1uo/edit",
    "theme": "FAQ",
    "themeTagLabel": "Customer case"
  },
  {
    "name": "Meta data generator",
    "owner": "Frederik",
    "description": "Creation of meta desc + title tags based on URL. Can be prompted with negative keywords and target keywords",
    "tool": "ChatGPT + Make",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/frederik-rosenb%C3%A6k-pedersen-30b653222/",
    "link": "https://docs.google.com/document/d/1sgx5cPRZfSEeQ8OPAbYP_23KLmMVn4Zyzu7JdLkw2A0/edit?tab=t.0#heading=h.6iz78cg9czxr",
    "theme": "Meta, title tags",
    "themeTagLabel": "Template"
  },
  {
    "name": "Brand demand",
    "owner": "Frederik",
    "description": "Automated data extraction of monthly searches for branded keywords to monitor demand,",
    "tool": "Sheets",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/frederik-rosenb%C3%A6k-pedersen-30b653222/",
    "link": "https://lookerstudio.google.com/reporting/57194068-b1d5-477d-a050-db5a1a00bcba/page/cGQOF",
    "theme": "Monitor of data",
    "themeTagLabel": "Customer case"
  },
  {
    "name": "Organic Performance Suite",
    "owner": "Frederik",
    "description": "Automated data extration of impressions and clicks from GSC to store historical performance data",
    "tool": "Sheets",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/frederik-rosenb%C3%A6k-pedersen-30b653222/",
    "link": "https://docs.google.com/spreadsheets/d/19pxE2EzkiFDivki2oK7zO8Ljq01gThO46L-JQFa5U64/edit?gid=0#gid=0",
    "theme": "Monitor of data",
    "themeTagLabel": "Customer case"
  },
  {
    "name": "GSC monthly reports",
    "owner": "Stig",
    "description": "This bot generates dashboards and graphs based on Google Search Console data for the client. It is used for monthly reporting for any client we have access to through Google Search Console.",
    "tool": "Sheets + Make",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "https://docs.google.com/document/d/1YcKGduwES0M5BgnvzfQLWTPFEz2dsGFTeXwSSFzP6mg/edit?tab=t.0#heading=h.lgo6yunwru24",
    "theme": "Reports",
    "themeTagLabel": "Template"
  },
  {
    "name": "Lokal SEO",
    "owner": "Stig",
    "description": "Du er en lokal SEO-ekspert. Hjælp mig med at oprette [antal] fuldt optimerede lokationssider for min [type virksomhed eller branche] i følgende byer [liste over byer og regioner]. Hver side skal indeholde en unik SEO-venlig sidetitel og metabeskrivelse, en tydelig H1-overskrift, primære og sekundære søgeord tilpasset lokationen, indledende tekst der fremhæver virksomhedens lokale relevans, services eller produkter specifikke for lokationen, lokal kontaktinformation inklusive adresse, telefon og Google Maps-indlejring, interne links til hovedsider på websitet samt eventuelle testimonials eller lokale anmeldelser. Outputtet skal være struktureret, klar til publicering og optimeret for både brugere og søgemaskiner.",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Lokale Sider",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Programmatisk SEO",
    "owner": "Stig",
    "description": "Du er en SEO-indholdsstrateg. Opret en programmatisk SEO-sidetemplate for søgeordsformatet [keyword format], målrettet lokale søgninger som [eksempel på lokal søgning]. Template skal inkludere forslag til H1–H3-overskrifter, indledende afsnit, metatitel- og metabeskrivelse-skabeloner, variable sektioner (f.eks. bydel, nærhed til seværdigheder, anmeldelser, faciliteter), interne linkforslag og en kort FAQ på maks. 200–300 ord, skrevet i en venlig og fagligt kompetent tone.",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Programmatisk SEO",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Meta data generator",
    "owner": "Line",
    "description": "Meta data creator based on current content and trained on SEO best practices",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/linesandkristoffersen/",
    "link": "https://chatgpt.com/g/g-68876585472081919bfcfbd9f5c471b5-meta-title-description-magician",
    "theme": "Meta",
    "themeTagLabel": "Template",
    "isPromptOnly": true
  },
  {
    "name": "Gramma checker",
    "owner": "Line",
    "description": "Gramma checker for danish content trained on the spelling dictionary",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/linesandkristoffersen/",
    "link": "https://chatgpt.com/g/g-68b59cfc24888191884271a9758dc322-korrekturlaesning-med-retskrivningsordbogen",
    "theme": "Danish writing",
    "themeTagLabel": "Template",
    "isPromptOnly": true
  },
  {
    "name": "FLUQ Generator",
    "owner": "Line",
    "description": "A research and content partner that identifies FLUQs (hidden, friction-creating questions) based on reviews and insights from the framework article. Delivers prioritized FAQs, short “EchoBlocks” for AI citation, and concrete on-page optimizations,",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/linesandkristoffersen/",
    "link": "https://chatgpt.com/g/g-6878aac42d74819184dfd65e14a98fd4-fluq-s",
    "theme": "FAQ",
    "themeTagLabel": "Template",
    "isPromptOnly": true
  },
  {
    "name": "Schema markup identifier",
    "owner": "Jonas",
    "description": "Identifcation of relevant schema markup types based on content",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/jmn95/",
    "link": "https://chatgpt.com/g/g-67ac926d17d881918cfcc1a37b726469-schema-markup-recommendations?model=gpt-4o",
    "theme": "Schema markup",
    "themeTagLabel": "Template",
    "isPromptOnly": true
  },
  {
    "name": "SEO Content brief generator",
    "owner": "Jonas",
    "description": "Creates detailed content briefs based on target keywords and competitor content",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/jmn95/",
    "link": "https://chatgpt.com/g/g-68c9122be9308191a6412ec0b9e78a41-seo-brief-master",
    "theme": "Keyword",
    "themeTagLabel": "Template",
    "isPromptOnly": true
  },
  {
    "name": "Søgeordsanalyse",
    "owner": "Stig",
    "description": "Generér en liste over long-tail søgeord relateret til [din niche] med lav konkurrence og høj søgeintention.",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Long-tail Søgeord",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Indholdsstrategi",
    "owner": "Stig",
    "description": "Opret en SEO-optimeret blogindlægsstruktur for [målsøgeord].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Blogstruktur",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "On-Page SEO",
    "owner": "Stig",
    "description": "Foreslå metatitler og -beskrivelser under tegnbegrænsninger for [emne/søgeord].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Meta Tags",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Content/FAQ",
    "owner": "Stig",
    "description": "Find relaterede spørgsmål, som danskere stiller på Google, samt FAQ’er for [søgeord].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "FAQs",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "On-PageSEO",
    "owner": "Stig",
    "description": "Udarbejd en intern linkstrategi for en hjemmeside om [emne].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Intern Linkstruktur",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Indholdsstrategi",
    "owner": "Stig",
    "description": "Foreslå indholdsklynger/pillarsider og støttende artikler omkring [søgeord/emne].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Indholdsklynger",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Linkbuilding",
    "owner": "Stig",
    "description": "Identificér backlink-muligheder ved at foreslå relevante blogs, kataloger eller ressourcer i [branchen].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Backlinks",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Content/On-Page SEO",
    "owner": "Stig",
    "description": "Skriv en SEO-venlig introduktion til et blogindlæg om [emne].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Blog-Introduktion",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Teknisk SEO",
    "owner": "Stig",
    "description": "Generér schema markup (FAQ, How-To, Article) til en side om [emne].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Schema",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Teknisk SEO",
    "owner": "Stig",
    "description": "Lav en liste over tekniske SEO-tjek for en hjemmeside i [niche].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Teknisk SEO",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Søgeordsanalyse/Konkurrentanalyse",
    "owner": "Stig",
    "description": "Opret en konkurrentanalyse af søgeords-huller for [konkurrenters hjemmesider].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Konkurrentanalyse",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Content/On-Page SEO",
    "owner": "Stig",
    "description": "Foreslå blogtitler optimeret til SEO for søgeordet [søgeord].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Blogtitler",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Indholdsstrategi",
    "owner": "Stig",
    "description": "Udarbejd en indholdskalender med SEO-optimerede blogemner for [niche] de næste 3 måneder.",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Indholdskalender",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "On-Page SEO/Billedoptimering",
    "owner": "Stig",
    "description": "Skriv alt-tekst forslag til billeder på en side om [emne].",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Alt-tekst",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Content/On-Page SEO",
    "owner": "Stig",
    "description": "Foreslå måder at opdatere og optimere et ældre blogindlæg om [emne] for bedre rangering.",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "Content Refresh",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  },
  {
    "name": "Content/On-Page SEO",
    "owner": "Stig",
    "description": "Opret en omfattende SEO-indholdsbrief baseret på URL’en [indsæt URL], inklusive omfang (formål med indholdet, målgruppe og nøglemål), foreslået SEO-venlig URL, optimeret metatitel på under 60 tegn, optimeret metabeskrivelse på under 160 tegn, H1 (hovedoverskrift), primært søgeord (hovedfokus søgeord) og sekundære søgeord (relaterede støttesøgeord). Briefen skal give handlingsrettede anbefalinger til SEO-optimering og være klar til indholdsproduktion.",
    "tool": "ChatGPT",
    "maturity": "In use",
    "ownerLinkedIn": "https://www.linkedin.com/in/kristianstighenriksen/",
    "link": "SEO Brief DK",
    "theme": "CHAT-GPT ACCES TO TOOLS DRIVE",
    "themeTagLabel": "Template"
  }
];

  const mapLabelToField = (label) => {
    if (!label) return null;
    const normalized = label.toLowerCase().trim();
    if (!normalized) return null;

    if (normalized.includes("owner") && normalized.includes("linkedin")) return "ownerLinkedIn";
    if (normalized.includes("linkedin")) return "ownerLinkedIn";
    if (normalized.includes("owner")) return "owner";
    if (normalized.includes("cta")) return "ctaLabel";
    if (normalized.includes("notes")) return "linkNote";
    if (normalized.includes("tracker")) return "trackerRange";
    if (normalized.includes("prompt template")) return "promptTemplate";
    if (normalized.includes("prompt") && normalized.includes("only")) return "isPromptOnly";
    if (normalized.includes("language")) return "languages";
    if (normalized.includes("keyword") || normalized.includes("tags")) return "keywords";
    if (normalized === "template/customer case" || normalized === "template / customer case") return "themeTagLabel";
    if (normalized.includes("template") && normalized.includes("case")) return "themeTagLabel";
    if (normalized.includes("theme")) return "theme";
    if (normalized.includes("customer")) return "customer";
    if (normalized.includes("purpose") && !normalized.includes("name")) return "purpose";
    if (normalized.includes("name")) return "name";
    if (normalized.includes("description")) return "description";
    if (normalized.includes("tool")) return "tool";
    if (normalized.includes("maturity")) return "maturity";
    if (normalized === "link" || normalized.startsWith("link")) return "link";
    if (normalized.includes("link") && normalized.includes("fallback")) return "linkNote";
    return null;
  };

  const splitList = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) {
      return value.map((item) => String(item).trim()).filter(Boolean);
    }
    return String(value)
      .split(/[,;|]/)
      .map((part) => part.trim())
      .filter(Boolean);
  };

  const toBoolean = (value) => {
    if (typeof value === "boolean") return value;
    if (value === null || value === undefined) return false;
    const normalized = String(value).trim().toLowerCase();
    if (!normalized) return false;
    return ["true", "yes", "y", "1", "prompt-only", "prompt only"].includes(normalized);
  };

  const tokenize = (text) => {
    if (!text) return [];
    const normalized = text.toLowerCase();
    const base = normalized.split(/[^a-z0-9+]+/g).filter(Boolean);
    const collapsed = normalized.replace(/-/g, "").split(/[^a-z0-9+]+/g).filter(Boolean);
    return Array.from(new Set([...base, ...collapsed]));
  };

  const generateKeywords = (entry) => {
    const themeTokens = Array.isArray(entry.themes) ? entry.themes.join(" ") : entry.theme || "";
    const source = `${entry.name || ""} ${entry.purpose || ""} ${entry.description || ""} ${themeTokens} ${entry.tool || ""}`;
    return tokenize(source).slice(0, 20);
  };

  const normalizeEntry = (rawEntry, index) => {
    const entry = { ...rawEntry };
    entry.name = entry.name || entry.purpose || "Untitled tool";
    entry.purpose = entry.purpose || entry.theme || "";
    entry.owner = entry.owner || "Unknown";

    if (!entry.ownerLinkedIn && OWNER_LINKEDIN[entry.owner]) {
      entry.ownerLinkedIn = OWNER_LINKEDIN[entry.owner];
    }

    const languages = splitList(entry.languages);
    if (languages.length) {
      entry.languages = languages;
    } else {
      delete entry.languages;
    }

    const keywords = splitList(entry.keywords);
    entry.keywords = keywords.length ? keywords : generateKeywords(entry);

    if (entry.themes && entry.themes.length) {
      entry.keywords = Array.from(new Set([...entry.keywords.map((kw) => kw.toLowerCase()), ...entry.themes.map((theme) => theme.toLowerCase())]));
    } else if (entry.keywords && entry.keywords.length) {
      entry.keywords = Array.from(new Set(entry.keywords.map((kw) => kw.toLowerCase())));
    }

    if (typeof entry.isPromptOnly === "string" || typeof entry.isPromptOnly === "number") {
      entry.isPromptOnly = toBoolean(entry.isPromptOnly);
    } else if (entry.isPromptOnly === undefined) {
      entry.isPromptOnly = false;
    }

    if (!entry.ctaLabel && entry.isPromptOnly) {
      entry.ctaLabel = "Open ChatGPT prompt";
    }

    if (entry.link) {
      entry.link = String(entry.link).trim();
    } else {
      entry.link = null;
    }

    if (!entry.trackerRange) {
      const sheetRow = entry.sheetRow || index + 2;
      entry.trackerRange = `A${sheetRow}:Z${sheetRow}`;
    }

    const themes = splitList(entry.theme);
    const themeKeywords = themes.length ? themes : splitList(entry.themeTagLabel);
    entry.themes = themeKeywords;
    if (!entry.themes.length) {
      delete entry.themes;
    }

    const classifyTheme = () => {
      const labels = splitList(entry.themeTagLabel);
      if (!labels.length) return null;
      const normalized = labels.map((label) => label.toLowerCase());
      if (normalized.some((label) => label.includes("case"))) {
        return { kind: "Kundecase", content: labels.join(", ") };
      }
      if (normalized.some((label) => label.includes("template"))) {
        return { kind: "Skabelon", content: labels.join(", ") };
      }
      return null;
    };

    entry.themeTag = classifyTheme();

    delete entry.sheetRow;
    delete entry.themeTagLabel;
    return entry;
  };

  const parseSheetResponse = (text) => {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start === -1 || end === -1) throw new Error("Cannot parse Google Sheets response");
    const json = JSON.parse(text.substring(start, end + 1));
    const cols = (json.table.cols || []).map((col) => (col.label || "").trim());
    const rows = json.table.rows || [];

    return rows
      .map((row, rowIndex) => {
        const record = { sheetRow: rowIndex + 2 };
        row.c.forEach((cell, colIndex) => {
          const label = cols[colIndex];
          if (!label) return;
          const field = mapLabelToField(label);
          if (!field) return;
          const cellValue = cell && cell.v !== null ? cell.v : cell and cell.f ? cell.f : "";
          const value = typeof cellValue === "string" ? cellValue.trim() : cellValue;
          if (value === "" || value === null || value === undefined) return;

          if (field === "languages" || field === "keywords") {
            record[field] = splitList(value);
          } else if (field === "isPromptOnly") {
            record[field] = toBoolean(value);
          } else {
            record[field] = value;
          }
        });
        return record;
      })
      .filter((entry) => Object.keys(entry).length > 1 && (entry.name || entry.description || entry.link));
  };

  const loadFromSheet = async () => {
    const response = await fetch(SHEET_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Google Sheets request failed: ${response.status}`);
    }
    const text = await response.text();
    const parsed = parseSheetResponse(text)
      .map((entry, index) => normalizeEntry(entry, index))
      .filter((entry) => entry.link || entry.isPromptOnly || entry.promptTemplate);
    return parsed;
  };

  const useFallback = () => FALLBACK_CATALOG.map((entry, index) => normalizeEntry(entry, index));

  const resolveCatalog = async () => {
    try {
      const fromSheet = await loadFromSheet();
      window.BOT_CATALOG = fromSheet;
      return fromSheet;
    } catch (error) {
      console.warn("SEO catalog: falling back to bundled data", error);
      const fallback = useFallback();
      window.BOT_CATALOG = fallback;
      return fallback;
    }
  };

  window.catalogReady = resolveCatalog();
})();
