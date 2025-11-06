const FALLBACK_CHATGPT_PORTAL_LINK = "https://chat.openai.com/";
const CHATGPT_PROMPT_BASE = "https://chatgpt.com/?prompt=";
const DEFAULT_PROMPT_TEMPLATE = "{query}";
const TRACKER_BASE_URL =
  "https://docs.google.com/spreadsheets/d/11oJf3ESLBT8lLmbgvAhRyrInl9fuC9rwSODUdQA6UQg/edit#gid=0";
const DEFAULT_TRACKER_LABEL = "Åbn række i arket";
const MAX_RESULTS = 3;

const MATURITY_WEIGHT = {
  "In use": 3,
  "Needs further optimization": 2,
  "Needs use case": 2,
  "Needs further optimization/Needs use case": 2,
  "Not in use": 1,
  Testing: 1,
  "Functional but not sure if being used": 1,
  "Not in use / Needs optimzing": 1,
};

const MATURITY_LABELS = {
  "In use": "I drift",
  "Needs further optimization": "Kræver optimering",
  "Needs use case": "Kræver use case",
  "Needs further optimization/Needs use case": "Kræver optimering/use case",
  "Not in use": "Ikke i brug",
  "Functional but not sure if being used": "Fungerer, men anvendes ikke",
  Testing: "Testfase",
  "Not in use / Needs optimzing": "Ikke i brug",
};

const TOOL_HINTS = [
  {
    triggers: ["bulk", "automation", "process", "pipeline", "scale"],
    tools: ["make", "n8n", "google sheets", "sheets + make", "chatgpt + make", "sheet", "python"],
  },
  {
    triggers: ["single", "page", "quality", "rewrite", "copy", "content"],
    tools: ["chatgpt", "claude"],
  },
  {
    triggers: ["technical", "crawler", "log", "monitor", "alert", "schema", "serp", "feed"],
    tools: ["n8n", "python", "screamingfrog", "bigquery"],
  },
];

const INTENT_KEYWORDS = [
  { intent: "metadata generation", keywords: ["meta", "title", "description", "serp snippet"] },
  { intent: "schema markup", keywords: ["schema", "json-ld", "structured", "faq"] },
  { intent: "keyword research", keywords: ["keyword", "search volume", "cluster", "intent"] },
  { intent: "content brief", keywords: ["brief", "outline", "eeat", "content plan"] },
  { intent: "cro/ux", keywords: ["cro", "ux", "conversion", "lift"] },
  { intent: "technical seo", keywords: ["technical", "hreflang", "crawl", "log"] },
  { intent: "link building", keywords: ["link", "backlink", "digital pr", "outreach"] },
  { intent: "serp monitoring", keywords: ["monitor", "serp", "feature", "volatility"] },
];

const INTENT_LABELS = {
  "metadata generation": "Metadata-optimering",
  "schema markup": "Schema markup",
  "keyword research": "Søgeordsanalyse",
  "content brief": "Indholdsbrief",
  "cro/ux": "CRO / UX",
  "technical seo": "Teknisk SEO",
  "link building": "Linkbuilding",
  "serp monitoring": "SERP-overvågning",
  "general seo automation": "Generel SEO-automation",
};

const INTENT_TO_TASK = {
  "metadata generation": "producere metadata i stor skala",
  "schema markup": "udgive schema markup hurtigt",
  "keyword research": "finde nye søgeordsindsigter",
  "content brief": "udarbejde E-E-A-T-stærke indholdsbriefs",
  "cro/ux": "analysere landingssiders CRO",
  "technical seo": "løse tekniske SEO-udfordringer",
  "link building": "finde digitale PR-vinkler",
  "serp monitoring": "overvåge ændringer i SERP-features",
};

let catalogCache = [];
let catalogPromise = null;

