// Clavo redesign – 3D scene: Blender-modelled golden nail + scattered notes that get "nailed" into order.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const canvas = document.getElementById('gl');
const S = window.CLAVO || { heroP: 0, storyP: 0, active: true };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const coarse = matchMedia('(pointer: coarse)').matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.3 : document.documentElement.clientWidth < 900 ? 1.5 : 1.75));
const cw = () => canvas.clientWidth || document.documentElement.clientWidth, ch = () => canvas.clientHeight || document.documentElement.clientHeight;
renderer.setSize(cw(), ch(), false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor(0x060504, 1);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x060504, 9, 22);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(35, cw() / ch(), 0.1, 100);
camera.position.set(0, 0, 11);

// lights
scene.add(new THREE.AmbientLight(0xffe2b8, 0.25));
const key = new THREE.DirectionalLight(0xffe0b0, 2.2); key.position.set(4, 5, 6); scene.add(key);
const rim = new THREE.PointLight(0xe0b878, 60, 20, 2); rim.position.set(-3, 2, -2); scene.add(rim);
const glowL = new THREE.PointLight(0xe6c48a, 0, 8, 2); scene.add(glowL);

// ---------- helpers
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeIn = t => t * t * t;
const softOut = t => 1 - Math.pow(1 - t, 3) + Math.sin(t * Math.PI) * 0.04; // eases in, tiny settle, no snap
const backOut = t => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const rnd = (a, b) => a + Math.random() * (b - a);
const isMobile = () => document.documentElement.clientWidth < 900;

// ---------- note textures
const NOTE_TYPES = [
  { label: 'WhatsApp', bar: '#25d366', paper: '#f3f1ec', lines: ['Kinderzimmer?', 'ca. 12 m²', 'wann geht’s?'] },
  { label: 'Excel', bar: '#1f7a46', paper: '#eef2ee', grid: true },
  { label: 'Notiz', bar: '#e9c64a', paper: '#f8eeb4', lines: ['Fr. Müller', 'zurückrufen!!', 'Di oder Mi'] },
  { label: 'E-Mail', bar: '#3b82f6', paper: '#eef2f8', lines: ['Betreff: Angebot', 'Treppenhaus', 'Hausverwaltung'] },
  { label: 'Word', bar: '#2b5797', paper: '#f2f2f2', lines: ['RECHNUNG', 'Pos. 1 ......', 'Summe ......'] },
  { label: 'Zettel', bar: '#b08a5a', paper: '#efe5d3', lines: ['Zaun lasieren', 'Gartenstr. 12', '???'] },
  { label: 'Anruf', bar: '#e25b3d', paper: '#f4ece8', lines: ['0151 …', 'Rückruf', 'vergessen?'] },
];
function noteTexture(t) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 320;
  const g = c.getContext('2d');
  g.fillStyle = t.paper; g.fillRect(0, 0, 256, 320);
  g.fillStyle = t.bar; g.fillRect(0, 0, 256, 46);
  g.fillStyle = '#fff'; g.font = '600 24px Geist, system-ui, sans-serif'; g.fillText(t.label, 18, 31);
  g.fillStyle = 'rgba(0,0,0,.72)'; g.font = '500 25px "Segoe Print", "Comic Sans MS", cursive';
  if (t.grid) {
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2;
    for (let x = 0; x < 256; x += 64) { g.beginPath(); g.moveTo(x, 46); g.lineTo(x, 320); g.stroke(); }
    for (let y = 46; y < 320; y += 34) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
    g.font = '500 18px ui-monospace, monospace';
    ['Kunde', 'Betrag', 'Müller', '312,-', 'Becker', '??', 'Schulz', '618,8'].forEach((s, i) => g.fillText(s, 8 + (i % 2) * 128, 72 + Math.floor(i / 2) * 34));
  } else {
    t.lines.forEach((s, i) => g.fillText(s, 20, 100 + i * 52));
    g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = 2;
    for (let y = 112; y < 320; y += 52) { g.beginPath(); g.moveTo(16, y); g.lineTo(240, y); g.stroke(); }
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}
const textures = NOTE_TYPES.map(noteTexture);

