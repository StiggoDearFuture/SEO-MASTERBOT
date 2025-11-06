const form = document.getElementById("botForm");
const tableBody = document.querySelector("#botTable tbody");
const emptyHint = document.getElementById("emptyHint");
const csvOutput = document.getElementById("csvOutput");
const feedback = document.getElementById("formFeedback");
const copyBtn = document.getElementById("copyCsv");
const downloadBtn = document.getElementById("downloadCsv");
const clearBtn = document.getElementById("clearList");
const cancelEditBtn = document.getElementById("cancelEdit");
const submitBtn = document.getElementById("submitBtn");

const STORAGE_KEY = "seo_masterbot_admin_entries";
const CSV_HEADER = [
  "Name/ Purpose",
  "Owner",
  "Description",
  "Tool",
  "Maturity stage",
  "Link",
  "THEME",
  "TEMPLATE/CUSTOMER CASE",
];

let entries = [];
let editingIndex = null;

const loadFromStorage = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      entries = JSON.parse(stored);
    }
  } catch (error) {
    console.warn("Kunne ikke indlæse tidligere data", error);
  }
};

const saveToStorage = () => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (error) {
    console.warn("Kunne ikke gemme data i localStorage", error);
  }
};

const resetFeedback = () => {
  feedback.textContent = "";
  feedback.classList.remove("error");
};

const showFeedback = (message, isError = false) => {
  feedback.textContent = message;
  feedback.classList.toggle("error", isError);
};

const renderTable = () => {
  tableBody.innerHTML = "";
  if (!entries.length) {
    emptyHint.classList.remove("hidden");
    csvOutput.value = "";
    return;
  }
  emptyHint.classList.add("hidden");

  entries.forEach((entry, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.name}</td>
      <td>${entry.owner}</td>
      <td>${entry.description}</td>
      <td>${entry.tool}</td>
      <td>${entry.maturity}</td>
      <td>${entry.link || "-"}</td>
      <td>${entry.themes || "-"}</td>
      <td>${entry.tag || "-"}</td>
      <td>
        <div class="table-actions">
          <button type="button" class="table-btn edit" data-index="${index}">Rediger</button>
          <button type="button" class="table-btn delete" data-index="${index}">Fjern</button>
        </div>
      </td>
    `;
    tableBody.appendChild(row);
  });
};

const buildCsv = () => {
  if (!entries.length) {
    csvOutput.value = "";
    return;
  }
  const rows = entries.map((entry) => [
    entry.name,
    entry.owner,
    entry.description,
    entry.tool,
    entry.maturity,
    entry.link || "",
    entry.themes || "",
    entry.tag || "",
  ]);
  const lines = [CSV_HEADER.join(","), ...rows.map((row) => row.map((field) => `"${(field || "").replace(/"/g, '""')}"`).join(","))];
  csvOutput.value = lines.join("\n");
};

const resetForm = () => {
  form.reset();
  editingIndex = null;
  submitBtn.textContent = "Tilføj bot";
  cancelEditBtn.classList.add("hidden");
};

const handleSubmit = (event) => {
  event.preventDefault();
  resetFeedback();

  const formData = new FormData(form);
  const name = formData.get("name").trim();
  const owner = formData.get("owner").trim();
  const description = formData.get("description").trim();
  const tool = formData.get("tool").trim();
  const maturity = formData.get("maturity");
  const link = formData.get("link").trim();
  const themes = formData.get("themes").trim();
  const tag = formData.get("tag").trim();

  if (!name || !owner || !description || !tool || !maturity) {
    showFeedback("Udfyld venligst alle obligatoriske felter.", true);
    return;
  }

  const payload = {
    name,
    owner,
    description,
    tool,
    maturity,
    link: link || "",
    themes,
    tag,
  };

  if (editingIndex !== null) {
    entries[editingIndex] = payload;
    showFeedback(`“${name}” er opdateret.`);
  } else {
    entries.push(payload);
    showFeedback(`“${name}” er tilføjet. Kopiér eller download CSV for at opdatere arket.`);
  }

  saveToStorage();
  renderTable();
  buildCsv();
  resetForm();
  form.elements.name.focus();
};

const copyCsv = async () => {
  resetFeedback();
  if (!csvOutput.value) {
    showFeedback("Ingen data at kopiere endnu.", true);
    return;
  }
  try {
    await navigator.clipboard.writeText(csvOutput.value);
    showFeedback("CSV kopieret til udklipsholderen.");
  } catch (error) {
    console.warn(error);
    showFeedback("Kunne ikke kopiere til udklipsholderen.", true);
  }
};

const downloadCsv = () => {
  resetFeedback();
  if (!csvOutput.value) {
    showFeedback("Ingen data at downloade endnu.", true);
    return;
  }
  const blob = new Blob([csvOutput.value], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "seo-masterbot-export.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showFeedback("CSV downloadet.");
};

const clearEntries = () => {
  if (!entries.length) {
    showFeedback("Der er ingen indtastninger at fjerne.", true);
    return;
  }
  entries = [];
  saveToStorage();
  renderTable();
  buildCsv();
  showFeedback("Listen er nulstillet.");
  resetForm();
};

const handleEdit = (index) => {
  const entry = entries[index];
  editingIndex = index;
  form.elements.name.value = entry.name;
  form.elements.owner.value = entry.owner;
  form.elements.description.value = entry.description;
  form.elements.tool.value = entry.tool;
  form.elements.maturity.value = entry.maturity;
  form.elements.link.value = entry.link || "";
  form.elements.themes.value = entry.themes || "";
  form.elements.tag.value = entry.tag || "";
  submitBtn.textContent = "Opdater bot";
  cancelEditBtn.classList.remove("hidden");
  resetFeedback();
  form.elements.name.focus();
};

const handleDelete = (index) => {
  const [removed] = entries.splice(index, 1);
  saveToStorage();
  renderTable();
  buildCsv();
  showFeedback(`“${removed.name}” er fjernet.`);
  if (editingIndex === index) {
    resetForm();
  }
};

loadFromStorage();
renderTable();
buildCsv();

form.addEventListener("submit", handleSubmit);
copyBtn.addEventListener("click", copyCsv);
downloadBtn.addEventListener("click", downloadCsv);
clearBtn.addEventListener("click", clearEntries);
cancelEditBtn.addEventListener("click", () => {
  resetFeedback();
  resetForm();
  showFeedback("Redigering annulleret.");
});

tableBody.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const index = target.dataset.index;
  if (index === undefined) return;
  const idx = Number(index);
  if (Number.isNaN(idx)) return;
  if (target.classList.contains("edit")) {
    handleEdit(idx);
  } else if (target.classList.contains("delete")) {
    handleDelete(idx);
  }
});
