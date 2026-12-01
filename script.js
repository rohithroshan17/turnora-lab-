import * as THREE from "three";
import { flowers } from "./flower-data.js";

let activeFlower = flowers[0];
let renderer, scene, camera, flowerGroup;
const illustrativePHColors = ["#e85c6c", "#e87591", "#d889a8", "#7776c8", "#6e76c8", "#95b65a", "#c4bd4f"];

function createCard(flower) {
  const card = document.createElement("article");
  card.className = "botanical-card";
  card.dataset.id = flower.id;
  card.dataset.status = flower.status;
  card.dataset.search = `${flower.name} ${flower.latin} ${flower.pigments} ${flower.status}`.toLowerCase();
  card.innerHTML = `
    <a class="botanical-card-button" href="flowers/${flower.id}/index.html" aria-label="Open ${flower.name} flower page">
      <img src="${flower.image}" alt="${flower.name} botanical flower">
      <span class="botanical-status ${flower.status}">${flower.status === "tested" ? "Project-tested" : "Exploratory"}</span>
      <span class="card-copy"><b>${flower.name}</b><small>${flower.latin}</small></span>
    </a>`;
  return card;
}

function renderCards() {
  const grid = document.querySelector("#botanical-grid");
  grid.replaceChildren(...flowers.map(createCard));
  applyCardFilters();
}

function applyCardFilters() {
  const query = document.querySelector("#flower-search").value.trim().toLowerCase();
  const activeFilter = document.querySelector(".gallery-filters button.active")?.dataset.filter || "all";
  document.querySelectorAll(".botanical-card").forEach(card => {
    const matchesQuery = card.dataset.search.includes(query);
    const matchesFilter = activeFilter === "all" || card.dataset.status === activeFilter;
    card.hidden = !(matchesQuery && matchesFilter);
  });
}

function selectFlower(flower) {
  activeFlower = flower;
  document.querySelectorAll(".botanical-card").forEach(card => card.classList.toggle("active", card.dataset.id === flower.id));
  document.querySelector(".indicator-detail").style.setProperty("--flower-accent", flower.accent);
  document.querySelector(".indicator-detail").style.setProperty("--flower-soft", flower.soft);
  document.querySelector(".detail-copy .eyebrow").textContent = `Indicator ${String(flowers.indexOf(flower) + 1).padStart(2, "0")}`;
  document.querySelector(".detail-title h3").textContent = flower.name;
  document.querySelector(".score-pill").textContent = flower.status === "tested" ? `✦ ${flower.badge}` : "◦ Exploratory";
  document.querySelector(".score-pill").className = `score-pill ${flower.status}`;
  document.querySelector(".detail-summary").textContent = flower.characteristics;
  document.querySelector("#detail-latin").textContent = flower.latin;
  document.querySelector("#detail-pigments").textContent = flower.pigments;
  document.querySelector("#detail-characteristics").textContent = flower.characteristics;
  document.querySelector("#detail-extraction").textContent = flower.extraction;
  document.querySelector("#evidence-note").innerHTML = `<strong>Evidence status:</strong> ${flower.status === "tested" ? "Project-tested in the existing study record." : "Exploratory research only — suitability not established."}`;
  document.querySelector("#selected-name").textContent = flower.name;
  document.querySelector("#selected-mark").style.color = flower.accent;
  buildProceduralFlower(flower);
  updateSimulator();
}

function createComparisonRows() {
  const flowerRows = flowers.map(flower => `
    <tr>
      <td><strong>${flower.name}</strong></td><td>${flower.latin}</td>
      <td><span class="table-status ${flower.status}">${flower.status === "tested" ? "Project-tested" : "Exploratory"}</span></td>
      <td>${flower.pigments}</td><td>${flower.characteristics}</td>
    </tr>`).join("");
  document.querySelector("#flower-comparison").innerHTML = flowerRows;

  document.querySelector("#pigment-comparison").innerHTML = flowers.map(flower => `
    <tr><td><strong>${flower.name}</strong></td><td>${flower.pigments}</td><td>${flower.tissue}</td>
    <td>${flower.solvent}</td><td>${flower.status === "tested" ? "Data in existing project record" : "No pH testing recorded"}</td></tr>`).join("");

  document.querySelector("#ph-comparison").innerHTML = flowers.map(flower => `
    <tr><td><strong>${flower.name}</strong></td>${flower.response.map(value => `<td>${value}</td>`).join("")}<td>${flower.suitability}</td></tr>`).join("");
}

