
// ==========================================
// DETAILED SENSOR 3D MODELS & WIRING HARNESS
// ==========================================

let interactiveSensors = [];
let sensorSprites = [];
let raycaster, mouse;

// Procedural Texture for ESP32 DOIT DevKit V1
function createESP32Texture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Matte Black PCB Board
  ctx.fillStyle = '#0b0f19';
  ctx.fillRect(0, 0, 512, 256);

  // Gold circuit traces
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 1.5;
  for (let y = 30; y < 230; y += 18) {
    ctx.beginPath();
    ctx.moveTo(100, y); ctx.lineTo(160, y);
    ctx.lineTo(200, y + 10); ctx.lineTo(440, y + 10);
    ctx.stroke();
  }

  // Silver ESP-WROOM-32 Metal RF Shield
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(160, 48, 220, 160);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.strokeRect(160, 48, 220, 160);

  // Laser Engraved text on RF shield
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText('Espressif', 180, 85);
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.fillText('ESP-WROOM-32', 180, 115);
  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.fillText('Wi-Fi + BT + BLE MCU Module', 180, 138);
  ctx.fillText('FCC ID: 2AC7Z-ESPWROOM32', 180, 158);
  ctx.fillText('CE 0700  RoHS', 180, 178);

  // PCB Antenna serpentine trace at left of shield
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(400, 58, 70, 140);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let y = 68; y < 190; y += 16) {
    ctx.moveTo(410, y); ctx.lineTo(460, y);
    ctx.lineTo(460, y + 8); ctx.lineTo(410, y + 8);
  }
  ctx.stroke();

  // Micro-USB Port at bottom edge
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(30, 98, 50, 60);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(45, 110, 20, 36);

  // Tactile Buttons: EN (Reset) & BOOT
  ctx.fillStyle = '#64748b';
  ctx.fillRect(100, 50, 30, 24);
  ctx.fillRect(100, 182, 30, 24);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 10px monospace';
  ctx.fillText('EN', 106, 66);
  ctx.fillText('BOOT', 101, 198);

  // Pin Labels along Top & Bottom long edges
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 9px monospace';
  const topPins = ['3V3', 'EN', 'VP', 'VN', '34', '35', '32', '33', '25', '26', '27', '14', '12', 'GND', '13'];
  const botPins = ['VIN', 'GND', '15', '2', '4', '16', '17', '5', '18', '19', '21', '3', '1', '22', '23'];

  topPins.forEach((pin, i) => {
    ctx.fillText(pin, 120 + i * 24, 28);
  });
  botPins.forEach((pin, i) => {
    ctx.fillText(pin, 120 + i * 24, 242);
  });

  // LEDs: Red Power LED & Blue GPIO 2 LED
  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.arc(140, 115, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath(); ctx.arc(140, 140, 6, 0, Math.PI * 2); ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Procedural Texture for InvenSense MPU-6050 (GY-521 Module)
function createMPU6050Texture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Characteristic Cyan/Turquoise Blue Solder Mask
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(0, 0, 256, 256);

  // Gold connector pin rings
  ctx.fillStyle = '#f59e0b';
  for (let i = 0; i < 8; i++) {
    const y = 24 + i * 28;
    ctx.beginPath(); ctx.arc(28, y, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0b0f19';
    ctx.beginPath(); ctx.arc(28, y, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b';
  }

  // Pin Labels in crisp white
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  const pins = ['VCC', 'GND', 'SCL', 'SDA', 'XDA', 'XCL', 'AD0', 'INT'];
  pins.forEach((p, i) => {
    ctx.fillText(p, 46, 28 + i * 28);
  });

  // Black QFN MPU-6050 Chip
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(125, 78, 100, 100);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(125, 78, 100, 100);

  // Pin 1 dot and chip labeling
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath(); ctx.arc(135, 88, 3, 0, Math.PI * 2); ctx.fill();
  ctx.font = 'bold 11px monospace';
  ctx.fillText('INVENSENSE', 135, 118);
  ctx.fillText('MPU-6050', 138, 136);

  // Module Model Title
  ctx.fillStyle = '#e0f2fe';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText('GY-521', 140, 45);

  // Green SMD Power LED
  ctx.fillStyle = '#10b981';
  ctx.fillRect(195, 205, 18, 12);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Procedural Texture for Capacitive Soil Moisture Sensor v1.2
function createMoistureSensorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Matte Black Board
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, 256, 512);

  // Top header section with white text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('Capacitive Soil', 128, 45);
  ctx.fillText('Moisture Sensor v1.2', 128, 65);

  // White 3-Pin JST Connector Graphic
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(68, 85, 120, 45);
  ctx.fillStyle = '#d97706';
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(88 + i * 36, 95, 8, 25);
  }
  ctx.fillStyle = '#94a3b8';
  ctx.font = '10px monospace';
  ctx.fillText('VCC GND AOUT', 128, 148);

  // TL555 Timer IC Chip
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(100, 160, 56, 40);
  ctx.fillStyle = '#64748b';
  ctx.font = '9px monospace';
  ctx.fillText('TLC555', 128, 185);

  // Dual Capacitive Blade Cutout (middle gap)
  ctx.fillStyle = '#030712';
  ctx.fillRect(116, 230, 24, 260);

  // Depth Measurement Graduation Marks (10mm, 20mm, 30mm, 40mm)
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 10px monospace';
  for (let d = 1; d <= 4; d++) {
    const y = 240 + d * 60;
    ctx.beginPath();
    ctx.moveTo(35, y); ctx.lineTo(65, y);
    ctx.moveTo(191, y); ctx.lineTo(221, y);
    ctx.stroke();
    ctx.fillText(`${d * 10}mm`, 85, y + 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Procedural Texture for Raindrop Sensor Board (Serpentine Traces)
function createRainSensorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Blue FR4 Board
  ctx.fillStyle = '#0369a1';
  ctx.fillRect(0, 0, 256, 256);

  // Border & Mounting Holes
  ctx.fillStyle = '#f59e0b';
  [[20, 20], [236, 20], [20, 236], [236, 236]].forEach(([hx, hy]) => {
    ctx.beginPath(); ctx.arc(hx, hy, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0284c7';
    ctx.beginPath(); ctx.arc(hx, hy, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b';
  });

  // Interleaved Nickel/Gold Serpentine Zigzag Lines
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 4;
  for (let y = 45; y < 220; y += 14) {
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(216, y);
    ctx.stroke();
  }

  // Header pins at top
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(116, 12, 24, 18);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Draw crisp vector icon on 2D canvas for 3D sensor annotation callout
function drawBadgeVectorIcon(ctx, iconType, colorHex) {
  ctx.save();
  ctx.strokeStyle = colorHex;
  ctx.fillStyle = colorHex;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const cx = 36;
  const cy = 48;

  if (iconType === 'esp32') {
    ctx.strokeRect(cx - 10, cy - 10, 20, 20);
    ctx.strokeRect(cx - 4, cy - 4, 8, 8);
    [-6, 0, 6].forEach(d => {
      ctx.beginPath();
      ctx.moveTo(cx + d, cy - 15); ctx.lineTo(cx + d, cy - 10);
      ctx.moveTo(cx + d, cy + 10); ctx.lineTo(cx + d, cy + 15);
      ctx.moveTo(cx - 15, cy + d); ctx.lineTo(cx - 10, cy + d);
      ctx.moveTo(cx + 10, cy + d); ctx.lineTo(cx + 15, cy + d);
      ctx.stroke();
    });
  } else if (iconType === 'mpu6050') {
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 5, cy + 5); ctx.lineTo(cx + 6, cy - 6);
    ctx.moveTo(cx + 1, cy - 6); ctx.lineTo(cx + 6, cy - 6); ctx.lineTo(cx + 6, cy - 1);
    ctx.stroke();
  } else if (iconType === 'soil') {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 13);
    ctx.bezierCurveTo(cx + 11, cy - 1, cx + 11, cy + 13, cx, cy + 13);
    ctx.bezierCurveTo(cx - 11, cy + 13, cx - 11, cy - 1, cx, cy - 13);
    ctx.stroke();
  } else if (iconType === 'rain') {
    ctx.beginPath();
    ctx.arc(cx - 4, cy - 3, 6, Math.PI * 0.7, Math.PI * 1.9);
    ctx.arc(cx + 4, cy - 4, 5, Math.PI * 1.1, Math.PI * 2.1);
    ctx.lineTo(cx + 9, cy + 3);
    ctx.lineTo(cx - 9, cy + 3);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 5, cy + 7); ctx.lineTo(cx - 7, cy + 13);
    ctx.moveTo(cx + 1, cy + 7); ctx.lineTo(cx - 1, cy + 13);
    ctx.moveTo(cx + 7, cy + 7); ctx.lineTo(cx + 5, cy + 13);
    ctx.stroke();
  } else {
    // Siren / Bell vector
    ctx.beginPath();
    ctx.arc(cx, cy - 1, 9, Math.PI, 0);
    ctx.lineTo(cx + 11, cy + 8);
    ctx.lineTo(cx - 11, cy + 8);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy + 11, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// 3D Floating Interactive Telemetry Callout Tag
function create3DAnnotationBadge(iconType, label, colorHex = '#38bdf8') {
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(11, 14, 20, 0.92)';
  ctx.strokeStyle = 'rgba(51, 65, 85, 0.95)';
  ctx.lineWidth = 2;

  const r = 10;
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(6, 6, 348, 84, r);
  } else {
    ctx.moveTo(6 + r, 6);
    ctx.lineTo(6 + 348 - r, 6);
    ctx.quadraticCurveTo(6 + 348, 6, 6 + 348, 6 + r);
    ctx.lineTo(6 + 348, 6 + 84 - r);
    ctx.quadraticCurveTo(6 + 348, 6 + 84, 6 + 348 - r, 6 + 84);
    ctx.lineTo(6 + r, 6 + 84);
    ctx.quadraticCurveTo(6, 6 + 84, 6, 6 + 84 - r);
    ctx.lineTo(6, 6 + r);
    ctx.quadraticCurveTo(6, 6, 6 + r, 6);
    ctx.closePath();
  }
  ctx.fill();
  ctx.stroke();

  // Accent bar on left edge
  ctx.fillStyle = colorHex;
  ctx.fillRect(6, 16, 4, 64);

  drawBadgeVectorIcon(ctx, iconType, colorHex);

  ctx.fillStyle = '#f1f5f9';
  ctx.font = '600 22px "Inter", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(label, 68, 56);

  const tex = new THREE.CanvasTexture(canvas);
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: false
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(0.64, 0.175, 1);
  return sprite;
}

// Build sleek insulated 3D wiring cables
function createWireHarness(points, colorHex, radius = 0.0055) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, 28, radius, 8, false);
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.65,
    metalness: 0.15
  });
  return new THREE.Mesh(geo, mat);
}


// ==========================================
// PHYSICAL IOT HARDWARE SENSORS & INSTRUMENTS
// ==========================================
let esp32NodeMesh, mpu6050Mesh, soilSensorMesh, rainSensorMesh, sirenBeaconMesh;
let esp32LedBlue, sirenStrobeLight;
let mpuGroup, mpuWire;
let lastMpuAnchor = new THREE.Vector3();

function getMpuWireCurvePoints(anchor) {
  return [
    anchor,
    new THREE.Vector3(-0.78, 2.75, -0.18),
    new THREE.Vector3(-1.46, 3.06, -0.32),
    new THREE.Vector3(-1.545, 2.16, -0.30)
  ];
}

function getMpuAnchorInSlope() {
  if (!mpuGroup || !slidingSoilWedge) return new THREE.Vector3(-0.13, 2.05, 0.14);
  mpuGroup.updateMatrix();
  slidingSoilWedge.updateMatrix();
  return new THREE.Vector3(0, 0.40, 0)
    .applyMatrix4(mpuGroup.matrix)
    .applyMatrix4(slidingSoilWedge.matrix);
}

function buildAllDetailedSensors() {
  interactiveSensors = [];
  sensorSprites = [];

  // ----------------------------------------
  // 1. ESP32 DOIT DEVKIT V1 (Left Exterior Wall)
  // ----------------------------------------
  const esp32Group = new THREE.Group();
  esp32Group.position.set(-1.545, 2.08, -0.35);
  esp32Group.rotation.y = -Math.PI / 2;
  esp32Group.scale.set(0.76, 0.76, 0.76);
  slopeGroup.add(esp32Group);

  // Clear Acrylic Mounting Standoff Plate
  const mountPlateMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.35,
    roughness: 0.08,
    clearcoat: 1.0,
    depthWrite: false
  });
  const mountPlate = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.42, 0.03), mountPlateMat);
  mountPlate.position.z = -0.02;
  esp32Group.add(mountPlate);

  // 4 Brass Standoffs
  const standoffGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.04, 8);
  const standoffMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9 });
  [[-0.28, -0.16], [0.28, -0.16], [-0.28, 0.16], [0.28, 0.16]].forEach(([sx, sy]) => {
    const st = new THREE.Mesh(standoffGeo, standoffMat);
    st.rotation.x = Math.PI / 2;
    st.position.set(sx, sy, 0);
    esp32Group.add(st);
  });

  // ESP32 Main PCB Board
  const espBoardMat = new THREE.MeshStandardMaterial({
    map: createESP32Texture(),
    roughness: 0.4,
    metalness: 0.3
  });
  esp32NodeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.30, 0.025), espBoardMat);
  esp32NodeMesh.position.z = 0.025;
  esp32NodeMesh.userData = { sensorKey: 'esp32', name: 'ESP32 DOIT DevKit V1 (Main MCU)' };
  esp32Group.add(esp32NodeMesh);
  interactiveSensors.push(esp32NodeMesh);

  // Dual Header Pin Strips
  const headerGeo = new THREE.BoxGeometry(0.48, 0.035, 0.05);
  const headerMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
  const hTop = new THREE.Mesh(headerGeo, headerMat); hTop.position.set(0.02, 0.13, 0.04); esp32Group.add(hTop);
  const hBot = new THREE.Mesh(headerGeo, headerMat); hBot.position.set(0.02, -0.13, 0.04); esp32Group.add(hBot);

  // ESP32 Blue Telemetry Status LED (GPIO 2)
  esp32LedBlue = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  esp32LedBlue.position.set(-0.16, 0.02, 0.045);
  esp32Group.add(esp32LedBlue);

  const badgeESP = create3DAnnotationBadge('esp32', 'ESP32 Gateway', '#38bdf8');
  badgeESP.scale.set(0.80, 0.22, 1);
  badgeESP.position.set(0, 0.36, 0.08);
  badgeESP.userData = { sensorKey: 'esp32' };
  esp32Group.add(badgeESP);
  sensorSprites.push(badgeESP);

  // ----------------------------------------
  // 2. MPU-6050 INCLINOMETER PROBE (In-Slope)
  // ----------------------------------------
  mpuGroup = new THREE.Group();
  const mpuLx = 0.02;
  const mpuLz = 0.12;
  const lySurface = typeof getWedgeLocalTopY === 'function' ? getWedgeLocalTopY(mpuLx, mpuLz) : 0.34;
  mpuGroup.position.set(mpuLx, lySurface + 0.03, mpuLz);
  slidingSoilWedge.add(mpuGroup);

  // Stainless Steel Ground Stake Probe Rod
  const stakeRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 0.54, 16),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9, roughness: 0.2 })
  );
  stakeRod.position.y = -0.12;
  stakeRod.castShadow = true;
  mpuGroup.add(stakeRod);

  // Crystal-Clear Acrylic Cylindrical Capsule Sleeve
  const capsuleMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.22,
    roughness: 0.04,
    clearcoat: 1.0,
    depthWrite: false
  });
  const capsule = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.26, 16), capsuleMat);
  capsule.position.y = 0.25;
  mpuGroup.add(capsule);

  // MPU-6050 Cyan PCB Board Inside Capsule
  const mpuMat = new THREE.MeshStandardMaterial({
    map: createMPU6050Texture(),
    roughness: 0.3,
    metalness: 0.4
  });
  mpu6050Mesh = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.17, 0.018), mpuMat);
  mpu6050Mesh.position.y = 0.25;
  mpu6050Mesh.userData = { sensorKey: 'mpu6050', name: 'MPU-6050 Gyro/Inclinometer (GY-521)' };
  mpuGroup.add(mpu6050Mesh);
  interactiveSensors.push(mpu6050Mesh);

  // Mini Status LED on MPU
  sensorLedMesh = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
  sensorLedMesh.position.set(0.052, 0.32, 0.018);
  mpuGroup.add(sensorLedMesh);

  // External RF Whip Antenna on Capsule
  const ant = new THREE.Mesh(
    new THREE.CylinderGeometry(0.005, 0.005, 0.22, 8),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9 })
  );
  ant.position.set(0.055, 0.46, 0);
  mpuGroup.add(ant);

  const badgeMPU = create3DAnnotationBadge('mpu6050', 'MPU-6050 Lereng', '#38bdf8');
  badgeMPU.position.set(0, 0.56, 0);
  badgeMPU.userData = { sensorKey: 'mpu6050' };
  mpuGroup.add(badgeMPU);
  sensorSprites.push(badgeMPU);

  // ----------------------------------------
  // 3. CAPACITIVE SOIL MOISTURE SENSOR v1.2
  // ----------------------------------------
  const soilGroup = new THREE.Group();
  soilGroup.position.set(0.24, 1.12, 1.38);
  slopeGroup.add(soilGroup);

  const soilPcbMat = new THREE.MeshStandardMaterial({
    map: createMoistureSensorTexture(),
    roughness: 0.4,
    metalness: 0.2
  });
  soilSensorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.40, 0.016), soilPcbMat);
  soilSensorMesh.userData = { sensorKey: 'soil', name: 'Capacitive Soil Moisture Sensor v1.2' };
  soilGroup.add(soilSensorMesh);
  interactiveSensors.push(soilSensorMesh);

  const jst = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 0.032, 0.032),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
  );
  jst.position.y = 0.19;
  soilGroup.add(jst);

  const badgeSoil = create3DAnnotationBadge('soil', 'Kelembapan v1.2', '#10b981');
  badgeSoil.position.set(0.10, 0.32, 0.04);
  badgeSoil.userData = { sensorKey: 'soil' };
  soilGroup.add(badgeSoil);
  sensorSprites.push(badgeSoil);

  // ----------------------------------------
  // 4. RAINDROP SENSOR & LM393 (Back-Left Upper Bracket)
  // ----------------------------------------
  const rainGroup = new THREE.Group();
  rainGroup.position.set(-0.98, 2.86, -0.78);
  rainGroup.scale.set(0.82, 0.82, 0.82);
  slopeGroup.add(rainGroup);

  const rainPcbMat = new THREE.MeshStandardMaterial({
    map: createRainSensorTexture(),
    roughness: 0.3,
    metalness: 0.6
  });
  rainSensorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.018), rainPcbMat);
  rainSensorMesh.rotation.x = -Math.PI / 6;
  rainSensorMesh.userData = { sensorKey: 'rain', name: 'Raindrop Sensor Board & LM393' };
  rainGroup.add(rainSensorMesh);
  interactiveSensors.push(rainSensorMesh);

  const lm393 = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.11, 0.018),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 })
  );
  lm393.position.set(0.27, 0.02, 0);
  rainGroup.add(lm393);

  const pot = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.025), new THREE.MeshStandardMaterial({ color: 0x3b82f6 }));
  pot.position.set(0.27, 0.02, 0.018);
  rainGroup.add(pot);

  const badgeRain = create3DAnnotationBadge('rain', 'Sensor Hujan', '#60a5fa');
  badgeRain.scale.set(0.75, 0.21, 1);
  badgeRain.position.set(0.05, 0.28, 0);
  badgeRain.userData = { sensorKey: 'rain' };
  rainGroup.add(badgeRain);
  sensorSprites.push(badgeRain);

  // ----------------------------------------
  // 5. INDUSTRIAL SIREN BEACON & PIEZO BUZZER
  // ----------------------------------------
  const sirenGroup = new THREE.Group();
  sirenGroup.position.set(-1.50, 3.13, 1.48);
  slopeGroup.add(sirenGroup);

  const buzzer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.048, 16),
    new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.3 })
  );
  buzzer.userData = { sensorKey: 'siren', name: 'Piezo Buzzer & Emergency Siren' };
  sirenGroup.add(buzzer);
  interactiveSensors.push(buzzer);

  const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.05, 8), new THREE.MeshBasicMaterial({ color: 0x1e293b }));
  hole.position.y = 0.005;
  buzzer.add(hole);

  const sirenDomeMat = new THREE.MeshPhysicalMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.58,
    roughness: 0.08,
    clearcoat: 1.0
  });
  sirenBeaconMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.11, 16), sirenDomeMat);
  sirenBeaconMesh.position.set(0, 0.088, 0);
  sirenBeaconMesh.userData = { sensorKey: 'siren', name: 'Emergency Strobe Beacon' };
  sirenGroup.add(sirenBeaconMesh);
  interactiveSensors.push(sirenBeaconMesh);

  sirenStrobeLight = new THREE.PointLight(0xef4444, 0, 3.2);
  sirenStrobeLight.position.set(0, 0.10, 0);
  sirenGroup.add(sirenStrobeLight);

  const badgeSiren = create3DAnnotationBadge('siren', 'Sirine & Alarm', '#ef4444');
  badgeSiren.position.set(0, 0.26, 0);
  badgeSiren.userData = { sensorKey: 'siren' };
  sirenGroup.add(badgeSiren);
  sensorSprites.push(badgeSiren);

  // ----------------------------------------
  // 6. SLEEK INSULATED CABLING HARNESSES (Frame-Routed)
  // ----------------------------------------
  lastMpuAnchor = getMpuAnchorInSlope();
  mpuWire = createWireHarness(getMpuWireCurvePoints(lastMpuAnchor), 0x1e293b, 0.0055);
  slopeGroup.add(mpuWire);

  // Soil cable hugs inner front wall corner up to top flange and along left rail to ESP32
  const soilWire = createWireHarness([
    new THREE.Vector3(0.24, 1.32, 1.38),
    new THREE.Vector3(0.12, 1.65, 1.43),
    new THREE.Vector3(-1.42, 3.04, 1.43),
    new THREE.Vector3(-1.52, 3.04, 0.25),
    new THREE.Vector3(-1.545, 2.15, -0.30)
  ], 0x1f2937, 0.005);
  slopeGroup.add(soilWire);

  // Rain cable runs neatly along back-left top rim
  const rainWire = createWireHarness([
    new THREE.Vector3(-0.98, 2.86, -0.78),
    new THREE.Vector3(-1.46, 3.04, -0.78),
    new THREE.Vector3(-1.52, 2.90, -0.45),
    new THREE.Vector3(-1.545, 2.18, -0.30)
  ], 0x334155, 0.005);
  slopeGroup.add(rainWire);

  // Siren cable runs strictly along top-left rim flange
  const sirenWire = createWireHarness([
    new THREE.Vector3(-1.545, 2.18, -0.28),
    new THREE.Vector3(-1.52, 3.06, 0.55),
    new THREE.Vector3(-1.50, 3.12, 1.45)
  ], 0x450a0a, 0.0055);
  slopeGroup.add(sirenWire);

  // Black nylon cable-clip blocks holding leads neatly to the left rim
  const clipMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 });
  [-0.55, 0.15, 0.85].forEach(cz => {
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.025, 0.04), clipMat);
    clip.position.set(-1.50, 3.05, cz);
    slopeGroup.add(clip);
  });

  // Setup Raycasting for 3D Click Interaction
  setupSensorRaycaster();
}