// ---------- board / order frame
const board = new THREE.Group();
scene.add(board);
const COLS = 7, ROWS = 5, CW = 0.62, CH = 0.8, GAP = 0.14;
const cardGeo = new THREE.PlaneGeometry(CW, CH);
const notes = [];
const N = COLS * ROWS;
for (let i = 0; i < N; i++) {
  const mat = new THREE.MeshStandardMaterial({ map: textures[i % textures.length], roughness: 0.65, metalness: 0, side: THREE.DoubleSide, transparent: true, emissive: 0xffffff, emissiveMap: textures[i % textures.length], emissiveIntensity: 0.22 });
  const m = new THREE.Mesh(cardGeo, mat);
  const col = i % COLS, row = Math.floor(i / COLS);
  const local = new THREE.Vector3((col - (COLS - 1) / 2) * (CW + GAP), ((ROWS - 1) / 2 - row) * (CH + GAP), 0.02 + Math.random() * 0.01);
  const r = 2.2 + Math.random() * 5.2, th = Math.random() * Math.PI * 2;
  m.userData = {
    chaos: new THREE.Vector3(Math.cos(th) * r * 1.25, rnd(-3.2, 3.2), rnd(-6.5, 1.5)),
    chaosRot: new THREE.Euler(rnd(-1.2, 1.2), rnd(-1.2, 1.2), rnd(-1, 1)),
    spin: new THREE.Vector3(rnd(-0.4, 0.4), rnd(-0.4, 0.4), rnd(-0.3, 0.3)),
    phase: Math.random() * 10, local, delay: (Math.abs(col - 3) + Math.abs(row - 2)) * 0.018,
  };
  scene.add(m); notes.push(m);
}
// gold frame + shockwave on the board
const frame = new THREE.Mesh(new THREE.PlaneGeometry(COLS * (CW + GAP) + 0.5, ROWS * (CH + GAP) + 0.5),
  new THREE.MeshStandardMaterial({ color: 0x15110c, roughness: 0.8, metalness: 0.2, transparent: true, opacity: 0 }));
frame.position.z = -0.03; board.add(frame);
const edge = new THREE.LineSegments(new THREE.EdgesGeometry(frame.geometry), new THREE.LineBasicMaterial({ color: 0xc9a45c, transparent: true, opacity: 0 }));
edge.position.z = -0.02; board.add(edge);
const wave = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.36, 96), new THREE.MeshBasicMaterial({ color: 0xe3cb96, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
wave.position.z = 0.06; board.add(wave);

// sparks
const SP = 140;
const spGeo = new THREE.BufferGeometry();
const spPos = new Float32Array(SP * 3), spVel = [];
for (let i = 0; i < SP; i++) spVel.push(new THREE.Vector3());
spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
const sparks = new THREE.Points(spGeo, new THREE.PointsMaterial({ color: 0xf0d9a0, size: 0.05, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
board.add(sparks);
let sparkT = -1;

// dust
const D = 700, dGeo = new THREE.BufferGeometry(), dPos = new Float32Array(D * 3);
for (let i = 0; i < D; i++) { dPos[i * 3] = rnd(-12, 12); dPos[i * 3 + 1] = rnd(-7, 7); dPos[i * 3 + 2] = rnd(-10, 4); }
dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({ color: 0xc9a45c, size: 0.025, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
scene.add(dust);

// ---------- the nail (exported from Blender)
const nail = new THREE.Group();
scene.add(nail);
const gold = new THREE.MeshPhysicalMaterial({ color: 0xb8914f, metalness: 1, roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.15, envMapIntensity: 1.4 });
new GLTFLoader().load('assets/nail.glb', g => {
  g.scene.traverse(o => { if (o.isMesh) { o.material = gold; } });
  g.scene.position.y = 0.2; // centre the nail around its middle
  nail.add(g.scene);
  canvas.style.opacity = 1;
});
canvas.style.opacity = 0;

// halo behind nail
const haloTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(214,180,110,.5)'); gr.addColorStop(0.4, 'rgba(190,150,80,.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c);
})();
const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.9 }));
halo.scale.set(9, 9, 1); scene.add(halo);

// ---------- poses
const tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpE = new THREE.Euler();
const nailQ_onBoard = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)); // +y -> +z (head toward viewer)
function layoutBoard() {
  if (isMobile()) { board.position.set(0, -2.75, -3); board.scale.setScalar(0.6); }
  else { board.position.set(-2.6, -0.35, 0); board.scale.setScalar(0.8); }
  board.rotation.set(-0.5, 0.42, 0.04);
  board.updateMatrixWorld(true);
}
layoutBoard();

