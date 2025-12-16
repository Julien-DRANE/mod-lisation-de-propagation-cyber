const canvas = document.getElementById("graph");
const ctx = canvas.getContext("2d");

const sliderP = document.getElementById("p");
const sliderContacts = document.getElementById("contacts");

const pValue = document.getElementById("pValue");
const cValue = document.getElementById("cValue");

const steps = 6;
const margin = 60;

function computeData(p, contacts) {
  let total = 1;
  let received = 1;
  let data = [total];

  for (let i = 1; i <= steps; i++) {
    let shared = received * p;
    let newPeople = shared * contacts;
    total += newPeople;
    received = newPeople;
    data.push(total);
  }
  return data;
}

function drawAxes(maxY) {
  const width = canvas.width - 2 * margin;
  const height = canvas.height - 2 * margin;

  ctx.strokeStyle = "#000";
  ctx.lineWidth = 1;

  // Axes
  ctx.beginPath();
  ctx.moveTo(margin, margin);
  ctx.lineTo(margin, canvas.height - margin);
  ctx.lineTo(canvas.width - margin, canvas.height - margin);
  ctx.stroke();

  // Axe X : étapes
  ctx.textAlign = "center";
  for (let i = 0; i <= steps; i++) {
    const x = margin + (i / steps) * width;
    ctx.beginPath();
    ctx.moveTo(x, canvas.height - margin);
    ctx.lineTo(x, canvas.height - margin + 5);
    ctx.stroke();
    ctx.fillText(i, x, canvas.height - margin + 20);
  }

  // Axe Y : effectifs
  ctx.textAlign = "right";
  const ticks = 5;
  for (let i = 0; i <= ticks; i++) {
    const y = canvas.height - margin - (i / ticks) * height;
    const value = Math.round((i / ticks) * maxY);
    ctx.beginPath();
    ctx.moveTo(margin - 5, y);
    ctx.lineTo(margin, y);
    ctx.stroke();
    ctx.fillText(value, margin - 10, y + 4);
  }
}

function drawCurve(data) {
  const width = canvas.width - 2 * margin;
  const height = canvas.height - 2 * margin;
  const maxY = Math.max(...data) * 1.1;

  drawAxes(maxY);

  ctx.strokeStyle = "#007acc";
  ctx.lineWidth = 2;
  ctx.beginPath();

  data.forEach((value, index) => {
    const x = margin + (index / steps) * width;
    const y = canvas.height - margin - (value / maxY) * height;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Points
  ctx.fillStyle = "#007acc";
  data.forEach((value, index) => {
    const x = margin + (index / steps) * width;
    const y = canvas.height - margin - (value / maxY) * height;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

function update() {
  const p = parseFloat(sliderP.value);
  const contacts = parseInt(sliderContacts.value);

  pValue.textContent = p.toFixed(2);
  cValue.textContent = contacts;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const data = computeData(p, contacts);
  drawCurve(data);
}

sliderP.addEventListener("input", update);
sliderContacts.addEventListener("input", update);

// Initialisation
update();