function getRaycastTargets() {
  return [...interactiveSensors, ...sensorSprites.filter(sprite => sprite.visible)];
}

// Raycaster for Clicking 3D Sensor Models and Pins
function setupSensorRaycaster() {
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();

  const container = document.getElementById('three-container');
  if (!container) return;

  let pointerDownPos = { x: 0, y: 0 };
  container.addEventListener('pointerdown', (event) => {
    pointerDownPos = { x: event.clientX, y: event.clientY };
  });

  container.addEventListener('click', (event) => {
    const dragDist = Math.hypot(event.clientX - pointerDownPos.x, event.clientY - pointerDownPos.y);
    if (dragDist > 6) return;

    const rect = container.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(getRaycastTargets(), true);

    if (intersects.length > 0) {
      let hitObj = intersects[0].object;
      while (hitObj && !hitObj.userData.sensorKey && hitObj.parent) {
        hitObj = hitObj.parent;
      }
      if (hitObj && hitObj.userData.sensorKey) {
        openSensorDetails(hitObj.userData.sensorKey);
      }
    }
  });

  container.addEventListener('mousemove', (event) => {
    const rect = container.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(getRaycastTargets(), true);
    container.style.cursor = intersects.length > 0 ? 'pointer' : 'default';
  });
}

// Focus Camera on specific sensor inside/around 30x30x30 cm maket and open its details
function focusSensor(sensorKey) {
  let targetPos, targetLook;
  if (sensorKey === 'esp32') {
    targetPos = new THREE.Vector3(-3.15, 2.45, -0.35);
    targetLook = new THREE.Vector3(-1.545, 2.08, -0.35);
  } else if (sensorKey === 'mpu6050') {
    const mpuPos = slidingSoilWedge
      ? new THREE.Vector3(slidingSoilWedge.position.x + 0.02, slidingSoilWedge.position.y + 0.52, 0.12)
      : new THREE.Vector3(-0.15, 1.96, 0.12);
    targetPos = new THREE.Vector3(mpuPos.x + 1.05, mpuPos.y + 0.72, 1.65);
    targetLook = mpuPos;
  } else if (sensorKey === 'soil') {
    targetPos = new THREE.Vector3(0.75, 1.65, 3.15);
    targetLook = new THREE.Vector3(0.24, 1.18, 1.38);
  } else if (sensorKey === 'rain') {
    targetPos = new THREE.Vector3(-0.35, 3.70, 0.85);
    targetLook = new THREE.Vector3(-0.98, 2.86, -0.78);
  } else if (sensorKey === 'siren') {
    targetPos = new THREE.Vector3(-2.65, 3.75, 2.65);
    targetLook = new THREE.Vector3(-1.50, 3.13, 1.48);
  }

  if (targetPos && targetLook) {
    state.cameraTarget = { pos: targetPos, look: targetLook };
  }

  // Clear preset camera view highlight when focusing on a hardware sensor
  ['btn-view-iso', 'btn-view-front', 'btn-view-top'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('is-active');
  });

  openSensorDetails(sensorKey);
}

// ==========================================
// BPBD SITE PROFILES & ADAPTIVE THRESHOLDS
// ==========================================
const SOIL_PROFILES = {
  lempung: {
    label: 'Lempung / Tanah Liat',
    shortLabel: 'Lempung',
    pitchMod: -1.8,
    moistMod: -7,
    vibeMod: -0.05,
    subsoilColor: 0x5a3e2b,
    wedgeColor: 0x6c4629,
    desc: 'Mengikat air tinggi; kohesi turun cepat saat jenuh >3 jam (rawan translasi).'
  },
  lempung_berpasir: {
    label: 'Lempung Berpasir',
    shortLabel: 'Lempung Berpasir',
    pitchMod: 0,
    moistMod: 0,
    vibeMod: 0,
    subsoilColor: 0x674934,
    wedgeColor: 0x765031,
    desc: 'Permeabilitas sedang; retakan awal memicu bidang gelincir translasi.'
  },
  rombakan: {
    label: 'Tanah Gembur / Rombakan',
    shortLabel: 'Gembur / Rombakan',
    pitchMod: -2.2,
    moistMod: -10,
    vibeMod: -0.08,
    subsoilColor: 0x73563b,
    wedgeColor: 0x856342,
    desc: 'Sangat porous; air hujan >3 jam cepat memicu aliran bahan rombakan (debris flow).'
  },
  batuan_lapuk: {
    label: 'Tebing Batuan Lapuk',
    shortLabel: 'Batuan Lapuk',
    pitchMod: -2.5,
    moistMod: 6,
    vibeMod: -0.14,
    subsoilColor: 0x475569,
    wedgeColor: 0x64748b,
    desc: 'Tebing curam bermaterial lapuk/retak; sangat sensitif getaran (rawan runtuhan).'
  }
};

const SITE_PRESETS = {
  maket_lab: {
    locationName: 'Titik Pantau Lereng 01',
    destanaName: 'Posko Siaga',
    soilType: 'lempung_berpasir',
    slopeAngle: 32,
    cliffHeight: 6,
    houseDistance: 14,
    history: 'belum',
    hasRetainingWall: false,
    hasDeepVegetation: false
  },
  lereng_lempung: {
    locationName: 'Lereng Tanah Lempung',
    destanaName: 'Posko Siaga',
    soilType: 'lempung',
    slopeAngle: 34,
    cliffHeight: 8,
    houseDistance: 12,
    history: 'sering',
    hasRetainingWall: false,
    hasDeepVegetation: true
  },
  lereng_curam: {
    locationName: 'Tebing Rombakan Curam',
    destanaName: 'Posko Siaga',
    soilType: 'rombakan',
    slopeAngle: 42,
    cliffHeight: 10,
    houseDistance: 14,
    history: 'sering',
    hasRetainingWall: false,
    hasDeepVegetation: false
  },
  dengan_mitigasi: {
    locationName: 'Zona Lereng + Tanggul',
    destanaName: 'Posko Siaga',
    soilType: 'lempung_berpasir',
    slopeAngle: 26,
    cliffHeight: 6,
    houseDistance: 15,
    history: 'pernah',
    hasRetainingWall: true,
    hasDeepVegetation: true
  }
};

function computeAdaptiveThresholds(cfg = state.siteConfig) {
  const soil = SOIL_PROFILES[cfg.soilType] || SOIL_PROFILES.lempung_berpasir;
  const slopeDelta = (cfg.slopeAngle - 30) * 0.14;
  const safeDistance = Math.max(2, cfg.cliffHeight * 2);
  const isWithinDangerZone = cfg.houseDistance < safeDistance;

  let pitchShift = soil.pitchMod - slopeDelta;
  let moistShift = soil.moistMod;
  let vibeShift = soil.vibeMod;
  let riskScore = 25 + Math.max(0, cfg.slopeAngle - 20) * 1.1;

  if (cfg.soilType === 'rombakan' || cfg.soilType === 'batuan_lapuk') riskScore += 18;
  else if (cfg.soilType === 'lempung') riskScore += 14;
  else riskScore += 8;

  if (cfg.history === 'sering') {
    pitchShift -= 2.0;
    moistShift -= 6;
    riskScore += 25;
  } else if (cfg.history === 'pernah') {
    pitchShift -= 0.9;
    moistShift -= 3;
    riskScore += 12;
  } else {
    pitchShift += 0.5;
    moistShift += 2;
  }

  if (isWithinDangerZone) {
    pitchShift -= 0.8;
    moistShift -= 3;
    riskScore += 20;
  }

  if (cfg.hasRetainingWall) {
    pitchShift += 2.2;
    moistShift += 2;
    vibeShift += 0.08;
    riskScore -= 18;
  }

  if (cfg.hasDeepVegetation) {
    pitchShift += 1.0;
    moistShift += 5;
    vibeShift += 0.03;
    riskScore -= 12;
  }

  const critPitch = Number(Math.min(19.0, Math.max(7.5, 15.0 + pitchShift)).toFixed(1));
  const warnPitch = Number(Math.min(critPitch - 2.2, Math.max(3.5, 6.0 + pitchShift * 0.45)).toFixed(1));
  const critMoist = Math.round(Math.min(90, Math.max(66, 82 + moistShift)));
  const warnMoist = Math.round(Math.min(critMoist - 8, Math.max(50, 65 + moistShift)));
  const critVibration = Number(Math.min(0.85, Math.max(0.35, 0.60 + vibeShift)).toFixed(2));

  let vulnerability = 'RENDAH';
  if (riskScore >= 65) vulnerability = 'TINGGI';
  else if (riskScore >= 42) vulnerability = 'SEDANG';

  return {
    soil,
    safeDistance,
    isWithinDangerZone,
    warnPitch,
    critPitch,
    warnMoist,
    critMoist,
    critVibration,
    heavyRainThreshold: 50,
    rainDurationLimit: 3.0,
    vulnerability,
    riskScore: Math.round(Math.min(100, Math.max(10, riskScore)))
  };
}

function predictLandslideType(th) {
  if (state.status === 'AMAN') return 'Stabil (Tidak Aktif)';

  const cfg = state.siteConfig;
  if (
    cfg.soilType === 'batuan_lapuk' ||
    state.vibration >= th.critVibration ||
    (cfg.slopeAngle >= 40 && state.pitch >= th.critPitch)
  ) {
    return 'Longsor Runtuhan';
  }
  if (
    (cfg.soilType === 'rombakan' && state.moisture >= th.warnMoist) ||
    (state.moisture >= th.critMoist && state.rain >= 70 && state.rainDuration >= 3.0)
  ) {
    return 'Aliran Bahan Rombakan';
  }
  if (
    state.rainDuration >= 3.0 ||
    state.moisture >= th.warnMoist + 4 ||
    state.pitch >= th.critPitch * 0.85
  ) {
    return 'Longsor Translasi';
  }
  return 'Longsor Rayapan';
}

// Build Hardware Inspector Data Snapshot
function getSensorDetailsData(sensorKey) {
  const th = computeAdaptiveThresholds();
  const sirenDesc =
    state.sirenMode === 'LANDSLIDE_DANGER'
      ? 'SIRINE LONGSOR AKTIF (EVAKUASI)'
      : state.sirenMode === 'RAIN_CAUTION'
        ? 'SIRINE HUJAN ≥3J AKTIF (HATI-HATI)'
        : state.sirenMode === 'WARNING_BEEP'
          ? 'BEEP PERINGATAN SENSOR'
          : 'STANDBY';

  const data = {
    esp32: {
      name: 'ESP32 DOIT DevKit V1 (Main Gateway)',
      loc: `Bracket Akrilik • Node: ${state.siteConfig.locationName}`,
      pwr: '5.0V USB Micro-B (AMS1117 3.3V LDO Regulated)',
      gpio: 'GPIO 21 (SDA), GPIO 22 (SCL), GPIO 34 (ADC1), GPIO 2 (LED)',
      telemetry: `Online (50Hz) • Pitch: ${state.pitch.toFixed(1)}°/${th.critPitch}° • ${state.siteConfig.destanaName}`,
      desc: 'Pusat komputasi lapangan: mengevaluasi sensor terhadap kalibrasi kondisi tanah setempat serta memicu Sirine Hujan, Sirine Longsor, dan broadcast SMS Posko Siaga.'
    },
    mpu6050: {
      name: 'InvenSense MPU-6050 Inclinometer (GY-521)',
      loc: 'Pasak Tabung Akrilik Tertancap di Bidang Gelincir Tanah',
      pwr: '3.3V VCC via ESP32 Pin 3V3',
      gpio: 'I2C Bus: SDA -> GPIO 21 | SCL -> GPIO 22 | INT -> GPIO 19',
      telemetry: `Pitch: ${state.pitch.toFixed(1)}° (Kritis >${th.critPitch}°) | Getar: ${state.vibration.toFixed(2)}g`,
      desc: 'Sensor kemiringan 6-DoF terkalibrasi untuk membedakan rayapan lambat, pergeseran translasi, dan getaran runtuhan.'
    },
    soil: {
      name: 'Capacitive Soil Moisture Sensor v1.2',
      loc: `Tertancap di Tanah ${th.soil.shortLabel} (Tembus Pandang Akrilik)`,
      pwr: '3.3V VCC (Anti-Korosi Kapasitif Non-Elektrolisis)',
      gpio: 'Analog Out -> ESP32 ADC1_CH6 (GPIO 34)',
      telemetry: `VWC: ${state.moisture}% (Waspada >${th.warnMoist}% | Jenuh >${th.critMoist}%)`,
      desc: 'Mendeteksi infiltrasi air hujan melewati retakan tanah tanpa korosi logam berkat isolasi solder-mask.'
    },
    rain: {
      name: 'Raindrop Sensor Plate & LM393 Comparator',
      loc: 'Penampung Air Atas Maket (Di Bawah Nozzle Semprotan)',
      pwr: '5.0V VCC • Output Dual (Digital DO & Analog AO)',
      gpio: 'Digital Out -> GPIO 4 | Analog Out -> GPIO 35 (ADC1)',
      telemetry: `Hujan: ${state.rain}% • Durasi: ${state.rainDuration.toFixed(1)}j (Batas Sirine: ≥3.0j)`,
      desc: 'Mendeteksi intensitas & durasi hujan; hujan lebat >= 3 jam memicu Sirine Hujan sebagai aba-aba kewaspadaan.'
    },
    siren: {
      name: 'Dual-Mode Sirene & Piezo Buzzer EWS',
      loc: `Tiang Rangka Sudut Kiri • Relay ${state.siteConfig.destanaName}`,
      pwr: '5.0V Drive via Transistor NPN / Optocoupler',
      gpio: 'Control Pin -> ESP32 GPIO 23 (PWM Dual-Pattern)',
      telemetry: `Mode: ${sirenDesc}`,
      desc: 'Memancarkan 2 pola sirine terpisah: nada chime berjeda (Sirine Hujan >=3 jam) dan lolongan sweep cepat (Sirine Longsor Evakuasi).'
    }
  };

  return data[sensorKey] || data.esp32;
}

// Open Detailed Hardware Inspector Card
function openSensorDetails(sensorKey = 'esp32') {
  SoundEngine.playESP32Buzzer('click');
  const modal = document.getElementById('device-modal');
  if (!modal) return;

  state.activeSensorKey = sensorKey;
  const info = getSensorDetailsData(sensorKey);
  document.getElementById('modal-sensor-title').textContent = info.name;
  document.getElementById('modal-sensor-loc').textContent = info.loc;
  document.getElementById('modal-sensor-pwr').textContent = info.pwr;
  document.getElementById('modal-sensor-gpio').textContent = info.gpio;
  document.getElementById('modal-sensor-telem').textContent = info.telemetry;
  document.getElementById('modal-sensor-desc').textContent = info.desc;

  modal.classList.remove('hidden');
}

/**
 * Sistem Telemetri & Deteksi Dini Longsor (Digital Twin 3D Maket Akrilik HD)
 * Laboratorium Geoteknik & IoT ESP32
 */

// Global State
const state = {
  pitch: 2.1,
  roll: 0.8,
  basePitch: 2.1,
  baseRoll: 0.8,
  moisture: 32,
  rain: 0,
  rainDuration: 0.0,
  vibration: 0.03,
  status: 'AMAN',
  sirenMode: 'NONE', // 'NONE' | 'WARNING_BEEP' | 'RAIN_CAUTION' | 'LANDSLIDE_DANGER'
  landslideType: 'Stabil (Tidak Aktif)',
  leadTimeSeconds: 0,
  isBuzzerActive: true,
  autoLoop: false,
  autoLoopTimer: null,
  wireframe: false,
  acrylicMode: 0, // 0: HD Realistic, 1: X-Ray Subtle, 2: Hidden (Soil Only)
  activeSensorKey: 'esp32',
  cameraTarget: null,
  siteConfig: { ...SITE_PRESETS.maket_lab }
};

