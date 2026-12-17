(() => {
  const api = window.SBPS_MEDIA_API || "https://sbps-media-api-2026.southbanglapollysongsthait.workers.dev";
  const stage = document.getElementById("homeGalleryStage");
  const status = document.getElementById("homeGalleryStatus");
  const controls = document.getElementById("homeGalleryControls");
  const dots = document.getElementById("homeGalleryDots");
  const previous = document.getElementById("homeGalleryPrev");
  const next = document.getElementById("homeGalleryNext");
  const gallery = document.getElementById("homeGallery");
  if (!stage || !status || !controls || !dots || !previous || !next) return;

  let items = [];
  let active = 0;
  let timer = null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(index) {
    active = (index + items.length) % items.length;
    stage.querySelectorAll(".home-gallery-slide").forEach((slide, i) => {
      slide.classList.toggle("is-active", i === active);
      slide.setAttribute("aria-hidden", String(i !== active));
    });
    dots.querySelectorAll("button").forEach((dot, i) => {
      dot.setAttribute("aria-current", String(i === active));
      dot.setAttribute("aria-label", "Show photo " + (i + 1));
    });
  }

  function stop() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  function start() {
    stop();
    if (!reducedMotion && items.length > 1 && !document.hidden) {
      timer = window.setInterval(() => show(active + 1), 6000);
    }
  }

  function buildSlide(item, index) {
    const slide = document.createElement("article");
    slide.className = "home-gallery-slide" + (index === 0 ? " is-active" : "");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", (index + 1) + " of " + items.length);
    slide.setAttribute("aria-hidden", String(index !== 0));

    const imageLink = document.createElement("a");
    imageLink.className = "home-gallery-image-link";
    imageLink.href = item.url;
    imageLink.target = "_blank";
    imageLink.rel = "noopener noreferrer";
    imageLink.setAttribute("aria-label", "Full View photo " + (index + 1));

    const image = document.createElement("img");
    image.src = item.url;
    image.alt = item.caption || "SBPS community activity";
    image.loading = index === 0 ? "eager" : "lazy";
    image.decoding = "async";
    imageLink.append(image);

    const captionBox = document.createElement("div");
    captionBox.className = "home-gallery-caption";
    const label = document.createElement("span");
    label.className = "home-gallery-caption-label";
    label.textContent = "SBPS · Photo highlights";
    const caption = document.createElement("p");
    caption.textContent = typeof item.caption === "string" && item.caption.trim()
      ? item.caption.trim()
      : "সাউথ বাংলা পল্লী সংস্থার কার্যক্রম";
    const view = document.createElement("a");
    view.className = "home-gallery-view";
    view.href = item.url;
    view.target = "_blank";
    view.rel = "noopener noreferrer";
    view.textContent = "Full View ↗";
    captionBox.append(label, caption, view);
    slide.append(imageLink, captionBox);
    return slide;
  }

  async function load() {
    try {
      const response = await fetch(api + "/api/media?category=photos", { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Media API unavailable");
      const data = await response.json();
      items = Array.isArray(data.items)
        ? data.items.filter(item => item && item.url && (!item.mimeType || item.mimeType.startsWith("image/"))).slice(0, 8)
        : [];
      if (!items.length) {
        status.textContent = "প্রকাশিত ছবি শিগগিরই এখানে দেখা যাবে।";
        return;
      }

      stage.replaceChildren();
      items.forEach((item, index) => {
        stage.append(buildSlide(item, index));
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-current", String(index === 0));
        dot.setAttribute("aria-label", "Show photo " + (index + 1));
        dot.addEventListener("click", () => { show(index); start(); });
        dots.append(dot);
      });
      controls.hidden = false;
      previous.addEventListener("click", () => { show(active - 1); start(); });
      next.addEventListener("click", () => { show(active + 1); start(); });
      start();
    } catch (error) {
      status.textContent = "ছবিগুলো এই মুহূর্তে লোড করা যাচ্ছে না।";
    }
  }

  gallery.addEventListener("mouseenter", stop);
  gallery.addEventListener("mouseleave", start);
  gallery.addEventListener("focusin", stop);
  gallery.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  load();
})();