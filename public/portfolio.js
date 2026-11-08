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
  return paint;
}

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// A pen-and-ink study of two neurons, with tapering, branching dendrites.
function drawNeurons(ctx, width, height) {
  ctx.save();
  ctx.scale(width / 600, height / 510);
  const random = seededRandom(138);
  const tau = Math.PI * 2;
  ctx.lineCap = "round";
  function branch(x, y, angle, length, thickness, depth) {
    const turn = (random() - 0.5) * 0.75;
    const midX = x + Math.cos(angle) * length * 0.54;
    const midY = y + Math.sin(angle) * length * 0.54;
    const next = angle + turn;
    const endX = midX + Math.cos(next) * length * 0.52;
    const endY = midY + Math.sin(next) * length * 0.52;
    const normalX = -Math.sin(angle) * thickness;
    const normalY = Math.cos(angle) * thickness;
    const tipX = -Math.sin(next) * thickness * 0.43;
    const tipY = Math.cos(next) * thickness * 0.43;
    ctx.beginPath();
    ctx.moveTo(x + normalX, y + normalY);
    ctx.quadraticCurveTo(
      midX + normalX * 0.5,
      midY + normalY * 0.5,
      endX + tipX,
      endY + tipY,
    );
    ctx.lineTo(endX - tipX, endY - tipY);
    ctx.quadraticCurveTo(
      midX - normalX * 0.5,
      midY - normalY * 0.5,
      x - normalX,
      y - normalY,
    );
    ctx.fill();
    if (depth === 0) {
      if (random() > 0.72) {
        ctx.beginPath();
        ctx.arc(endX, endY, 0.7 + random() * 0.9, 0, tau);
        ctx.fill();
      }
      return;
    }
    const spread = 0.23 + random() * 0.53;
    branch(
      endX,
      endY,
      next - spread,
      length * (0.57 + random() * 0.2),
      thickness * 0.56,
      depth - 1,
    );
    branch(
      endX,
      endY,
      next + spread,
      length * (0.6 + random() * 0.2),
      thickness * 0.58,
      depth - 1,
    );
  }
  function neuron(x, y, size, rotation, ink) {
    ctx.fillStyle = ink;
    const arms = 8;
    const roots = Array.from({ length: arms }, (_, i) => {
      const a = rotation + (tau * i) / arms + (random() - 0.5) * 0.3;
      const r = size * (0.8 + random() * 0.6);
      return { a, x: x + Math.cos(a) * r, y: y + Math.sin(a) * r };
    });
    ctx.beginPath();
    ctx.moveTo(roots[0].x, roots[0].y);
    for (let i = 0; i < arms; i++) {
      const root = roots[i];
      const end = roots[(i + 1) % arms];
      ctx.bezierCurveTo(
        x + (root.x - x) * 0.42,
        y + (root.y - y) * 0.42,
        x + (end.x - x) * 0.42,
        y + (end.y - y) * 0.42,
        end.x,
        end.y,
      );
    }
    ctx.fill();
    for (const root of roots) {
      branch(
        root.x,
        root.y,
        root.a,
        size * (1.05 + random() * 0.95),
        size * 0.115,
        5,
      );
    }
    // The small, uninked nucleus keeps the cell body readable at phone sizes.
    ctx.fillStyle = "#dbe9ff";
    ctx.beginPath();
    ctx.ellipse(x, y, size * 0.19, size * 0.15, rotation, 0, tau);
    ctx.fill();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(x + 1, y - 1, size * 0.075, 0, tau);
    ctx.fill();
  }
  neuron(84, 340, 23, -0.4, "#5376bc");
  neuron(508, 189, 26, 0.38, "#315caa");
  ctx.strokeStyle = "#7997cd";
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(505, 62);
  ctx.lineTo(480, 62);
  ctx.lineTo(461, 93);
  ctx.stroke();
  ctx.fillStyle = "#445f8e";
  ctx.font = "italic 15px Georgia, serif";
  ctx.fillText("dendrites", 510, 66);
  ctx.restore();
}
figure("field-art", drawNeurons);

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

