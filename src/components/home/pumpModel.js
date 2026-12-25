import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const tau = Math.PI * 2;

// Long softboxes reflected in the curved steel. Keep the studio local so the
// model needs neither a separate HDR download nor a continuous render loop.
function studio() {
  const w = 512, h = 256;
  const pixels = new Uint16Array(w * h * 4);
  const panels = [
    [.02, .063, 1.9], [.18, .012, 2.6], [.28, .054, .8],
    [.43, .052, 2.45], [.59, .018, 1.8], [.72, .028, .95], [.87, .042, 2.2],
  ];
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      let light = .024 + .145 * v;
      for (const [center, width, power] of panels) {
        const distance = Math.abs(u - center);
        light += power * Math.exp(-Math.pow(Math.min(distance, 1 - distance) / width, 4));
      }
      light *= .1 + .9 * Math.sin(Math.PI * v);
      light *= .78 + .22 * Math.cos(u * 13 + v * 12);
      light += 1.15 * Math.pow(v, 9);
      const i = (y * w + x) * 4;
      pixels[i] = THREE.DataUtils.toHalfFloat(light * .975);
      pixels[i + 1] = THREE.DataUtils.toHalfFloat(light * .984);
      pixels[i + 2] = THREE.DataUtils.toHalfFloat(light * 1.01);
      pixels[i + 3] = THREE.DataUtils.toHalfFloat(1);
    }
  }
  const map = new THREE.DataTexture(pixels, w, h, THREE.RGBAFormat, THREE.HalfFloatType);
  map.mapping = THREE.EquirectangularReflectionMapping;
  map.needsUpdate = true;
  return map;
}

function intakeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 1024, 384);
  for (let row = 0; row < 14; row++) {
    for (let col = 0; col <= 40; col++) {
      const x = (col + (row % 2) / 2) * 25.6;
      const y = 16 + 27 * row;
      ctx.fillStyle = "#888888";
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, tau);
      ctx.fill();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y - .9, 7.8, 0, tau);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