// mouse
const mouse = new THREE.Vector2(), mouseS = new THREE.Vector2();
const noHover = matchMedia('(hover: none)').matches;
addEventListener('pointermove', e => { mouse.set(e.clientX / document.documentElement.clientWidth - 0.5, e.clientY / document.documentElement.clientHeight - 0.5); });

let lastW = cw(), lastH = ch();
addEventListener('resize', () => {
  // phones: the address bar showing/hiding only nudges the height – don't rebuild the scene for that
  if (cw() === lastW && Math.abs(ch() - lastH) < 160) return;
  lastW = cw(); lastH = ch();
  camera.aspect = cw() / ch(); camera.updateProjectionMatrix();
  renderer.setSize(cw(), ch(), false); layoutBoard();
});

let lastS = 0, shake = 0;
const clock = new THREE.Clock();
function frameLoop() {
  requestAnimationFrame(frameLoop);
  const active = S.active !== false;
  const vis = active ? 'visible' : 'hidden'; if (canvas.style.visibility !== vis) canvas.style.visibility = vis;
  if (!active) return;
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  const h = S.heroP || 0, s = S.storyP || 0;
  // touch screens have no cursor: let the scene breathe on its own instead
  if (noHover) mouse.set(Math.sin(t * 0.45) * 0.3, Math.cos(t * 0.37) * 0.18);
  mouseS.lerp(mouse, 0.05);

  // ----- nail pose
  const mob = isMobile();
  const heroPos = mob ? new THREE.Vector3(0.15, 2.05 + Math.sin(t * 0.8) * 0.08, 0) : new THREE.Vector3(3.3, 0.1 + Math.sin(t * 0.8) * 0.1, 0);
  const heroScale = mob ? 0.72 : 1.05;
  tmpE.set(0.15 + mouseS.y * 0.3, t * 0.35 + mouseS.x * 0.8 + h * 2.5, (mob ? -1.05 : -0.42) + h * 0.3); // phone: nail lies diagonally in the top band
  const heroQ = new THREE.Quaternion().setFromEuler(tmpE);

  // above-board pose and nailed pose (board local -> world)
  const a = sstep(0.12, 0.62, s);            // travel above the board (while the notes land)
  const drop = easeIn(sstep(0.695, 0.72, s)); // strike, after all notes are on the board
  const hLocal = THREE.MathUtils.lerp(4.4, 0.95, drop);
  const boardPos = board.localToWorld(tmpV.set(0, 0, hLocal)).clone();
  const boardQ = board.getWorldQuaternion(new THREE.Quaternion()).multiply(nailQ_onBoard);
  // small wind-up wobble before the strike
  const wob = Math.sin(t * 3) * 0.06 * (1 - drop) * a;
  boardQ.multiply(tmpQ.setFromEuler(tmpE.set(wob, 0, wob)));
  nail.position.lerpVectors(heroPos, boardPos, a);
  nail.quaternion.slerpQuaternions(heroQ, boardQ, sstep(0, 1, a));
  nail.scale.setScalar(THREE.MathUtils.lerp(heroScale, board.scale.x * 0.95, a));

  halo.position.copy(nail.position).add(tmpV.set(0, 0, -1.5));
  halo.material.opacity = 0.9 - a * 0.5;

  // ----- impact
  const IMPACT = 0.72;
  if (lastS < IMPACT && s >= IMPACT) {
    shake = 1; sparkT = 0;
    for (let i = 0; i < SP; i++) {
      spPos[i * 3] = 0; spPos[i * 3 + 1] = 0; spPos[i * 3 + 2] = 0.05;
      const ang = Math.random() * Math.PI * 2, sp = rnd(1.2, 4.2);
      spVel[i].set(Math.cos(ang) * sp, Math.sin(ang) * sp, rnd(1, 4));
    }
  }
  lastS = s;
  const sinceImpact = clamp((s - IMPACT) / 0.12);
  wave.material.opacity = s > IMPACT ? (1 - sinceImpact) * 0.9 : 0;
  wave.scale.setScalar(1 + sinceImpact * 14);
  glowL.position.copy(board.localToWorld(tmpV.set(0, 0, 0.6)));
  glowL.intensity = s > IMPACT ? 10 + (1 - sinceImpact) * 40 : 0;
  if (sparkT >= 0) {
    sparkT += dt;
    for (let i = 0; i < SP; i++) {
      spVel[i].z -= 6 * dt; spVel[i].multiplyScalar(0.985);
      spPos[i * 3] += spVel[i].x * dt; spPos[i * 3 + 1] += spVel[i].y * dt; spPos[i * 3 + 2] = Math.max(0.02, spPos[i * 3 + 2] + spVel[i].z * dt);
    }
    spGeo.attributes.position.needsUpdate = true;
    sparks.material.opacity = clamp(1 - sparkT / 1.4);
    if (sparkT > 1.5) sparkT = -1;
  }
  frame.material.opacity = sstep(0.3, 0.45, s) * 0.85;
  edge.material.opacity = sstep(0.33, 0.48, s) * 0.6;

  // ----- notes
  const boardWQ = board.getWorldQuaternion(new THREE.Quaternion());
  const swirl = sstep(0, 0.45, s);
  for (const m of notes) {
    const u = m.userData;
    // chaos position: drift + swirl closer as the story begins
    const cp = tmpV.copy(u.chaos);
    cp.x += Math.sin(t * 0.22 + u.phase) * 0.14; cp.y += Math.cos(t * 0.18 + u.phase) * 0.14 + h * 0.6; // gentle float, no tumbling
    if (mob) { cp.x *= 0.42; cp.y = cp.y * 1.35 - 0.9; } // portrait: keep the chaos on screen
    // swirl in the screen plane (around z) so nothing flies into the camera
    const ang = swirl * 0.22; // only a slight drift together, then straight to the board
    const x = cp.x * Math.cos(ang) - cp.y * Math.sin(ang), y = cp.x * Math.sin(ang) + cp.y * Math.cos(ang);
    cp.set(x * (1 - swirl * 0.2), y * (1 - swirl * 0.2), Math.min(cp.z + swirl * 1.2, 2.2));
    const chaosPos = cp.clone();
    const chaosQ = tmpQ.setFromEuler(tmpE.set(u.chaosRot.x + Math.sin(t * 0.3 + u.phase) * u.spin.x * 0.5, u.chaosRot.y + Math.sin(t * 0.25 + u.phase) * u.spin.y * 0.5, u.chaosRot.z + Math.sin(t * 0.2 + u.phase) * u.spin.z * 0.5)).clone();
    const k = reduce ? (s > 0.5 ? 1 : 0) : softOut(sstep(0.33 + u.delay * 1.4, 0.56 + u.delay * 1.4, s)) /* slower, gentle landing */;
    const kk = clamp(k, 0, 1.15);
    const orderPos = board.localToWorld(u.local.clone());
    m.position.lerpVectors(chaosPos, orderPos, kk);
    m.quaternion.slerpQuaternions(chaosQ, boardWQ, clamp(k));
    m.scale.setScalar(THREE.MathUtils.lerp(1, board.scale.x, clamp(k)));
    // calm, warm tint once ordered
    const c = clamp(k);
    m.material.color.setRGB(1 - c * 0.1, 1 - c * 0.17, 1 - c * 0.32);
    m.material.opacity = THREE.MathUtils.lerp(0.5 + swirl * 0.4, 0.95, c);
  }

  // ----- dust + camera
  dust.rotation.y = t * 0.012; dust.position.y = -h * 1.5 - s * 3;
  shake *= 0.9;
  camera.position.set(mouseS.x * 0.6 + (Math.random() - 0.5) * shake * 0.25, -mouseS.y * 0.4 - h * 0.6 + (Math.random() - 0.5) * shake * 0.25, 11 - swirl * 0.8 + sstep(0.6, 1, s) * 0.4);
  camera.lookAt(mob ? 0 : -0.3 * a, -h * 0.4 - (mob ? a * 0.6 : 0), 0);
  renderer.render(scene, camera);
}
frameLoop();
