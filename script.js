const RELATIONSHIP_START = new Date("2025-12-04T00:00:00");
const BREAKUP_DATE = new Date("2026-03-09T21:00:00");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const goLovePageBtn = document.getElementById("goLovePage");
const backToSadPageBtn = document.getElementById("backToSadPage");
const goFinalPageBtn = document.getElementById("goFinalPage");
const backToLovePageBtn = document.getElementById("backToLovePage");

const rainContainer = document.getElementById("rain");
const fogContainer = document.getElementById("fog");
const loveDropContainer = document.getElementById("loveDrop");

const cinematic = document.getElementById("cinematicTransition");
const cinematicText = document.querySelector(".cinematic-center-text");

let rainInterval = null;
let loveInterval = null;
let runningCounterInterval = null;
let fogCreated = false;

/* CONTADORES */
function getTimeParts(diffMs) {
  const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
  const dias = Math.floor(totalSeconds / 86400);
  const horas = Math.floor((totalSeconds % 86400) / 3600);
  const minutos = Math.floor((totalSeconds % 3600) / 60);
  const segundos = totalSeconds % 60;
  return { dias, horas, minutos, segundos };
}

function fillCounter(ids, values) {
  document.getElementById(ids[0]).textContent = values.dias;
  document.getElementById(ids[1]).textContent = values.horas;
  document.getElementById(ids[2]).textContent = values.minutos;
  document.getElementById(ids[3]).textContent = values.segundos;
}

function setStoppedCounter() {
  const diff = BREAKUP_DATE - RELATIONSHIP_START;
  fillCounter(["dias", "horas", "minutos", "segundos"], getTimeParts(diff));
}

function updateRunningCounter() {
  const now = new Date();
  const diff = now - RELATIONSHIP_START;
  fillCounter(["dias2", "horas2", "minutos2", "segundos2"], getTimeParts(diff));
}

function startRunningCounter() {
  stopRunningCounter();
  updateRunningCounter();
  runningCounterInterval = setInterval(updateRunningCounter, 1000);
}

function stopRunningCounter() {
  if (runningCounterInterval) {
    clearInterval(runningCounterInterval);
    runningCounterInterval = null;
  }
}

/* CHUVA */
function createRainDrop() {
  const drop = document.createElement("div");
  drop.className = "raindrop";
  drop.style.left = `${Math.random() * 100}vw`;
  drop.style.animationDuration = `${(Math.random() * 0.9 + 0.9).toFixed(2)}s`;
  drop.style.opacity = `${(Math.random() * 0.35 + 0.18).toFixed(2)}`;
  rainContainer.appendChild(drop);

  setTimeout(() => drop.remove(), 2300);
}

function startRain() {
  stopRain();
  rainContainer.style.display = "block";
  rainInterval = setInterval(createRainDrop, 90);
}

function stopRain() {
  if (rainInterval) {
    clearInterval(rainInterval);
    rainInterval = null;
  }
  rainContainer.innerHTML = "";
  rainContainer.style.display = "none";
}

/* NEBLINA */
function createFog() {
  if (fogCreated) return;

  fogContainer.innerHTML = "";

  for (let i = 0; i < 4; i++) {
    const fog = document.createElement("div");
    fog.className = "fog-layer";
    fog.style.top = `${12 + i * 20}%`;
    fog.style.animationDuration = `${18 + i * 6}s`;
    fog.style.animationDelay = `${i * 1.5}s`;
    fog.style.opacity = `${0.16 + i * 0.05}`;
    fogContainer.appendChild(fog);
  }

  fogCreated = true;
}

function startFog() {
  createFog();
  fogContainer.style.display = "block";
}

function stopFog() {
  fogContainer.style.display = "none";
}

/* T ❤ N */
function createLoveFall() {
  const item = document.createElement("div");
  item.className = "love-fall";
  item.textContent = "T ❤ N";
  item.style.left = `${Math.random() * 100}vw`;
  item.style.fontSize = `${Math.floor(Math.random() * 12 + 15)}px`;
  item.style.animationDuration = `${(Math.random() * 3 + 4).toFixed(2)}s`;
  item.style.opacity = `${(Math.random() * 0.4 + 0.5).toFixed(2)}`;
  loveDropContainer.appendChild(item);

  setTimeout(() => item.remove(), 8000);
}

function startLoveFall() {
  stopLoveFall();
  loveDropContainer.style.display = "block";
  loveInterval = setInterval(createLoveFall, 220);
}

function stopLoveFall() {
  if (loveInterval) {
    clearInterval(loveInterval);
    loveInterval = null;
  }
  loveDropContainer.innerHTML = "";
  loveDropContainer.style.display = "none";
}

/* TRANSIÇÃO */
function runCinematicTransition(text, callback) {
  cinematicText.textContent = text;
  cinematic.classList.add("active");

  setTimeout(() => {
    callback();

    setTimeout(() => {
      cinematic.classList.remove("active");
    }, 250);
  }, 950);
}

/* PÁGINAS */
function hideAllPages() {
  [page1, page2, page3].forEach((page) => {
    page.classList.remove("active-page");
    page.style.display = "none";
  });
}

function showSadPage() {
  hideAllPages();
  page1.style.display = "flex";
  page1.classList.add("active-page");

  stopLoveFall();
  stopRunningCounter();
  startRain();
  startFog();

  window.scrollTo({ top: 0, behavior: "instant" });
}

function showLovePage() {
  hideAllPages();
  page2.style.display = "flex";
  page2.classList.add("active-page");

  stopRain();
  stopFog();
  startLoveFall();
  startRunningCounter();

  window.scrollTo({ top: 0, behavior: "instant" });
}

function showFinalPage() {
  hideAllPages();
  page3.style.display = "flex";
  page3.classList.add("active-page");

  stopRain();
  stopFog();
  startLoveFall();
  stopRunningCounter();

  window.scrollTo({ top: 0, behavior: "instant" });
}

/* EVENTOS */
goLovePageBtn.addEventListener("click", () => {
  runCinematicTransition("o amor nunca parou...", showLovePage);
});

backToSadPageBtn.addEventListener("click", () => {
  runCinematicTransition("a saudade ainda fala...", showSadPage);
});

goFinalPageBtn.addEventListener("click", () => {
  runCinematicTransition("e a verdade é você...", showFinalPage);
});

backToLovePageBtn.addEventListener("click", () => {
  runCinematicTransition("meu coração ainda escolhe você...", showLovePage);
});

/* INÍCIO */
setStoppedCounter();
showSadPage();