const activations = {
  tanh: {
    value: Math.tanh,
    derivative: (z) => 1 - Math.tanh(z) ** 2,
    domainY: [-1.35, 1.35],
    note: "As tanh approaches −1 or 1, its slope approaches zero and less gradient passes backward.",
  },
  relu: {
    value: (z) => Math.max(0, z),
    derivative: (z) => (z === 0 ? null : Number(z > 0)),
    domainY: [-0.55, 4.4],
    note: "ReLU passes positive inputs through with slope 1. Negative inputs produce zero output and zero slope.",
  },
  sigmoid: {
    value: (z) => 1 / (1 + Math.exp(-z)),
    derivative: (z) => {
      const a = activations.sigmoid.value(z);
      return a * (1 - a);
    },
    domainY: [-0.2, 1.2],
    note: "Sigmoid has its steepest slope, 0.25, at zero. Farther from zero it saturates and the gradient shrinks.",
  },
};
const input = document.getElementById("input-z");
const radios = Array.from(document.querySelectorAll('input[name="fn"]'));

function currentActivation() {
  return activations[radios.find((radio) => radio.checked).value];
}

const plot = figure("activation-plot", (ctx, w, h) => {
  const fn = currentActivation();
  const z = input.valueAsNumber;
  const value = fn.value(z);
  const slope = fn.derivative(z);
  const [low, high] = fn.domainY;
  const left = 25,
    right = w - 15,
    top = 12,
    bottom = h - 23;
  const px = (x) => left + ((x + 4) / 8) * (right - left);
  const py = (y) => bottom - ((y - low) / (high - low)) * (bottom - top);
  function line(x1, y1, x2, y2, color) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.lineWidth = 1;
  ctx.font = '10px "IBM Plex Mono", monospace';
  ctx.fillStyle = "#afbdd8";
  ctx.textAlign = "center";
  for (const x of [-4, -2, 0, 2, 4]) {
    line(px(x), top, px(x), bottom, x === 0 ? "#7184a4" : "#344562");
    ctx.fillText(String(x), px(x), h - 7);
  }
  ctx.textAlign = "right";
  for (let y = Math.ceil(low); y <= high; y++) {
    line(left, py(y), right, py(y), y === 0 ? "#7184a4" : "#344562");
    ctx.fillText(String(y), left - 7, py(y) + 3);
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(left - 5, top - 5, right - left + 10, bottom - top + 10);
  ctx.clip();
  ctx.lineWidth = 2.8;
  ctx.strokeStyle = "#a7c7ff";
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const x = -4 + i / 30;
    if (i === 0) ctx.moveTo(px(x), py(fn.value(x)));
    else ctx.lineTo(px(x), py(fn.value(x)));
  }
  ctx.stroke();
  if (slope !== null) {
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    line(
      px(z - 1.4),
      py(value - 1.4 * slope),
      px(z + 1.4),
      py(value + 1.4 * slope),
      "#ffc687",
    );
    ctx.setLineDash([]);
  }
  ctx.beginPath();
  ctx.arc(px(z), py(value), 5, 0, Math.PI * 2);
  ctx.fillStyle = "#ffd296";
  ctx.fill();
  ctx.strokeStyle = "#172643";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
});
function updateLab() {
  const fn = currentActivation();
  const z = input.valueAsNumber;
  const slope = fn.derivative(z);
  const name = radios
    .find((radio) => radio.checked)
    .parentElement.textContent.trim();
  document.getElementById("z-value").textContent = z.toFixed(2);
  document.getElementById("activation-value").textContent = fn
    .value(z)
    .toFixed(3);
  document.getElementById("slope-value").textContent =
    slope === null ? "Undefined" : slope.toFixed(3);
  document.getElementById("lab-note").textContent =
    slope === null
      ? "At zero, ReLU has a corner. The left and right slopes differ, so there is no unique derivative."
      : fn.note;
  const slopeText = slope === null ? "undefined" : slope.toFixed(3);
  document
    .getElementById("activation-plot")
    .setAttribute(
      "aria-label",
      name +
        " at input " +
        z.toFixed(2) +
        ", output " +
        fn.value(z).toFixed(3) +
        ", local slope " +
        slopeText,
    );
  plot();
}
input.addEventListener("input", updateLab);
for (const radio of radios) radio.addEventListener("change", updateLab);
updateLab();

const plate = document.querySelector(".plate");
const sketch = document.getElementById("neural-sketch");
const sketchButton = plate.querySelector(".sketch-button");
sketchButton.hidden = false;
sketchButton.addEventListener("click", () => {
  const showSketch = sketch.hidden;
  sketch.hidden = !showSketch;
  plate.classList.toggle("show-sketch", showSketch);
  plate.querySelector(".print").inert = showSketch;
  sketchButton.setAttribute("aria-expanded", String(showSketch));
  document.getElementById("sketch-label").textContent = showSketch
    ? "Show photograph"
    : "Neural sketch";
});
