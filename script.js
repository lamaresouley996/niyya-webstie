const steps = [
  {
    tag: "STEP 01 · PILLARS",
    title: "Define Your 4 Life Pillars",
    description:
      "Name your pillars, pick their domain colors, and sync them across every screen automatically."
  },
  {
    tag: "STEP 02 · INTENTIONS",
    title: "Plan Around Prayer & Energy",
    description:
      "Capture intentions in seconds and place them on your Today, Week, Month, or Year timeline."
  },
  {
    tag: "STEP 03 · FOCUS",
    title: "Start With Just 5 Minutes",
    description:
      "Launch a calm focus countdown with zero red overdue noise and gentle in-app reminders."
  }
];

const stepButtons = [...document.querySelectorAll(".step-btn")];
const stepTag = document.getElementById("step-preview-tag");
const stepTitle = document.getElementById("step-preview-title");
const stepDescription = document.getElementById("step-preview-desc");

stepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const step = steps[Number(button.dataset.step)];
    if (!step || !stepTag || !stepTitle || !stepDescription) return;

    stepTag.textContent = step.tag;
    stepTitle.textContent = step.title;
    stepDescription.textContent = step.description;

    stepButtons.forEach((candidate) => {
      const active = candidate === button;
      candidate.setAttribute("aria-pressed", String(active));
      candidate.classList.toggle("border-primary", active);
      candidate.classList.toggle("border-outline-variant", !active);
      candidate.querySelector("span")?.classList.toggle("bg-accent-lime", active);
      candidate.querySelector("span")?.classList.toggle("text-on-accent-lime", active);
      candidate.querySelector("span")?.classList.toggle("bg-surface-container-high", !active);
      candidate.querySelector("span")?.classList.toggle("text-on-surface", !active);
    });
  });
});

const macCard = document.getElementById("download-card-mac");
const windowsCard = document.getElementById("download-card-win");

document.querySelectorAll("[data-os-trigger]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const macSelected = trigger.dataset.osTrigger === "mac";
    macCard?.classList.toggle("border-primary", macSelected);
    macCard?.classList.toggle("border-outline", !macSelected);
    windowsCard?.classList.toggle("border-primary", !macSelected);
    windowsCard?.classList.toggle("border-outline", macSelected);
  });
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const sections = [...document.querySelectorAll("main > section")];
  sections.forEach((section) => section.setAttribute("data-reveal", ""));
  document.documentElement.classList.add("motion-ready");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  sections.forEach((section) => revealObserver.observe(section));
}