function initThree() {
  const host = document.querySelector("#model-canvas");
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(32, host.clientWidth / host.clientHeight, 0.1, 100);
  camera.position.set(0, 0.5, 6);
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  host.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xf7f1df, 0x254b3d, 2.2));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(3, 4, 5);
  scene.add(key);

  let dragging = false;
  let previousX = 0;
  let previousY = 0;
  renderer.domElement.addEventListener("pointerdown", event => {
    dragging = true;
    previousX = event.clientX;
    previousY = event.clientY;
    renderer.domElement.setPointerCapture(event.pointerId);
  });
  renderer.domElement.addEventListener("pointermove", event => {
    if (!dragging || !flowerGroup) return;
    flowerGroup.rotation.y += (event.clientX - previousX) * 0.012;
    flowerGroup.rotation.x += (event.clientY - previousY) * 0.008;
    previousX = event.clientX;
    previousY = event.clientY;
  });
  renderer.domElement.addEventListener("pointerup", event => {
    dragging = false;
    renderer.domElement.releasePointerCapture(event.pointerId);
  });
  renderer.domElement.addEventListener("wheel", event => {
    event.preventDefault();
    camera.position.z = Math.min(8, Math.max(3.5, camera.position.z + event.deltaY * 0.006));
  }, { passive: false });

  buildProceduralFlower(activeFlower);
  const animate = () => {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
  };
  animate();

  window.addEventListener("resize", () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
}

function buildProceduralFlower(flower) {
  if (flowerGroup) scene.remove(flowerGroup);
  flowerGroup = new THREE.Group();
  const petalMaterial = new THREE.MeshStandardMaterial({ color: flower.accent, roughness: 0.48, metalness: 0.02, side: THREE.DoubleSide });
  const centerMaterial = new THREE.MeshStandardMaterial({ color: "#e6c64f", roughness: 0.6 });

  const petalCount = flower.id === "jasmine" ? 5 : flower.id === "rose" ? 12 : 8;
  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2;
    const geometry = new THREE.SphereGeometry(0.66, 24, 16);
    geometry.scale(flower.id === "marigold" ? 0.7 : 0.48, 1.15, 0.18);
    const petal = new THREE.Mesh(geometry, petalMaterial);
    petal.position.set(Math.cos(angle) * 0.86, Math.sin(angle) * 0.86, 0);
    petal.rotation.z = angle - Math.PI / 2;
    flowerGroup.add(petal);
  }

  const center = new THREE.Mesh(new THREE.SphereGeometry(flower.id === "orchid" ? 0.38 : 0.28, 32, 20), centerMaterial);
  center.scale.z = 0.5;
  flowerGroup.add(center);

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.09, 2.2, 16),
    new THREE.MeshStandardMaterial({ color: "#315b42", roughness: 0.8 })
  );
  stem.position.y = -1.55;
  flowerGroup.add(stem);
  flowerGroup.rotation.x = -0.12;
  scene.add(flowerGroup);
}

function indexForPH(pH) {
  return Math.min(6, Math.max(0, Math.round((pH - 1) / 2)));
}

function getState(pH) {
  if (pH < 7) return { label: "acidic", detail: "More hydrogen ions present", copy: "Acidic conditions may alter pigment protonation; verified colour changes are shown only for project-tested entries.", tone: "acid" };
  if (pH === 7) return { label: "neutral", detail: "Balanced hydrogen and hydroxide ions", copy: "Neutral response is unverified for this flower unless it appears in a recorded test.", tone: "neutral" };
  return { label: "basic", detail: "More hydroxide ions present", copy: "Basic conditions may alter pigment structure; verified colour changes require measured test data.", tone: "base" };
}

function updateSimulator() {
  const pH = Number(document.querySelector("#ph-slider").value);
  const state = getState(pH);
  const sampleColor = activeFlower.status === "tested"
    ? activeFlower.phColors[indexForPH(pH)]
    : illustrativePHColors[indexForPH(pH)];
  document.querySelector("#ph-value").textContent = pH;
  const stateElement = document.querySelector("#ph-state");
  stateElement.textContent = state.label;
  stateElement.className = state.tone;
  document.querySelector("#ph-detail").textContent = state.detail;
  document.querySelector("#sample-glow").style.backgroundColor = sampleColor;
  document.querySelector("#sample-vial").style.background = `linear-gradient(180deg, #ffffff 0%, ${sampleColor} 20%, ${sampleColor} 100%)`;
  document.querySelector("#simulator-copy").textContent = activeFlower.status === "tested"
    ? `${state.copy} Recorded colour: ${activeFlower.responseLabels[state.label]}.`
    : "Illustrative pH colour only — this hue is not measured data for this flower. Its indicator response and suitability remain untested.";
  document.querySelector("#sample-name").textContent = activeFlower.name;
  document.querySelector("#sample-color").textContent = activeFlower.status === "tested"
    ? activeFlower.responseLabels[state.label]
    : "Illustrative only · not tested";
  document.querySelector("#selected-name").textContent = activeFlower.name;
  document.querySelector("#selected-mark").style.color = activeFlower.accent;
}

renderCards();
createComparisonRows();
initThree();
selectFlower(activeFlower);

document.querySelector("#flower-search").addEventListener("input", applyCardFilters);
document.querySelectorAll(".gallery-filters button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".gallery-filters button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  applyCardFilters();
}));
document.querySelector("#ph-slider").addEventListener("input", updateSimulator);

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
