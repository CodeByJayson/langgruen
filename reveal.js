// reveal.js — blendet Startseiten-Elemente sanft ein, sobald sie beim
// Scrollen NACH UNTEN in den Sichtbereich kommen. Beim Hochscrollen
// erscheinen sie sofort ohne Animation (kein erneutes Abspielen).
// Fügt selbst die "reveal"-Klasse hinzu, es müssen keine bestehenden
// HTML-Klassen geändert werden.

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Scroll-Richtung verfolgen: die Animation soll nur beim Runterscrollen
  // abspielen. Beim Hochscrollen erscheinen Elemente sofort (kein Replay).
  let scrollingDown = true;
  let lastScrollY = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      const currentY = window.scrollY;
      scrollingDown = currentY >= lastScrollY;
      lastScrollY = currentY;
    },
    { passive: true }
  );

  const selectors = [
    ".hero-overlay",
    ".events-section h2",
    ".event-card",
    ".stats-section h2",
    ".stat-card",
    ".info-text",
    ".info-image",
    "#sponsorsDiv h1",
    "#opinionsDiv h1",
    ".map-section h2",
    ".map-container",
    ".news-section h2",
    ".news-card",
    ".programm-hero-overlay",
    ".programm-intro h2",
    ".programm-intro p",
    ".program-day",
    ".programm-downloads h2",
    ".download-item",
    ".history-hero-overlay",
    ".history-intro h2",
    ".history-intro p",
    ".timeline-item",
    ".history-callout h2",
    ".history-callout p",
    ".vereine-hero-overlay",
    ".vereine-intro h2",
    ".vereine-intro p",
    ".freizeit-hero-overlay",
    ".freizeit-intro h2",
    ".freizeit-intro p"
  ];

  const elements = Array.from(
    document.querySelectorAll(selectors.join(","))
  );

  if (elements.length === 0) return;

  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  elements.forEach((el) => el.classList.add("reveal"));

  // Gestaffeltes Einblenden für gruppierte Elemente (Ereignisse, Statistiken,
  // Festtage-Timeline, Downloads)
  document
    .querySelectorAll(
      ".events-container, .stats-container, .programm-timeline, .download-list, .history-timeline, .news-container"
    )
    .forEach((container) => {
      Array.from(container.children).forEach((child, index) => {
        child.style.animationDelay = `${index * 160}ms`;
      });
    });

  const reveal = (el) => {
    el.classList.remove("revealed");
    el.classList.add("is-visible");
    el.addEventListener(
      "animationend",
      () => {
        el.classList.add("revealed");
        el.classList.remove("is-visible");
      },
      { once: true }
    );
  };

  const showInstantly = (el) => {
    el.classList.remove("is-visible");
    el.classList.add("revealed");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;

        if (entry.isIntersecting) {
          // Bereits fertig eingeblendete Elemente ignorieren – verhindert,
          // dass kurzes Zittern an der Sichtbarkeits-Schwelle die Animation
          // nochmal neu startet (Flacker-Ursache beim langsamen Scrollen).
          if (el.classList.contains("revealed")) return;

          if (scrollingDown) {
            reveal(el);
          } else {
            showInstantly(el);
          }
        } else {
          // Nur zurücksetzen, wenn das Element unten aus dem Sichtbereich
          // verschwindet (nach oben gescrollt, liegt jetzt wieder unterhalb).
          // Verschwindet es oben (normal weggescrollt, schon gesehen), bleibt
          // es sichtbar – das verhindert das Flackern am oberen Bildschirmrand
          // beim langsamen Scrollen, vor allem auf dem Handy.
          const exitsAtBottom = entry.boundingClientRect.top >= 0;
          if (exitsAtBottom) {
            el.classList.remove("is-visible", "revealed");
          }
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -60px 0px"
    }
  );

  elements.forEach((el) => observer.observe(el));
});