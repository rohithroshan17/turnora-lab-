import * as THREE from "three";
import { flowers } from "./flower-data.js";

const flowerId = document.body.dataset.flower;
const flower = flowers.find(item => item.id === flowerId);

if (!flower) {
  throw new Error(`Unknown flower page: ${flowerId || "(missing id)"}`);
}

const flowerIndex = flowers.indexOf(flower);
const previous = flowers[(flowerIndex + flowers.length - 1) % flowers.length];
const next = flowers[(flowerIndex + 1) % flowers.length];
const statusLabel = flower.status === "tested" ? "Project-tested" : "Exploratory research";
const evidence = flower.status === "tested"
  ? "The current project includes qualitative acidic, neutral and basic observations for this flower. No replicate-level or exact pH measurement log is included here."
  : "This flower is included as a research candidate only. No pH response, effectiveness or indicator suitability has been established.";
const phRows = flower.status === "tested"
  ? [
      ["Acidic", flower.responseLabels.acidic],
      ["Neutral", flower.responseLabels.neutral],
      ["Basic", flower.responseLabels.basic]
    ].map(([condition, observation]) => `<tr><td>${condition}</td><td>${observation}</td><td>Qualitative project summary</td><td>Exact pH / replicates not supplied</td></tr>`).join("")
  : ["Acidic", "Neutral", "Basic"].map(condition => `<tr><td>${condition}</td><td>Not recorded</td><td>Not tested</td><td>Not recorded</td></tr>`).join("");

document.title = `${flower.name} | Floral pH Lab`;
document.querySelector("#flower-page").innerHTML = `
  <section class="flower-page-hero" style="--page-accent:${flower.accent};--page-soft:${flower.soft}">
    <div class="flower-page-copy">
      <a class="back-link" href="../../index.html#indicators">← Back to botanical gallery</a>
      <p class="eyebrow">${String(flowerIndex + 1).padStart(2, "0")} / botanical profile</p>
      <h1>${flower.name}<br><em>${flower.latin}</em></h1>
      <span class="page-status ${flower.status}">${statusLabel}</span>
      <p>${flower.characteristics}</p>
      <a class="button primary" href="#flower-record">Explore its study record ↓</a>
    </div>
    <figure class="flower-photo">
      <img src="../../${flower.image}" alt="${flower.name} flower">
      <figcaption>${flower.name} · supplied botanical photograph</figcaption>
    </figure>
  </section>

  <section class="flower-page-section" id="flower-record">
    <div class="flower-page-heading"><p class="eyebrow">Specimen and pigments</p><h2>A closer look<br><em>at this flower.</em></h2></div>
    <div class="flower-page-grid">
      <div class="flower-page-table-wrap">
        <h3>Specimen profile</h3>
        <table class="flower-page-table">
          <tbody>
            <tr><th>Common name</th><td>${flower.name}</td></tr>
            <tr><th>Scientific name</th><td><i>${flower.latin}</i></td></tr>
            <tr><th>Flower tissue considered</th><td>${flower.tissue}</td></tr>
            <tr><th>Pigment groups</th><td>${flower.pigments}</td></tr>
            <tr><th>Visible characteristics</th><td>${flower.characteristics}</td></tr>
            <tr><th>Study status</th><td>${statusLabel}</td></tr>
            <tr><th>Suitability</th><td>${flower.status === "tested" ? flower.suitability : "Not rated — no pH testing recorded"}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="flower-model-panel" style="--page-soft:${flower.soft}">
        <div class="flower-model-canvas" id="flower-model" aria-label="Interactive 3D model of ${flower.name}"></div>
        <span class="anatomy-tag anatomy-petal">${flower.tissue}</span>
        <span class="anatomy-tag anatomy-center">Flower center</span>
        <div class="model-controls"><span>Drag to rotate</span><span>Scroll or pinch to zoom</span></div>
      </div>
    </div>
  </section>

  <section class="flower-page-section alternate">
    <div class="flower-page-heading"><p class="eyebrow">Preparation notes</p><h2>From flower<br><em>to extract.</em></h2></div>
    <div class="flower-page-table-wrap">
      <h3>${flower.name} extraction record</h3>
      <table class="flower-page-table">
        <thead><tr><th>Protocol field</th><th>Current record</th><th>Next data to capture</th></tr></thead>
        <tbody>
          <tr><th>Plant material</th><td>${flower.tissue}</td><td>Fresh/dried state, source and exact mass</td></tr>
          <tr><th>Solvent</th><td>${flower.solvent}</td><td>Solvent composition and volume</td></tr>
          <tr><th>Extraction steps</th><td>${flower.extraction}</td><td>Time, temperature, filtration and storage</td></tr>
          <tr><th>Replicates</th><td>${flower.status === "tested" ? "Not specified in the supplied project summary" : "Not recorded"}</td><td>Record replicate count and sample IDs</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="flower-page-section">
    <div class="flower-page-heading"><p class="eyebrow">pH response record</p><h2>Observations,<br><em>not assumptions.</em></h2></div>
    <p class="evidence-banner ${flower.status}"><strong>${statusLabel}:</strong> ${evidence}</p>
    <div class="flower-page-table-wrap">
      <h3>${flower.name} qualitative pH table</h3>
      <table class="flower-page-table ph-observation-table">
        <thead><tr><th>Condition</th><th>Observed colour</th><th>Evidence</th><th>Measurement detail</th></tr></thead>
        <tbody>${phRows}</tbody>
      </table>
    </div>
    <p class="data-note">No numerical pH readings, replicate counts or instrumental measurements are inferred. Add measurements only after carrying out and recording the experiment.</p>
  </section>

  <nav class="flower-page-pagination" aria-label="Other flower pages">
    <a href="../${previous.id}/index.html">← ${previous.name}</a>
    <a href="../../index.html#indicators">All eight flowers</a>
    <a href="../${next.id}/index.html">${next.name} →</a>
  </nav>`;

function initModel() {
  const host = document.querySelector("#flower-model");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, host.clientWidth / host.clientHeight, 0.1, 100);
  camera.position.set(0, 0.4, 6);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  host.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xf7f1df, 0x254b3d, 2.2));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(3, 4, 5);
  scene.add(keyLight);

  const model = new THREE.Group();
  const petals = flower.id === "jasmine" ? 5 : flower.id === "rose" ? 12 : flower.id === "tulip" ? 6 : 8;
  const petalMaterial = new THREE.MeshStandardMaterial({ color: flower.accent, roughness: 0.48, side: THREE.DoubleSide });
  for (let index = 0; index < petals; index++) {
    const angle = index / petals * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.66, 24, 16), petalMaterial);
    petal.scale.set(0.48, flower.id === "marigold" ? 0.8 : 1.15, 0.18);
    petal.position.set(Math.cos(angle) * 0.86, Math.sin(angle) * 0.86, 0);
    petal.rotation.z = angle - Math.PI / 2;
    model.add(petal);
  }
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 24, 16),
    new THREE.MeshStandardMaterial({ color: "#e6c64f", roughness: 0.6 })
  );
  center.scale.z = 0.5;
  model.add(center);
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.09, 2.2, 16),
    new THREE.MeshStandardMaterial({ color: "#315b42", roughness: 0.8 })
  );
  stem.position.y = -1.55;
  model.add(stem);
  scene.add(model);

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
    if (!dragging) return;
    model.rotation.y += (event.clientX - previousX) * 0.012;
    model.rotation.x += (event.clientY - previousY) * 0.008;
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

  const animate = () => {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
  };
  animate();
  window.addEventListener("resize", () => {
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight);
  });
}

initModel();
