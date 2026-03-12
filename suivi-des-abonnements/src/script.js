/* ============================================================
   abonnements.js — Données & rendu dynamique
   ============================================================ */

// ── Données ─────────────────────────────────────────────────

const SUBSCRIPTIONS = [
  {
    name:    "Hébergement",
    meta:    "Productivité · notes & docs",
    icon:    "📝",
    iconBg:  "#1A1F1A",
    amount:  27.60,
    period:  "/mois",
  },
  {
    name:    "Notion",
    meta:    "Productivité · notes & docs",
    icon:    "📝",
    iconBg:  "#1A1F1A",
    amount:  27.60,
    period:  "/mois",
  },
  {
    name:    "WP Umbrella",
    meta:    "WordPress · maintenance & monitoring",
    icon:    "☂️",
    iconBg:  "#201A1F",
    amount:  24.19,
    period:  "/mois",
  },
  {
    name:    "Lovable",
    meta:    "Développement · génération code",
    icon:    "💡",
    iconBg:  "#1F1A1A",
    amount:  22.35,
    period:  "/mois",
  },
  {
    name:    "Claude.ai",
    meta:    "IA · assistant Pro",
    icon:    "🤖",
    iconBg:  "#1A1A20",
    amount:  21.60,
    period:  "/mois",
  },
  {
    name:    "Figma",
    meta:    "Design · outil principal",
    icon:    "🎨",
    iconBg:  "#1A1A2E",
    amount:  18.00,
    period:  "/mois",
  },
  {
    name:    "Loom",
    meta:    "Communication · enregistrement vidéo",
    icon:    "📹",
    iconBg:  "#1A1F1D",
    amount:  15.42,
    period:  "/mois",
  },
  {
    name:    "Imagify",
    meta:    "WordPress · cache & images",
    icon:    "🚀",
    iconBg:  "#1A1D1A",
    amount:  12.14,
    period:  "/mois",
  },
  {
    name:    "Digitavision.com",
    meta:    "Hébergement · services web",
    icon:    "🖥️",
    iconBg:  "#1F1A1D",
    amount:  7.48,
    period:  "/mois",
    prefix:  "~",
  },
  {
    name:    "O2switch",
    meta:    "Hébergement · 1,50 € par sous-espace",
    icon:    "🌙",
    iconBg:  "#1A1D20",
    amount:  1.50,
    period:  "/lune/mois",
    suffix:  "+",
    tag:     { label: "× lunes", cls: "tag-info" },
  },
  {
    name:    "ManageWP",
    meta:    "WordPress · gestion multi-sites",
    icon:    "🔧",
    iconBg:  "#1A1A1D",
    amount:  1.02,
    period:  "/mois",
  },
  {
    name:    "Multigestion",
    meta:    "Gestion · accompagnement mensuel",
    icon:    "📊",
    iconBg:  "#201D14",
    amount:  150.00,
    period:  "/mois",
  },
];

// Couleurs des barres selon rang (du plus au moins cher)
const BAR_GRADIENTS = [
  "linear-gradient(90deg,#FF7070,#FF9A9A)",   // rouge — le plus cher
  "linear-gradient(90deg,#FF9A60,#FFB480)",
  "linear-gradient(90deg,#C8B8FF,#A89BFF)",
  "linear-gradient(90deg,#C8B8FF,#A89BFF)",
  "linear-gradient(90deg,#8BFFD4,#70FFBB)",
  "linear-gradient(90deg,#8BFFD4,#70FFBB)",
  "linear-gradient(90deg,#FFD470,#FFC340)",
  "linear-gradient(90deg,#FFD470,#FFC340)",
  "linear-gradient(90deg,#80C9FF,#60B8FF)",
  "linear-gradient(90deg,#80C9FF,#60B8FF)",
  "linear-gradient(90deg,#80C9FF,#60B8FF)",
  "linear-gradient(90deg,#80C9FF,#60B8FF)",
  "linear-gradient(90deg,#80C9FF,#60B8FF)",
  "linear-gradient(90deg,#B0B0B0,#909090)",
  "linear-gradient(90deg,#B0B0B0,#909090)",
  "linear-gradient(90deg,#B0B0B0,#909090)",
];

