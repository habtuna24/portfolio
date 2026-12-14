/* Behaviour only. Content lives in js/data.js. */
(function () {
  "use strict";
  const data = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props || {});
    node.append(...children.filter(Boolean));
    return node;
  }
  const chips = (items) => el("ul", { className: "chips" }, ...items.map((t) => el("li", { textContent: t })));
  const list = (items) => el("ul", { className: "features" }, ...items.map((t) => el("li", { textContent: t })));
  const block = (label, content) => content && el("div", {}, el("span", { className: "label", textContent: label }), content);
  const text = (t) => t && el("p", { textContent: t });
  const extLink = (label, href) => href && el("a", { className: "btn", href, textContent: label, target: "_blank", rel: "noopener noreferrer" });
  const image = (p, i, className) => el("img", {
    src: "images/projects/" + p.shots[i][0] + ".webp",
    alt: p.title + ": " + p.shots[i][1],
    loading: "lazy", decoding: "async", className: className || ""
  });

  /* ---------- Render ---------- */
  data.skills.forEach((group) => {
    $("skillsList").append(el("article", { className: "skill reveal" },
      el("h3", { textContent: group.title }),
      group.items.length ? chips(group.items) : text(group.note)));
  });

  data.learning.forEach((item) => {
    $("learningList").append(el("li", { className: "reveal" },
      el("h3", { textContent: item.name }), text(item.note)));
  });

  const cards = data.projects.map((p) => {
    const terminal = p.type === "terminal";
    const stage = el("button", { type: "button", className: "stage" + (terminal ? " stage--terminal" : "") });
    stage.setAttribute("aria-label", "View details of " + p.title);
    if (!p.shots.length) stage.append(el("span", { className: "stage__empty", textContent: p.demo ? "Open the live demo to see it" : p.title }));
    else if (terminal) stage.append(el("span", { className: "window" }, image(p, 0)));
    else stage.append(image(p, 0, "phone"), image(p, 1, "phone"));
    stage.addEventListener("click", () => openDetails(p, stage));

    const details = el("button", { type: "button", className: "btn btn--primary", textContent: "Project details" });
    details.addEventListener("click", () => openDetails(p, details));

    const card = el("article", { className: "project reveal" + (p.featured ? " is-featured" : "") },
      stage,
      el("div", { className: "project__body" },
        el("span", { className: "status", textContent: p.status }),
        el("h3", { textContent: p.title }),
        text(p.summary),
        block("Problem", text(p.problem)),
        block("Main features", list(p.features.slice(0, 3))),
        block("My contribution", text(p.contribution)),
        chips(p.tech),
        el("div", { className: "project__links" }, details, extLink("GitHub", p.repo), extLink("Live demo", p.demo))));
    card.dataset.categories = p.categories.join(" ");
    $("projectList").append(card);
    return card;
  });

  /* ---------- Project details dialog ---------- */
  const modal = $("modal");
  let opener = null;

  function openDetails(p, from) {
    opener = from;
    const close = el("button", { type: "button", className: "btn", textContent: "Close" });
    close.addEventListener("click", () => modal.close());

    const gallery = el("div", { className: "gallery" + (p.type === "terminal" ? " gallery--terminal" : ""), tabIndex: 0 },
      ...p.shots.map((s, i) => el("figure", {}, image(p, i), el("figcaption", { textContent: s[1] + " (" + (i + 1) + " of " + p.shots.length + ")" }))));
    gallery.setAttribute("aria-label", "Screenshots, scroll sideways for more");

    const step = (dir, label) => {
      const b = el("button", { type: "button", className: "icon-btn", textContent: dir < 0 ? "‹" : "›" });
      b.setAttribute("aria-label", label);
      b.addEventListener("click", () => gallery.scrollBy({ left: dir * gallery.firstElementChild.offsetWidth, behavior: reduced ? "auto" : "smooth" }));
      return b;
    };

    const many = p.shots.length > 1;
    modal.replaceChildren(
      el("div", { className: "modal__head" }, el("h2", { id: "modalTitle", textContent: p.title }), close),
      el("div", { className: "modal__body" },
        p.shots.length > 0 && gallery,
        many && el("div", { className: "gallery-nav" }, step(-1, "Previous screenshot"), step(1, "Next screenshot")),
        el("span", { className: "status", textContent: p.status }),
        text(p.summary),
        block("Problem", text(p.problem)),
        block("Features", list(p.features)),
        block("My contribution", text(p.contribution)),
        chips(p.tech),
        p.note && el("p", { className: "note", textContent: p.note }),
        (p.repo || p.demo) && el("div", { className: "actions" }, extLink("GitHub", p.repo), extLink("Live demo", p.demo))));
    modal.showModal();
    modal.scrollTop = 0;
    document.body.classList.add("modal-open");
  }
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (opener) opener.focus({ preventScroll: true });
  });

  /* ---------- Filtering ---------- */
  const filters = document.querySelectorAll("[data-filter]");
  filters.forEach((button) => button.addEventListener("click", () => {
    const f = button.dataset.filter;
    filters.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    let shown = 0;
    cards.forEach((card) => {
      const show = f === "all" || card.dataset.categories.split(" ").includes(f);
      card.hidden = !show;
      if (show) { shown++; card.classList.add("is-visible"); }
    });
    $("filterStatus").textContent = shown + " projects shown";
  }));

  /* ---------- Theme ---------- */
  const themeToggle = $("themeToggle");
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-label", "Switch to " + (theme === "light" ? "dark" : "light") + " theme");
    document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f7f9fd" : "#0a101f";
  }
  applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("habtuna-theme", next); } catch (e) { /* storage blocked */ }
  });

  /* ---------- Mobile menu ---------- */
  const navToggle = $("navToggle");
  const navMenu = $("navMenu");
  const isOpen = () => navToggle.getAttribute("aria-expanded") === "true";
  function setMenu(open) {
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  navToggle.addEventListener("click", () => setMenu(!isOpen()));
  navMenu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) { setMenu(false); navToggle.focus(); } });
  document.addEventListener("click", (e) => { if (!e.target.closest(".site-header")) setMenu(false); });

  /* ---------- Active section and back to top ---------- */
  const navLinks = [...document.querySelectorAll(".nav__link")];
  const toTop = $("toTop");
  function onScroll() {
    let current = null;
    navLinks.forEach((link) => {
      if (document.querySelector(link.hash).getBoundingClientRect().top <= window.innerHeight * 0.4) current = link;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = navLinks[navLinks.length - 1];
    navLinks.forEach((link) => link === current ? link.setAttribute("aria-current", "location") : link.removeAttribute("aria-current"));
    toTop.hidden = window.scrollY < 600;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0 });
    $("home").focus({ preventScroll: true });
  });

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach((n) => n.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }), { rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((n) => observer.observe(n));
  }

  /* ---------- Contact form ----------
     Only reports "sent" when a form service really accepts the message. */
  const form = $("contactForm");
  const status = $("formStatus");
  const { email, formEndpoint } = data.contact;
  const say = (message, type) => { status.textContent = message; status.className = "form__status " + (type || ""); };

  if (formEndpoint) {
    $("formNote").textContent = "Your message is sent through a form service.";
    $("submitBtn").textContent = "Send message";
  }

  function validated() {
    let first = null;
    ["name", "email", "message"].forEach((name) => {
      const input = form.elements[name];
      const ok = input.value.trim() !== "" && input.checkValidity();
      input.setAttribute("aria-invalid", String(!ok));
      if (!ok && !first) first = input;
    });
    if (first) { say("Please complete every field and use a valid email address.", "is-error"); first.focus(); return null; }
    return Object.fromEntries(["name", "email", "message"].map((n) => [n, form.elements[n].value.trim()]));
  }
  const compose = (v) => v.message + "\n\n" + v.name + " (" + v.email + ")";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const v = validated();
    if (!v) return;
    if (!formEndpoint) {
      window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Portfolio message from " + v.name) + "&body=" + encodeURIComponent(compose(v));
      say("Nothing is sent until you press send in your email app. If no app opened, use Copy message and email " + email + ".");
      return;
    }
    $("submitBtn").disabled = true;
    say("Sending…");
    try {
      const response = await fetch(formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
      if (!response.ok) throw new Error(response.status);
      form.reset();
      say("Your message was sent. Thank you.", "is-ok");
    } catch (err) {
      say("The message could not be sent. Please email " + email + " instead.", "is-error");
    } finally {
      $("submitBtn").disabled = false;
    }
  });

  $("copyBtn").addEventListener("click", async () => {
    const v = validated();
    if (!v) return;
    try {
      await navigator.clipboard.writeText(compose(v));
      say("Message copied. Paste it into an email to " + email + ".", "is-ok");
    } catch (err) {
      say("Copying is blocked in this browser. Select your message and copy it manually.", "is-error");
    }
  });

  $("year").textContent = new Date().getFullYear();
})();