// ==========================================
// PROCEDURAL HD TEXTURE GENERATORS
// ==========================================

// Deterministic PRNG for consistent procedural soil textures & height maps
function createSeededRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Granular Soil, Bedrock & Clay Procedural Albedo + Bump Textures
function createSoilTextureSet(type, baseColorHex, noiseIntensity, seed = 1337) {
  const size = 512;
  const rng = createSeededRandom(seed);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  ctx.fillStyle = baseColorHex;
  ctx.fillRect(0, 0, size, size);

  // Stratified sedimentary bedding & moisture veins for clay / subsoil
  if (type === 'clay') {
    for (let y = 0; y < size; y += 3) {
      const wave = Math.sin(y * 0.045) * 0.5 + 0.5;
      const alpha = 0.05 + wave * 0.06 + (rng() - 0.5) * 0.025;
      ctx.fillStyle = (y % 6 === 0) ? `rgba(74, 42, 24, ${alpha})` : `rgba(148, 94, 58, ${alpha})`;
      ctx.fillRect(0, y, size, 3);
      const bVal = Math.round(115 + wave * 28);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.fillRect(0, y, size, 3);
    }
  }

  // Organic fibrous rootlets & humus clods
  if (type === 'humus' || type === 'turf') {
    for (let i = 0; i < 220; i++) {
      const rx = rng() * size;
      const ry = rng() * size;
      const len = 10 + rng() * 24;
      const ang = (rng() - 0.5) * 1.4;
      ctx.strokeStyle = type === 'turf'
        ? (rng() > 0.45 ? 'rgba(34, 197, 94, 0.24)' : 'rgba(20, 83, 45, 0.35)')
        : 'rgba(38, 22, 12, 0.32)';
      ctx.lineWidth = 1.2 + rng() * 1.4;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + Math.cos(ang) * len, ry + Math.sin(ang) * len);
      ctx.stroke();

      bCtx.strokeStyle = rng() > 0.5 ? 'rgba(210,210,210,0.28)' : 'rgba(60,60,60,0.28)';
      bCtx.lineWidth = ctx.lineWidth;
      bCtx.beginPath();
      bCtx.moveTo(rx, ry);
      bCtx.lineTo(rx + Math.cos(ang) * len, ry + Math.sin(ang) * len);
      bCtx.stroke();
    }
  }

  // Angular aggregate pebbles for bottom drainage / bedrock filter bed
  if (type === 'bedrock') {
    for (let i = 0; i < 420; i++) {
      const rx = rng() * size;
      const ry = rng() * size;
      const rad = 2.5 + rng() * 6.5;
      const shade = rng();
      ctx.fillStyle = shade > 0.6
        ? 'rgba(100, 116, 139, 0.48)'
        : shade > 0.28 ? 'rgba(51, 65, 85, 0.55)' : 'rgba(15, 23, 42, 0.6)';
      ctx.beginPath();
      ctx.arc(rx, ry, rad, 0, Math.PI * 2);
      ctx.fill();

      const bVal = Math.round(145 + shade * 85);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.beginPath();
      bCtx.arc(rx, ry, rad * 0.9, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  // Fine mineral grain across both albedo & bump
  const imgData = ctx.getImageData(0, 0, size, size);
  const bData = bCtx.getImageData(0, 0, size, size);
  const data = imgData.data;
  const bPixels = bData.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rng() - 0.5) * noiseIntensity;
    data[i] = Math.min(255, Math.max(0, data[i] + n));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + n * 0.85));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + n * 0.7));
    const bn = Math.min(255, Math.max(0, bPixels[i] + n * 1.15));
    bPixels[i] = bPixels[i + 1] = bPixels[i + 2] = bn;
  }
  ctx.putImageData(imgData, 0, 0);
  bCtx.putImageData(bData, 0, 0);

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  return { map, bumpMap };
}

function createGranularTexture(type, baseColorHex, speckleColors, noiseIntensity) {
  return createSoilTextureSet(type, baseColorHex, noiseIntensity).map;
}

// Workbench Front Calibration Ruler Strip (0 - 30 cm)
function createBenchScaleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 768, 64);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, 764, 60);

  ctx.fillStyle = '#bae6fd';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  for (let cm = 0; cm <= 30; cm += 1) {
    const x = 34 + (cm / 30) * (768 - 68);
    const isMajor = cm % 5 === 0;
    ctx.strokeStyle = isMajor ? '#38bdf8' : 'rgba(148, 163, 184, 0.55)';
    ctx.lineWidth = isMajor ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(x, 4);
    ctx.lineTo(x, isMajor ? 24 : 14);
    ctx.stroke();
    if (isMajor) {
      ctx.fillText(`${cm}`, x, 46);
    }
  }
  ctx.textAlign = 'right';
  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('CM', 756, 46);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Laser-Etched Square Measurement Grid Texture for 30x30x30 cm Acrylic Cube
function createAcrylicGridTexture() {
  const size = 768;
  const pad = 42;
  const inner = size - pad * 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);

  // Outer technical border
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.62)';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, size - 28, size - 28);

  // Corner crosshair registration marks
  const corners = [
    [14, 14], [size - 14, 14],
    [14, size - 14], [size - 14, size - 14]
  ];
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
  ctx.lineWidth = 1.5;
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy);
    ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy + 8);
    ctx.stroke();
  });

  // 5 cm x 5 cm geotechnical engineering grid across 30 x 30 cm face
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 5]);
  for (let cm = 5; cm < 30; cm += 5) {
    const pos = pad + (cm / 30) * inner;
    ctx.beginPath();
    ctx.moveTo(pos, pad);
    ctx.lineTo(pos, size - pad);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(pad, pos);
    ctx.lineTo(size - pad, pos);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Height scale (0 to 30 cm) along left edge
  ctx.fillStyle = 'rgba(224, 242, 254, 0.9)';
  ctx.font = '12px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  for (let h = 0; h <= 30; h += 5) {
    const yPos = size - pad - (h / 30) * inner;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
    ctx.lineWidth = (h % 10 === 0) ? 2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(14, yPos);
    ctx.lineTo(h % 10 === 0 ? 32 : 24, yPos);
    ctx.stroke();
    if (h % 10 === 0) {
      ctx.fillText(`${h}cm`, 36, yPos + 4);
    }
  }

  // Length scale (0 to 30 cm) along bottom edge
  ctx.textAlign = 'center';
  for (let l = 0; l <= 30; l += 5) {
    const xPos = pad + (l / 30) * inner;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
    ctx.lineWidth = (l % 10 === 0) ? 2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(xPos, size - 14);
    ctx.lineTo(xPos, size - (l % 10 === 0 ? 30 : 22));
    ctx.stroke();
    if (l % 10 === 0) {
      ctx.fillText(`${l}cm`, xPos, size - 34);
    }
  }

  // Technical laboratory etching header
  ctx.textAlign = 'left';
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(125, 211, 252, 0.88)';
  ctx.fillText('MAKET AKRILIK 30x30x30 CM • SKALA 1:10', 36, 34);

  // Water drainage mark at bottom right
  ctx.fillStyle = 'rgba(56, 189, 248, 0.78)';
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('OUTLET DRAINASE ->', size - 32, size - 36);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// ==========================================
// HIGH-FIDELITY WEB AUDIO SOUND ENGINE
// ==========================================
// 100% Procedural synthesis (Zero external MP3 dependencies)
// Menghasilkan:
// 1. Suara Hujan Realistis (Pink Noise + Bandpass Filter + Raindrop Droplet Clicks)
// 2. Suara Gemuruh Longsor (Deep Seismic Earth Rumble + Low-Frequency Roar + Soil Cracking)
// 3. Suara Sirene Alarm Evakuasi (Wailing Emergency Dual-Tone Siren)
// 4. Suara Piezo Buzzer Sensor ESP32 (Physical 2.8kHz Square Wave Hardware Chirp)

const SoundEngine = {
  ctx: null,
  isMuted: false,
  noiseBuffer: null,

  // Continuous audio nodes
  rainSource: null,
  rainFilter: null,
  rainGain: null,
  dropletTimer: null,

  sirenOsc: null,
  sirenLFO: null,
  sirenFilter: null,
  sirenGain: null,
  sirenTimer: null,

  init() {
    if (this.ctx) return this.ctx;
    try {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
        this.createNoiseBuffer();
      }
    } catch (e) {
      console.warn('Web Audio API not supported:', e);
    }
    return this.ctx;
  },

  resume() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  },

  createNoiseBuffer() {
    if (!this.ctx) return;
    // Generate 3 seconds of high-quality pink/brown noise
    const bufferSize = this.ctx.sampleRate * 3;
    this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }
  },

  // ----------------------------------------
  // 1. SUARA HUJAN & RIKSAAN AIR (Rain Audio)
  // ----------------------------------------
  updateRain(intensityPercent) {
    if (this.isMuted) {
      this.stopRain();
      return;
    }
    this.resume();
    if (!this.ctx) return;

    if (intensityPercent <= 0) {
      this.stopRain();
      return;
    }

    const targetGain = Math.min(0.25, (intensityPercent / 100) * 0.22);

    if (!this.rainSource) {
      if (!this.noiseBuffer) this.createNoiseBuffer();
      this.rainSource = this.ctx.createBufferSource();
      this.rainSource.buffer = this.noiseBuffer;
      this.rainSource.loop = true;

      // Bandpass filter for realistic rain patter
      this.rainFilter = this.ctx.createBiquadFilter();
      this.rainFilter.type = 'bandpass';
      this.rainFilter.frequency.setValueAtTime(1600, this.ctx.currentTime);
      this.rainFilter.Q.setValueAtTime(0.8, this.ctx.currentTime);

      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.setValueAtTime(0.001, this.ctx.currentTime);

      this.rainSource.connect(this.rainFilter);
      this.rainFilter.connect(this.rainGain);
      this.rainGain.connect(this.ctx.destination);
      this.rainSource.start();

      // Start raindrop clicks
      this.scheduleRainDroplets();
    }

    // Dynamic frequency adjustment based on rain intensity
    const freq = 1200 + (intensityPercent / 100) * 1400;
    this.rainFilter.frequency.linearRampToValueAtTime(freq, this.ctx.currentTime + 0.15);
    this.rainGain.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 0.15);
  },

  scheduleRainDroplets() {
    if (this.dropletTimer) clearTimeout(this.dropletTimer);
    if (!this.rainSource || this.isMuted || state.rain <= 0) return;

    // Trigger individual water droplet clicks hitting acrylic/soil
    const clickFreq = 2200 + Math.random() * 2200;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(clickFreq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(clickFreq * 0.4, this.ctx.currentTime + 0.015);

      const dropVol = (state.rain / 100) * 0.04;
      gain.gain.setValueAtTime(dropVol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.018);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.02);
    } catch (e) {}

    const nextDelay = Math.max(30, 250 - state.rain * 2.2 + Math.random() * 40);
    this.dropletTimer = setTimeout(() => this.scheduleRainDroplets(), nextDelay);
  },

  stopRain() {
    if (this.dropletTimer) {
      clearTimeout(this.dropletTimer);
      this.dropletTimer = null;
    }
    // Detach active references immediately so restarting rain within the fade-out window never gets killed by this timeout
    const src = this.rainSource;
    const filter = this.rainFilter;
    const gain = this.rainGain;
    this.rainSource = null;
    this.rainFilter = null;
    this.rainGain = null;

    if (gain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.linearRampToValueAtTime(0.0001, now + 0.18);
      } catch (e) {}
      setTimeout(() => {
        try { if (src) { src.stop(); src.disconnect(); } } catch (e) {}
        try { if (filter) filter.disconnect(); } catch (e) {}
        try { if (gain) gain.disconnect(); } catch (e) {}
      }, 210);
    }
  },

  // ----------------------------------------
  // 2. SUARA GEMURUH LONGSOR & TANAH RETAK
  // ----------------------------------------
  triggerLandslideRumble(intensity = 1.0) {
    if (this.isMuted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const duration = 2.8 * intensity;

      // Deep rumble noise filtered at low-pass ~75Hz
      const rumbleNoise = this.ctx.createBufferSource();
      if (!this.noiseBuffer) this.createNoiseBuffer();
      rumbleNoise.buffer = this.noiseBuffer;
      rumbleNoise.loop = true;

      const rumbleFilter = this.ctx.createBiquadFilter();
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.setValueAtTime(80 * intensity, now);
      rumbleFilter.Q.setValueAtTime(4.5, now);

      const rumbleGain = this.ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.01, now);
      rumbleGain.gain.linearRampToValueAtTime(0.24 * intensity, now + 0.35);
      rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      // Sub-bass seismic oscillator (38Hz - 54Hz vibrating rumble)
      const subOsc = this.ctx.createOscillator();
      subOsc.type = 'sawtooth';
      subOsc.frequency.setValueAtTime(42, now);
      subOsc.frequency.exponentialRampToValueAtTime(32, now + duration);

      // Tremolo LFO modulating rumbleGain amplitude for rolling ground movement
      const lfo = this.ctx.createOscillator();
      lfo.frequency.setValueAtTime(4.5, now);
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(0.08 * intensity, now);
      lfo.connect(lfoGain);
      lfoGain.connect(rumbleGain.gain);

      rumbleNoise.connect(rumbleFilter);
      rumbleFilter.connect(rumbleGain);
      subOsc.connect(rumbleFilter);
      rumbleGain.connect(this.ctx.destination);

      rumbleNoise.start(now);
      subOsc.start(now);
      lfo.start(now);
      rumbleNoise.stop(now + duration);
      subOsc.stop(now + duration);
      lfo.stop(now + duration);

      // Soil snapping / tension cracking sound
      this.triggerSoilCrackSnap(now + 0.15);
      if (intensity > 0.6) {
        this.triggerSoilCrackSnap(now + 0.6);
        this.triggerSoilCrackSnap(now + 1.1);
      }
    } catch (e) {
      console.warn('Rumble playback error:', e);
    }
  },

  triggerSoilCrackSnap(timeOffset) {
    if (!this.ctx || this.isMuted) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(450, timeOffset);
      osc.frequency.exponentialRampToValueAtTime(90, timeOffset + 0.08);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(350, timeOffset);
      filter.Q.setValueAtTime(2.0, timeOffset);

      gain.gain.setValueAtTime(0.15, timeOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, timeOffset + 0.09);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(timeOffset);
      osc.stop(timeOffset + 0.1);
    } catch (e) {}
  },

  // ----------------------------------------
  // 3. DUAL-MODE SIRENE (SIRINE HUJAN >= 3 JAM vs SIRINE LONGSOR)
  // ----------------------------------------
  previewTimer: null,

  updateSiren(sirenMode = state.sirenMode) {
    if (this.previewTimer) {
      clearTimeout(this.previewTimer);
      this.previewTimer = null;
    }
    if (this.isMuted) {
      this.stopSiren();
      return;
    }
    this.resume();
    if (!this.ctx) return;

    if (sirenMode === 'LANDSLIDE_DANGER') {
      this.startEvacuationSiren();
    } else if (sirenMode === 'RAIN_CAUTION') {
      this.startRainCautionSiren();
    } else if (sirenMode === 'WARNING_BEEP') {
      this.startWarningBeeps();
    } else {
      this.stopSiren();
    }
  },

  previewSiren(sirenMode) {
    if (this.isMuted) {
      this.toggleMute();
      syncSoundButtonUI(true);
    }
    this.resume();
    if (!this.ctx) return;
    if (this.previewTimer) {
      clearTimeout(this.previewTimer);
      this.previewTimer = null;
    }

    if (sirenMode === 'RAIN_CAUTION') {
      this.startRainCautionSiren();
    } else {
      this.startEvacuationSiren();
    }

    this.previewTimer = setTimeout(() => {
      this.previewTimer = null;
      this.updateSiren(state.sirenMode);
    }, 3200);
  },

  // Sirine Longsor: Lolongan sweep frekuensi tinggi agresif (Evakuasi Darurat)
  startEvacuationSiren() {
    this.stopSiren();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      this.sirenOsc = this.ctx.createOscillator();
      this.sirenGain = this.ctx.createGain();

      this.sirenOsc.type = 'sawtooth';

      // Rapid emergency sweep (720Hz to 1240Hz)
      this.sirenLFO = this.ctx.createOscillator();
      this.sirenLFO.type = 'triangle';
      this.sirenLFO.frequency.setValueAtTime(2.3, now);

      const lfoDepth = this.ctx.createGain();
      lfoDepth.gain.setValueAtTime(260, now);
      this.sirenOsc.frequency.setValueAtTime(980, now);

      this.sirenLFO.connect(lfoDepth);
      lfoDepth.connect(this.sirenOsc.frequency);

      this.sirenGain.gain.setValueAtTime(0.01, now);
      this.sirenGain.gain.linearRampToValueAtTime(0.13, now + 0.18);

      // Lowpass filter to soften harshness
      this.sirenFilter = this.ctx.createBiquadFilter();
      this.sirenFilter.type = 'lowpass';
      this.sirenFilter.frequency.setValueAtTime(2600, now);

      this.sirenOsc.connect(this.sirenFilter);
      this.sirenFilter.connect(this.sirenGain);
      this.sirenGain.connect(this.ctx.destination);

      this.sirenOsc.start();
      this.sirenLFO.start();
    } catch (e) {
      console.warn('Siren start error:', e);
    }
  },

  // Sirine Hujan (>= 3 Jam): Chime/horn 2-nada lembut berirama (Aba-aba Hati-Hati)
  playRainCautionHorn() {
    if (!this.ctx || this.isMuted) return;
    try {
      const now = this.ctx.currentTime;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1500, now);
      filter.connect(this.ctx.destination);

      // Nada 1 (523Hz C5 - tenang) -> Nada 2 (659Hz E5 - aba-aba siaga)
      const notes = [
        { freq: 523.25, start: 0, dur: 0.42 },
        { freq: 659.25, start: 0.48, dur: 0.56 }
      ];

      notes.forEach(({ freq, start, dur }) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + start);

        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.linearRampToValueAtTime(0.14, now + start + 0.06);
        gain.gain.setValueAtTime(0.14, now + start + dur - 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + start + dur);

        osc.connect(gain);
        gain.connect(filter);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.02);
      });
    } catch (e) {
      console.warn('Rain caution siren error:', e);
    }
  },

  startRainCautionSiren() {
    this.stopSiren();
    if (!this.ctx || this.isMuted) return;

    this.playRainCautionHorn();
    this.sirenTimer = setInterval(() => {
      if (this.isMuted) {
        clearInterval(this.sirenTimer);
        this.sirenTimer = null;
        return;
      }
      this.playRainCautionHorn();
    }, 2400);
  },

  startWarningBeeps() {
    this.stopSiren();
    if (!this.ctx || this.isMuted) return;

    // Periodic dual warning beep every 1.8 seconds
    const playWarningBeep = () => {
      if (state.sirenMode !== 'WARNING_BEEP' || this.isMuted) {
        clearInterval(this.sirenTimer);
        this.sirenTimer = null;
        return;
      }
      this.playESP32Buzzer('warning');
    };

    playWarningBeep();
    this.sirenTimer = setInterval(playWarningBeep, 1800);
  },

  stopSiren() {
    if (this.sirenTimer) {
      clearInterval(this.sirenTimer);
      this.sirenTimer = null;
    }
    // Detach active references immediately so starting a new siren right after stopping never cancels the new one
    const osc = this.sirenOsc;
    const lfo = this.sirenLFO;
    const filter = this.sirenFilter;
    const gain = this.sirenGain;
    this.sirenOsc = null;
    this.sirenLFO = null;
    this.sirenFilter = null;
    this.sirenGain = null;

    if (gain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.linearRampToValueAtTime(0.0001, now + 0.15);
      } catch (e) {}
      setTimeout(() => {
        try { if (osc) { osc.stop(); osc.disconnect(); } } catch (e) {}
        try { if (lfo) { lfo.stop(); lfo.disconnect(); } } catch (e) {}
        try { if (filter) filter.disconnect(); } catch (e) {}
        try { if (gain) gain.disconnect(); } catch (e) {}
      }, 180);
    }
  },

  // ----------------------------------------
  // 4. SUARA PIEZO BUZZER HARDWARE ESP32
  // ----------------------------------------
  playESP32Buzzer(mode = 'click') {
    if (this.isMuted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Sharp piezo buzzer 2800 Hz square wave
      osc.type = 'square';
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      if (mode === 'critical') {
        // 3 Rapid high-pitched chirps
        osc.frequency.setValueAtTime(2900, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        osc2.type = 'square';
        osc2.frequency.setValueAtTime(3200, now + 0.12);
        gain2.gain.setValueAtTime(0.12, now + 0.12);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc2.connect(gain2); gain2.connect(this.ctx.destination);

        osc.start(now); osc.stop(now + 0.11);
        osc2.start(now + 0.12); osc2.stop(now + 0.23);
      } else if (mode === 'warning') {
        // Dual medium piezo beep
        osc.frequency.setValueAtTime(2700, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        osc2.type = 'square';
        osc2.frequency.setValueAtTime(2700, now + 0.16);
        gain2.gain.setValueAtTime(0.08, now + 0.16);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc2.connect(gain2); gain2.connect(this.ctx.destination);

        osc.start(now); osc.stop(now + 0.13);
        osc2.start(now + 0.16); osc2.stop(now + 0.29);
      } else if (mode === 'info') {
        // Single pleasant beep
        osc.frequency.setValueAtTime(1800, now);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now); osc.stop(now + 0.16);
      } else {
        // Sensor click / telemetry packet ping
        osc.frequency.setValueAtTime(3500, now);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.035);
        osc.start(now); osc.stop(now + 0.04);
      }
    } catch (e) {
      console.warn('Buzzer sound error:', e);
    }
  },

  // Toggle Mute
  toggleMute() {
    this.isMuted = !this.isMuted;
    state.isBuzzerActive = !this.isMuted;
    if (this.isMuted) {
      this.stopRain();
      this.stopSiren();
    } else {
      this.resume();
      if (state.rain > 0) this.updateRain(state.rain);
      this.updateSiren(state.sirenMode);
    }
    return !this.isMuted;
  }
};


