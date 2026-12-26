import { applications } from "./applications.js";

const ranges = [
  {
    name: "Stainless Steel Borewell Pumps",
    key: "pumps",
    interest: "Submersible pumps",
    sizes: {
      4: "BSP 1, 2, 3, 5, 8, 14",
      6: "BSP 17, 30, 46, 60",
      8: "BSP 77, 95",
      10: "BSP 125, 160, 215",
    },
  },
  {
    name: "Water-Filled AC Submersible Motors",
    key: "motors",
    interest: "Motors",
    sizes: {
      4: "Rewindable",
      6: "Stainless steel (3S)",
      8: "Stainless steel (3S)",
      10: "High temperature",
    },
  },
];
const castingPage = "/previews/investment-castings.html";
const frequencies = [50, 60];

function modelList(range, size, hz) {
  // The 4-inch pump directory includes BSP 14E only for 50 Hz.
  const extra = range.key === "pumps" && size === "4" && hz === 50 ? ", 14E" : "";
  return range.sizes[size] + extra;
}

function prefillEnquiry() {
  const form = document.getElementById("quote-form");
  if (!form || form.elements.requirements.value) return;
  const params = new URLSearchParams(location.search);
  const range = ranges.find(({ key }) => key === params.get("range"));
  const size = params.get("size");
  const hz = Number(params.get("hz"));
  const application = applications.find(({ id }) => id === params.get("application"));
  if (application) {
    form.elements.interest.value = "Submersible pumps";
    form.elements.requirements.value = `Please help me select a pump for ${application.title}.\n`;
  } else if (params.get("catalogue") === "1") {
    form.elements.interest.value = "General enquiry";
    form.elements.requirements.value = "Please send me the latest Bronex product catalogue.";
  } else if (range && Object.hasOwn(range.sizes, size) && frequencies.includes(hz)) {
    form.elements.interest.value = range.interest;
    form.elements.requirements.value = `Please send me specifications and pricing for ${size}″ ${range.name} (${hz} Hz, ${modelList(range, size, hz)}).`;
  }
}

const productMenu = `
  <div class="bn-columns">
    <div class="bn-categories">
      <p class="bn-label">Products</p>
      ${[...ranges.map(range => range.name), "Investment Castings"].map((name, index) =>
        `<button type="button" data-range="${index}" class="bn-option">${name}</button>`).join("")}
    </div>
    <div class="bn-frequency">
      <p class="bn-label">Frequency</p>
      ${frequencies.map(hz =>
        `<button type="button" data-hz="${hz}" class="bn-option">${hz} Hz</button>`).join("")}
    </div>
    <div class="bn-sizes"></div>
    <div class="bn-castings" hidden>
      <p class="bn-label">Investment Castings</p>
      ${["Capabilities", "Process", "Materials", "Applications", "Quality"].map(label =>
        `<a class="bn-row" href="${castingPage}#casting-${label.toLowerCase()}">${label}</a>`).join("")}
    </div>
    <a href="/#products" class="bn-overview">
      <img class="bn-feature" src="/assets/process-assembly.webp" alt="" loading="lazy">
      View all products <span aria-hidden="true">→</span>
    </a>
  </div>`;

const applicationMenu = `
  <a class="bn-label" href="/applications">All applications →</a>
  ${applications.map(({ id, title }, index) =>
    `<a class="bn-row" href="/applications#${id}">
      <span class="bn-number">0${index + 1}</span>${title}
    </a>`).join("")}`;

const aboutMenu = `
  <p class="bn-label">About Us</p>
  <a class="bn-row" href="/about">Our Company</a>
  <a class="bn-row" href="/about#in-house-capabilities">R&amp;D and tool room</a>
  <a class="bn-row" href="/about#careers">Careers</a>`;

