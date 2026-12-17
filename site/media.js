(() => {
const api = window.SBPS_MEDIA_API;
const status = document.getElementById("mediaStatus");
const grid = document.getElementById("mediaGrid");
const tabs = document.querySelectorAll("[data-category]");
let category = "photos";
const labels = { photos: "Photos", videos: "Videos", reports: "Reports", downloads: "Downloads" };

function card(item) {
  const article = document.createElement("article");
  article.className = "media-card";
  const link = document.createElement("a");
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "media-preview";
  if (item.mimeType && item.mimeType.startsWith("image/")) {
    const img = document.createElement("img");
    img.src = item.url;
    img.alt = "SBPS public photo";
    img.loading = "lazy";
    link.append(img);
  } else {
    const icon = document.createElement("span");
    icon.textContent = item.category === "videos" ? "▶" : item.category === "reports" ? "▤" : "↓";
    link.append(icon);
  }

  // Never expose the original filename: legacy uploads may contain broken
  // Bengali text or underscore placeholders. Show only an approved caption.
  const captionText = typeof item.caption === "string" ? item.caption.trim() : "";
  if (captionText) {
    const caption = document.createElement("p");
    caption.className = "media-caption";
    caption.textContent = captionText;
    article.append(caption);
  }

  const meta = document.createElement("p");
  meta.className = "media-meta";
  const date = item.createdAt ? new Date(item.createdAt) : null;
  meta.textContent = date && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
    : "";
  const open = document.createElement("a");
  open.href = item.url;
  open.target = "_blank";
  open.rel = "noopener noreferrer";
  open.className = "media-open";
  open.textContent = item.category === "reports" || item.category === "downloads" ? "View / Download ↗" : "Open on IPFS ↗";
  article.append(link, meta, open);
  return article;
}

async function load() {
  grid.replaceChildren();
  status.textContent = "Loading public " + labels[category].toLowerCase() + "…";
  if (!api || api.includes("REPLACE-WITH")) {
    status.textContent = "The media service is not connected yet. Administrator setup is required.";
    return;
  }
  try {
    const response = await fetch(api + "/api/media?category=" + encodeURIComponent(category));
    if (!response.ok) throw Error("API " + response.status);
    const data = await response.json();
    if (!Array.isArray(data.items) || !data.items.length) {
      status.textContent = "No " + labels[category].toLowerCase() + " have been published yet.";
      return;
    }
    data.items.forEach(item => grid.append(card(item)));
    status.textContent = data.items.length + " public item(s)";
  } catch {
    status.textContent = "Could not load the gallery. Please try again later.";
  }
}

tabs.forEach(tab => tab.addEventListener("click", () => {
  category = tab.dataset.category;
  tabs.forEach(button => button.setAttribute("aria-pressed", String(button === tab)));
  load();
}));
load();
})();