// ==========================================
// 1. THREE.JS ULTRA-HD 30x30x30 CM ACRYLIC MAKET
// ==========================================
// Skala 1:10 -> 1 unit Three.js = 10 cm (Akuarium Akrilik 30 x 30 x 30 cm, tebal 5 mm)
const MAKET_SIZE = 3.0;
const HALF_TANK = MAKET_SIZE / 2;       // 1.50
const WALL_THICK = 0.05;                // 5 mm
const INNER_HALF = HALF_TANK - WALL_THICK - 0.005; // 1.445
const TANK_BASE_Y = 0.08;
const TANK_TOP_Y = TANK_BASE_Y + MAKET_SIZE; // 3.08
const WEDGE_REST = { x: -0.17, y: 1.44 };

let scene, camera, renderer, controls;
let slopeGroup, slidingSoilWedge, bedrockMesh, subsoilMesh, turfMesh;
let retainingWallGroup, vegetationGroup, slopeVegetationGroup;
let sensorLedMesh;
let rainParticles, rainGeometry, beakerWaterMesh;
let rainMistCones = [];
let debrisClods = [];
let failureTensionCrack;
let acrylicTankGroup, acrylicMaterials = [];
let groundwaterMesh;
let piezometerFluid;

// Procedural Studio IBL Environment Reflection Map (safe in headless VM & WebGL)
function createStudioEnvironment() {
  if (!renderer || !THREE.PMREMGenerator || typeof renderer.getContext !== 'function') return;
  try {
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    const envCanvas = document.createElement('canvas');
    envCanvas.width = 256;
    envCanvas.height = 128;
    const ctx = envCanvas.getContext('2d');

    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 256, 128);

    // Overhead laboratory luminaire strip + cyan cool laboratory rim reflections
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(48, 10, 160, 18);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(16, 36, 56, 14);
    ctx.fillStyle = '#93c5fd';
    ctx.fillRect(184, 34, 56, 14);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 72, 256, 56);

    const eqTex = new THREE.CanvasTexture(envCanvas);
    eqTex.mapping = THREE.EquirectangularReflectionMapping;
    if (THREE.sRGBEncoding) eqTex.encoding = THREE.sRGBEncoding;
    const envRT = pmremGenerator.fromEquirectangular(eqTex);
    scene.environment = envRT.texture;
    eqTex.dispose();
    pmremGenerator.dispose();
  } catch (err) {
    // Abaikan di lingkungan tanpa WebGL PMREM penuh
  }
}

function initThreeJS() {
  const container = document.getElementById('three-container');
  if (!container) return;

  const width = container.clientWidth || 800;
  const height = container.clientHeight || 500;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0d14);

  camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(4.15, 2.75, 4.95);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // HD Color Management & ACES Tone Mapping (natural earth contrast)
  if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
  if (THREE.ACESFilmicToneMapping) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;
  }
  container.appendChild(renderer.domElement);

  createStudioEnvironment();

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 2.4;
  controls.maxDistance = 12.0;
  controls.maxPolarAngle = Math.PI / 2 + 0.02;
  controls.target.set(0.05, 1.42, 0);
  controls.addEventListener('start', () => {
    state.cameraTarget = null;
  });

  // Studio Lighting for Acrylic Glass & Soil Textures
  setupHDLighting();

  // Laboratory Bench Table Floor + Scale Strip + Runoff Catch Beaker
  buildLaboratoryWorkbench();

  // Build the Realistic Slope Model with 30x30x30 cm Acrylic Aquarium Enclosure
  buildRealisticSlope();

  // Build Rain & Mist Spray System
  buildRainSystem();

  // Setup Camera Preset Buttons & Controls
  setupCameraControls();

  window.addEventListener('resize', onWindowResize);
  animate();
}

function setupHDLighting() {
  const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.44);
  scene.add(ambientLight);

  const mainLight = new THREE.DirectionalLight(0xfff7ed, 1.55);
  mainLight.position.set(4.8, 9.5, 5.8);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.width = 2048;
  mainLight.shadow.mapSize.height = 2048;
  mainLight.shadow.camera.near = 0.5;
  mainLight.shadow.camera.far = 22;
  mainLight.shadow.camera.left = -4;
  mainLight.shadow.camera.right = 4;
  mainLight.shadow.camera.top = 4;
  mainLight.shadow.camera.bottom = -4;
  mainLight.shadow.bias = -0.0004;
  scene.add(mainLight);

  const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.34);
  fillLight.position.set(-5.0, 3.8, -3.5);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.52);
  rimLight.position.set(0, 4.0, -5.8);
  scene.add(rimLight);

  const tankSpot = new THREE.SpotLight(0xfef3c7, 0.75, 12, Math.PI / 4, 0.4, 1.2);
  tankSpot.position.set(0.5, 4.8, 1.2);
  tankSpot.target.position.set(0, 1.3, 0);
  scene.add(tankSpot);
  scene.add(tankSpot.target);
}

function buildLaboratoryWorkbench() {
  // Composite dark epoxy lab bench proportioned around the 30x30x30 cm cube
  const benchGeo = new THREE.BoxGeometry(4.9, 0.18, 4.2);
  const benchMat = new THREE.MeshStandardMaterial({
    color: 0x0e131d,
    metalness: 0.18,
    roughness: 0.78
  });
  const bench = new THREE.Mesh(benchGeo, benchMat);
  bench.position.set(0, -0.09, 0);
  bench.receiveShadow = true;
  scene.add(bench);

  const benchEdges = new THREE.EdgesGeometry(benchGeo);
  const benchTrim = new THREE.LineSegments(benchEdges, new THREE.LineBasicMaterial({ color: 0x1e293b }));
  benchTrim.position.set(0, -0.09, 0);
  scene.add(benchTrim);

  // Calibrated 0-30 cm aluminum ruler strip laid flush in front of the acrylic tank
  const rulerGeo = new THREE.BoxGeometry(MAKET_SIZE, 0.004, 0.14);
  const rulerMat = new THREE.MeshStandardMaterial({
    map: createBenchScaleTexture(),
    roughness: 0.42,
    metalness: 0.35
  });
  const ruler = new THREE.Mesh(rulerGeo, rulerMat);
  ruler.position.set(0, 0.002, 1.72);
  ruler.receiveShadow = true;
  scene.add(ruler);

  // Crystal-clear slim catch cup on right side of workbench (zero milky r128 transmission)
  const beakerGroup = new THREE.Group();
  beakerGroup.position.set(1.96, 0, 0.55);
  const beakerGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.36, 24, 1, true),
    new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.16,
      roughness: 0.05,
      clearcoat: 1.0,
      side: THREE.FrontSide,
      depthWrite: false
    })
  );
  beakerGlass.position.y = 0.18;
  beakerGroup.add(beakerGlass);

  const beakerRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.006, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.45 })
  );
  beakerRim.rotation.x = Math.PI / 2;
  beakerRim.position.y = 0.36;
  beakerGroup.add(beakerRim);

  const beakerBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165, 0.165, 0.018, 24),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 })
  );
  beakerBase.position.y = 0.009;
  beakerGroup.add(beakerBase);

  const beakerWaterGeo = new THREE.CylinderGeometry(0.148, 0.148, 0.30, 20);
  beakerWaterGeo.translate(0, 0.15, 0);
  beakerWaterMesh = new THREE.Mesh(beakerWaterGeo, new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    transparent: true,
    opacity: 0.52,
    roughness: 0.12
  }));
  beakerWaterMesh.position.y = 0.018;
  beakerWaterMesh.scale.y = 0.18;
  beakerGroup.add(beakerWaterMesh);
  scene.add(beakerGroup);

  // Rubber vibration isolation damper feet at 4 corners
  const footGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.07, 16);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.9 });
  [
    [-2.1, -0.215, -1.75], [2.1, -0.215, -1.75],
    [-2.1, -0.215, 1.75], [2.1, -0.215, 1.75]
  ].forEach(([fx, fy, fz]) => {
    const foot = new THREE.Mesh(footGeo, footMat);
    foot.position.set(fx, fy, fz);
    scene.add(foot);
  });

  // Subtle recessed laboratory floor grid
  const grid = new THREE.GridHelper(11, 22, 0x1e293b, 0x111722);
  grid.position.y = -0.25;
  scene.add(grid);
}

// Shared geotechnical profile functions for the 30x30x30 cm flume cross-section
function getBedrockTopY(x, z) {
  return 0.28 + 0.012 * Math.sin(x * 4.2 + 0.4) * Math.cos(z * 3.5);
}

function getShearSurfaceY(x, z) {
  const zWave = 0.024 * Math.sin(z * 2.2 + x * 1.1);
  if (x <= -0.80) return 1.88 + zWave;
  if (x <= 0.45) {
    const t = (x + 0.80) / 1.25;
    return 1.88 - 0.90 * t - 0.045 * Math.sin(Math.PI * t) + zWave;
  }
  const u = (x - 0.45) / (INNER_HALF - 0.45);
  return 0.98 - 0.46 * u + 0.018 * Math.sin(z * 2.5);
}

function getSubsoilTopY(x, z) {
  const relief = 0.028 * Math.sin(x * 3.1 + z * 2.3) + 0.014 * Math.cos(x * 6.5 - z * 4.1);
  if (x <= -0.82) return 2.24 + relief;
  if (x < -0.75) {
    const s = (x + 0.82) / 0.07;
    const smoothS = s * s * (3 - 2 * s);
    return (2.24 + relief) * (1 - smoothS) + getShearSurfaceY(x, z) * smoothS;
  }
  return getShearSurfaceY(x, z);
}

function getWedgeLocalTopY(lx, z) {
  const worldX = WEDGE_REST.x + lx;
  const shearY = getShearSurfaceY(worldX, z);
  const t = THREE.MathUtils.clamp((lx + 0.62) / 1.25, 0, 1);
  const thickness = 0.36 * (1 - 0.38 * t);
  const microRelief = 0.026 * Math.sin(lx * 4.5 + z * 2.6) + 0.014 * Math.cos(lx * 8.0 - z * 5.2);
  return (shearY - WEDGE_REST.y) + thickness + microRelief;
}