const ensureCatalog = async () => {
  if (catalogCache.length) {
    return catalogCache;
  }

  if (!catalogPromise) {
    if (window.catalogReady && typeof window.catalogReady.then === "function") {
      catalogPromise = window.catalogReady;
    } else if (Array.isArray(window.BOT_CATALOG)) {
      catalogCache = window.BOT_CATALOG;
      return catalogCache;
    } else {
      catalogPromise = Promise.resolve([]);
    }
  }

  try {
    const data = await catalogPromise;
    if (Array.isArray(data) && data.length) {
      catalogCache = data;
      window.BOT_CATALOG = data;
    } else if (Array.isArray(window.BOT_CATALOG)) {
      catalogCache = window.BOT_CATALOG;
    }
  } catch (error) {
    console.error("Failed to load catalog", error);
    if (Array.isArray(window.BOT_CATALOG)) {
      catalogCache = window.BOT_CATALOG;
    }
  }

  if (!Array.isArray(window.BOT_CATALOG) && catalogCache.length) {
    window.BOT_CATALOG = catalogCache;
  }

  return catalogCache;
};

const tokenize = (text) => {
  if (!text) return [];
  const normalized = text.toLowerCase();
  const base = normalized.split(/[^a-z0-9+]+/g).filter(Boolean);
  const collapsed = normalized.replace(/-/g, "").split(/[^a-z0-9+]+/g).filter(Boolean);
  return Array.from(new Set([...base, ...collapsed]));
};

const inferIntent = (query) => {
  const normalized = query.toLowerCase();
  for (const mapping of INTENT_KEYWORDS) {
    if (mapping.keywords.some((keyword) => normalized.includes(keyword))) {
      return mapping.intent;
    }
  }
  return "general seo automation";
};

const computeRelevance = (entry, tokens) => {
  if (!tokens.length) return 0;

  const fields = [
    { value: `${entry.name || ""} ${entry.purpose || ""}`, weight: 3 },
    { value: entry.description || "", weight: 2 },
    { value: Array.isArray(entry.themes) ? entry.themes.join(" ") : entry.theme || "", weight: 2 },
    { value: (entry.keywords || []).join(" "), weight: 2 },
  ];

  let score = 0;
  fields.forEach(({ value, weight }) => {
    if (!value) return;
    const haystack = value.toLowerCase().replace(/-/g, " ");
    tokens.forEach((token) => {
      if (haystack.includes(token)) {
        score += weight;
      }
    });
  });

  return score;
};

const computeToolFit = (entry, tokens) => {
  const tool = (entry.tool || "").toLowerCase();
  if (!tool || !tokens.length) return 0;

  return TOOL_HINTS.reduce((score, hint) => {
    const triggerHit = hint.triggers.some((trigger) => tokens.includes(trigger.replace(/\s+/g, "")));
    const toolHit = hint.tools.some((candidate) => tool.includes(candidate));
    return score + (triggerHit && toolHit ? 1 : 0);
  }, 0);
};

const computeMaturity = (entry) => MATURITY_WEIGHT[entry.maturity] || 0;

const buildPromptLink = (entry, query) => {
  const themes = Array.isArray(entry.themes) ? entry.themes : [];
  const hasInternalDrive = themes.some((theme) => theme.toLowerCase() === "chat-gpt acces to tools drive");

  if (hasInternalDrive && entry.description) {
    const prompt = entry.description.trim();
    if (!prompt) return FALLBACK_CHATGPT_PORTAL_LINK;
    return `${CHATGPT_PROMPT_BASE}${encodeURIComponent(prompt)}`;
  }

  const template = entry.promptTemplate || DEFAULT_PROMPT_TEMPLATE;
  const prompt = template.replace("{query}", query).trim();
  if (!prompt) return FALLBACK_CHATGPT_PORTAL_LINK;
  return `${CHATGPT_PROMPT_BASE}${encodeURIComponent(prompt)}`;
};

