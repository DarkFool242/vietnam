const state = {
  search: "",
  category: "Alla",
  status: "Alla",
  tag: "Alla"
};

const STATUS_META = {
  open: { label: "✅ Öppet", cls: "status-open" },
  closed: { label: "❌ Stängt", cls: "status-closed" },
  changed: { label: "⚠️ Ändrat", cls: "status-changed" },
  new: { label: "✨ Nytt tips", cls: "status-new" }
};

const STATUS_FILTERS = [
  { key: "Alla", label: "Alla" },
  { key: "open", label: "✅ Öppet" },
  { key: "changed", label: "⚠️ Ändrat" },
  { key: "new", label: "✨ Nytt tips" },
  { key: "closed", label: "❌ Stängt" }
];

const TAG_FILTERS = ["Alla", "🖤 NI", "⭐ BÅDE", "🧳 TURIST"];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function mapsUrl(place) {
  const q = encodeURIComponent(`${place.name}, ${place.address}, Vietnam`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

function renderChips(containerId, items, activeKey, onSelect) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  items.forEach(item => {
    const key = typeof item === "string" ? item : item.key;
    const label = typeof item === "string" ? item : item.label;
    const btn = document.createElement("button");
    btn.className = "chip" + (key === activeKey ? " active" : "");
    btn.textContent = label;
    btn.type = "button";
    btn.addEventListener("click", () => onSelect(key));
    container.appendChild(btn);
  });
}

function getCategories() {
  const cats = new Set(PLACES.map(p => p.category));
  return ["Alla", ...cats];
}

function filterPlaces() {
  const q = state.search.trim().toLowerCase();
  return PLACES.filter(p => {
    if (state.category !== "Alla" && p.category !== state.category) return false;
    if (state.status !== "Alla" && p.status !== state.status) return false;
    if (state.tag !== "Alla" && p.tag !== state.tag) return false;
    if (!q) return true;
    const hay = `${p.name} ${p.category} ${p.district} ${p.address} ${p.desc} ${p.note || ""}`.toLowerCase();
    return hay.includes(q);
  });
}

function renderCards() {
  const grid = document.getElementById("cardsGrid");
  const countEl = document.getElementById("resultCount");
  const filtered = filterPlaces();

  countEl.textContent = `Visar ${filtered.length} av ${PLACES.length} ställen`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p class="card-desc">Inga ställen matchade dina filter. Prova att rensa sökningen.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(p => {
      const st = STATUS_META[p.status] || STATUS_META.open;
      const isClosed = p.status === "closed";
      const noteCls =
        p.status === "closed" ? "closed-note" : p.status === "new" ? "new-note" : "";

      return `
        <article class="card ${isClosed ? "is-closed" : ""}">
          <div class="card-top">
            <h3 class="card-title ${isClosed ? "closed-text" : ""}">${escapeHtml(p.name)}</h3>
            <span class="status-badge ${st.cls}">${st.label}</span>
          </div>
          <div class="card-meta">
            <span class="meta-pill">${escapeHtml(p.category)}</span>
            <span class="meta-pill">${escapeHtml(p.district)}</span>
            <span class="meta-pill">${escapeHtml(p.price)}</span>
            <span class="meta-pill">${escapeHtml(p.tag)}</span>
          </div>
          <div class="card-address">
            📍 ${escapeHtml(p.address)} ·
            <a href="${mapsUrl(p)}" target="_blank" rel="noopener noreferrer">Karta ↗</a>
          </div>
          <p class="card-desc">${escapeHtml(p.desc)}</p>
          ${p.note ? `<div class="card-note ${noteCls}">${escapeHtml(p.note)}</div>` : ""}
        </article>
      `;
    })
    .join("");
}

function renderPractical() {
  const grid = document.getElementById("practicalGrid");
  grid.innerHTML = PRACTICAL.map(
    sec => `
      <div class="practical-card">
        <h3>${sec.title}</h3>
        <ul>
          ${sec.items.map(item => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    `
  ).join("");
}

function init() {
  const categories = getCategories();

  const refreshAll = () => {
    renderChips("categoryChips", categories, state.category, key => {
      state.category = key;
      refreshAll();
    });
    renderChips("statusChips", STATUS_FILTERS, state.status, key => {
      state.status = key;
      refreshAll();
    });
    renderChips("tagChips", TAG_FILTERS, state.tag, key => {
      state.tag = key;
      refreshAll();
    });
    renderCards();
  };

  document.getElementById("searchInput").addEventListener("input", e => {
    state.search = e.target.value;
    renderCards();
  });

  const toggleBtn = document.getElementById("toggleChangelog");
  const changelogBody = document.getElementById("changelogBody");
  toggleBtn.addEventListener("click", () => {
    const hidden = changelogBody.classList.toggle("hidden");
    toggleBtn.textContent = hidden ? "Visa" : "Dölj";
    toggleBtn.setAttribute("aria-expanded", String(!hidden));
  });

  renderPractical();
  refreshAll();
}

document.addEventListener("DOMContentLoaded", init);