// Build each moving part in its own coordinate system. Batch the repeated
// fasteners, threads and vanes per finish before animating the assembly.
function buildPump(logo) {
  const pump = new THREE.Group();
  function group(parent = pump) {
    const g = new THREE.Group();
    parent.add(g);
    return g;
  }
  function material(color, roughness, metalness = .9) {
    return new THREE.MeshStandardMaterial({ color, roughness, metalness, side: THREE.DoubleSide });
  }
  const steel = material(0xe3e1dd, .285, .96);
  const polished = material(0xf5f2eb, .175, .98);
  const satin = material(0x9e9e99, .39);
  const shadow = material(0x0f1419, .51, .14);
  const casting = material(0xcfcdc8, .42, .83);
  const thread = material(0x757573, .28);
  const blue = material(0x1169ca, .265, .51);
  const edge = material(0x61c6fc, .2, .67);
  const screen = steel.clone();
  // Fine, irregular brushing with slightly darker edges at the rolled seams.
  const width = 256, height = 512;
  const grain = new Uint8Array(width * height * 4);
  let seed = 25;
  function noise() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296 - .5;
  }
  for (let y = 0; y < height; y++) {
    const band = 216 + noise() * 18;
    for (let x = 0; x < width; x++) {
      const contact = Math.min(y, height - y - 1);
      const value = (band + noise() * 27) * (1 - .55 * Math.exp(-contact / 14));
      grain.set([value, value, value, 255], (y * width + x) * 4);
    }
  }
  steel.map = new THREE.DataTexture(grain, width, height);
  steel.map.magFilter = THREE.LinearFilter;
  steel.map.minFilter = THREE.LinearMipmapLinearFilter;
  steel.map.generateMipmaps = true;
  steel.map.needsUpdate = true;
  screen.map = intakeTexture();
  screen.alphaTest = .48;

  function add(parent, geo, finish, y = 0, x = 0, z = 0) {
    const mesh = new THREE.Mesh(geo, finish);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function turn(parent, finish, profile, y = 0, sides = 80) {
    const points = profile.map(([r, h]) => new THREE.Vector2(r, h));
    return add(parent, new THREE.LatheGeometry(points, sides), finish, y);
  }
  function ring(parent, finish, y, radius, length, hole = .2, sides = 80) {
    const h = length / 2, b = Math.min(.026, h * .4, (radius - hole) * .3);
    return turn(parent, finish, [
      [hole,-h], [radius-b,-h], [radius,-h+b], [radius,h-b],
      [radius-b,h], [hole+b,h], [hole,h-b], [hole,-h],
    ], y, sides);
  }
  function bolts(parent, y, radius) {
    for (let i = 0; i < 4; i++) {
      const angle = i * tau / 4;
      const x = radius * Math.sin(angle), z = radius * Math.cos(angle);
      add(parent, new THREE.CylinderGeometry(.114, .114, .035, 24), satin, y, x, z);
      add(parent, new THREE.CylinderGeometry(.09, .09, .108, 6), polished, y + .065, x, z);
      add(parent, new THREE.CylinderGeometry(.045, .045, .012, 6), shadow, y + .118, x, z);
    }
  }
  function batch(parent) {
    const parts = new Map();
    for (const child of parent.children) {
      child.updateMatrix();
      const geometry = child.geometry.index ? child.geometry.toNonIndexed() : child.geometry;
      geometry.applyMatrix4(child.matrix);
      if (!parts.has(child.material)) parts.set(child.material, []);
      parts.get(child.material).push(geometry);
      child.geometry.dispose();
    }
    parent.clear();
    for (const [finish, geometries] of parts) {
      add(parent, mergeGeometries(geometries), finish);
      geometries.forEach(g => g.dispose());
    }
  }

  function radialBolt(parent, angle, y, radius) {
    const fitting = (geo, finish, height) => {
      const r = radius + height;
      const mesh = add(parent, geo, finish, y, r * Math.sin(angle), r * Math.cos(angle));
      mesh.rotation.set(Math.PI / 2, angle, 0, "YXZ");
    };
    fitting(new THREE.CylinderGeometry(.092, .1, .018, 24), shadow, 0);
    fitting(new THREE.CylinderGeometry(.074, .09, .028, 24), polished, .02);
    fitting(new THREE.CylinderGeometry(.04, .04, .003, 6), shadow, .035);
  }
  const inlet = group();
  ring(inlet, casting, -6.05, .95, .33, .44);
  ring(inlet, polished, -6.19, .957, .052, .45);
  ring(inlet, polished, -5.9, .966, .085);
  ring(inlet, shadow, -4.91, .85, 2.04);
  add(inlet, new THREE.CylinderGeometry(.935, .935, 2.01, 96, 1, true), screen, -4.89);
  ring(inlet, polished, -3.91, .973, .11);
  ring(inlet, steel, -3.72, 1.024, .29);
  ring(inlet, shadow, -3.59, 1.012, .052);
  ring(inlet, polished, -3.52, 1, .07);
  bolts(inlet, -3.52, .75);
  for (let i = 0; i < 6; i++) {
    radialBolt(inlet, .14 + i * tau / 6, -6.038, .948);
  }
  batch(inlet);

  const outlet = group();
  ring(outlet, shadow, 3.52, .97, .09, .53);
  ring(outlet, polished, 3.6, 1.03, .14, .53);
  ring(outlet, casting, 3.81, 1.05, .32, .53);
  bolts(outlet, 3.98, .907);
  turn(outlet, casting, [[.55,3.94],[.86,3.94],[.82,4.03],[.74,4.12],[.71,4.28],[.71,4.75],[.55,4.75],[.55,3.94]]);
  ring(outlet, steel, 4.52, .725, .28, .54);
  ring(outlet, polished, 4.69, .746, .064, .54);
  const flats = ring(outlet, casting, 5, .804, .62, .575, 8);
  flats.geometry.computeVertexNormals();
  ring(outlet, polished, 5.33, .735, .1, .55);
  ring(outlet, shadow, 4.48, .598, 1.74, .54);
  // Recessed bore and graded thread crests give the opening actual depth.
  ring(outlet, shadow, 4.4, .55, .1, .001);
  for (let i = 0; i < 14; i++) {
    turn(outlet, i < 3 ? satin : thread, [[.55,.024],[.512,.004],[.512,-.004],[.55,-.024]], 5.31 - i * .063, 64);
  }
  for (let i = 0; i < 4; i++) {
    const a = i * tau / 4 + Math.PI / 4;
    const lug = add(outlet, new RoundedBoxGeometry(.145, .38, .28, 3, .035), casting, 4.11, Math.sin(a)*.825, Math.cos(a)*.825);
    lug.rotation.set(-.38, a, 0, "YXZ");
  }
  batch(outlet);

  const shaft = add(pump, new THREE.CylinderGeometry(.165,.165,1,40), polished);
  const rails = group();
  const railFinish = polished;
  for (let i = 0; i < 4; i++) {
    const a = i * tau / 4 + Math.PI / 4;
    const strap = add(rails, new RoundedBoxGeometry(.177, 7.62, .064, 3, .022), railFinish, 0, Math.sin(a)*1.006, Math.cos(a)*1.006);
    strap.rotation.y = a;
    for (const y of [-3.7,3.72]) radialBolt(rails, a, y, 1.045);
  }
  batch(rails);
  for (const child of rails.children) {
    child.material = child.material.clone();
    child.material.transparent = true;
  }

  const bowl = group();
  // Separate the straight wall from its rolled ends for clean cylinder normals.
  add(bowl, new THREE.CylinderGeometry(.973, .973, 1.655, 128, 1, true), steel);
  ring(bowl, shadow, -.854, .964, .046, .85);
  ring(bowl, polished, -.825, .985, .065, .84);
  ring(bowl, polished, .82, .985, .073, .85);

  ring(bowl, shadow, .857, .94, .035, .28);
  ring(bowl, satin, .866, .84, .022, .29);
  ring(bowl, shadow, .887, .65, .023, .6);
  ring(bowl, polished, .886, .58, .03, .48);
  ring(bowl, polished, .897, .37, .09, .184);
  ring(bowl, shadow, -.852, .9, .045, .2);
  batch(bowl);

  const rotor = group();
  ring(rotor, blue, -.135, .847, .128);
  ring(rotor, edge, -.085, .853, .028);
  ring(rotor, polished, .027, .286, .49, .178);
  ring(rotor, blue, .225, .325, .06, .18);
  // Backward-curved impeller blades, extruded along the drive shaft.
  for (let i = 0; i < 8; i++) {
    const path = new THREE.Shape();
    path.moveTo(.24, -.04);
    path.quadraticCurveTo(.52, -.08, .7, .415);
    path.lineTo(.655, .448);
    path.quadraticCurveTo(.44, .033, .24, .046);
    path.closePath();
    const blade = new THREE.ExtrudeGeometry(path, { depth: .25, bevelThickness: .012, bevelSize: .012, bevelSegments: 2, curveSegments: 10 });
    blade.rotateX(-Math.PI / 2);
    blade.rotateY(i * tau / 8);
    add(rotor, blade, blue, -.07);
  }
  batch(rotor);
  const stages = Array.from({length: 4}, (_, i) => {
    if (!i) return { bowl, rotor };
    const casing = bowl.clone(), wheel = rotor.clone();
    pump.add(casing, wheel);
    return { bowl: casing, rotor: wheel };
  });

  if (logo) {
    const mark = new THREE.Texture(logo);
    mark.colorSpace = THREE.SRGBColorSpace;
    mark.anisotropy = 8;
    mark.needsUpdate = true;
    const ink = new THREE.MeshBasicMaterial({ map: mark, toneMapped: false, transparent: true, depthWrite: false, opacity: .88 });
    const plate = new THREE.CylinderGeometry(.976, .976, 1.47, 32, 1, true, .14, .52);
    const uv = plate.getAttribute("uv");
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), 1 - uv.getX(i));
    add(stages[2].bowl, plate, ink);
  }

  function separate(open) {
    inlet.position.y = -5.75 * open;
    outlet.position.y = 5.75 * open;
    shaft.scale.y = 7.4 + 11.5 * open;
    rails.visible = open < .2;
    for (const child of rails.children) child.material.opacity = Math.max(0, 1 - open * 5);
    rails.scale.set(1 + open, 1, 1 + open);
    for (const [i, part] of stages.entries()) {
      part.bowl.position.y = (i - 1.5) * 1.75 + (i * 2.4 - 4.38) * open;
      part.rotor.position.y = part.bowl.position.y + 1.69 * open;
      part.rotor.rotation.y = i * .27 + open * 1.9;
    }
  }
  return { pump, separate };
}