// Indexed contoured solid block generator with optional per-vertex stratigraphic color
function createTerrainBlockGeometry({ xMin, xMax, zMin, zMax, nx = 28, nz = 18, topFn, bottomFn, colorFn }) {
  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];

  function pushFaceGrid(getPos, getUv, uSegs, vSegs, flipWinding, faceType) {
    const baseVertex = positions.length / 3;
    for (let iv = 0; iv <= vSegs; iv++) {
      const vt = iv / vSegs;
      for (let iu = 0; iu <= uSegs; iu++) {
        const ut = iu / uSegs;
        const [vx, vy, vz] = getPos(ut, vt);
        const [u, v] = getUv(ut, vt, vx, vy, vz);
        positions.push(vx, vy, vz);
        uvs.push(u, v);
        if (colorFn) {
          const [r, g, b] = colorFn(vx, vy, vz, faceType, vt);
          colors.push(r, g, b);
        }
      }
    }
    const stride = uSegs + 1;
    for (let iv = 0; iv < vSegs; iv++) {
      for (let iu = 0; iu < uSegs; iu++) {
        const p00 = baseVertex + iv * stride + iu;
        const p10 = p00 + 1;
        const p01 = p00 + stride;
        const p11 = p01 + 1;
        if (!flipWinding) {
          indices.push(p00, p01, p10, p10, p01, p11);
        } else {
          indices.push(p00, p10, p01, p10, p11, p01);
        }
      }
    }
  }

  // Top (+Y) & Bottom (-Y) surfaces
  pushFaceGrid(
    (ut, vt) => {
      const x = xMin + ut * (xMax - xMin);
      const z = zMin + vt * (zMax - zMin);
      return [x, topFn(x, z), z];
    },
    (ut, vt) => [ut * 1.4, vt * 1.4],
    nx, nz, false, 'top'
  );
  pushFaceGrid(
    (ut, vt) => {
      const x = xMin + ut * (xMax - xMin);
      const z = zMin + vt * (zMax - zMin);
      return [x, bottomFn(x, z), z];
    },
    (ut, vt) => [ut * 1.4, vt * 1.4],
    nx, nz, true, 'bottom'
  );

  // Front (+Z) & Back (-Z) glass cross-section faces (multi-row vertically for crisp stratigraphy)
  const vSideSegs = colorFn ? 5 : 1;
  pushFaceGrid(
    (ut, vt) => {
      const x = xMin + ut * (xMax - xMin);
      const b = bottomFn(x, zMax);
      const t = topFn(x, zMax);
      return [x, b + vt * (t - b), zMax];
    },
    (ut, vt, vx, vy) => [ut * 1.5, vy * 0.55],
    nx, vSideSegs, false, 'front'
  );
  pushFaceGrid(
    (ut, vt) => {
      const x = xMin + ut * (xMax - xMin);
      const b = bottomFn(x, zMin);
      const t = topFn(x, zMin);
      return [x, b + vt * (t - b), zMin];
    },
    (ut, vt, vx, vy) => [ut * 1.5, vy * 0.55],
    nx, vSideSegs, true, 'back'
  );

  // Left (-X) & Right (+X) cross-section faces
  pushFaceGrid(
    (ut, vt) => {
      const z = zMin + ut * (zMax - zMin);
      const b = bottomFn(xMin, z);
      const t = topFn(xMin, z);
      return [xMin, b + vt * (t - b), z];
    },
    (ut, vt, vx, vy) => [ut * 1.5, vy * 0.55],
    nz, vSideSegs, false, 'left'
  );
  pushFaceGrid(
    (ut, vt) => {
      const z = zMin + ut * (zMax - zMin);
      const b = bottomFn(xMax, z);
      const t = topFn(xMax, z);
      return [xMax, b + vt * (t - b), z];
    },
    (ut, vt, vx, vy) => [ut * 1.5, vy * 0.55],
    nz, vSideSegs, true, 'right'
  );

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  if (colorFn) {
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  }
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildRealisticSlope() {
  slopeGroup = new THREE.Group();
  scene.add(slopeGroup);

  // Procedural HD Soil & Rock PBR Texture Sets (high neutral albedo so vertexColors define earth strata!)
  const humusSet = createSoilTextureSet('humus', '#d6c3b3', 36, 101);
  const claySet = createSoilTextureSet('clay', '#d9c5b4', 32, 202);
  const bedrockSet = createSoilTextureSet('bedrock', '#94a3b8', 24, 303);
  const turfSet = createSoilTextureSet('turf', '#526b3d', 26, 404);

  // 1. Contoured Dark Basalt Gravel Drainage Bed (29x29 cm inner footprint)
  const bedrockGeo = createTerrainBlockGeometry({
    xMin: -INNER_HALF, xMax: INNER_HALF,
    zMin: -INNER_HALF, zMax: INNER_HALF,
    nx: 20, nz: 14,
    topFn: getBedrockTopY,
    bottomFn: () => TANK_BASE_Y + 0.002,
    colorFn: (x, y) => {
      const f = 0.22 + 0.08 * Math.sin(y * 22 + x * 4);
      return [f * 0.9, f * 0.95, f * 1.08];
    }
  });
  bedrockMesh = new THREE.Mesh(bedrockGeo, new THREE.MeshStandardMaterial({
    map: bedrockSet.map,
    bumpMap: bedrockSet.bumpMap,
    bumpScale: 0.045,
    vertexColors: true,
    roughness: 0.90
  }));
  bedrockMesh.receiveShadow = true;
  slopeGroup.add(bedrockMesh);

  // Natural Dark Crushed-Stone & River Pebbles in Toe Drainage Zone (earthy tones, zero harsh white blobs)
  const rockGeo = new THREE.DodecahedronGeometry(0.036, 0);
  const rockMats = [
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.88 }),
    new THREE.MeshStandardMaterial({ color: 0x3b2f26, roughness: 0.90 }),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
  ];
  const rng = createSeededRandom(555);
  for (let i = 0; i < 20; i++) {
    const pebble = new THREE.Mesh(rockGeo, rockMats[i % rockMats.length]);
    const px = 0.78 + rng() * 0.62;
    const pz = -1.30 + rng() * 2.60;
    pebble.position.set(px, getSubsoilTopY(px, pz) + 0.008, pz);
    pebble.scale.set(0.65 + rng() * 0.65, 0.38 + rng() * 0.32, 0.65 + rng() * 0.65);
    pebble.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    pebble.castShadow = true;
    pebble.receiveShadow = true;
    slopeGroup.add(pebble);
  }

  // Perforated Stainless Filter Plate at Toe Drain
  const drainPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.024, INNER_HALF * 2 - 0.06),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.78, roughness: 0.35 })
  );
  drainPlate.position.set(1.24, 0.52, 0);
  slopeGroup.add(drainPlate);

  // 2. Stratified Subsoil & Crest Crown with Vertex-Colored Soil Horizons
  const subsoilGeo = createTerrainBlockGeometry({
    xMin: -INNER_HALF, xMax: INNER_HALF,
    zMin: -INNER_HALF, zMax: INNER_HALF,
    nx: 34, nz: 18,
    topFn: getSubsoilTopY,
    bottomFn: (x, z) => getBedrockTopY(x, z) - 0.01,
    colorFn: (x, y, z, faceType, vt) => {
      if (faceType === 'top') {
        const mossPatch = 0.5 + 0.5 * Math.sin(x * 4.5 + z * 3.8) * Math.cos(x * 2.1 - z * 5.2);
        if (x < -0.78) {
          // Organic dark humus & patchy moss across undisturbed upper hill crest
          return [
            0.22 + mossPatch * 0.04,
            0.21 + mossPatch * 0.14,
            0.12 + mossPatch * 0.02
          ];
        }
        // Exposed moist clay along shear bedding & damp toe channel
        return [0.34, 0.21, 0.12];
      }
      // Cross-section strata bands: darker basal clay -> warm laterite clay -> dark organic top horizon
      const strata = Math.sin(y * 16 + Math.sin(x * 2.2) * 1.4) * 0.035;
      if (vt > 0.85 && x < -0.76) {
        return [0.24, 0.15, 0.09]; // Dark organic A-horizon humus cap
      }
      const shade = 0.75 + vt * 0.28;
      return [
        Math.min(0.65, 0.44 * shade + strata),
        Math.min(0.45, 0.25 * shade + strata * 0.6),
        Math.min(0.32, 0.15 * shade + strata * 0.4)
      ];
    }
  });
  subsoilMesh = new THREE.Mesh(subsoilGeo, new THREE.MeshStandardMaterial({
    map: claySet.map,
    bumpMap: claySet.bumpMap,
    bumpScale: 0.048,
    vertexColors: true,
    color: 0xffffff,
    roughness: 0.86
  }));
  subsoilMesh.castShadow = true;
  subsoilMesh.receiveShadow = true;
  slopeGroup.add(subsoilMesh);

  // Geotextile / dark clay bedding seam visible along front cross-section
  const seamPts = [];
  for (let i = 0; i <= 14; i++) {
    const sx = -0.80 + (i / 14) * 1.26;
    seamPts.push(new THREE.Vector3(sx, getShearSurfaceY(sx, INNER_HALF), INNER_HALF - 0.004));
  }
  const shearSeam = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seamPts), 24, 0.009, 6, false),
    new THREE.MeshBasicMaterial({ color: 0x1a100a, transparent: true, opacity: 0.72 })
  );
  slopeGroup.add(shearSeam);

  // 3. Upper Active Sliding Soil Wedge (Pivot Group at WEDGE_REST)
  slidingSoilWedge = new THREE.Group();
  slidingSoilWedge.position.set(WEDGE_REST.x, WEDGE_REST.y, 0);
  slopeGroup.add(slidingSoilWedge);

  const wedgeGeo = createTerrainBlockGeometry({
    xMin: -0.62, xMax: 0.63,
    zMin: -INNER_HALF + 0.01, zMax: INNER_HALF - 0.01,
    nx: 22, nz: 16,
    topFn: getWedgeLocalTopY,
    bottomFn: (lx, z) => getShearSurfaceY(WEDGE_REST.x + lx, z) - WEDGE_REST.y,
    colorFn: (lx, ly, z, faceType, vt) => {
      if (faceType === 'top') {
        return [0.23, 0.15, 0.09];
      }
      const band = Math.sin(ly * 18 + lx * 3.0) * 0.03;
      const topMix = vt > 0.72 ? 0.75 : 1.0;
      return [
        (0.46 * topMix) + band,
        (0.28 * topMix) + band * 0.6,
        (0.16 * topMix) + band * 0.4
      ];
    }
  });
  const wedgeMesh = new THREE.Mesh(wedgeGeo, new THREE.MeshStandardMaterial({
    map: humusSet.map,
    bumpMap: humusSet.bumpMap,
    bumpScale: 0.052,
    vertexColors: true,
    color: 0xffffff,
    roughness: 0.84
  }));
  wedgeMesh.castShadow = true;
  wedgeMesh.receiveShadow = true;
  slidingSoilWedge.add(wedgeMesh);
  slidingSoilWedge.material = wedgeMesh.material;

  // Natural Mottled Olive-Loam Topsoil Crust blending smoothly into the slope crest
  const turfGeo = createTerrainBlockGeometry({
    xMin: -0.62, xMax: 0.63,
    zMin: -INNER_HALF + 0.012, zMax: INNER_HALF - 0.012,
    nx: 22, nz: 16,
    topFn: (lx, z) => getWedgeLocalTopY(lx, z) + 0.026,
    bottomFn: (lx, z) => getWedgeLocalTopY(lx, z) - 0.008,
    colorFn: (lx, ly, z) => {
      const grass = 0.5 + 0.5 * Math.sin(lx * 6.0 + z * 4.5);
      return [
        0.24 - grass * 0.04,
        0.26 + grass * 0.14,
        0.13 + grass * 0.03
      ];
    }
  });
  turfMesh = new THREE.Mesh(turfGeo, new THREE.MeshStandardMaterial({
    map: turfSet.map,
    bumpMap: turfSet.bumpMap,
    bumpScale: 0.035,
    vertexColors: true,
    color: 0xffffff,
    roughness: 0.94
  }));
  turfMesh.castShadow = true;
  turfMesh.receiveShadow = true;
  slidingSoilWedge.add(turfMesh);

  // Miniature geotechnical movement marker pins on slope
  const pinGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.11, 8);
  const pinMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.72, roughness: 0.3 });
  [-0.44, -0.15, 0.16, 0.42].forEach((lx, idx) => {
    const pz = idx % 2 === 0 ? -0.78 : 0.78;
    const pin = new THREE.Mesh(pinGeo, pinMat);
    pin.position.set(lx, getWedgeLocalTopY(lx, pz) + 0.06, pz);
    pin.castShadow = true;
    slidingSoilWedge.add(pin);
  });

  // Loose earthy soil clumps / shale clods that tumble along lower chute during WASPADA / BAHAYA
  debrisClods = [];
  for (let i = 0; i < 10; i++) {
    const bx = 0.34 + rng() * 0.28;
    const bz = -1.10 + (i / 9) * 2.20;
    const by = getShearSurfaceY(bx, bz) + 0.022;
    const clod = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.026 + rng() * 0.018, 0),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x432818 : 0x3f342c, roughness: 0.92 })
    );
    clod.position.set(bx, by, bz);
    clod.scale.set(1.1, 0.65, 1.0);
    clod.userData = { restX: bx, restY: by, restZ: bz, phase: i * 0.7, speed: 0.75 + rng() * 0.5 };
    clod.castShadow = true;
    clod.visible = false;
    slopeGroup.add(clod);
    debrisClods.push(clod);
  }

  // 4. Physical Real-World IoT Sensor Instruments (scaled for 30x30x30 cm)
  buildAllDetailedSensors();

  // 5. Realistic Dark Scarp Fracture Crevice (replaces bright neon-pink tube worm)
  failureTensionCrack = new THREE.Group();
  const crackPts = [];
  for (let i = 0; i <= 10; i++) {
    const cz = -INNER_HALF + 0.05 + (i / 10) * (INNER_HALF * 2 - 0.10);
    const cx = -0.79 + Math.sin(i * 1.9) * 0.024;
    crackPts.push(new THREE.Vector3(cx, getSubsoilTopY(-0.82, cz) - 0.015, cz));
  }
  const creviceGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(crackPts), 28, 0.026, 7, false);
  const darkCrevice = new THREE.Mesh(
    creviceGeo,
    new THREE.MeshStandardMaterial({ color: 0x160c07, roughness: 0.98 })
  );
  failureTensionCrack.add(darkCrevice);

  // Broken clay clumps along torn scarp lip
  for (let i = 0; i < 8; i++) {
    const cz = -1.15 + (i / 7) * 2.30;
    const chunk = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.024 + rng() * 0.014, 0),
      new THREE.MeshStandardMaterial({ color: 0x3b2214, roughness: 0.94 })
    );
    chunk.position.set(-0.78 + (rng() - 0.5) * 0.04, getSubsoilTopY(-0.81, cz) + 0.005, cz);
    chunk.scale.set(1.2, 0.55, 1.1);
    failureTensionCrack.add(chunk);
  }
  failureTensionCrack.visible = false;
  slopeGroup.add(failureTensionCrack);

  // 6. Dynamic Phreatic Groundwater Saturation Table inside 30x30x30 cm tank
  const waterGeo = createTerrainBlockGeometry({
    xMin: -INNER_HALF + 0.005, xMax: INNER_HALF - 0.005,
    zMin: -INNER_HALF + 0.005, zMax: INNER_HALF - 0.005,
    nx: 18, nz: 10,
    topFn: (x) => {
      const u = (x + INNER_HALF) / (INNER_HALF * 2);
      return 1.38 - 1.06 * Math.pow(u, 0.88);
    },
    bottomFn: () => 0.0
  });
  groundwaterMesh = new THREE.Mesh(waterGeo, new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    clearcoat: 0.8,
    depthWrite: false
  }));
  groundwaterMesh.position.set(0, TANK_BASE_Y + 0.02, 0);
  groundwaterMesh.scale.y = 0.38;
  slopeGroup.add(groundwaterMesh);

  // 7. CRYSTAL-CLEAR 30x30x30 CM PMMA ACRYLIC AQUARIUM ENCLOSURE
  buildAcrylicFlumeTank();

  // 8. MITIGASI STRUKTURAL & VEGETATIF AKAR KUAT
  buildMitigationModels();
  applySiteVisuals();
}

function buildMitigationModels() {
  // Structural Mitigation: Concrete Retaining Wall & Weep Holes at Toe (x = 0.84)
  retainingWallGroup = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.78,
    metalness: 0.14
  });
  const wallWidthZ = INNER_HALF * 2 - 0.04;
  const wallMesh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.52, wallWidthZ), wallMat);
  wallMesh.position.set(0.84, 0.86, 0);
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  retainingWallGroup.add(wallMesh);

  const footing = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.12, wallWidthZ), wallMat);
  footing.position.set(0.88, 0.60, 0);
  footing.receiveShadow = true;
  retainingWallGroup.add(footing);

  const ribGeo = new THREE.BoxGeometry(0.13, 0.42, 0.08);
  [-0.85, 0, 0.85].forEach(zPos => {
    const rib = new THREE.Mesh(ribGeo, wallMat);
    rib.position.set(0.97, 0.82, zPos);
    rib.castShadow = true;
    retainingWallGroup.add(rib);
  });

  // PVC Weep-Hole Drain Pipes protruding from Retaining Wall
  const weepGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.07, 10);
  const weepMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 });
  [-0.55, 0.55].forEach(zPos => {
    const pipe = new THREE.Mesh(weepGeo, weepMat);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(0.94, 0.72, zPos);
    retainingWallGroup.add(pipe);
  });
  slopeGroup.add(retainingWallGroup);

  // Vegetative Mitigation: Natural Dark-Olive Vetiver Shrubs & Fibrous Roots
  vegetationGroup = new THREE.Group();
  slopeVegetationGroup = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x452917, roughness: 0.92 });
  const leafDarkMat = new THREE.MeshStandardMaterial({ color: 0x1c3a1d, roughness: 0.90 });
  const leafMidMat = new THREE.MeshStandardMaterial({ color: 0x2a4e26, roughness: 0.88 });
  const rootMat = new THREE.MeshStandardMaterial({ color: 0x3f2414, roughness: 0.94 });

  function makeVetiverSapling(scale, withFrontRoots = false) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.016 * scale, 0.028 * scale, 0.26 * scale, 7), trunkMat);
    trunk.position.y = 0.13 * scale;
    trunk.castShadow = true;
    tree.add(trunk);

    // Compact natural multi-tuft foliage (olive forest green, never cartoon mint blobs)
    const tufts = [
      { pos: [0, 0.30 * scale, 0], rad: 0.12 * scale, sy: 0.82, mat: leafDarkMat },
      { pos: [-0.07 * scale, 0.25 * scale, 0.05 * scale], rad: 0.095 * scale, sy: 0.75, mat: leafMidMat },
      { pos: [0.07 * scale, 0.26 * scale, -0.04 * scale], rad: 0.09 * scale, sy: 0.78, mat: leafDarkMat },
      { pos: [0.02 * scale, 0.38 * scale, 0.02 * scale], rad: 0.085 * scale, sy: 0.85, mat: leafMidMat }
    ];
    tufts.forEach(c => {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(c.rad, 1), c.mat);
      m.position.set(...c.pos);
      m.scale.set(1.15, c.sy, 1.05);
      m.castShadow = true;
      tree.add(m);
    });

    if (withFrontRoots) {
      [-0.07, -0.02, 0.03, 0.08].forEach(rx => {
        const rootCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0.01, 0),
          new THREE.Vector3(rx, -0.14 * scale, 0.015),
          new THREE.Vector3(rx * 1.35, -0.29 * scale, 0.02)
        ]);
        tree.add(new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 10, 0.006, 6, false), rootMat));
      });
    }
    return tree;
  }

  // Saplings rooted on upper stable crest
  [
    { x: -1.16, z: -0.68, scale: 0.82, roots: false },
    { x: -0.98, z: 0.44, scale: 0.74, roots: false },
    { x: -1.10, z: 1.34, scale: 0.72, roots: true }
  ].forEach(({ x, z, scale, roots }) => {
    const t = makeVetiverSapling(scale, roots);
    t.position.set(x, getSubsoilTopY(x, z), z);
    vegetationGroup.add(t);
  });
  slopeGroup.add(vegetationGroup);

  // Saplings rooted on the sliding slope wedge
  if (slidingSoilWedge) {
    [
      { lx: -0.26, pz: -0.66, scale: 0.70 },
      { lx: 0.18, pz: 0.64, scale: 0.64 }
    ].forEach(({ lx, pz, scale }) => {
      const t = makeVetiverSapling(scale, false);
      t.position.set(lx, getWedgeLocalTopY(lx, pz) + 0.015, pz);
      slopeVegetationGroup.add(t);
    });
    slidingSoilWedge.add(slopeVegetationGroup);
  }
}

function applySiteVisuals() {
  const soil = SOIL_PROFILES[state.siteConfig.soilType] || SOIL_PROFILES.lempung_berpasir;
  const white = new THREE.Color(0xffffff);
  if (subsoilMesh && subsoilMesh.material) {
    // Soft tint preserves stratified vertexColors without double-darkening
    subsoilMesh.material.color.copy(new THREE.Color(soil.subsoilColor)).lerp(white, 0.68);
  }
  if (slidingSoilWedge && slidingSoilWedge.material) {
    slidingSoilWedge.material.color.copy(new THREE.Color(soil.wedgeColor)).lerp(white, 0.68);
  }
  if (retainingWallGroup) {
    retainingWallGroup.visible = Boolean(state.siteConfig.hasRetainingWall);
  }
  const hasVeg = Boolean(state.siteConfig.hasDeepVegetation);
  if (vegetationGroup) vegetationGroup.visible = hasVeg;
  if (slopeVegetationGroup) slopeVegetationGroup.visible = hasVeg;
}

function buildAcrylicFlumeTank() {
  acrylicTankGroup = new THREE.Group();
  slopeGroup.add(acrylicTankGroup);
  acrylicMaterials = [];

  // Crystal-Clear PMMA Acrylic Glass (no milky r128 transmission washout)
  const acrylicMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.13,
    roughness: 0.04,
    metalness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 0.95,
    depthWrite: false,
    side: THREE.FrontSide
  });
  acrylicMat.userData = { hdOpacity: 0.13, xrayOpacity: 0.03 };
  acrylicMaterials.push(acrylicMat);

  // Polished 5mm Acrylic Cut-Edge Rim Highlights
  const cutEdgeMat = new THREE.MeshBasicMaterial({
    color: 0x67e8f9,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  cutEdgeMat.userData = { hdOpacity: 0.34, xrayOpacity: 0.18 };
  acrylicMaterials.push(cutEdgeMat);

  const edgeLineMat = new THREE.LineBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.38
  });
  edgeLineMat.userData = { hdOpacity: 0.38, xrayOpacity: 0.20 };
  acrylicMaterials.push(edgeLineMat);

  const midY = TANK_BASE_Y + MAKET_SIZE / 2; // 1.58 (exact 30 cm tank height)
  const innerSpan = MAKET_SIZE - WALL_THICK * 2;

  function addAcrylicPane(w, h, d, x, y, z) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const pane = new THREE.Mesh(geo, acrylicMat);
    pane.position.set(x, y, z);
    acrylicTankGroup.add(pane);

    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeLineMat);
    edges.position.copy(pane.position);
    acrylicTankGroup.add(edges);
    return pane;
  }

  // Exact 30 x 30 x 30 cm PMMA enclosure walls (5mm panel thickness)
  addAcrylicPane(innerSpan, MAKET_SIZE, WALL_THICK, 0, midY, HALF_TANK - WALL_THICK / 2);
  addAcrylicPane(innerSpan, MAKET_SIZE, WALL_THICK, 0, midY, -(HALF_TANK - WALL_THICK / 2));
  addAcrylicPane(WALL_THICK, MAKET_SIZE, MAKET_SIZE, -(HALF_TANK - WALL_THICK / 2), midY, 0);
  addAcrylicPane(WALL_THICK, MAKET_SIZE, MAKET_SIZE, HALF_TANK - WALL_THICK / 2, midY, 0);

  // Polished 5mm aqua refractive cut-edge strips at open top perimeter
  const topEdgeFront = new THREE.Mesh(new THREE.BoxGeometry(MAKET_SIZE, 0.016, WALL_THICK), cutEdgeMat);
  topEdgeFront.position.set(0, TANK_TOP_Y - 0.008, HALF_TANK - WALL_THICK / 2);
  acrylicTankGroup.add(topEdgeFront);

  const topEdgeBack = new THREE.Mesh(new THREE.BoxGeometry(MAKET_SIZE, 0.016, WALL_THICK), cutEdgeMat);
  topEdgeBack.position.set(0, TANK_TOP_Y - 0.008, -(HALF_TANK - WALL_THICK / 2));
  acrylicTankGroup.add(topEdgeBack);

  const topEdgeLeft = new THREE.Mesh(new THREE.BoxGeometry(WALL_THICK, 0.016, innerSpan), cutEdgeMat);
  topEdgeLeft.position.set(-(HALF_TANK - WALL_THICK / 2), TANK_TOP_Y - 0.008, 0);
  acrylicTankGroup.add(topEdgeLeft);

  const topEdgeRight = new THREE.Mesh(new THREE.BoxGeometry(WALL_THICK, 0.016, innerSpan), cutEdgeMat);
  topEdgeRight.position.set(HALF_TANK - WALL_THICK / 2, TANK_TOP_Y - 0.008, 0);
  acrylicTankGroup.add(topEdgeRight);

  // Laser-Etched 30x30 cm Calibration Grid Overlay on outer front wall
  const etchedGridMat = new THREE.MeshBasicMaterial({
    map: createAcrylicGridTexture(),
    transparent: true,
    opacity: 0.88,
    depthWrite: false
  });
  etchedGridMat.userData = { hdOpacity: 0.88, xrayOpacity: 0.30 };
  acrylicMaterials.push(etchedGridMat);

  const etchedGridPane = new THREE.Mesh(new THREE.PlaneGeometry(MAKET_SIZE, MAKET_SIZE), etchedGridMat);
  etchedGridPane.position.set(0, midY, HALF_TANK + 0.002);
  acrylicTankGroup.add(etchedGridPane);

  // Machined Base Pad underneath the 30x30x30 cm acrylic cube
  const baseTrayGeo = new THREE.BoxGeometry(MAKET_SIZE + 0.14, TANK_BASE_Y, MAKET_SIZE + 0.14);
  const baseTray = new THREE.Mesh(baseTrayGeo, new THREE.MeshStandardMaterial({
    color: 0x0b101a,
    roughness: 0.55,
    metalness: 0.35
  }));
  baseTray.position.set(0, TANK_BASE_Y / 2, 0);
  baseTray.receiveShadow = true;
  acrylicTankGroup.add(baseTray);

  // 4 Anodized Aluminum Corner L-Brackets + Stainless Hex Bolts
  const cornerMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.28 });
  const boltMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.92, roughness: 0.2 });
  const cornerGeo = new THREE.BoxGeometry(0.055, MAKET_SIZE + 0.02, 0.055);
  const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.018, 6);

  [
    [-HALF_TANK, HALF_TANK],
    [HALF_TANK, HALF_TANK],
    [-HALF_TANK, -HALF_TANK],
    [HALF_TANK, -HALF_TANK]
  ].forEach(([cx, cz]) => {
    const bracket = new THREE.Mesh(cornerGeo, cornerMat);
    bracket.position.set(cx, midY, cz);
    acrylicTankGroup.add(bracket);

    [TANK_BASE_Y + 0.18, TANK_TOP_Y - 0.18].forEach(by => {
      const bolt = new THREE.Mesh(boltGeo, boltMat);
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(cx + (cx > 0 ? 0.03 : -0.03), by, cz);
      acrylicTankGroup.add(bolt);
    });
  });

  // Right-Wall Drainage Valve + Flexible Silicone Runoff Tube -> Catch Cup
  const valvePipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.16, 16),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.22 })
  );
  valvePipe.rotation.z = Math.PI / 2;
  valvePipe.position.set(HALF_TANK + 0.06, 0.26, 0.55);
  acrylicTankGroup.add(valvePipe);

  const valveHandle = new THREE.Mesh(
    new THREE.BoxGeometry(0.10, 0.018, 0.032),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
  );
  valveHandle.position.set(HALF_TANK + 0.12, 0.31, 0.55);
  acrylicTankGroup.add(valveHandle);

  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(HALF_TANK + 0.14, 0.26, 0.55),
    new THREE.Vector3(HALF_TANK + 0.30, 0.25, 0.55),
    new THREE.Vector3(1.90, 0.38, 0.55),
    new THREE.Vector3(1.96, 0.18, 0.55)
  ]);
  const drainHose = new THREE.Mesh(
    new THREE.TubeGeometry(hoseCurve, 18, 0.018, 10, false),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, roughness: 0.2 })
  );
  acrylicTankGroup.add(drainHose);

  // Crystal-Clear Piezometer Pore-Pressure Column mounted on Front Acrylic Wall
  const piezometerTubeMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.22,
    roughness: 0.04,
    clearcoat: 1.0,
    depthWrite: false
  });
  piezometerTubeMat.userData = { hdOpacity: 0.22, xrayOpacity: 0.08 };
  acrylicMaterials.push(piezometerTubeMat);

  const piezoX = -0.35;
  const piezoZ = HALF_TANK + 0.05;
  const piezometerTube = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 1.80, 16), piezometerTubeMat);
  piezometerTube.position.set(piezoX, 1.24, piezoZ);
  acrylicTankGroup.add(piezometerTube);

  [0.52, 1.92].forEach(cy => {
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.055), cornerMat);
    clip.position.set(piezoX, cy, HALF_TANK + 0.028);
    acrylicTankGroup.add(clip);
  });

  const piezometerFluidGeo = new THREE.CylinderGeometry(0.022, 0.022, 1.0, 16);
  piezometerFluidGeo.translate(0, 0.5, 0);
  piezometerFluid = new THREE.Mesh(piezometerFluidGeo, new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
  piezometerFluid.position.set(piezoX, 0.34, piezoZ);
  piezometerFluid.scale.y = 0.45;
  acrylicTankGroup.add(piezometerFluid);
}