// ── Utilitaires ──────────────────────────────────────────────

/**
 * Formate un nombre en euros : 1234.5 → "1 234,50 €"
 */
function formatEur(amount, prefix = "", suffix = "") {
  const str = amount.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  return `${prefix}${str}\u202f€${suffix}`;
}

/**
 * Calcule le total mensuel des abonnements actifs
 */
function totalMonthly() {
  return SUBSCRIPTIONS.reduce((acc, s) => acc + s.amount, 0);
}

// ── Rendu HTML ───────────────────────────────────────────────

/**
 * Construit le HTML d'une carte abonnement
 */
function buildCard(sub, index, isComing = false) {
  const card = document.createElement("div");
  card.className = "card" + (isComing ? " is-coming" : "");
  card.style.animationDelay = `${0.45 + index * 0.05}s`;

  const prefix = sub.prefix ?? "";
  const suffix = sub.suffix ?? "";
  const priceStr = formatEur(sub.amount, prefix, suffix);

  const tagHTML = sub.tag
    ? `<span class="tag ${sub.tag.cls}">${sub.tag.label}</span>`
    : "";

  card.innerHTML = `
    <div class="card-icon" style="background:${sub.iconBg}">${sub.icon}</div>
    <div class="card-body">
      <p class="card-name">${sub.name}${tagHTML}</p>
      <p class="card-meta">${sub.meta}</p>
    </div>
    <div class="card-amount">
      <p class="card-price${isComing ? " is-coming" : ""}">${priceStr}</p>
      <p class="card-period">${sub.period}</p>
    </div>
  `;

  return card;
}

/**
 * Construit une ligne de barre
 */
function buildBarRow(sub, index, maxAmount) {
  const pct = (sub.amount / maxAmount * 100).toFixed(1);
  const gradient = BAR_GRADIENTS[index] ?? BAR_GRADIENTS[BAR_GRADIENTS.length - 1];

  const row = document.createElement("div");
  row.className = "bar-row";
  row.innerHTML = `
    <span class="bar-label">${sub.name.split(" ·")[0].split("/")[0].trim()}</span>
    <div class="bar-track">
      <div class="bar-fill" data-width="${pct}" style="background:${gradient}"></div>
    </div>
    <span class="bar-val">${formatEur(sub.amount)}</span>
  `;
  return row;
}

// ── Initialisation ───────────────────────────────────────────

function init() {
  const monthly = totalMonthly();
  const yearly  = monthly * 12;

  // Stats
  document.getElementById("stat-month").innerHTML =
    `${monthly.toFixed(2).replace(".", ",")}<span class="unit">€</span>`;
  document.getElementById("stat-year").innerHTML =
    `${Math.round(yearly).toLocaleString("fr-FR")}<span class="unit">€</span>`;
  document.getElementById("stat-count").textContent = SUBSCRIPTIONS.length;

  // Cartes actives
  const cardsList = document.getElementById("cards-list");
  SUBSCRIPTIONS.forEach((sub, i) => cardsList.appendChild(buildCard(sub, i)));

  // Barres — triées par montant décroissant
  const sorted  = [...SUBSCRIPTIONS].sort((a, b) => b.amount - a.amount);
  const maxAmt   = sorted[0].amount;
  const barsEl   = document.getElementById("bars");
  sorted.forEach((sub, i) => barsEl.appendChild(buildBarRow(sub, i, maxAmt)));

  // Footer
  document.getElementById("footer-note").innerHTML = `
    Basé sur le relevé Bourso Business exporté le 23/02/2026 ·
    Total mensuel : <strong>${formatEur(monthly)}/mois</strong> ·
    Projection annuelle : <strong>${formatEur(yearly)}</strong>
  `;

  // Animation des barres — déclenché après le premier paint
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.querySelectorAll(".bar-fill").forEach(el => {
        el.style.width = el.dataset.width + "%";
      });
    }, 600);
  });
}

document.addEventListener("DOMContentLoaded", init);