function setupProducts(panel, on) {
  const categories = panel.querySelectorAll("[data-range]");
  const frequency = panel.querySelector(".bn-frequency");
  const choices = frequency.querySelectorAll("[data-hz]");
  const sizes = panel.querySelector(".bn-sizes");
  const castings = panel.querySelector(".bn-castings");
  let current = -1;
  let hz = frequencies[0];

  function select(index, value) {
    if (current === index && hz === value) return;
    current = index;
    hz = value;
    const range = ranges[current];
    categories.forEach((button, i) => button.setAttribute("aria-pressed", String(i === current)));
    castings.hidden = Boolean(range);
    sizes.hidden = frequency.hidden = !range;
    if (!range) return;
    choices.forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.hz) === hz)));
    sizes.innerHTML = `
      <p class="bn-label">Enquire by size · ${hz} Hz</p>
      ${Object.keys(range.sizes).map(size =>
        `<a class="bn-row" href="/previews/request-a-quote.html?range=${range.key}&amp;hz=${hz}&amp;size=${size}#enquiry-title">
          <span class="bn-number">${size}″</span>${modelList(range, size, hz)}
        </a>`).join("")}`;
  }

  for (const button of [...categories, ...choices]) {
    const activate = () => select(Number(button.dataset.range ?? current), Number(button.dataset.hz ?? hz));
    on(button, "pointerenter", event => {
      if (event.pointerType === "mouse") activate();
    });
    // Tabbing past a category must leave its frequency and size links available.
    on(button, "keydown", event => {
      if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      const group = [...(button.hasAttribute("data-range") ? categories : choices)];
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = group[(group.indexOf(button) + step + group.length) % group.length];
      next.focus();
      next.click();
    });
    on(button, "click", activate);
  }
  select(0, hz);
}

// Shared by the Next.js header and the static company, casting and enquiry pages.
export function setupNavigation(header) {
  prefillEnquiry();
  const controller = new AbortController();
  const on = (target, name, handler, capture = false) =>
    target.addEventListener(name, handler, { capture, signal: controller.signal });
  const menu = header.querySelector(".mobile-menu");
  const nav = header.querySelector(".nav-links");
  const mobile = () => getComputedStyle(menu).display !== "none";
  const panels = new Map();
  let active;
  let closeTimer;

  function show(link) {
    clearTimeout(closeTimer);
    if (active === link) return;
    active = link;
    for (const [trigger, panel] of panels) {
      trigger.setAttribute("aria-expanded", String(trigger === active));
      panel.hidden = trigger !== active;
    }
  }

  function closeAll() {
    show(null);
    header.classList.remove("menu-open");
    menu.setAttribute("aria-expanded", "false");
  }

  for (const [name, content] of Object.entries({ products: productMenu, applications: applicationMenu, about: aboutMenu })) {
    const link = nav.querySelector(`a[href="${name === "products" ? "/#products" : "/" + name}"]`);
    const panel = document.createElement("div");
    panel.id = "bn-" + name;
    panel.className = "bn-panel";
    panel.hidden = true;
    if (name === "products") {
      panel.innerHTML = content;
    } else {
      const image = name === "applications" ? "hero-irrigation" : "process-inspection";
      panel.innerHTML = `<div class="bn-directory">
        ${content}
        <img class="bn-feature" src="/assets/${image}.webp" alt="" loading="lazy">
      </div>`;
    }
    link.after(panel);
    link.setAttribute("aria-expanded", "false");
    link.setAttribute("aria-controls", panel.id);
    panels.set(link, panel);
    if (name === "products") setupProducts(panel, on);

    on(link, "pointerenter", event => {
      if (event.pointerType === "mouse" && !mobile()) show(link);
    });
    on(link, "keydown", event => {
      if (event.key === "ArrowDown" || event.key === " ") {
        event.preventDefault();
        show(link);
        panel.querySelector("button, a").focus();
      }
    });
  }

  // Tap opens the accordion. A desktop click can still follow the section link.
  on(nav, "click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    if (panels.has(link) && (mobile() || event.pointerType === "touch" || !event.detail)) {
      event.preventDefault();
      event.stopPropagation();
      show(active === link ? null : link);
    } else {
      closeAll();
    }
  }, true);
  on(menu, "click", () => show(null));
  on(header, "pointerover", event => {
    if (event.pointerType !== "mouse" || mobile()) return;
    clearTimeout(closeTimer);
    const link = event.target.closest("a");
    if (link && !panels.has(link) && !link.closest(".bn-panel")) show(null);
  });
  on(header, "pointerleave", event => {
    if (event.pointerType === "mouse" && !mobile()) closeTimer = setTimeout(() => show(null), 180);
  });
  on(header, "focusin", event => {
    if (active && event.target !== active && !panels.get(active).contains(event.target)) show(null);
  });
  on(document, "focusin", event => {
    if (!header.contains(event.target)) closeAll();
  });
  on(document, "pointerdown", event => {
    if (!header.contains(event.target)) closeAll();
  });
  on(document, "keydown", event => {
    if (event.key === "Escape" && active) {
      event.preventDefault();
      event.stopPropagation();
      const previous = active;
      show(null);
      previous.focus();
    }
  }, true);

  return () => {
    controller.abort();
    clearTimeout(closeTimer);
    for (const [link, panel] of panels) {
      link.removeAttribute("aria-expanded");
      link.removeAttribute("aria-controls");
      panel.remove();
    }
  };
}
