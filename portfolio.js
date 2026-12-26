"use strict";

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const filmstrip = document.querySelector("[data-filmstrip]");
const featureButtons = Array.from(filmstrip.querySelectorAll("[data-feature]"));
const heroVisual = document.querySelector("[data-hero-visual]");
const heroSlides = Array.from(heroVisual.querySelectorAll("[data-slide]"));
const heroTitle = document.querySelector("[data-hero-title]");
const heroType = document.querySelector("[data-hero-type]");
const heroCase = document.querySelector("[data-hero-case]");
const heroStatus = document.querySelector("[data-hero-status]");
let featuredIndex = 0;

function selectFeatured(index) {
  const nextIndex = (index + featureButtons.length) % featureButtons.length;
  if (nextIndex === featuredIndex) return;

  featuredIndex = nextIndex;
  const projectId = featureButtons[nextIndex].dataset.feature;
  const project = document.getElementById(projectId);
  const title = project.querySelector("h3").textContent;

  for (const [buttonIndex, button] of featureButtons.entries()) {
    button.setAttribute("aria-pressed", String(buttonIndex === nextIndex));
  }

  for (const slide of heroSlides) {
    const active = slide.dataset.slide === projectId;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
  }

  heroTitle.textContent = title;
  heroType.textContent = project.querySelector(".project-type").textContent;
  heroCase.href = "#" + projectId;
  heroCase.setAttribute("aria-label", "View case study for " + title);
  heroStatus.textContent = title + ", featured project " + (nextIndex + 1) + " of " + featureButtons.length;
}

function getKeyboardIndex(key, index, length) {
  switch (key) {
    case "ArrowLeft":
      return (index - 1 + length) % length;
    case "ArrowRight":
      return (index + 1) % length;
    case "Home":
      return 0;
    case "End":
      return length - 1;
    default:
      return null;
  }
}

for (const [index, button] of featureButtons.entries()) {
  button.addEventListener("click", () => selectFeatured(index));
}

filmstrip.addEventListener("keydown", (event) => {
  const index = featureButtons.indexOf(event.target);
  if (index < 0) return;
  const next = getKeyboardIndex(event.key, index, featureButtons.length);
  if (next === null) return;

  event.preventDefault();
  selectFeatured(next);
  featureButtons[next].focus();
});

heroVisual.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || motion.matches) return;

  const bounds = heroVisual.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  heroVisual.style.setProperty("--tilt-x", (3 - y * 6).toFixed(2) + "deg");
  heroVisual.style.setProperty("--tilt-y", (x * 8 - 4).toFixed(2) + "deg");
  heroVisual.style.setProperty("--light-x", (x * 100).toFixed(1) + "%");
  heroVisual.style.setProperty("--light-y", (y * 100).toFixed(1) + "%");
});

function resetHeroTilt() {
  for (const property of ["--tilt-x", "--tilt-y", "--light-x", "--light-y"]) {
    heroVisual.style.removeProperty(property);
  }
}

heroVisual.addEventListener("pointerleave", resetHeroTilt);
motion.addEventListener("change", resetHeroTilt);

let swipeStart = null;

heroVisual.addEventListener("touchstart", (event) => {
  swipeStart = event.touches.length === 1
    ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
    : null;
}, { passive: true });

heroVisual.addEventListener("touchend", (event) => {
  if (!swipeStart) return;
  const touch = event.changedTouches[0];
  const x = touch.clientX - swipeStart.x;
  const y = touch.clientY - swipeStart.y;
  swipeStart = null;

  if (Math.abs(x) > 42 && Math.abs(x) > Math.abs(y) * 1.5) {
    selectFeatured(featuredIndex + (x < 0 ? 1 : -1));
  }
}, { passive: true });

heroVisual.addEventListener("touchcancel", () => { swipeStart = null; });

const caseDialog = document.getElementById("case-dialog");
const caseTitle = caseDialog.querySelector("[data-case-title]");
const caseType = caseDialog.querySelector("[data-case-type]");
const caseSummary = caseDialog.querySelector("[data-case-summary]");
const caseImage = caseDialog.querySelector("[data-case-image]");
const caseCaption = caseDialog.querySelector("[data-case-caption]");
const caseFrames = caseDialog.querySelector("[data-case-frames]");
const caseNotes = caseDialog.querySelector("[data-case-notes-live]");
const caseOriginal = caseDialog.querySelector("[data-case-original]");
const caseStatus = caseDialog.querySelector("[data-case-status]");
let caseReturnFocus;

function openCase(project, trigger) {
  const extraFrames = project.querySelector("[data-case-extra]");
  const notes = project.querySelector("[data-case-notes]");
  const frames = Array.from(project.querySelectorAll("img[data-frame]"));
  if (extraFrames) frames.push(...extraFrames.content.querySelectorAll("img[data-frame]"));

  caseReturnFocus = trigger;
  caseDialog.style.setProperty("--project-accent", project.style.getPropertyValue("--project-accent"));
  caseTitle.textContent = project.querySelector("h3").textContent;
  caseType.textContent = project.querySelector(".project-type").textContent;
  caseSummary.textContent = project.querySelector(".project-summary").textContent;
  caseNotes.replaceChildren();
  if (notes) caseNotes.append(notes.content.cloneNode(true));

  const frameButtons = frames.length < 2 ? [] : frames.map((frame, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = frame.dataset.frame;
    button.addEventListener("click", () => showFrame(index));
    return button;
  });
  caseFrames.replaceChildren(...frameButtons);

  function showFrame(index, announce = true) {
    const frame = frames[index];
    caseImage.src = frame.getAttribute("src");
    caseImage.alt = frame.alt;
    caseCaption.textContent = frame.dataset.frame;
    caseOriginal.href = frame.getAttribute("src");
    caseStatus.textContent = announce
      ? frame.dataset.frame + ", image " + (index + 1) + " of " + frames.length
      : "";
    frameButtons.forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
    if (announce && !motion.matches) {
      caseImage.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 200 });
    }
  }

  caseFrames.onkeydown = (event) => {
    const index = frameButtons.indexOf(event.target);
    if (index < 0) return;
    const next = getKeyboardIndex(event.key, index, frameButtons.length);
    if (next === null) return;

    event.preventDefault();
    showFrame(next);
    frameButtons[next].focus();
  };

  showFrame(0, false);
  caseDialog.showModal();
  caseDialog.scrollTop = 0;
}

if (typeof caseDialog.showModal === "function") {
  document.documentElement.classList.add("interactive");
  for (const trigger of document.querySelectorAll("[data-case-trigger]")) {
    trigger.addEventListener("click", () => openCase(trigger.closest("[data-project]"), trigger));
  }

  heroCase.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openCase(document.getElementById(featureButtons[featuredIndex].dataset.feature), heroCase);
  });

  caseDialog.querySelector("[data-case-close]").addEventListener("click", () => caseDialog.close());
  caseDialog.addEventListener("close", () => {
    caseReturnFocus?.focus({ preventScroll: true });
  });
}

if ("IntersectionObserver" in window && !motion.matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!motion.matches) {
        entry.target.animate(
          [{ opacity: .52, transform: "translateY(1rem)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 460, easing: "cubic-bezier(.22, .8, .26, 1)" }
        );
      }
      reveal.unobserve(entry.target);
    }
  }, { threshold: .08 });
  document.querySelectorAll("[data-reveal]").forEach((element) => reveal.observe(element));
}
