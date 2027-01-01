// The small chart shows how a distribution can shift between two samples.
const curves = document.querySelector(".curves");
for (let i = 0; i <= 9; i++) {
  const t = i / 9;
  const mean = 44 + 44 * t;
  const spread = 13 + 5 * t;
  const curve = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const points = [];
  for (let x = 0; x <= 144; x += 2) {
    const z = (x - mean) / spread;
    const y = 74 - (845 / spread) * Math.exp(-0.5 * z * z);
    points.push(x + "," + y.toFixed(2));
  }
  curve.setAttribute("d", "M" + points.join(" L"));
  curves.append(curve);
}

const coil = document.querySelector(".coil");
for (let i = 0; i < 19; i++) {
  const t = i / 18;
  const x = 24 + t * 80;
  const y = 40 + 5 * Math.sin(t * 2 * Math.PI);
  const ring = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "ellipse",
  );
  ring.setAttribute("cx", x);
  ring.setAttribute("cy", y);
  ring.setAttribute("rx", 12 + 4 * Math.cos(Math.PI * 2 * t));
  ring.setAttribute("ry", 31 - 14 * Math.sin(Math.PI * t));
  ring.setAttribute(
    "transform",
    "rotate(" + (-35 + t * 70) + " " + x + " " + y + ")",
  );
  coil.append(ring);
}

const employers = document.querySelector(".employers");
const tabs = Array.from(employers.querySelectorAll('[role="tab"]'));
const horizontal = matchMedia("(max-width: 720px)");

function orientTabs() {
  employers.setAttribute(
    "aria-orientation",
    horizontal.matches ? "horizontal" : "vertical",
  );
}
orientTabs();
horizontal.addEventListener("change", orientTabs);

function selectRole(chosen) {
  for (const tab of tabs) {
    const active = tab === chosen;
    tab.setAttribute("aria-selected", active);
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectRole(tab));
  tab.addEventListener("keydown", (event) => {
    const forward = horizontal.matches ? "ArrowRight" : "ArrowDown";
    const back = horizontal.matches ? "ArrowLeft" : "ArrowUp";
    let target;
    if (event.key === forward) target = tabs[(index + 1) % tabs.length];
    else if (event.key === back)
      target = tabs[(index + tabs.length - 1) % tabs.length];
    else if (event.key === "Home") target = tabs[0];
    else if (event.key === "End") target = tabs.at(-1);
    else return;
    event.preventDefault();
    selectRole(target);
    target.focus();
  });
});

for (const group of document.querySelectorAll(".examples")) {
  const examples = group.querySelectorAll("button");
  for (const example of examples) {
    example.addEventListener("click", () => {
      for (const button of examples) {
        const selected = button === example;
        button.setAttribute("aria-pressed", selected);
        document.getElementById(button.getAttribute("aria-controls")).hidden =
          !selected;
      }
    });
  }
}

const demo = document.querySelector(".ducker-demo");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  demo.autoplay = false;
  demo.pause();
}

const preview = document.querySelector(".preview");
for (const trigger of document.querySelectorAll(".expand, .zoom")) {
  const project = trigger.closest("article");
  trigger.addEventListener("click", () => {
    // Move the live example so the selected chart, filter or card stays in sync.
    const slot = document.createElement("div");
    slot.style.height = project.offsetHeight + "px";
    const hasVideo = project.contains(demo);
    const wasPlaying = hasVideo && !demo.paused;
    project.replaceWith(slot);
    preview.append(project);
    preview.setAttribute(
      "aria-labelledby",
      project.getAttribute("aria-labelledby"),
    );
    preview.showModal();
    if (hasVideo) {
      demo.currentTime = 0;
      demo.play();
    }
    preview.onclose = () => {
      slot.replaceWith(project);
      if (hasVideo) {
        if (wasPlaying) demo.play();
        else demo.pause();
      }
      // Switching forecasts can hide the plot that opened the dialog.
      const target = trigger.closest("[hidden]")
        ? project.querySelector(".expand")
        : trigger;
      target.focus({ preventScroll: true });
    };
  });
}

const track = document.getElementById("publication-track");
const publications = Array.from(track.children);
const previous = document.getElementById("previous");
const next = document.getElementById("next");
const position = document.getElementById("publication-position");

function currentPublication() {
  const left = track.getBoundingClientRect().left;
  return publications.reduce((closest, card, index) => {
    const distance = Math.abs(card.getBoundingClientRect().left - left);
    const nearest = Math.abs(
      publications[closest].getBoundingClientRect().left - left,
    );
    return distance < nearest ? index : closest;
  }, 0);
}

function updateControls() {
  const current = currentPublication();
  previous.setAttribute("aria-disabled", String(current === 0));
  next.setAttribute(
    "aria-disabled",
    String(current === publications.length - 1),
  );
  const label = current + 1 + " / " + publications.length;
  if (position.textContent !== label) position.textContent = label;
}

function movePublication(direction) {
  const card = publications[currentPublication() + direction];
  if (card) track.scrollTo({ left: card.offsetLeft });
}

previous.addEventListener("click", () => movePublication(-1));
next.addEventListener("click", () => movePublication(1));
track.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  movePublication(event.key === "ArrowLeft" ? -1 : 1);
});
track.addEventListener("scroll", updateControls, { passive: true });
new ResizeObserver(updateControls).observe(track);
updateControls();
document.querySelector(".carousel-controls").hidden = false;
