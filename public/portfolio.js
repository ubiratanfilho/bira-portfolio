// Each figure is drawn at its displayed size and only repainted when it changes.
function figure(id, draw) {
  const canvas = document.getElementById(id);
  const context = canvas.getContext("2d");
  function paint() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    draw(context, width, height);
  }
  new ResizeObserver(paint).observe(canvas);
  paint();
}

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

figure("forecast-art", (ctx, w, h) => {
  const rng = seededRandom(47);
  ctx.strokeStyle = "#405782";
  ctx.lineWidth = 0.6;
  for (let y = h * 0.1; y < h; y += h * 0.17) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let x = w * 0.05; x < w; x += w * 0.14) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  const n = 145;
  const split = 96;
  const points = [];
  let noise = 0;
  for (let i = 0; i < n; i++) {
    noise = noise * 0.63 + (rng() - 0.5) * 0.13;
    const trend =
      0.67 -
      (i / n) * 0.32 +
      Math.sin(i / 10) * 0.075 +
      Math.cos(i / 20) * 0.084;
    points.push([(i * w) / (n - 1), (trend + (i <= split ? noise : 0)) * h]);
  }
  function trace(from, to) {
    ctx.beginPath();
    ctx.moveTo(...points[from]);
    for (let i = from + 1; i <= to; i++) ctx.lineTo(...points[i]);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(...points[split]);
  for (let i = split; i < n; i++)
    ctx.lineTo(points[i][0], points[i][1] - ((i - split) / n) * h * 0.6);
  for (let i = n - 1; i >= split; i--)
    ctx.lineTo(points[i][0], points[i][1] + ((i - split) / n) * h * 0.6);
  ctx.fillStyle = "#618eff60";
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = "#c4ddff";
  trace(0, split);
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = "#8bb6ff";
  trace(split, n - 1);
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(...points[split], 3.4, 0, Math.PI * 2);
  ctx.fillStyle = "#e8f4ff";
  ctx.fill();
});

figure("pod-art", (ctx, w, h) => {
  const ink = "#375cc2";
  ctx.strokeStyle = ink;
  for (let row = 0; row < 15; row++) {
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (let x = 0; x <= w + 1; x += 2) {
      const amp = h * (0.04 + 0.085 * Math.sin((Math.PI * x) / w) ** 2);
      const y =
        h * 0.69 + (row - 7) * 3 + amp * Math.sin((x / w) * 9 + row * 0.16);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
});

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