const buildTrackerLink = (entry) =>
  entry.trackerRange ? `${TRACKER_BASE_URL}&range=${encodeURIComponent(entry.trackerRange)}` : null;

const resolvePrimaryLink = (entry, query) => {
  if (entry.isPromptOnly) {
    const themes = Array.isArray(entry.themes) ? entry.themes : [];
    const hasInternalDrive = themes.some((theme) => theme.toLowerCase() === "chat-gpt acces to tools drive");

    if (entry.link) {
      const normalized = entry.link.toLowerCase();
      const isClaude = normalized.includes("claude.ai") || normalized.includes("anthropic");
      if (isClaude) {
        entry.ctaLabel = entry.ctaLabel || "Åbn Claude-workspace";
      } else {
        entry.ctaLabel = entry.ctaLabel || "Åbn ChatGPT-prompt";
      }
      return entry.link;
    }
    if (hasInternalDrive) {
      entry.ctaLabel = entry.ctaLabel || "Åbn ChatGPT-prompt";
      return buildPromptLink(entry, query);
    }
    entry.ctaLabel = entry.ctaLabel || "Åbn ChatGPT-prompt";
    return buildPromptLink(entry, query);
  }
  return entry.link || null;
};

const buildRecommendationCard = (entry, taskLine, query) => {
  const owner = entry.owner || "udvikleren";
  const primaryLink = resolvePrimaryLink(entry, query);
  const primaryLabel = entry.ctaLabel || (entry.isPromptOnly ? "Åbn ChatGPT-prompt" : "Åbn værktøj");
  const trackerLink = buildTrackerLink(entry);
  const trackerLabel = entry.trackerLabel || DEFAULT_TRACKER_LABEL;
  const ownerLinkedIn = entry.ownerLinkedIn || null;
  const maturityLabel = MATURITY_LABELS[entry.maturity] || entry.maturity || "Ukendt";

  const card = [];
  card.push('<article class="recommendation">');

  if (entry.isPromptOnly) {
    card.push(`<p>Skal du ${taskLine}, så brug ChatGPT med interne data (af ${owner}).</p>`);
    card.push(`<p>Det er en prompt i <strong>ChatGPT</strong>, som hjælper dig med ${entry.description}.</p>`);
  } else {
    card.push(`<p>Skal du ${taskLine}, så brug værktøjet fra <strong>${owner}</strong>.</p>`);
    card.push(`<p>Det er bygget i <strong>${entry.tool}</strong> og hjælper dig med ${entry.description}.</p>`);
  }

  if (entry.themeTag) {
    card.push(
      `<p class="context-tag"><span>${entry.themeTag.kind}:</span> ${entry.themeTag.content}</p>`
    );
  }

  if (entry.themes && entry.themes.length) {
    const chips = entry.themes
      .map((theme) => `<li>${theme}</li>`)
      .join("");
    card.push(`<ul class="theme-chips" aria-label="Temaer">${chips}</ul>`);
  }

  card.push(`<p class="maturity">Modenhed: ${maturityLabel}.</p>`);

  const ctas = [];
  if (primaryLink) {
    ctas.push(
      `<a class="cta-button" href="${primaryLink}" target="_blank" rel="noopener noreferrer">${primaryLabel}</a>`
    );
  }
  if (ownerLinkedIn) {
    card.push(`<p class="creator">Du kan også spørge udvikleren på LinkedIn:</p>`);
    ctas.push(
      `<a class="cta-button secondary" href="${ownerLinkedIn}" target="_blank" rel="noopener noreferrer">Skriv til ${owner}</a>`
    );
  }
  if (trackerLink) {
    ctas.push(
      `<a class="cta-button secondary" href="${trackerLink}" target="_blank" rel="noopener noreferrer">${trackerLabel}</a>`
    );
  }
  if (ctas.length) {
    card.push(`<div class="cta-row">${ctas.join("")}</div>`);
  }
  if (entry.linkNote) {
    card.push(`<p class="link-note">${entry.linkNote}</p>`);
  }

  card.push("</article>");
  return card.join("");
};