function buildRainSystem() {
  // Inverted U-Frame Aluminum Spray Gantry above the 30x30 cm open top
  const gantryMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.82, roughness: 0.28 });
  const manifoldMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.78, roughness: 0.25 });

  const gantryHeight = 0.22;
  [-HALF_TANK + 0.04, HALF_TANK - 0.04].forEach(gx => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, gantryHeight, 10), gantryMat);
    post.position.set(gx, TANK_TOP_Y + gantryHeight / 2 - 0.02, 0);
    slopeGroup.add(post);
  });

  const manifoldBar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, MAKET_SIZE, 16), manifoldMat);
  manifoldBar.rotation.z = Math.PI / 2;
  manifoldBar.position.set(0, TANK_TOP_Y + gantryHeight - 0.04, 0);
  slopeGroup.add(manifoldBar);

  // 3 Brass Spray Nozzles centered above the 30 cm flume span
  const nozzleY = TANK_TOP_Y + gantryHeight - 0.09;
  rainMistCones = [];
  [-0.75, 0.0, 0.75].forEach(nx => {
    const noz = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.024, 0.06, 12),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.22 })
    );
    noz.position.set(nx, nozzleY, 0);
    slopeGroup.add(noz);

    const mistCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.38, 1.15, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    mistCone.position.set(nx, nozzleY - 0.58, 0);
    mistCone.visible = false;
    slopeGroup.add(mistCone);
    rainMistCones.push(mistCone);
  });

  // Crisp Falling Raindrop Streaks (LineSegments inside 30x30x30 cm interior)
  const count = 280;
  rainGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 6);
  const streakLen = 0.14;

  for (let i = 0; i < count; i++) {
    const idx = i * 6;
    const rx = (Math.random() - 0.5) * (INNER_HALF * 2 - 0.12);
    const ry = 0.85 + Math.random() * 2.25;
    const rz = (Math.random() - 0.5) * (INNER_HALF * 2 - 0.12);
    positions[idx] = rx;
    positions[idx + 1] = ry;
    positions[idx + 2] = rz;
    positions[idx + 3] = rx + 0.015;
    positions[idx + 4] = ry - streakLen;
    positions[idx + 5] = rz;
  }

  rainGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  rainParticles = new THREE.LineSegments(rainGeometry, new THREE.LineBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.72
  }));
  rainParticles.visible = false;
  slopeGroup.add(rainParticles);
}

// Camera View Presets with Smooth Transition for 30x30x30 cm Cube
function setCameraView(preset) {
  let targetPos, targetLook;
  if (preset === 'iso') {
    targetPos = new THREE.Vector3(4.15, 2.75, 4.95);
    targetLook = new THREE.Vector3(0.05, 1.42, 0);
  } else if (preset === 'front') {
    targetPos = new THREE.Vector3(0, 1.50, 5.05);
    targetLook = new THREE.Vector3(0, 1.50, 0);
  } else if (preset === 'top') {
    targetPos = new THREE.Vector3(0, 5.65, 0.20);
    targetLook = new THREE.Vector3(0, 1.40, 0);
  }

  if (targetPos && targetLook) {
    state.cameraTarget = { pos: targetPos, look: targetLook };
  }

  // Update button active styling
  ['btn-view-iso', 'btn-view-front', 'btn-view-top'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('is-active', id === `btn-view-${preset}`);
  });
}

function setupCameraControls() {
  const btnIso = document.getElementById('btn-view-iso');
  if (btnIso) btnIso.addEventListener('click', () => setCameraView('iso'));

  const btnFront = document.getElementById('btn-view-front');
  if (btnFront) btnFront.addEventListener('click', () => setCameraView('front'));

  const btnTop = document.getElementById('btn-view-top');
  if (btnTop) btnTop.addEventListener('click', () => setCameraView('top'));

  const btnAcrylic = document.getElementById('btn-toggle-acrylic');
  if (btnAcrylic) {
    btnAcrylic.addEventListener('click', () => {
      state.acrylicMode = (state.acrylicMode + 1) % 3;
      const acrylicLabel = document.getElementById('acrylic-label');
      if (state.acrylicMode === 0) {
        if (acrylicLabel) acrylicLabel.textContent = 'Akrilik: HD';
        btnAcrylic.classList.remove('is-active');
        if (acrylicTankGroup) acrylicTankGroup.visible = true;
        acrylicMaterials.forEach(m => {
          m.opacity = m.userData.hdOpacity ?? 0.13;
        });
      } else if (state.acrylicMode === 1) {
        if (acrylicLabel) acrylicLabel.textContent = 'Akrilik: X-Ray';
        btnAcrylic.classList.add('is-active');
        if (acrylicTankGroup) acrylicTankGroup.visible = true;
        acrylicMaterials.forEach(m => {
          m.opacity = m.userData.xrayOpacity ?? 0.03;
        });
      } else {
        if (acrylicLabel) acrylicLabel.textContent = 'Tanpa Akrilik';
        btnAcrylic.classList.add('is-active');
        if (acrylicTankGroup) acrylicTankGroup.visible = false;
      }
    });
  }

  const btnLabels = document.getElementById('btn-toggle-labels');
  if (btnLabels) {
    let labelsVisible = true;
    btnLabels.addEventListener('click', () => {
      labelsVisible = !labelsVisible;
      const labelsLabel = document.getElementById('labels-label');
      if (labelsLabel) labelsLabel.textContent = labelsVisible ? 'Label: On' : 'Label: Off';
      btnLabels.classList.toggle('is-active', labelsVisible);
      sensorSprites.forEach(sprite => { sprite.visible = labelsVisible; });
    });
  }
}

function onWindowResize() {
  const container = document.getElementById('three-container');
  if (!container || !renderer || !camera || container.clientWidth === 0 || container.clientHeight === 0) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}

let animClock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);

  const delta = animClock.getDelta();
  const time = animClock.getElapsedTime();

  // Smooth Camera Lerping towards target preset
  if (state.cameraTarget) {
    camera.position.lerp(state.cameraTarget.pos, 0.08);
    controls.target.lerp(state.cameraTarget.look, 0.08);
    if (
      camera.position.distanceTo(state.cameraTarget.pos) < 0.05 &&
      controls.target.distanceTo(state.cameraTarget.look) < 0.05
    ) {
      state.cameraTarget = null;
    }
  }

  if (slopeGroup && slidingSoilWedge) {
    // Pastikan kotak akrilik 30x30x30 cm tetap rata di atas meja uji; hanya massa tanah & probe MPU yang bergerak
    slopeGroup.rotation.set(0, 0, 0);

    const excessPitch = Math.max(0, state.pitch - 2.0);
    const targetRollRad = THREE.MathUtils.degToRad(state.roll * 0.35);

    if (state.status === 'BAHAYA') {
      const targetRotZ = -THREE.MathUtils.degToRad(Math.min(24, Math.max(12, excessPitch)));
      slidingSoilWedge.position.x = THREE.MathUtils.lerp(slidingSoilWedge.position.x, WEDGE_REST.x + 0.41, 0.08);
      slidingSoilWedge.position.y = THREE.MathUtils.lerp(slidingSoilWedge.position.y, WEDGE_REST.y - 0.20, 0.08);
      slidingSoilWedge.rotation.z = THREE.MathUtils.lerp(slidingSoilWedge.rotation.z, targetRotZ, 0.08);
      slidingSoilWedge.rotation.x = THREE.MathUtils.lerp(slidingSoilWedge.rotation.x, targetRollRad, 0.08);
      failureTensionCrack.visible = true;
      failureTensionCrack.scale.set(1, 1, 1);
    } else if (state.status === 'WASPADA') {
      const targetRotZ = -THREE.MathUtils.degToRad(Math.min(11, Math.max(3, excessPitch * 0.72)));
      slidingSoilWedge.position.x = THREE.MathUtils.lerp(slidingSoilWedge.position.x, WEDGE_REST.x + 0.13, 0.05);
      slidingSoilWedge.position.y = THREE.MathUtils.lerp(slidingSoilWedge.position.y, WEDGE_REST.y - 0.05, 0.05);
      slidingSoilWedge.rotation.z = THREE.MathUtils.lerp(slidingSoilWedge.rotation.z, targetRotZ, 0.05);
      slidingSoilWedge.rotation.x = THREE.MathUtils.lerp(slidingSoilWedge.rotation.x, targetRollRad, 0.05);
      failureTensionCrack.visible = true;
      failureTensionCrack.scale.set(1, 0.65, 1);
    } else {
      const targetRotZ = -THREE.MathUtils.degToRad(Math.min(5, excessPitch * 0.45));
      slidingSoilWedge.position.x = THREE.MathUtils.lerp(slidingSoilWedge.position.x, WEDGE_REST.x, 0.1);
      slidingSoilWedge.position.y = THREE.MathUtils.lerp(slidingSoilWedge.position.y, WEDGE_REST.y, 0.1);
      slidingSoilWedge.rotation.z = THREE.MathUtils.lerp(slidingSoilWedge.rotation.z, targetRotZ, 0.1);
      slidingSoilWedge.rotation.x = THREE.MathUtils.lerp(slidingSoilWedge.rotation.x, targetRollRad, 0.1);
      failureTensionCrack.visible = false;
    }

    // Dynamic wet soil saturation sheen based on Volumetric Water Content (VWC)
    const wetness = state.moisture / 100;
    if (slidingSoilWedge.material) {
      slidingSoilWedge.material.roughness = THREE.MathUtils.lerp(slidingSoilWedge.material.roughness, 0.88 - wetness * 0.44, 0.06);
    }
    if (subsoilMesh && subsoilMesh.material) {
      subsoilMesh.material.roughness = THREE.MathUtils.lerp(subsoilMesh.material.roughness, 0.90 - wetness * 0.38, 0.06);
    }

    // Animate tumbling debris boulders along the lower toe slope during creep/collapse
    if (debrisClods.length > 0) {
      const hasWall = Boolean(retainingWallGroup && retainingWallGroup.visible);
      const maxAdvance = state.status === 'BAHAYA' ? (hasWall ? 0.36 : 0.72) : (state.status === 'WASPADA' ? 0.20 : 0);
      const isActive = state.status === 'BAHAYA' || state.status === 'WASPADA';
      debrisClods.forEach(clod => {
        clod.visible = isActive;
        if (isActive) {
          const cycle = (time * clod.userData.speed + clod.userData.phase) % 1.0;
          const cx = clod.userData.restX + cycle * maxAdvance;
          const cy = getShearSurfaceY(cx, clod.userData.restZ) + 0.022;
          clod.position.set(cx, cy, clod.userData.restZ);
          clod.rotation.z -= delta * (state.status === 'BAHAYA' ? 6.5 : 2.2);
          clod.rotation.x += delta * 1.4;
        }
      });
    }

    // Keep MPU-6050 jumper cable anchored to capsule when soil wedge shifts
    if (mpuWire) {
      const currentAnchor = getMpuAnchorInSlope();
      if (currentAnchor.distanceTo(lastMpuAnchor) > 0.015) {
        const nextCurve = new THREE.CatmullRomCurve3(getMpuWireCurvePoints(currentAnchor));
        const oldGeo = mpuWire.geometry;
        mpuWire.geometry = new THREE.TubeGeometry(nextCurve, 28, 0.0055, 8, false);
        oldGeo.dispose();
        lastMpuAnchor.copy(currentAnchor);
      }
    }
  }

  // Groundwater Saturation Level, Piezometer Column & Benchtop Catch Beaker
  if (groundwaterMesh) {
    const targetWaterScale = 0.20 + (state.moisture / 100) * 0.80;
    groundwaterMesh.scale.y = THREE.MathUtils.lerp(groundwaterMesh.scale.y, targetWaterScale, 0.05);
  }
  if (piezometerFluid) {
    const targetScale = 0.14 + (state.moisture / 100) * 1.48;
    piezometerFluid.scale.y = THREE.MathUtils.lerp(piezometerFluid.scale.y, targetScale, 0.05);
  }
  if (beakerWaterMesh) {
    const targetBeaker = Math.min(0.95, 0.18 + (state.moisture / 100) * 0.42 + (state.rain / 100) * 0.30);
    beakerWaterMesh.scale.y = THREE.MathUtils.lerp(beakerWaterMesh.scale.y, targetBeaker, 0.04);
  }

  // LED Beacon on MPU-6050 & ESP32 Blue Telemetry LED
  if (sensorLedMesh) {
    if (state.status === 'BAHAYA') {
      sensorLedMesh.material.color.setHex(0xef4444);
      sensorLedMesh.visible = (Math.sin(time * 14) > 0);
    } else if (state.status === 'WASPADA') {
      sensorLedMesh.material.color.setHex(0xf59e0b);
      sensorLedMesh.visible = (Math.sin(time * 6) > 0);
    } else {
      sensorLedMesh.material.color.setHex(0x10b981);
      sensorLedMesh.visible = true;
    }
  }
  if (esp32LedBlue) {
    esp32LedBlue.visible = (Math.sin(time * 10) > -0.2);
  }
  if (sirenStrobeLight && sirenBeaconMesh) {
    if (state.sirenMode === 'LANDSLIDE_DANGER') {
      const strobe = Math.sin(time * 16) > 0 ? 3.5 : 0.25;
      sirenStrobeLight.color.setHex(0xef4444);
      sirenStrobeLight.intensity = strobe;
      sirenBeaconMesh.material.color.setHex(strobe > 1 ? 0xffffff : 0xef4444);
    } else if (state.sirenMode === 'RAIN_CAUTION') {
      const pulse = Math.sin(time * 5) > 0 ? 1.8 : 0.15;
      sirenStrobeLight.color.setHex(0xf59e0b);
      sirenStrobeLight.intensity = pulse;
      sirenBeaconMesh.material.color.setHex(pulse > 1 ? 0xfbbf24 : 0xd97706);
    } else {
      sirenStrobeLight.intensity = 0;
      sirenBeaconMesh.material.color.setHex(0xef4444);
    }
  }

  // Falling rain streaks & mist cones inside 30x30x30 cm interior
  const isRaining = state.rain > 0;
  if (rainParticles) rainParticles.visible = isRaining;
  rainMistCones.forEach(cone => {
    cone.visible = isRaining;
    if (isRaining) {
      cone.scale.x = 1.0 + Math.sin(time * 8) * 0.08;
      cone.scale.z = 1.0 + Math.cos(time * 8) * 0.08;
    }
  });

  if (rainParticles && isRaining) {
    const pos = rainGeometry.attributes.position.array;
    const dropSpeed = 0.095 * (state.rain / 50 + 0.55);
    const streakLen = 0.14;
    for (let i = 0; i < pos.length; i += 6) {
      pos[i + 1] -= dropSpeed;
      pos[i + 4] -= dropSpeed;
      if (pos[i + 4] < 0.72) {
        const ny = 2.95 + Math.random() * 0.24;
        pos[i + 1] = ny;
        pos[i + 4] = ny - streakLen;
      }
    }
    rainGeometry.attributes.position.needsUpdate = true;
  }

  controls.update();
  renderer.render(scene, camera);
}


// ==========================================
// 2. CHART.JS REAL-TIME TELEMETRY
// ==========================================
let telemetryChart;
const maxDataPoints = 30;

function initTelemetryChart() {
  const ctx = document.getElementById('telemetryChart').getContext('2d');
  const labels = Array.from({ length: maxDataPoints }, (_, i) => `-${maxDataPoints - i}s`);
  const initialPitch = Array(maxDataPoints).fill(state.pitch);
  const initialMoist = Array(maxDataPoints).fill(state.moisture);

  telemetryChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Pitch (°)',
          data: initialPitch,
          borderColor: '#38bdf8',
          borderWidth: 1.8,
          tension: 0.25,
          pointRadius: 0,
          yAxisID: 'y'
        },
        {
          label: 'Kelembapan (%)',
          data: initialMoist,
          borderColor: '#60a5fa',
          borderWidth: 1.5,
          borderDash: [3, 3],
          tension: 0.25,
          pointRadius: 0,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      plugins: {
        legend: {
          labels: { color: '#94a3b8', font: { size: 10, family: 'JetBrains Mono' }, boxWidth: 10 }
        },
        tooltip: { mode: 'index', intersect: false }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.03)' },
          ticks: { color: '#64748b', font: { size: 9, family: 'JetBrains Mono' } }
        },
        y: {
          type: 'linear',
          position: 'left',
          min: 0,
          max: 40,
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: '#38bdf8', font: { size: 9, family: 'JetBrains Mono' } }
        },
        y1: {
          type: 'linear',
          position: 'right',
          min: 0,
          max: 100,
          grid: { drawOnChartArea: false },
          ticks: { color: '#60a5fa', font: { size: 9, family: 'JetBrains Mono' } }
        }
      }
    }
  });
}

