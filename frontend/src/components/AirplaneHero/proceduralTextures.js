import * as THREE from 'three';

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable');
  }
  return [canvas, ctx];
}

export function createFuselagePanelTexture(baseHex, accentHex) {
  const [canvas, ctx] = createCanvas(1024, 512);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle airline cheatline stripe along lower window deck
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 310, canvas.width, 16);
  ctx.fillStyle = 'rgba(20, 82, 168, 0.28)';
  ctx.fillRect(0, 330, canvas.width, 5);

  // Subtle metallic panel seams (aircraft skin stations)
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= canvas.width; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Subtle rivet dots along vertical frames
  ctx.fillStyle = 'rgba(100, 116, 139, 0.16)';
  for (let x = 0; x < canvas.width; x += 64) {
    for (let y = 8; y < canvas.height; y += 16) {
      ctx.fillRect(x + 2, y, 1.5, 1.5);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createWingPanelTexture() {
  const [canvas, ctx] = createCanvas(512, 512);
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#eef3f9');
  grad.addColorStop(0.7, '#e2e8f0');
  grad.addColorStop(1, '#d3dce8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Wing skin ribs & control surface seams
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= 512; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  // Flap & aileron demarcation line
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.38)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 380);
  ctx.lineTo(512, 380);
  ctx.stroke();

  // Subtle walk-area wing box markings
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(48, 160, 416, 180);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createCarpetTexture(baseHex) {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven wool aisle texture + warm champagne edge piping
  for (let y = 0; y < 512; y += 4) {
    for (let x = 0; x < 512; x += 4) {
      const shade = ((x * 13 + y * 29) % 19) - 9;
      ctx.fillStyle = shade > 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Subtle aisle guide stripes
  ctx.fillStyle = 'rgba(218, 178, 114, 0.25)';
  ctx.fillRect(28, 0, 5, 512);
  ctx.fillRect(479, 0, 5, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 8);
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createSeatLeatherTexture(baseHex, accentHex) {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle sculpted side-bolster shading gradient
  const sideGrad = ctx.createLinearGradient(0, 0, 512, 0);
  sideGrad.addColorStop(0, 'rgba(0, 0, 0, 0.22)');
  sideGrad.addColorStop(0.16, 'rgba(255, 255, 255, 0.04)');
  sideGrad.addColorStop(0.24, 'rgba(0, 0, 0, 0.08)');
  sideGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.03)');
  sideGrad.addColorStop(0.76, 'rgba(0, 0, 0, 0.08)');
  sideGrad.addColorStop(0.84, 'rgba(255, 255, 255, 0.04)');
  sideGrad.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
  ctx.fillStyle = sideGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Fine leather grain across entire surface
  for (let i = 0; i < 9000; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.055)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Perforated breathable center insert panel
  ctx.fillStyle = 'rgba(8, 15, 28, 0.28)';
  for (let y = 36; y < 476; y += 14) {
    for (let x = 132; x < 380; x += 14) {
      ctx.beginPath();
      ctx.arc(x + ((y / 14) % 2) * 7, y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Modern vertical bolster French seams
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  for (const sx of [108, 404]) {
    ctx.beginPath();
    ctx.moveTo(sx, 12);
    ctx.lineTo(sx, 500);
    ctx.stroke();
  }

  // Subtle horizontal ergonomic segment stitching
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 4]);
  for (const sy of [118, 256, 392]) {
    ctx.beginPath();
    ctx.moveTo(114, sy);
    ctx.lineTo(398, sy);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createSeatScreenTexture() {
  const [canvas, ctx] = createCanvas(256, 160);
  const bg = ctx.createLinearGradient(0, 0, 256, 160);
  bg.addColorStop(0, '#0a192f');
  bg.addColorStop(1, '#132f54');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 160);

  // Subtle horizon flight arc graphic on seatback IFE display
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(24, 118);
  ctx.quadraticCurveTo(128, 36, 232, 92);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('AETHERIS', 24, 34);
  ctx.fillStyle = 'rgba(186, 230, 253, 0.6)';
  ctx.font = '400 10px sans-serif';
  ctx.fillText('LHR  ·  HND', 24, 52);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export function createCabinPanelTexture(baseHex) {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Clean architectural panel seams for overhead bins & ceiling
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.14)';
  ctx.lineWidth = 2;
  for (let y = 0; y <= 512; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export function createCloudPuffTexture() {
  const [canvas, ctx] = createCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);

  // Layered soft radial cumulus lobes
  const lobes = [
    { x: 128, y: 128, r: 108, a: 0.55 },
    { x: 92, y: 122, r: 78, a: 0.48 },
    { x: 166, y: 126, r: 76, a: 0.45 },
    { x: 126, y: 96, r: 74, a: 0.5 },
    { x: 128, y: 152, r: 80, a: 0.34 },
  ];

  for (const lobe of lobes) {
    const grad = ctx.createRadialGradient(lobe.x, lobe.y, 4, lobe.x, lobe.y, lobe.r);
    grad.addColorStop(0, `rgba(255, 255, 255, ${lobe.a})`);
    grad.addColorStop(0.48, `rgba(248, 251, 255, ${lobe.a * 0.68})`);
    grad.addColorStop(0.82, `rgba(230, 240, 252, ${lobe.a * 0.22})`);
    grad.addColorStop(1, 'rgba(220, 235, 252, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(lobe.x, lobe.y, lobe.r, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