export function createPump(canvas, logo) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .75;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 5000);
  camera.position.z = 2400;
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 6, 4);
  scene.environment = studio();
  scene.environmentRotation.y = .21;
  const { pump, separate } = buildPump(logo);
  scene.add(pump, key, new THREE.HemisphereLight(0xe5ecff, 0x59708d, .65));
  let width, height;

  function draw({ w, h, x, y, length, angle, open, progress }) {
    if (w !== width || h !== height) {
      width = w;
      height = h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2, Math.sqrt(3400000 / (w * h))));
      renderer.setSize(w, h, false);
      Object.assign(camera, { left: -w/2, right: w/2, top: h/2, bottom: -h/2 });
      camera.updateProjectionMatrix();
    }
    const tilt = .415 * (1 - open);
    const scale = length / ((11.6 + 11.5 * open) * Math.cos(tilt));
    pump.scale.setScalar(scale);
    pump.rotation.set(tilt, -.4 + progress * .88, angle - Math.PI / 2, "ZXY");
    pump.position.set(x - w/2 + Math.cos(angle) * scale * .42, h/2 - y + Math.sin(angle) * scale * .42, 0);
    separate(open);
    renderer.render(scene, camera);
  }

  function dispose() {
    pump.traverse(child => {
      if (!child.isMesh) return;
      child.geometry.dispose();
      child.material.map?.dispose();
      child.material.dispose();
    });
    scene.environment.dispose();
    renderer.dispose();
  }
  return { draw, dispose };
}