function updateChart() {
  if (!telemetryChart) return;
  const datasets = telemetryChart.data.datasets;
  datasets[0].data.shift();
  datasets[0].data.push(state.pitch);

  datasets[1].data.shift();
  datasets[1].data.push(state.moisture);

  telemetryChart.update();
}


// ==========================================
// 3. CLASSIFICATION & EVALUATION
// ==========================================
function evaluateMLComparison(th = computeAdaptiveThresholds()) {
  const { pitch, moisture, rain, rainDuration, vibration } = state;

  // Ensemble 5 Decision Trees (Random Forest Adaptif terhadap Site Profile + Durasi Hujan)
  const treeVotes = [
    // Tree 1: Kemiringan & deformasi geser terhadap batas kritis lokasi
    pitch >= th.critPitch * 0.96 ? 'BAHAYA' : pitch >= th.warnPitch * 0.95 ? 'WASPADA' : 'AMAN',
    // Tree 2: Interaksi saturasi pori + kemiringan + kondisi tanah lokasi
    (moisture >= th.critMoist && pitch >= th.warnPitch) || pitch >= th.critPitch
      ? 'BAHAYA'
      : (moisture >= th.warnMoist && pitch >= th.warnPitch * 0.75) || moisture >= th.critMoist * 0.92
        ? 'WASPADA'
        : 'AMAN',
    // Tree 3: Getaran seismik & durasi hujan lebat >= 3 jam
    vibration >= th.critVibration || (vibration >= th.critVibration * 0.65 && moisture >= th.critMoist)
      ? 'BAHAYA'
      : (rain >= th.heavyRainThreshold && rainDuration >= th.rainDurationLimit) || vibration >= 0.08
        ? 'WASPADA'
        : 'AMAN',
    // Tree 4: Infiltrasi hujan > 3 jam & kejenuhan pori kritis
    (moisture >= th.critMoist && pitch >= th.warnPitch + 1.5) || (rainDuration >= 4.0 && moisture >= th.critMoist && pitch >= th.warnPitch)
      ? 'BAHAYA'
      : moisture >= th.warnMoist || (rain >= th.heavyRainThreshold && rainDuration >= th.rainDurationLimit)
        ? 'WASPADA'
        : 'AMAN',
    // Tree 5: Aturan terpadu adaptif site + jarak aman 2H
    pitch >= th.critPitch || vibration >= th.critVibration || (moisture >= th.critMoist && pitch >= th.warnPitch + 2.0)
      ? 'BAHAYA'
      : pitch >= th.warnPitch || moisture >= th.warnMoist || (rain >= th.heavyRainThreshold && rainDuration >= th.rainDurationLimit) || rain > 55
        ? 'WASPADA'
        : 'AMAN'
  ];

  const counts = { AMAN: 0, WASPADA: 0, BAHAYA: 0 };
  treeVotes.forEach(vote => { counts[vote]++; });

  let rfStatus = 'AMAN';
  if (counts.BAHAYA >= counts.WASPADA && counts.BAHAYA >= counts.AMAN) {
    rfStatus = 'BAHAYA';
  } else if (counts.WASPADA >= counts.AMAN) {
    rfStatus = 'WASPADA';
  }

  const consensusRatio = counts[rfStatus] / treeVotes.length;
  const rfConfidence = (82 + consensusRatio * 15.4).toFixed(1);

  // Baseline Pembanding: Aturan Ambang Statis Global (15.0° / 70% / 0.60g tanpa kalibrasi lokasi & durasi 3 jam)
  let baseStatus = 'AMAN';
  if (pitch >= 15.0 || vibration > 0.6) {
    baseStatus = 'BAHAYA';
  } else if (pitch >= 6.0 || moisture >= 70 || rain > 55) {
    baseStatus = 'WASPADA';
  }

  return { rfStatus, rfConfidence, baseStatus };
}

function getStatusColorClass(status) {
  if (status === 'BAHAYA') return 'text-rose-400 font-bold';
  if (status === 'WASPADA') return 'text-amber-400 font-bold';
  return 'text-emerald-400 font-bold';
}

function evaluateSystemStatus() {
  const prevStatus = state.status;
  const prevSirenMode = state.sirenMode;
  const th = computeAdaptiveThresholds();

  const isHeavyRain3h = state.rain >= th.heavyRainThreshold && state.rainDuration >= th.rainDurationLimit;

  if (
    state.pitch >= th.critPitch ||
    (state.moisture >= th.critMoist && state.pitch >= th.warnPitch + 2.0) ||
    state.vibration >= th.critVibration
  ) {
    state.status = 'BAHAYA';
    state.sirenMode = 'LANDSLIDE_DANGER';
  } else if (
    isHeavyRain3h ||
    state.pitch >= th.warnPitch ||
    state.moisture >= th.warnMoist ||
    state.rain > 55
  ) {
    state.status = 'WASPADA';
    state.sirenMode = isHeavyRain3h ? 'RAIN_CAUTION' : 'WARNING_BEEP';
  } else {
    state.status = 'AMAN';
    state.sirenMode = 'NONE';
  }

  state.landslideType = predictLandslideType(th);

  if (prevStatus !== state.status || prevSirenMode !== state.sirenMode) {
    const loc = state.siteConfig.locationName;
    const destana = state.siteConfig.destanaName;

    if (state.status === 'BAHAYA') {
      addIncident(
        'P1',
        `[SIRINE LONGSOR + SMS ${destana}] BAHAYA di ${loc}: Potensi ${state.landslideType}! Pitch ${state.pitch.toFixed(1)}° (Batas >${th.critPitch}°), Getar ${state.vibration.toFixed(2)}g. Evakuasi segera!`
      );
      SoundEngine.triggerLandslideRumble(1.0);
      SoundEngine.playESP32Buzzer('critical');
      SoundEngine.updateSiren('LANDSLIDE_DANGER');
      if (state.leadTimeSeconds === 0) state.leadTimeSeconds = 1;
    } else if (state.status === 'WASPADA' && state.sirenMode === 'RAIN_CAUTION') {
      addIncident(
        'P2',
        `[SIRINE HUJAN + SMS ${destana}] HATI-HATI di ${loc}: Hujan lebat ${state.rain}% berlangsung ${state.rainDuration.toFixed(1)} jam (>=3 jam). Waspada retakan awal (${state.landslideType}).`
      );
      SoundEngine.triggerLandslideRumble(0.35);
      SoundEngine.updateSiren('RAIN_CAUTION');
      if (state.leadTimeSeconds === 0) state.leadTimeSeconds = 1;
    } else if (state.status === 'WASPADA') {
      addIncident(
        'P2',
        `[SMS ${destana}] WASPADA di ${loc}: Kelembapan ${state.moisture}% (Batas >${th.warnMoist}%) / Pitch ${state.pitch.toFixed(1)}°. Terdeteksi gejala ${state.landslideType}.`
      );
      SoundEngine.triggerLandslideRumble(0.45);
      SoundEngine.playESP32Buzzer('warning');
      SoundEngine.updateSiren('WARNING_BEEP');
      if (state.leadTimeSeconds === 0) state.leadTimeSeconds = 1;
    } else if (state.status === 'AMAN') {
      addIncident('INFO', `STATUS NORMAL (${loc}): Lereng kembali stabil (Pitch: ${state.pitch.toFixed(1)}°). Sirine dimatikan.`);
      SoundEngine.playESP32Buzzer('info');
      SoundEngine.updateSiren('NONE');
      state.leadTimeSeconds = 0;
    }
  }

  if (rainParticles) rainParticles.visible = state.rain > 0;
  updateDOMUI(th);
}

function updateDOMUI(th = computeAdaptiveThresholds()) {
  const cfg = state.siteConfig;

  document.getElementById('val-pitch').textContent = `${state.pitch.toFixed(1)}°`;
  document.getElementById('val-roll').textContent = `${state.roll.toFixed(1)}°`;
  document.getElementById('val-moisture').textContent = `${state.moisture}%`;
  document.getElementById('bar-moisture').style.width = `${state.moisture}%`;
  document.getElementById('val-rain').textContent = `${state.rain}%`;
  document.getElementById('val-rain-duration').textContent = `${state.rainDuration.toFixed(1)}j`;
  document.getElementById('val-vibe').textContent = `${state.vibration.toFixed(2)}g`;
  document.getElementById('val-leadtime').textContent = `${state.leadTimeSeconds}s`;

  // Update adaptive site labels & thresholds on header & telemetry strip
  const headerSummary = document.getElementById('header-site-summary');
  if (headerSummary) {
    headerSummary.innerHTML = `Lokasi: <strong class="text-slate-200 font-medium">${cfg.locationName}</strong> &bull; ${th.soil.shortLabel} (${cfg.slopeAngle}°) &bull; ${cfg.destanaName}`;
  }
  const critPitchEl = document.getElementById('val-crit-pitch-limit');
  if (critPitchEl) critPitchEl.textContent = `>${th.critPitch.toFixed(1)}°`;
  const soilLabelEl = document.getElementById('val-soil-type-label');
  if (soilLabelEl) soilLabelEl.textContent = th.soil.shortLabel;
  const critMoistEl = document.getElementById('val-crit-moist-limit');
  if (critMoistEl) critMoistEl.textContent = `>${th.warnMoist}% / ${th.critMoist}%`;

  const badgeRainDur = document.getElementById('badge-rain-duration');
  if (badgeRainDur) {
    if (state.rain >= th.heavyRainThreshold && state.rainDuration >= th.rainDurationLimit) {
      badgeRainDur.textContent = 'HUJAN >=3 JAM';
      badgeRainDur.className = 'px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-950/80 text-amber-300 border border-amber-700';
    } else if (state.rain > 0) {
      badgeRainDur.textContent = state.rain >= th.heavyRainThreshold ? 'HUJAN LEBAT' : 'GERIMIS';
      badgeRainDur.className = 'px-1.5 py-0.5 rounded text-[10px] font-mono bg-sky-950/80 text-sky-300 border border-sky-800';
    } else {
      badgeRainDur.textContent = 'KERING';
      badgeRainDur.className = 'px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#0b0f17] text-slate-400 border border-[#1e2636]';
    }
  }

  const tiltRate = (state.status === 'BAHAYA') ? '2.45°/s' : (state.status === 'WASPADA') ? '0.40°/s' : '0.04°/s';
  document.getElementById('val-tilt-rate').textContent = tiltRate;
  document.getElementById('val-spray-status').textContent = state.rain > 0 ? `Aktif (${state.rain}%)` : 'Off';

  const mlResult = evaluateMLComparison(th);
  const valConfEl = document.getElementById('val-confidence');
  if (valConfEl) {
    valConfEl.textContent = `${mlResult.rfConfidence}%`;
    valConfEl.className = getStatusColorClass(mlResult.rfStatus);
  }

  const mlRfEl = document.getElementById('ml-rf-pred');
  mlRfEl.textContent = `${mlResult.rfStatus} (${mlResult.rfConfidence}%)`;
  mlRfEl.className = getStatusColorClass(mlResult.rfStatus);

  const mlBaseEl = document.getElementById('ml-base-pred');
  mlBaseEl.textContent = mlResult.baseStatus;
  mlBaseEl.className = getStatusColorClass(mlResult.baseStatus);

  // Sync HUD & 2D Schematic site indicators
  const hudSiteName = document.getElementById('hud-site-name');
  if (hudSiteName) hudSiteName.textContent = cfg.locationName;
  const hudSiteSoil = document.getElementById('hud-site-soil');
  if (hudSiteSoil) hudSiteSoil.textContent = `${th.soil.shortLabel} (${cfg.slopeAngle}°)`;
  const hud2H = document.getElementById('hud-2h-status');
  if (hud2H) {
    hud2H.textContent = th.isWithinDangerZone
      ? `Rumah ${cfg.houseDistance}m (< 2H: ${th.safeDistance}m - RAWAN)`
      : `Rumah ${cfg.houseDistance}m (≥ 2H: ${th.safeDistance}m - AMAN)`;
    hud2H.className = th.isWithinDangerZone ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold';
  }

  const twodBadge = document.getElementById('twod-site-badge');
  if (twodBadge) twodBadge.textContent = `${cfg.locationName} • ${th.soil.shortLabel} (${cfg.slopeAngle}°)`;
  const svgWall = document.getElementById('svg-retaining-wall');
  if (svgWall) svgWall.classList.toggle('hidden', !cfg.hasRetainingWall);
  const svgVeg = document.getElementById('svg-vegetation');
  if (svgVeg) svgVeg.classList.toggle('hidden', !cfg.hasDeepVegetation);
  const svg2HLabel = document.getElementById('svg-2h-label');
  if (svg2HLabel) {
    svg2HLabel.textContent = `Batas Aman ≥ 2H (${th.safeDistance}m)`;
    svg2HLabel.setAttribute('fill', th.isWithinDangerZone ? '#f59e0b' : '#10b981');
  }
  const svgHouseDistText = document.getElementById('svg-house-dist-text');
  if (svgHouseDistText) {
    svgHouseDistText.textContent = `Rumah ${cfg.houseDistance}m`;
    svgHouseDistText.setAttribute('fill', th.isWithinDangerZone ? '#fca5a5' : '#86efac');
  }
  const svgHouse = document.getElementById('svg-house');
  if (svgHouse) {
    svgHouse.setAttribute('transform', th.isWithinDangerZone ? 'translate(454, 188)' : 'translate(518, 188)');
    const roof = svgHouse.querySelector('polygon');
    const body = svgHouse.querySelector('rect');
    if (roof) roof.setAttribute('fill', th.isWithinDangerZone ? '#ef4444' : '#10b981');
    if (body) body.setAttribute('stroke', th.isWithinDangerZone ? '#ef4444' : '#10b981');
  }

  // Sinkronkan telemetri live pada modal inspektor jika sedang terbuka
  const modal = document.getElementById('device-modal');
  if (modal && !modal.classList.contains('hidden')) {
    const info = getSensorDetailsData(state.activeSensorKey);
    document.getElementById('modal-sensor-telem').textContent = info.telemetry;
  }

  // Badge Tipe Longsor & Tipe Sirine pada Strip Triase
  const badgeType = document.getElementById('badge-landslide-type');
  if (badgeType) {
    badgeType.textContent = `Pola: ${state.landslideType}`;
    badgeType.className =
      state.status === 'BAHAYA'
        ? 'px-2 py-0.5 rounded bg-rose-950/70 text-rose-300 border border-rose-800/80 font-medium'
        : state.status === 'WASPADA'
          ? 'px-2 py-0.5 rounded bg-amber-950/70 text-amber-300 border border-amber-800/80 font-medium'
          : 'px-2 py-0.5 rounded bg-[#0b0f17] text-slate-300 border border-[#1e2636] font-medium';
  }

  const badgeSiren = document.getElementById('badge-siren-type');
  if (badgeSiren) {
    if (state.sirenMode === 'LANDSLIDE_DANGER') {
      badgeSiren.textContent = 'Sirine Longsor (Evakuasi)';
      badgeSiren.className = 'px-2 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-700 font-medium';
    } else if (state.sirenMode === 'RAIN_CAUTION') {
      badgeSiren.textContent = 'Sirine Hujan (>=3j Hati-Hati)';
      badgeSiren.className = 'px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-700 font-medium';
    } else if (state.sirenMode === 'WARNING_BEEP') {
      badgeSiren.textContent = 'Beep Sensor P2';
      badgeSiren.className = 'px-2 py-0.5 rounded bg-amber-950/50 text-amber-300 border border-amber-800/70 font-medium';
    } else {
      badgeSiren.textContent = 'Sirine: Standby';
      badgeSiren.className = 'px-2 py-0.5 rounded bg-[#0b0f17] text-slate-400 border border-[#1e2636] font-medium';
    }
  }

  const cardAlert = document.getElementById('card-alert');
  const badgeP = document.getElementById('badge-alert-p');
  const textAlert = document.getElementById('text-alert-status');
  const textDesc = document.getElementById('text-alert-desc');
  const hudShear = document.getElementById('hud-shear-warning');
  const hudNode = document.getElementById('hud-node-status');
  const svgDot = document.getElementById('svg-node-dot');
  const svgPulse = document.getElementById('svg-pulse-ring');

  cardAlert.classList.remove('border-amber-500/60', 'border-rose-500/70');

  if (state.status === 'BAHAYA') {
    cardAlert.classList.add('border-rose-500/70');
    badgeP.className = 'px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-rose-950/80 text-rose-400 border border-rose-800/80';
    badgeP.textContent = 'P1 - BAHAYA';
    textAlert.className = 'text-xl font-semibold tracking-tight text-rose-400 leading-tight';
    textAlert.textContent = state.landslideType.toUpperCase();
    textDesc.textContent = `Evakuasi ${cfg.destanaName}: Bidang kritis terlampaui!`;
    hudShear.classList.remove('hidden');
    hudNode.textContent = 'NODE-01 (KRITIS)';
    hudNode.className = 'text-rose-400 font-medium';
    if (svgDot) svgDot.setAttribute('fill', '#ef4444');
    if (svgPulse) svgPulse.setAttribute('fill', '#ef4444');
  } else if (state.status === 'WASPADA') {
    cardAlert.classList.add('border-amber-500/60');
    badgeP.className = 'px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-950/80 text-amber-400 border border-amber-800/80';
    badgeP.textContent = 'P2 - WASPADA';
    textAlert.className = 'text-xl font-semibold tracking-tight text-amber-400 leading-tight';
    textAlert.textContent = state.sirenMode === 'RAIN_CAUTION' ? 'SIAGA HUJAN >=3 JAM' : 'PERINGATAN DINI';
    textDesc.textContent =
      state.sirenMode === 'RAIN_CAUTION'
        ? `Aba-aba hati-hati (${cfg.locationName}): hujan lebat >=3 jam memicu retakan awal.`
        : `Infiltrasi tinggi / deformasi awal (${state.landslideType}).`;
    hudShear.classList.add('hidden');
    hudNode.textContent = 'NODE-01 (WASPADA)';
    hudNode.className = 'text-amber-400 font-medium';
    if (svgDot) svgDot.setAttribute('fill', '#f59e0b');
    if (svgPulse) svgPulse.setAttribute('fill', '#f59e0b');
  } else {
    badgeP.className = 'px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800/80';
    badgeP.textContent = 'P0 - AMAN';
    textAlert.className = 'text-xl font-semibold tracking-tight text-emerald-400 leading-tight';
    textAlert.textContent = 'KONDISI STABIL';
    textDesc.textContent = `Tidak ada deformasi geser aktif (${cfg.locationName}).`;
    hudShear.classList.add('hidden');
    hudNode.textContent = 'NODE-01 (STABIL)';
    hudNode.className = 'text-emerald-400 font-medium';
    if (svgDot) svgDot.setAttribute('fill', '#10b981');
    if (svgPulse) svgPulse.setAttribute('fill', '#10b981');
  }

  // Moisture indicator
  const mCond = document.getElementById('text-moisture-condition');
  const bMoist = document.getElementById('badge-soil-status');
  if (state.moisture >= th.critMoist) {
    mCond.textContent = 'Jenuh Kritis';
    mCond.className = 'text-rose-400 font-medium';
    bMoist.textContent = 'JENUH';
    bMoist.className = 'px-1.5 py-0.5 rounded text-[10px] font-mono bg-rose-950/80 text-rose-400 border border-rose-800/80';
  } else if (state.moisture >= th.warnMoist) {
    mCond.textContent = 'Mendekati Jenuh';
    mCond.className = 'text-amber-400 font-medium';
    bMoist.textContent = 'LEMBAP';
    bMoist.className = 'px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-950/80 text-amber-400 border border-amber-800/80';
  } else {
    mCond.textContent = 'Normal / Kering';
    mCond.className = 'text-slate-200 font-medium';
    bMoist.textContent = 'OPTIMAL';
    bMoist.className = 'px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#0b0f17] text-slate-300 border border-[#1e2636]';
  }

  // Sync Slider values in UI (hindari menimpa input yang sedang digeser user)
  const sliderPitch = document.getElementById('slider-pitch');
  const sliderMoist = document.getElementById('slider-moist');
  const sliderRain = document.getElementById('slider-rain');
  const sliderRainDur = document.getElementById('slider-rain-dur');
  const sliderVibe = document.getElementById('slider-vibe');

  if (document.activeElement !== sliderPitch) sliderPitch.value = state.pitch;
  document.getElementById('slider-pitch-val').textContent = `${state.pitch.toFixed(1)}°`;
  if (document.activeElement !== sliderMoist) sliderMoist.value = state.moisture;
  document.getElementById('slider-moist-val').textContent = `${state.moisture}%`;
  if (document.activeElement !== sliderRain) sliderRain.value = state.rain;
  document.getElementById('slider-rain-val').textContent = `${state.rain}%`;
  if (sliderRainDur && document.activeElement !== sliderRainDur) sliderRainDur.value = state.rainDuration;
  const sliderRainDurVal = document.getElementById('slider-rain-dur-val');
  if (sliderRainDurVal) sliderRainDurVal.textContent = `${state.rainDuration.toFixed(1)}j`;
  if (document.activeElement !== sliderVibe) sliderVibe.value = state.vibration;
  document.getElementById('slider-vibe-val').textContent = `${state.vibration.toFixed(2)}g`;
}