const scoreEntry = (entry, tokens) => {
  const relevance = computeRelevance(entry, tokens);
  const maturity = computeMaturity(entry);
  const toolFit = computeToolFit(entry, tokens);
  return {
    entry,
    relevance,
    maturity,
    toolFit,
    total: relevance + toolFit + maturity * 10,
  };
};

const searchCatalog = (query, catalog) => {
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      intent: "general seo automation",
      cards: [],
    };
  }
  if (!catalog.length) {
    return {
      intent: "general seo automation",
      cards: [],
    };
  }

  const tokens = tokenize(trimmed);
  const scored = catalog.map((entry) => scoreEntry(entry, tokens));

  scored.sort((a, b) => {
    if (b.maturity !== a.maturity) return b.maturity - a.maturity;
    if (b.relevance !== a.relevance) return b.relevance - a.relevance;
    if (b.toolFit !== a.toolFit) return b.toolFit - a.toolFit;
    return b.total - a.total;
  });

  const topMatches = scored.filter((item) => item.relevance > 0 || item.toolFit > 0);
  const selected = (topMatches.length ? topMatches : scored).slice(0, MAX_RESULTS);
  const intent = inferIntent(trimmed);
  const taskLine = INTENT_TO_TASK[intent] || `løse “${trimmed}”-opgaver`;

  return {
    intent,
    intentLabel: INTENT_LABELS[intent] || intent,
    cards: selected.map((item) => buildRecommendationCard(item.entry, taskLine, trimmed)),
  };
};

const render = (result) => {
  const recommendationNode = document.getElementById("recommendations");
  const intentBadge = document.getElementById("intentDisplay");

  if (!result.cards.length) {
    recommendationNode.innerHTML =
      '<article class="recommendation empty"><p>Ingen direkte matches endnu. Tilføj søgeord eller angiv om du skal bruge bulk-automation eller hjælp til én side.</p></article>';
    intentBadge.classList.add("hidden");
    return;
  }

  intentBadge.textContent = `Sandsynlig opgave: ${result.intentLabel}`;
  intentBadge.classList.remove("hidden");
  recommendationNode.innerHTML = result.cards.join("");
};

const attachHandlers = () => {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("query");
  const intentBadge = document.getElementById("intentDisplay");
  const recommendationsNode = document.getElementById("recommendations");
  const statusNode = document.getElementById("catalogState");
  const submitButton = form.querySelector("button");

  const setStatus = (message, state) => {
    if (!statusNode) return;
    if (!message) {
      statusNode.textContent = "";
      statusNode.classList.add("hidden");
      statusNode.removeAttribute("data-state");
    } else {
      statusNode.textContent = message;
      statusNode.classList.remove("hidden");
      if (state) {
        statusNode.setAttribute("data-state", state);
      } else {
        statusNode.removeAttribute("data-state");
      }
    }
  };

  const prepareCatalog = async () => {
    setStatus("Indlæser seneste katalog…", "loading");
    const data = await ensureCatalog();
    if (data.length) {
      setStatus("");
    } else {
      setStatus("Kataloget er tomt. Opdater arket for at tilføje værktøjer.", "empty");
      intentBadge.classList.add("hidden");
      recommendationsNode.innerHTML =
        '<article class="recommendation empty"><p>Ingen værktøjer fundet. Opdater arket eller tjek adgang.</p></article>';
    }
    return data;
  };

  prepareCatalog();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    try {
      const catalog = await ensureCatalog();
      const result = searchCatalog(input.value, catalog);
      render(result);
      if (!catalog.length) {
        setStatus("Kataloget er tomt. Opdater arket for at tilføje værktøjer.", "empty");
      }
    } finally {
      submitButton.disabled = false;
    }
  });
};

document.addEventListener("DOMContentLoaded", attachHandlers);
