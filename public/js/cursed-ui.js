const fateMessages = [
  "The brand ignites. The ledger records your breath as debt.",
  "Fate shifts. The Root Law corrects your name with a red strike.",
  "The void rearranges the chapter. Your choices are still audited.",
  "Reality fractures, then re-seals. You were never outside it.",
  "The watchers blink. The cost arrives before the power."
];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const applyMeters = () => {
  document.querySelectorAll(".meter").forEach((meter) => {
    const value = Number(meter.dataset.value || 0);
    const bar = meter.querySelector("span");
    if (bar) {
      bar.style.width = `${clamp(value, 0, 100)}%`;
    }
  });
};

const bindChapterSelect = () => {
  const select = document.querySelector("[data-chapter-select]");
  if (!select) {
    return;
  }
  select.addEventListener("change", (event) => {
    const chapter = event.target.value;
    if (chapter) {
      window.location.href = `/brand?chapter=${encodeURIComponent(chapter)}`;
    }
  });
};

const bindAdvanceButtons = () => {
  const buttons = document.querySelectorAll("[data-advance]");
  const log = document.querySelector("[data-fate-log]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      document.body.classList.add("fate-shift");
      if (log) {
        log.textContent = fateMessages[Math.floor(Math.random() * fateMessages.length)];
      }
      document.querySelectorAll(".meter").forEach((meter) => {
        const value = Number(meter.dataset.value || 0);
        const drain = Math.floor(Math.random() * 6) + 3;
        const nextValue = clamp(value - drain, 0, 100);
        meter.dataset.value = String(nextValue);
        const bar = meter.querySelector("span");
        if (bar) {
          bar.style.width = `${nextValue}%`;
        }
        const label = meter.querySelector(".meter-label strong");
        if (label) {
          label.textContent = `${nextValue}%`;
        }
      });
      window.setTimeout(() => {
        document.body.classList.remove("fate-shift");
      }, 2500);
    });
  });
};

document.addEventListener("DOMContentLoaded", () => {
  applyMeters();
  bindChapterSelect();
  bindAdvanceButtons();
});