// ==========================================
// 4. INCIDENT LOG & DISPATCH
// ==========================================
function addIncident(severity, text) {
  const feed = document.getElementById('incident-feed');
  if (!feed) return;

  const emptyMsg = feed.querySelector('[data-empty-log]');
  if (emptyMsg) emptyMsg.remove();

  const now = new Date();
  const timeStr = now.toTimeString().split(' ')[0];

  const item = document.createElement('div');
  item.className = 'p-2 rounded bg-[#0b0f17] border border-[#1e2636] flex items-start justify-between gap-2 transition-colors hover:border-[#2d394f]';

  let badgeColor = 'bg-[#161d2b] text-slate-300 border-[#2d394f]';
  if (severity === 'P1') badgeColor = 'bg-rose-950/80 text-rose-400 border-rose-800/80';
  if (severity === 'P2') badgeColor = 'bg-amber-950/80 text-amber-400 border-amber-800/80';

  const body = document.createElement('div');
  body.className = 'flex-1 min-w-0';

  const meta = document.createElement('div');
  meta.className = 'flex items-center gap-2 mb-0.5';

  const badge = document.createElement('span');
  badge.className = `px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold border ${badgeColor}`;
  badge.textContent = severity;

  const ts = document.createElement('span');
  ts.className = 'text-[10px] font-mono tabular-nums text-slate-500';
  ts.textContent = timeStr;

  meta.appendChild(badge);
  meta.appendChild(ts);

  const msg = document.createElement('p');
  msg.className = 'text-[11.5px] text-slate-300 leading-snug';
  msg.textContent = text;

  body.appendChild(meta);
  body.appendChild(msg);

  const ackBtn = document.createElement('button');
  ackBtn.type = 'button';
  ackBtn.className = 'px-2 py-0.5 text-[10px] font-medium rounded bg-[#161d2b] hover:bg-[#1e2738] text-slate-300 border border-[#2d394f] shrink-0 transition';
  ackBtn.textContent = 'Ack';
  ackBtn.addEventListener('click', () => ackSingle(ackBtn));

  item.appendChild(body);
  item.appendChild(ackBtn);

  feed.prepend(item);
  if (feed.children.length > 20) feed.removeChild(feed.lastChild);
}

function ackSingle(btn) {
  btn.textContent = 'Ok';
  btn.classList.add('text-emerald-400', 'border-emerald-800');
  btn.disabled = true;
}

function clearIncidentLog() {
  const feed = document.getElementById('incident-feed');
  if (!feed) return;
  feed.innerHTML = '';
  const empty = document.createElement('div');
  empty.setAttribute('data-empty-log', 'true');
  empty.className = 'panel-well p-3 text-center text-[11px] text-slate-400';
  empty.textContent = 'Log dibersihkan. Node memantau secara aktif pada 50 Hz.';
  feed.appendChild(empty);
}


// ==========================================
// 5. SCENARIO PRESETS & AUTO LOOP
// ==========================================
function applyScenario(scenarioName) {
  if (state.autoLoop) {
    toggleAutoDemo();
  }
  if (scenarioName === 'normal') {
    state.pitch = 2.0;
    state.roll = 0.5;
    state.moisture = 30;
    state.rain = 0;
    state.rainDuration = 0.0;
    state.vibration = 0.02;
    state.leadTimeSeconds = 0;
  } else if (scenarioName === 'rain') {
    state.pitch = 4.2;
    state.roll = 0.9;
    state.moisture = 62;
    state.rain = 80;
    state.rainDuration = 3.3;
    state.vibration = 0.06;
  } else if (scenarioName === 'collapse') {
    state.pitch = 22.5;
    state.roll = 3.5;
    state.moisture = 90;
    state.rain = 95;
    state.rainDuration = 4.6;
    state.vibration = 0.85;
  }
  state.basePitch = state.pitch;
  state.baseRoll = state.roll;
  const hadPreview = Boolean(SoundEngine.previewTimer);
  SoundEngine.updateRain(state.rain);
  evaluateSystemStatus();
  if (hadPreview) {
    SoundEngine.updateSiren(state.sirenMode);
  }
}

function manualSliderChange() {
  if (state.autoLoop) {
    toggleAutoDemo();
  }
  state.pitch = parseFloat(document.getElementById('slider-pitch').value);
  state.basePitch = state.pitch;
  state.moisture = parseInt(document.getElementById('slider-moist').value, 10);
  state.rain = parseInt(document.getElementById('slider-rain').value, 10);
  const rainDurEl = document.getElementById('slider-rain-dur');
  if (rainDurEl) state.rainDuration = parseFloat(rainDurEl.value);
  state.vibration = parseFloat(document.getElementById('slider-vibe').value);
  SoundEngine.updateRain(state.rain);
  evaluateSystemStatus();
}

function toggleAutoDemo() {
  state.autoLoop = !state.autoLoop;
  const btn = document.getElementById('btn-auto-loop');
  const label = document.getElementById('auto-loop-label');
  if (state.autoLoop) {
    btn.classList.add('is-active');
    if (label) label.textContent = 'Hentikan Loop';
    startAutoLoop();
  } else {
    btn.classList.remove('is-active');
    if (label) label.textContent = 'Auto-Loop';
    clearInterval(state.autoLoopTimer);
    state.autoLoopTimer = null;
    state.basePitch = state.pitch;
    state.baseRoll = state.roll;
  }
}

function startAutoLoop() {
  let step = 0;
  state.autoLoopTimer = setInterval(() => {
    step = (step + 1) % 40;
    if (step < 10) {
      // Fase 1: Kondisi Stabil
      state.pitch = Number((2.0 + Math.sin(step) * 0.2).toFixed(2));
      state.moisture = Math.round(30 + step);
      state.rain = 0;
      state.rainDuration = 0.0;
      state.vibration = 0.02;
    } else if (step < 18) {
      // Fase 2: Hujan mulai turun (< 3 jam)
      state.rain = 75;
      state.rainDuration = Number((1.0 + (step - 10) * 0.22).toFixed(1));
      state.moisture = Math.round(52 + (step - 10) * 1.5);
      state.pitch = Number((4.0 + (step - 10) * 0.3).toFixed(2));
      state.vibration = 0.05;
    } else if (step < 28) {
      // Fase 3: Hujan Lebat >= 3 Jam -> Sirine Hujan (aba-aba hati-hati)
      state.rain = 85;
      state.rainDuration = Number((3.0 + (step - 18) * 0.2).toFixed(1));
      state.moisture = Math.round(66 + (step - 18) * 1.5);
      state.pitch = Number((6.2 + (step - 18) * 0.45).toFixed(2));
      state.vibration = Number((0.06 + Math.random() * 0.04).toFixed(2));
    } else {
      // Fase 4: Keruntuhan Lereng -> Sirine Longsor (Evakuasi)
      state.rain = 95;
      state.rainDuration = 5.0;
      state.moisture = 88;
      state.pitch = Number((18.0 + Math.random() * 4).toFixed(2));
      state.vibration = Number((0.75 + Math.random() * 0.2).toFixed(2));
    }
    state.basePitch = state.pitch;
    SoundEngine.updateRain(state.rain);
    evaluateSystemStatus();
  }, 1000);
}


// ==========================================
// 6. UI ACTIONS & MODALS (SITE CONFIG + INSPECTOR)
// ==========================================
function populateSiteConfigForm(cfg) {
  document.getElementById('cfg-location').value = cfg.locationName;
  document.getElementById('cfg-destana').value = cfg.destanaName;
  document.getElementById('cfg-soil').value = cfg.soilType;
  document.getElementById('cfg-history').value = cfg.history;
  document.getElementById('cfg-slope-angle').value = cfg.slopeAngle;
  document.getElementById('cfg-slope-val').textContent = `${cfg.slopeAngle}°`;
  document.getElementById('cfg-cliff-height').value = cfg.cliffHeight;
  document.getElementById('cfg-house-dist').value = cfg.houseDistance;
  document.getElementById('cfg-wall').checked = Boolean(cfg.hasRetainingWall);
  document.getElementById('cfg-veg').checked = Boolean(cfg.hasDeepVegetation);
}

function readSiteConfigForm() {
  return {
    locationName: document.getElementById('cfg-location').value.trim() || 'Lokasi Custom',
    destanaName: document.getElementById('cfg-destana').value.trim() || 'Posko Siaga',
    soilType: document.getElementById('cfg-soil').value,
    history: document.getElementById('cfg-history').value,
    slopeAngle: Math.min(55, Math.max(15, parseInt(document.getElementById('cfg-slope-angle').value, 10) || 32)),
    cliffHeight: Math.min(50, Math.max(2, parseFloat(document.getElementById('cfg-cliff-height').value) || 6)),
    houseDistance: Math.min(100, Math.max(1, parseFloat(document.getElementById('cfg-house-dist').value) || 12)),
    hasRetainingWall: document.getElementById('cfg-wall').checked,
    hasDeepVegetation: document.getElementById('cfg-veg').checked
  };
}

function previewSiteThresholds() {
  const draft = readSiteConfigForm();
  document.getElementById('cfg-slope-val').textContent = `${draft.slopeAngle}°`;
  const th = computeAdaptiveThresholds(draft);

  document.getElementById('cfg-prev-pitch').textContent = `${th.warnPitch}° / ${th.critPitch}°`;
  document.getElementById('cfg-prev-moist').textContent = `${th.warnMoist}% / ${th.critMoist}%`;
  document.getElementById('cfg-prev-vibe').textContent = `${th.critVibration}g`;

  const el2h = document.getElementById('cfg-prev-2h');
  if (th.isWithinDangerZone) {
    el2h.textContent = `${draft.houseDistance}m < ${th.safeDistance}m (RAWAN)`;
    el2h.className = 'text-rose-400';
  } else {
    el2h.textContent = `${draft.houseDistance}m ≥ ${th.safeDistance}m (AMAN)`;
    el2h.className = 'text-emerald-400';
  }

  const vulnEl = document.getElementById('cfg-prev-vuln');
  vulnEl.textContent = `KERENTANAN ${th.vulnerability} (${th.riskScore})`;
  if (th.vulnerability === 'TINGGI') {
    vulnEl.className = 'px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-950 text-rose-400 border border-rose-800';
  } else if (th.vulnerability === 'SEDANG') {
    vulnEl.className = 'px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-400 border border-amber-800';
  } else {
    vulnEl.className = 'px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800';
  }
}

function openSiteConfigModal() {
  populateSiteConfigForm(state.siteConfig);
  previewSiteThresholds();
  const modal = document.getElementById('site-config-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeSiteConfigModal() {
  const modal = document.getElementById('site-config-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function loadSitePreset(presetKey) {
  const preset = SITE_PRESETS[presetKey];
  if (!preset) return;
  populateSiteConfigForm(preset);
  previewSiteThresholds();
  SoundEngine.playESP32Buzzer('click');
}

function saveSiteConfig() {
  state.siteConfig = readSiteConfigForm();
  try {
    localStorage.setItem('landslide_ews_site_config_v2', JSON.stringify(state.siteConfig));
  } catch (e) {}

  const th = computeAdaptiveThresholds();
  applySiteVisuals();
  evaluateSystemStatus();
  closeSiteConfigModal();
  SoundEngine.playESP32Buzzer('info');
  addIncident(
    'INFO',
    `Kalibrasi lokasi "${state.siteConfig.locationName}" (${th.soil.shortLabel}, lereng ${state.siteConfig.slopeAngle}°, kritis Pitch >${th.critPitch}°, VWC >${th.warnMoist}%) diterapkan.`
  );
}

function openDeviceModal() {
  openSensorDetails('esp32');
}

function closeDeviceModal() {
  document.getElementById('device-modal').classList.add('hidden');
}

function calibrateSensorZero() {
  state.pitch = 0.0;
  state.roll = 0.0;
  state.basePitch = 0.0;
  state.baseRoll = 0.0;
  evaluateSystemStatus();
  addIncident('INFO', 'Kalibrasi nol MPU6050 tersimpan.');
}

// Wireframe toggle
document.getElementById('btn-toggle-wire').addEventListener('click', (e) => {
  state.wireframe = !state.wireframe;
  if (subsoilMesh) subsoilMesh.material.wireframe = state.wireframe;
  if (slidingSoilWedge) slidingSoilWedge.material.wireframe = state.wireframe;
  if (bedrockMesh) bedrockMesh.material.wireframe = state.wireframe;
  if (turfMesh) turfMesh.material.wireframe = state.wireframe;
  e.currentTarget.classList.toggle('is-active', state.wireframe);
});

// Reset Camera
document.getElementById('btn-reset-cam').addEventListener('click', () => {
  setCameraView('iso');
});

// Tabs: 3D vs 2D
const tab3D = document.getElementById('tab-3d');
const tab2D = document.getElementById('tab-2d');
const cont3D = document.getElementById('three-container');
const cont2D = document.getElementById('twod-container');
const threeControls = document.getElementById('three-controls');
const hardwareFocusBar = document.getElementById('hardware-focus-bar');

tab3D.addEventListener('click', () => {
  tab3D.classList.add('is-active');
  tab2D.classList.remove('is-active');
  tab3D.setAttribute('aria-selected', 'true');
  tab2D.setAttribute('aria-selected', 'false');
  cont3D.classList.remove('hidden');
  cont2D.classList.add('hidden');
  cont2D.classList.remove('flex');
  threeControls.classList.remove('hidden');
  if (hardwareFocusBar) hardwareFocusBar.classList.remove('hidden');
  requestAnimationFrame(onWindowResize);
});

tab2D.addEventListener('click', () => {
  tab2D.classList.add('is-active');
  tab3D.classList.remove('is-active');
  tab2D.setAttribute('aria-selected', 'true');
  tab3D.setAttribute('aria-selected', 'false');
  cont3D.classList.add('hidden');
  cont2D.classList.remove('hidden');
  cont2D.classList.add('flex');
  threeControls.classList.add('hidden');
  if (hardwareFocusBar) hardwareFocusBar.classList.add('hidden');
});

function syncSoundButtonUI(isNowActive) {
  const iconOn = document.getElementById('sound-icon-on');
  const iconOff = document.getElementById('sound-icon-off');
  const label = document.getElementById('sound-label');
  const btnSoundEl = document.getElementById('btn-sound');
  if (iconOn) iconOn.classList.toggle('hidden', !isNowActive);
  if (iconOff) iconOff.classList.toggle('hidden', isNowActive);
  if (label) label.textContent = isNowActive ? 'Audio: Aktif' : 'Audio: Mute';
  if (btnSoundEl) {
    btnSoundEl.classList.toggle('text-rose-400', !isNowActive);
    btnSoundEl.classList.toggle('border-rose-800', !isNowActive);
  }
}

// Sound Toggle (Hujan, Gemuruh, Sirine Hujan, Sirine Longsor, Sensor Piezo)
const btnSound = document.getElementById('btn-sound');
if (btnSound) {
  btnSound.addEventListener('click', () => {
    const isNowActive = SoundEngine.toggleMute();
    syncSoundButtonUI(isNowActive);
    if (isNowActive) {
      SoundEngine.playESP32Buzzer('click');
    }
  });
}

// Unlock Web Audio on first user interaction anywhere
['click', 'touchstart', 'keydown'].forEach(evtType => {
  window.addEventListener(evtType, () => {
    SoundEngine.resume();
  }, { once: true });
});

// Close active overlays with Escape key
window.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape') {
    closeSiteConfigModal();
    closeDeviceModal();
  }
});

// Fullscreen
document.getElementById('btn-fullscreen').addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
});

// Toggle Demo Controller
document.getElementById('btn-toggle-demo').addEventListener('click', (e) => {
  const dock = document.getElementById('demo-controller');
  const isNowHidden = dock.classList.toggle('hidden');
  e.currentTarget.classList.toggle('is-active', !isNowHidden);
  e.currentTarget.setAttribute('aria-expanded', String(!isNowHidden));
});


// ==========================================
// 7. INITIALIZATION
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  try {
    const saved = localStorage.getItem('landslide_ews_site_config_v2');
    if (saved) {
      state.siteConfig = { ...SITE_PRESETS.maket_lab, ...JSON.parse(saved) };
    }
  } catch (e) {}

  initThreeJS();
  initTelemetryChart();
  evaluateSystemStatus();

  const th = computeAdaptiveThresholds();
  addIncident('INFO', `Node aktif di ${state.siteConfig.locationName} (${th.soil.shortLabel}, Batas Kritis Pitch >${th.critPitch}°, Sirine Hujan ≥3.0 jam).`);
  addIncident('INFO', `Posko ${state.siteConfig.destanaName} siap menerima broadcast Sirine & SMS.`);

  setInterval(() => {
    const now = new Date();
    document.getElementById('live-clock').textContent = now.toTimeString().split(' ')[0] + ' WIB';

    if (state.status === 'WASPADA' || state.status === 'BAHAYA') {
      state.leadTimeSeconds++;
    }

    if (!state.autoLoop) {
      const jitterP = (Math.random() - 0.5) * 0.08;
      const jitterR = (Math.random() - 0.5) * 0.05;
      state.pitch = Math.max(0, Number((state.basePitch + jitterP).toFixed(2)));
      state.roll = Math.max(0, Number((state.baseRoll + jitterR).toFixed(2)));

      // Akumulasi durasi hujan perlahan saat hujan lebat aktif & user tidak menggeser slider durasi
      const durSlider = document.getElementById('slider-rain-dur');
      if (state.rain >= 50 && document.activeElement !== durSlider && state.rainDuration < 8.0) {
        state.rainDuration = Math.min(8.0, Number((state.rainDuration + 0.05).toFixed(2)));
      }
    }

    evaluateSystemStatus();
    updateChart();
  }, 1000);
});
