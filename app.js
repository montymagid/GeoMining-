/* ============================================
   AURUM Mining Intelligence Platform - JS
   ============================================ */

// ========== GLOBAL STATE ==========
const AppState = {
  currentView: null,
  currentRole: null,
  
  // Shared data (auto-syncs across views)
  data: {
    oreZones: [
      { id: 'ORE-01', bench: 'BN-2340', area: 'Central Pit', grade: 2.5, category: 'high', tonnage: 1800, mined: 400, equipment: ['EX-01','EX-02'], trucks: ['TR-01','TR-02'], status: 'Active' },
      { id: 'ORE-02', bench: 'BN-2320', area: 'South Pit', grade: 1.8, category: 'mid', tonnage: 2200, mined: 1100, equipment: ['EX-03'], trucks: ['TR-03','TR-04'], status: 'Active' },
      { id: 'ORE-03', bench: 'BN-2360', area: 'North Extension', grade: 3.1, category: 'high', tonnage: 900, mined: 100, equipment: ['EX-04'], trucks: ['TR-05'], status: 'Active' },
      { id: 'ORE-04', bench: 'BN-2280', area: 'East Wall', grade: 1.1, category: 'low', tonnage: 3100, mined: 900, equipment: [], trucks: [], status: 'Standby' },
    ],
    equipment: [
      { id: 'EX-01', type: 'Excavator', model: 'CAT 390', capacity: 5.5, cycleTime: 22, zone: 'ORE-01', status: 'Active', hours: 6.5, breakdown: false },
      { id: 'EX-02', type: 'Excavator', model: 'Komatsu PC800', capacity: 4.8, cycleTime: 24, zone: 'ORE-01', status: 'Active', hours: 6.5, breakdown: false },
      { id: 'EX-03', type: 'Excavator', model: 'CAT 374', capacity: 4.2, cycleTime: 26, zone: 'ORE-02', status: 'Active', hours: 6.5, breakdown: false },
      { id: 'EX-04', type: 'Excavator', model: 'Liebherr R9150', capacity: 6.0, cycleTime: 20, zone: 'ORE-03', status: 'Active', hours: 6.5, breakdown: false },
      { id: 'DZ-01', type: 'Dozer', model: 'CAT D10T', capacity: null, zone: 'PREP', status: 'Active', hours: 5.0, breakdown: false },
      { id: 'DZ-02', type: 'Dozer', model: 'Komatsu D375', capacity: null, zone: 'PREP', status: 'Idle', hours: 3.0, breakdown: false },
      { id: 'TR-01', type: 'Truck', model: 'CAT 793F', capacity: 227, cycleTime: 18, zone: 'ORE-01', status: 'Active', hours: 6.5, breakdown: false },
      { id: 'TR-02', type: 'Truck', model: 'CAT 793F', capacity: 227, cycleTime: 18, zone: 'ORE-01', status: 'Active', hours: 6.5, breakdown: false },
      { id: 'TR-03', type: 'Truck', model: 'Komatsu 730E', capacity: 186, cycleTime: 22, zone: 'ORE-02', status: 'Active', hours: 6.5, breakdown: false },
      { id: 'TR-04', type: 'Truck', model: 'Komatsu 730E', capacity: 186, cycleTime: 22, zone: 'ORE-02', status: 'Idle', hours: 4.0, breakdown: false },
      { id: 'TR-05', type: 'Truck', model: 'CAT 785D', capacity: 150, cycleTime: 20, zone: 'ORE-03', status: 'Active', hours: 6.5, breakdown: false },
      { id: 'JH-01', type: 'Jack Hammer', model: 'Montabert HC95', zone: 'BLK', status: 'Active', hours: 5.5, breakdown: false },
      { id: 'DR-01', type: 'Drill Rig', model: 'Atlas Copco Pit Viper', zone: 'BLAST', status: 'Active', hours: 7.0, breakdown: false },
      { id: 'DR-02', type: 'Drill Rig', model: 'Atlas Copco Pit Viper', zone: 'BLAST', status: 'Down', hours: 0, breakdown: true },
    ],
    dailyPlan: {
      shift: 'Day',
      plannedTonnage: 8500,
      blastingScheduled: true,
      blastTime: '07:30',
      prepAreas: ['BN-2340 South Ramp', 'BN-2360 North Access'],
      notes: 'Focused on ORE-03 high-grade zone today. Blast at 07:30 for bench 2360.',
      submittedAt: null,
    },
    processing: {
      crushingRate: 420,
      feedRate: 420,
      ballMillLoad: 78,
      cyanideConsumption: 0.42,
      recovery: 91.4,
      ph: 10.8,
      grindSize: 75,
      tailsDensity: 1.38,
      status: 'Running',
      throughputToday: 3780,
    },
    messages: [
      { id: 1, from: 'CEO', fromRole: 'ceo', to: 'mining', subject: 'Tonnage Plan', body: 'Ensure we meet the 8500t target today. Focus on high-grade zones.', time: '06:15', read: false },
      { id: 2, from: 'Grade Control', fromRole: 'geology', to: 'mining', subject: 'ORE-03 Update', body: 'High grade confirmed at ORE-03. Recommend priority scheduling.', time: '07:00', read: true },
      { id: 3, from: 'Mining', fromRole: 'mining', to: 'ceo', subject: 'Morning Report', body: 'Day shift started. 4 excavators deployed. DR-02 down for maintenance.', time: '07:45', read: false },
    ],
    reports: [
      { dept: 'mining', title: 'Day Shift Start Report', time: '07:45', summary: '4 excavators active, 5 trucks running. DR-02 Drill Rig breakdown reported.', full: '07:45 Day shift commenced operations. EX-01, EX-02 on ORE-01. EX-03 on ORE-02, EX-04 on ORE-03. Trucks TR-01..TR-05 deployed. Blast completed at 07:30 on BN-2360.' },
      { dept: 'geology', title: 'ORE-03 Grade Confirmation', time: '08:00', summary: 'ORE-03 average grade upgraded to 3.1 g/t following channel sampling results.', full: 'Chip samples from ORE-03 returned 3.1 g/t average. Boundary updated. Recommend selective mining. One low-grade lens identified in NW corner — exclude.' },
      { dept: 'processing', title: 'Plant Morning Status', time: '07:30', summary: 'All circuits running. Feed rate 420 t/h. Recovery tracking at 91.4%.', full: 'Crushing circuit: Primary crusher normal. Secondary crusher vibration sensor alarm cleared at 06:50. SAG Mill load 72%. Ball Mill load 78%. CIL tanks 1-6 operational.' },
      { dept: 'mining', title: 'Blast Completion', time: '07:35', summary: 'BN-2360 blast successful. 12 holes, 45t ANFO used. Muckpile ready.', full: 'Blast ID: BLT-2360-001. 12 holes × 270mm dia × 12m depth. Powder factor 0.35 kg/t. Muckpile fragmentation good. No fly rock. Ready for digging.' },
    ],
    blockModel: null, // generated dynamically
    selections: [
      { zoneId: 'ORE-03', type: 'Exclusion', area: 'NW Corner', reason: 'Low-grade lens below cutoff. Avg 0.8 g/t based on 4 samples.', tonnage: 120, date: new Date().toLocaleDateString(), createdBy: 'Geologist A' },
    ],
  },
  
  selected3DObject: null,
  msgNextId: 10,
};

// Generate block model
function generateBlockModel() {
  const blocks = [];
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 20; col++) {
      const rand = Math.random();
      let grade, category;
      if (rand < 0.15) { grade = 0; category = 'waste'; }
      else if (rand < 0.35) { grade = (Math.random() * 0.8 + 0.1).toFixed(2); category = 'low'; }
      else if (rand < 0.65) { grade = (Math.random() * 1.2 + 0.8).toFixed(2); category = 'mid'; }
      else if (rand < 0.85) { grade = (Math.random() * 1.5 + 1.8).toFixed(2); category = 'high'; }
      else { grade = (Math.random() * 2.0 + 3.0).toFixed(2); category = 'bonanza'; }
      blocks.push({ row, col, grade: parseFloat(grade), category, mined: Math.random() < 0.2, selected: false });
    }
  }
  AppState.data.blockModel = blocks;
}

generateBlockModel();

// ========== TIME ==========
function updateTime() {
  const now = new Date();
  const timeEl = document.getElementById('navTime');
  const dateEl = document.getElementById('navDate');
  if (timeEl) timeEl.textContent = now.toLocaleTimeString('en-US', { hour12: false });
  if (dateEl) dateEl.textContent = now.toLocaleDateString('en-GB');
}
setInterval(updateTime, 1000);
updateTime();

// ========== SPLASH ==========
function enterRole(role) {
  document.getElementById('splash').style.opacity = '0';
  document.getElementById('splash').style.transition = 'opacity 0.5s';
  setTimeout(() => {
    document.getElementById('splash').classList.add('hidden');
    document.getElementById('topNav').classList.remove('hidden');
    AppState.currentRole = role;
    switchView(role);
  }, 500);
}

function goHome() {
  document.getElementById('splash').classList.remove('hidden');
  document.getElementById('splash').style.opacity = '1';
  document.getElementById('topNav').classList.add('hidden');
  ['ceo','mining','geology','processing'].forEach(v => {
    document.getElementById('view-'+v).classList.add('hidden');
  });
}

// ========== VIEW SWITCHING ==========
function switchView(viewName) {
  ['ceo','mining','geology','processing'].forEach(v => {
    document.getElementById('view-'+v).classList.add('hidden');
    document.getElementById('tab'+v.charAt(0).toUpperCase()+v.slice(1))?.classList.remove('active');
  });
  document.getElementById('view-'+viewName).classList.remove('hidden');
  const tabId = 'tab'+viewName.charAt(0).toUpperCase()+viewName.slice(1);
  document.getElementById(tabId)?.classList.add('active');
  AppState.currentView = viewName;
  
  // Initialize view
  if (viewName === 'ceo') initCEO();
  else if (viewName === 'mining') { miningSection('dailyplan'); }
  else if (viewName === 'geology') { geoSection('demarcation'); }
  else if (viewName === 'processing') { procSection('crushing'); }
}

// ========== 3D MINE SCENE ==========
let scene, camera, renderer, raycaster, mouse, animFrame;
let mineObjects = {};
let is3DInit = false;

function initCEO() {
  renderKPIs();
  renderCharts();
  renderReportsFeed('all');
  renderMessages();
  if (!is3DInit) {
    setTimeout(init3D, 100);
    is3DInit = true;
  }
}

function init3D() {
  const canvas = document.getElementById('mineCanvas');
  if (!canvas) return;
  
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05090e);
  scene.fog = new THREE.Fog(0x05090e, 80, 200);
  
  camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 500);
  camera.position.set(40, 35, 40);
  camera.lookAt(0, 0, 0);
  
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(w, h);
  renderer.shadowMap.enabled = true;
  renderer.setPixelRatio(window.devicePixelRatio);
  
  // Lighting
  const ambient = new THREE.AmbientLight(0x223344, 0.8);
  scene.add(ambient);
  
  const dirLight = new THREE.DirectionalLight(0xffeedd, 1.2);
  dirLight.position.set(30, 50, 30);
  dirLight.castShadow = true;
  scene.add(dirLight);
  
  const goldLight = new THREE.PointLight(0xc8960f, 1.5, 60);
  goldLight.position.set(0, 20, 0);
  scene.add(goldLight);
  
  // Grid
  const grid = new THREE.GridHelper(80, 20, 0x1e3048, 0x111c2a);
  scene.add(grid);
  
  buildMineScene();
  
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();
  
  canvas.addEventListener('mousemove', onMouse3D);
  canvas.addEventListener('click', onClick3D);
  
  // Orbit-like controls via drag
  let isDragging = false, prevMouse = { x: 0, y: 0 };
  let spherical = { theta: Math.PI / 4, phi: Math.PI / 4, radius: 65 };
  
  canvas.addEventListener('mousedown', e => { isDragging = true; prevMouse = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('mousemove', e => {
    if (!isDragging) return;
    const dx = e.clientX - prevMouse.x;
    const dy = e.clientY - prevMouse.y;
    spherical.theta -= dx * 0.005;
    spherical.phi = Math.max(0.2, Math.min(1.2, spherical.phi + dy * 0.005));
    prevMouse = { x: e.clientX, y: e.clientY };
    camera.position.x = spherical.radius * Math.sin(spherical.phi) * Math.sin(spherical.theta);
    camera.position.y = spherical.radius * Math.cos(spherical.phi);
    camera.position.z = spherical.radius * Math.sin(spherical.phi) * Math.cos(spherical.theta);
    camera.lookAt(0, 0, 0);
  });
  canvas.addEventListener('mouseup', () => isDragging = false);
  canvas.addEventListener('wheel', e => {
    spherical.radius = Math.max(20, Math.min(120, spherical.radius + e.deltaY * 0.05));
    camera.position.normalize().multiplyScalar(spherical.radius);
    camera.lookAt(0, 0, 0);
  });
  
  animate3D();
  
  window.addEventListener('resize', () => {
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    camera.aspect = cw / ch;
    camera.updateProjectionMatrix();
    renderer.setSize(cw, ch);
  });
}

function buildMineScene() {
  // Open pit terrain - multiple benches
  const pitMat = new THREE.MeshStandardMaterial({ color: 0x4a3520, roughness: 0.9 });
  const oreMat = new THREE.MeshStandardMaterial({ color: 0x8b6914, roughness: 0.7, emissive: 0x2a1a00 });
  const highGradeMat = new THREE.MeshStandardMaterial({ color: 0xc8960f, roughness: 0.5, emissive: 0x3a2500 });
  const wasteMat = new THREE.MeshStandardMaterial({ color: 0x556677, roughness: 0.9 });
  
  // Base ground
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: 0x2a3520, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -8;
  ground.receiveShadow = true;
  scene.add(ground);
  
  // Pit benches (concentric stepped geometry)
  const benches = [
    { level: 0, size: 28, color: 0x5a4530, label: 'BN-2280' },
    { level: -2.5, size: 22, color: 0x6a4a2a, label: 'BN-2300' },
    { level: -5, size: 16, color: 0x7a5020, label: 'BN-2320' },
    { level: -7.5, size: 10, color: 0x8a5a18, label: 'BN-2340' },
  ];
  
  benches.forEach((b, i) => {
    const geo = new THREE.BoxGeometry(b.size, 2.5, b.size);
    const mat = new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.85 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, b.level - 1.25, 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { type: 'bench', label: b.label, bench: b.label };
    scene.add(mesh);
    mineObjects[b.label] = mesh;
  });
  
  // Ore zones (highlighted blocks in the pit)
  const oreZonePositions = [
    { id: 'ORE-01', pos: [-3, -6.5, -2], size: [5, 1.5, 4], mat: highGradeMat },
    { id: 'ORE-02', pos: [5, -4, 3], size: [4, 1.5, 3.5], mat: oreMat },
    { id: 'ORE-03', pos: [-6, -7.5, 2], size: [3, 1, 3], mat: highGradeMat },
    { id: 'ORE-04', pos: [8, -1.5, -5], size: [6, 1.5, 4], mat: oreMat },
  ];
  
  oreZonePositions.forEach(oz => {
    const geo = new THREE.BoxGeometry(...oz.size);
    const mesh = new THREE.Mesh(geo, oz.mat.clone());
    mesh.position.set(...oz.pos);
    mesh.userData = { type: 'ore_zone', id: oz.id, label: oz.id };
    mesh.castShadow = true;
    scene.add(mesh);
    mineObjects[oz.id] = mesh;
    
    // Pulsing effect for ore zones
    mesh.userData.baseEmissive = oz.mat.emissive ? oz.mat.emissive.getHex() : 0x2a1a00;
  });
  
  // Equipment (small markers in pit)
  const equipPositions = [
    { id: 'EX-01', pos: [-3.5, -5.5, -1.5], color: 0xffcc00, type: 'excavator' },
    { id: 'EX-02', pos: [-2.5, -5.5, -2.5], color: 0xffcc00, type: 'excavator' },
    { id: 'TR-01', pos: [-1, -4.5, -3], color: 0xff6600, type: 'truck' },
    { id: 'TR-02', pos: [-1, -4, -4], color: 0xff6600, type: 'truck' },
    { id: 'DR-01', pos: [-7, -6.5, 3], color: 0x00ccff, type: 'drill' },
  ];
  
  equipPositions.forEach(eq => {
    const isExcavator = eq.type === 'excavator';
    const geo = isExcavator ? 
      new THREE.CylinderGeometry(0.3, 0.4, 0.8, 6) :
      eq.type === 'truck' ? new THREE.BoxGeometry(0.6, 0.3, 0.8) :
      new THREE.CylinderGeometry(0.15, 0.15, 1.2, 4);
    const mat = new THREE.MeshStandardMaterial({ color: eq.color, emissive: eq.color, emissiveIntensity: 0.3 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...eq.pos);
    mesh.userData = { type: 'equipment', id: eq.id, label: eq.id };
    scene.add(mesh);
    mineObjects[eq.id] = mesh;
  });
  
  // Processing Plant (far side)
  const plantGroup = new THREE.Group();
  
  // Main building
  const bldg = new THREE.Mesh(
    new THREE.BoxGeometry(10, 6, 8),
    new THREE.MeshStandardMaterial({ color: 0x1a3a5c, roughness: 0.6, emissive: 0x001a30, emissiveIntensity: 0.3 })
  );
  bldg.position.set(25, 3, 15);
  bldg.userData = { type: 'plant', section: 'all', label: 'Processing Plant' };
  plantGroup.add(bldg);
  mineObjects['plant'] = bldg;
  
  // Crusher
  const crusher = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 2, 4, 8),
    new THREE.MeshStandardMaterial({ color: 0x2a5a8c, roughness: 0.5, emissive: 0x001a40 })
  );
  crusher.position.set(20, 2, 13);
  crusher.userData = { type: 'plant', section: 'crushing', label: 'Primary Crusher' };
  plantGroup.add(crusher);
  mineObjects['crusher'] = crusher;
  
  // SAG Mill
  const sagmill = new THREE.Mesh(
    new THREE.CylinderGeometry(1.8, 1.8, 5, 12),
    new THREE.MeshStandardMaterial({ color: 0x3a6a9c, roughness: 0.4 })
  );
  sagmill.rotation.z = Math.PI / 2;
  sagmill.position.set(26, 4, 12);
  sagmill.userData = { type: 'plant', section: 'processing', label: 'SAG Mill' };
  plantGroup.add(sagmill);
  mineObjects['sagmill'] = sagmill;
  
  // CIL Tanks
  for (let i = 0; i < 4; i++) {
    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.2, 3, 8),
      new THREE.MeshStandardMaterial({ color: 0x0a4a2a, roughness: 0.6, emissive: 0x001a10 })
    );
    tank.position.set(22 + i * 3, 1.5, 20);
    tank.userData = { type: 'plant', section: 'processing', label: `CIL Tank ${i+1}` };
    plantGroup.add(tank);
  }
  
  // Conveyor belt
  const conveyorGeo = new THREE.BoxGeometry(0.8, 0.2, 14);
  const conveyorMat = new THREE.MeshStandardMaterial({ color: 0x333333 });
  const conveyor = new THREE.Mesh(conveyorGeo, conveyorMat);
  conveyor.position.set(15, 0.3, 10);
  conveyor.rotation.y = Math.PI / 6;
  conveyor.userData = { type: 'plant', section: 'crushing', label: 'Feed Conveyor' };
  plantGroup.add(conveyor);
  
  scene.add(plantGroup);
  
  // Haul road
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 1 });
  const road = new THREE.Mesh(new THREE.BoxGeometry(2, 0.1, 30), roadMat);
  road.position.set(8, 0, 5);
  road.rotation.y = Math.PI / 8;
  scene.add(road);
  
  // Block model visualization (small blocks spread in pit floor)
  for (let i = 0; i < 25; i++) {
    const grade = Math.random() * 3.5;
    const color = grade > 2 ? 0xc8960f : grade > 1 ? 0x886620 : 0x445566;
    const bm = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.3, 0.8),
      new THREE.MeshStandardMaterial({ color, roughness: 0.9 })
    );
    bm.position.set(
      (Math.random() - 0.5) * 18,
      -6.5,
      (Math.random() - 0.5) * 14
    );
    bm.userData = { type: 'block', grade: grade.toFixed(2), label: `Block Grade: ${grade.toFixed(2)} g/t` };
    scene.add(bm);
  }
}

function animate3D() {
  animFrame = requestAnimationFrame(animate3D);
  
  // Animate equipment
  const t = Date.now() * 0.001;
  if (mineObjects['EX-01']) mineObjects['EX-01'].rotation.y = Math.sin(t * 0.5) * 0.3;
  if (mineObjects['crusher']) mineObjects['crusher'].rotation.y = t * 2;
  if (mineObjects['sagmill']) mineObjects['sagmill'].rotation.x = t * 1.5;
  
  // Pulse ore zones
  ['ORE-01','ORE-02','ORE-03','ORE-04'].forEach((id, i) => {
    const m = mineObjects[id];
    if (m && m.material) {
      const intensity = (Math.sin(t * 2 + i * 0.5) + 1) * 0.15;
      m.material.emissiveIntensity = intensity;
    }
  });
  
  renderer.render(scene, camera);
}

let hoveredObj = null;

function onMouse3D(e) {
  const canvas = document.getElementById('mineCanvas');
  const rect = canvas.getBoundingClientRect();
  mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(scene.children, true);
  
  const tooltip = document.getElementById('tooltip3d');
  
  if (intersects.length > 0) {
    const obj = intersects[0].object;
    if (obj.userData.label) {
      tooltip.classList.remove('hidden');
      tooltip.style.left = (e.clientX - rect.left + 12) + 'px';
      tooltip.style.top = (e.clientY - rect.top - 20) + 'px';
      tooltip.textContent = obj.userData.label;
      canvas.style.cursor = 'pointer';
      hoveredObj = obj;
    } else {
      tooltip.classList.add('hidden');
      canvas.style.cursor = 'grab';
    }
  } else {
    tooltip.classList.add('hidden');
    canvas.style.cursor = 'grab';
  }
}

function onClick3D(e) {
  if (!hoveredObj || !hoveredObj.userData.label) return;
  show3DInfo(hoveredObj);
}

function show3DInfo(obj) {
  const panel = document.getElementById('panel3dInfo');
  const title = document.getElementById('p3dTitle');
  const content = document.getElementById('p3dContent');
  
  panel.classList.remove('hidden');
  AppState.selected3DObject = obj.userData;
  
  const type = obj.userData.type;
  
  if (type === 'ore_zone') {
    const oz = AppState.data.oreZones.find(z => z.id === obj.userData.id);
    if (!oz) return;
    title.textContent = oz.id + ' — ' + oz.area;
    const pct = Math.round(oz.mined / oz.tonnage * 100);
    content.innerHTML = `
      <div class="data-row"><span>Grade</span><span>${oz.grade} g/t Au</span></div>
      <div class="data-row"><span>Category</span><span>${oz.category.toUpperCase()}</span></div>
      <div class="data-row"><span>Total Tonnage</span><span>${oz.tonnage.toLocaleString()} t</span></div>
      <div class="data-row"><span>Mined Today</span><span>${oz.mined.toLocaleString()} t</span></div>
      <div class="data-row"><span>Progress</span><span>${pct}%</span></div>
      <div class="data-row"><span>Status</span><span>${oz.status}</span></div>
      <div class="data-row"><span>Equipment</span><span>${oz.equipment.join(', ') || 'None'}</span></div>
    `;
  } else if (type === 'equipment') {
    const eq = AppState.data.equipment.find(e => e.id === obj.userData.id);
    if (!eq) return;
    title.textContent = eq.id + ' — ' + eq.type;
    content.innerHTML = `
      <div class="data-row"><span>Model</span><span>${eq.model}</span></div>
      <div class="data-row"><span>Status</span><span>${eq.status}</span></div>
      <div class="data-row"><span>Zone</span><span>${eq.zone}</span></div>
      <div class="data-row"><span>Hours Today</span><span>${eq.hours}h</span></div>
      ${eq.capacity ? `<div class="data-row"><span>Capacity</span><span>${eq.type === 'Truck' ? eq.capacity + 't' : eq.capacity + 'm³'}</span></div>` : ''}
    `;
  } else if (type === 'plant') {
    const proc = AppState.data.processing;
    title.textContent = obj.userData.label;
    content.innerHTML = `
      <div class="data-row"><span>Feed Rate</span><span>${proc.feedRate} t/h</span></div>
      <div class="data-row"><span>Recovery</span><span>${proc.recovery}%</span></div>
      <div class="data-row"><span>Status</span><span>${proc.status}</span></div>
      <div class="data-row"><span>Throughput Today</span><span>${proc.throughputToday.toLocaleString()} t</span></div>
      <div class="data-row"><span>Ball Mill Load</span><span>${proc.ballMillLoad}%</span></div>
      <div class="data-row"><span>pH</span><span>${proc.ph}</span></div>
    `;
  } else if (type === 'bench') {
    title.textContent = obj.userData.label + ' Bench';
    content.innerHTML = `
      <div class="data-row"><span>Bench</span><span>${obj.userData.bench}</span></div>
      <div class="data-row"><span>Active Zones</span><span>${AppState.data.oreZones.filter(z => z.id.includes('ORE')).length}</span></div>
      <div class="data-row"><span>Daily Mined</span><span>${AppState.data.oreZones.reduce((s,z)=>s+z.mined,0).toLocaleString()} t</span></div>
    `;
  } else {
    title.textContent = obj.userData.label;
    content.innerHTML = `<div class="data-row"><span>Type</span><span>${type}</span></div>`;
  }
}

function close3DInfo() { document.getElementById('panel3dInfo').classList.add('hidden'); }

function openMessageTo() {
  const obj = AppState.selected3DObject;
  let target = 'mining';
  if (obj && (obj.type === 'plant' || obj.section)) target = 'processing';
  else if (obj && obj.type === 'ore_zone') target = 'geology';
  document.getElementById('msgTo').value = target;
  document.getElementById('msgBody').focus();
  showToast('📝 Ready to compose — scroll to Message Center');
}

function set3DLayer(layer) {
  document.querySelectorAll('.ctrl-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  
  scene.traverse(obj => {
    if (!obj.isMesh) return;
    const t = obj.userData.type;
    if (layer === 'all') { obj.visible = true; return; }
    if (layer === 'mine') obj.visible = (t === 'bench' || t === 'block' || t === 'equipment' || !t);
    if (layer === 'plant') obj.visible = (t === 'plant' || !t);
    if (layer === 'ore') obj.visible = (t === 'ore_zone' || t === 'bench' || !t);
  });
}

// ========== CEO KPIs & CHARTS ==========
function renderKPIs() {
  const d = AppState.data;
  const totalMined = d.oreZones.reduce((s, z) => s + z.mined, 0);
  const avgGrade = (d.oreZones.reduce((s, z) => s + z.grade * z.mined, 0) / Math.max(totalMined, 1)).toFixed(2);
  const goldOz = ((totalMined * avgGrade) / 31.1035 * (d.processing.recovery / 100)).toFixed(1);
  
  document.getElementById('kv-tonnage').textContent = totalMined.toLocaleString();
  document.getElementById('kv-grade').textContent = avgGrade;
  document.getElementById('kv-recovery').textContent = d.processing.recovery;
  document.getElementById('kv-gold').textContent = goldOz;
}

let chartTonnageInst, chartGradeInst;

function renderCharts() {
  Chart.defaults.color = '#7a9ab5';
  Chart.defaults.borderColor = '#1e3048';
  
  const ctT = document.getElementById('chartTonnage');
  const ctG = document.getElementById('chartGrade');
  if (!ctT || !ctG) return;
  
  if (chartTonnageInst) chartTonnageInst.destroy();
  if (chartGradeInst) chartGradeInst.destroy();
  
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const planned = [8500, 8500, 8200, 8800, 8500, 7500, 0];
  const actual =  [8220, 8650, 7980, 8910, 8420, 7280, null];
  
  chartTonnageInst = new Chart(ctT, {
    type: 'bar',
    data: {
      labels: days,
      datasets: [
        { label: 'Planned', data: planned, backgroundColor: 'rgba(200,150,15,0.2)', borderColor: '#c8960f', borderWidth: 1, borderRadius: 2 },
        { label: 'Actual', data: actual, backgroundColor: 'rgba(0,200,200,0.2)', borderColor: '#00c8c8', borderWidth: 1, borderRadius: 2 },
      ]
    },
    options: { plugins: { legend: { labels: { font: { family: 'Share Tech Mono', size: 10 } } } }, scales: { y: { grid: { color: '#1e3048' } }, x: { grid: { color: '#1e3048' } } } }
  });
  
  chartGradeInst = new Chart(ctG, {
    type: 'line',
    data: {
      labels: days,
      datasets: [
        { label: 'Grade g/t', data: [2.35, 2.41, 2.28, 2.55, 2.41, 2.38, null], borderColor: '#c8960f', backgroundColor: 'rgba(200,150,15,0.1)', borderWidth: 2, fill: true, tension: 0.4, pointBackgroundColor: '#c8960f' },
      ]
    },
    options: { plugins: { legend: { labels: { font: { family: 'Share Tech Mono', size: 10 } } } }, scales: { y: { grid: { color: '#1e3048' } }, x: { grid: { color: '#1e3048' } } } }
  });
}

function renderReportsFeed(filter) {
  const feed = document.getElementById('reportsFeed');
  if (!feed) return;
  let reports = AppState.data.reports;
  if (filter !== 'all') reports = reports.filter(r => r.dept === filter);
  
  feed.innerHTML = reports.map(r => `
    <div class="report-item ${r.dept}" onclick="expandReport(this)">
      <div class="ri-meta">
        <span class="ri-dept ${r.dept}">${r.dept}</span>
        <span>${r.time}</span>
      </div>
      <div class="ri-title">${r.title}</div>
      <div class="ri-preview">${r.summary}</div>
    </div>
  `).join('');
}

function expandReport(el) {
  // Toggle expanded text
  const pre = el.querySelector('.ri-preview');
  const title = el.querySelector('.ri-title').textContent;
  const rep = AppState.data.reports.find(r => r.title === title);
  if (!rep) return;
  if (pre.textContent === rep.summary) pre.textContent = rep.full;
  else pre.textContent = rep.summary;
}

function filterReports(dept) {
  document.querySelectorAll('.df').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  renderReportsFeed(dept);
}

function renderMessages() {
  const list = document.getElementById('msgList');
  if (!list) return;
  const msgs = AppState.data.messages.filter(m => m.to === 'ceo' || m.from === 'CEO');
  list.innerHTML = msgs.map(m => `
    <div class="msg-item">
      <span class="msg-from">${m.from}</span>
      <span class="msg-time">${m.time}</span>
      <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;">${m.body}</div>
    </div>
  `).join('');
}

function sendCEOMessage() {
  const to = document.getElementById('msgTo').value;
  const body = document.getElementById('msgBody').value;
  if (!to || !body.trim()) { showToast('⚠ Please select recipient and enter message'); return; }
  
  const msg = {
    id: AppState.msgNextId++,
    from: 'CEO',
    fromRole: 'ceo',
    to,
    subject: 'CEO Message',
    body: body.trim(),
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    read: false,
  };
  AppState.data.messages.push(msg);
  AppState.data.reports.unshift({ dept: 'ceo', title: 'CEO Message to ' + to, time: msg.time, summary: body.trim().slice(0, 80), full: body.trim() });
  
  document.getElementById('msgBody').value = '';
  renderMessages();
  showToast('✉ Message sent to ' + to);
}

// ========== MINING SECTIONS ==========
function miningSection(sec) {
  document.querySelectorAll('#view-mining .eng-navbtn').forEach(b => b.classList.remove('active'));
  event?.target?.classList.add('active');
  
  const main = document.getElementById('miningMain');
  
  if (sec === 'dailyplan') {
    const dp = AppState.data.dailyPlan;
    main.innerHTML = `
      <div class="section-title">Daily Mining Plan</div>
      <div class="section-sub">// Shift planning, tonnage targets, and operational instructions</div>
      
      <div class="info-banner">
        <strong>Auto-Sync:</strong> Changes submitted here update the CEO Dashboard and Grade Control reports instantly.
      </div>
      
      <div class="card">
        <div class="card-title">Shift Configuration</div>
        <div class="form-grid">
          <div class="form-group">
            <label>Shift</label>
            <select id="dpShift">
              <option ${dp.shift==='Day'?'selected':''}>Day</option>
              <option ${dp.shift==='Night'?'selected':''}>Night</option>
            </select>
          </div>
          <div class="form-group">
            <label>Planned Tonnage (t)</label>
            <input type="number" id="dpTonnage" value="${dp.plannedTonnage}" placeholder="e.g. 8500">
          </div>
          <div class="form-group">
            <label>Date</label>
            <input type="date" id="dpDate" value="${new Date().toISOString().split('T')[0]}">
          </div>
          <div class="form-group">
            <label>Blast Scheduled</label>
            <select id="dpBlast">
              <option value="yes" ${dp.blastingScheduled?'selected':''}>Yes</option>
              <option value="no" ${!dp.blastingScheduled?'selected':''}>No</option>
            </select>
          </div>
          <div class="form-group">
            <label>Blast Time</label>
            <input type="time" id="dpBlastTime" value="${dp.blastTime}">
          </div>
          <div class="form-group">
            <label>Prep Areas</label>
            <input type="text" id="dpPrep" value="${dp.prepAreas.join(', ')}" placeholder="e.g. BN-2340 South Ramp">
          </div>
        </div>
        <div class="form-group">
          <label>Notes / Instructions</label>
          <textarea id="dpNotes" rows="3">${dp.notes}</textarea>
        </div>
        <div class="btn-row">
          <button class="primary-btn" onclick="saveDailyPlan()">SUBMIT DAILY PLAN</button>
          <button class="secondary-btn" onclick="miningSection('equipment')">→ DISPATCH EQUIPMENT</button>
        </div>
      </div>
      
      ${dp.submittedAt ? `
      <div class="card" style="border-color:var(--green)">
        <div class="card-title" style="color:var(--green)">✓ Plan Submitted</div>
        <p style="font-family:var(--font-mono);font-size:12px;color:var(--text-secondary)">Submitted at ${dp.submittedAt} — Synced to CEO Dashboard</p>
      </div>` : ''}
    `;
  }
  
  else if (sec === 'equipment') {
    const eq = AppState.data.equipment;
    main.innerHTML = `
      <div class="section-title">Equipment Dispatch</div>
      <div class="section-sub">// Assign and track all mine equipment. Cycle time calculator included.</div>
      
      <div class="card">
        <div class="card-title">Cycle Time Calculator</div>
        <div class="form-grid">
          <div class="form-group">
            <label>Equipment ID</label>
            <select id="calcEqId">
              ${eq.filter(e=>e.type==='Truck'||e.type==='Excavator').map(e => `<option value="${e.id}">${e.id} — ${e.type} (${e.model})</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Shift Hours</label>
            <input type="number" id="calcHours" value="8" min="1" max="12">
          </div>
          <div class="form-group">
            <label>Availability (%)</label>
            <input type="number" id="calcAvail" value="85" min="50" max="100">
          </div>
          <div class="form-group">
            <label>Utilization (%)</label>
            <input type="number" id="calcUtil" value="80" min="50" max="100">
          </div>
        </div>
        <div class="btn-row">
          <button class="primary-btn" onclick="calcCycleTime()">CALCULATE</button>
        </div>
        <div id="calcResult"></div>
      </div>
      
      <div class="card">
        <div class="card-title">Equipment Register</div>
        <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
          <button class="secondary-btn" onclick="openAddEquipment()">+ Add Equipment</button>
          <button class="secondary-btn" onclick="filterEq('all')">All</button>
          <button class="secondary-btn" onclick="filterEq('Active')">Active</button>
          <button class="secondary-btn" onclick="filterEq('Down')">Down</button>
        </div>
        <div id="eqTableWrap">
          ${renderEquipTable(eq)}
        </div>
      </div>
    `;
    
    setTimeout(() => {
      document.querySelectorAll('.eq-status-sel').forEach(sel => {
        sel.addEventListener('change', function() {
          const id = this.dataset.id;
          const eq = AppState.data.equipment.find(e => e.id === id);
          if (eq) {
            eq.status = this.value;
            eq.breakdown = this.value === 'Down';
            updateSidebarStats();
            showToast(`⚙ ${id} status → ${this.value}`);
          }
        });
      });
    }, 100);
  }
  
  else if (sec === 'blast') {
    main.innerHTML = `
      <div class="section-title">Blast & Preparation</div>
      <div class="section-sub">// Log blast events, preparation progress and instruction records</div>
      
      <div class="sub-tabs">
        <button class="sub-tab active" onclick="showSubTab(this,'blastLog')">Blast Log</button>
        <button class="sub-tab" onclick="showSubTab(this,'prepLog')">Preparation</button>
        <button class="sub-tab" onclick="showSubTab(this,'instructions')">Instructions</button>
      </div>
      
      <div id="blastLog" class="sub-content">
        <div class="card">
          <div class="card-title">New Blast Event</div>
          <div class="form-grid">
            <div class="form-group"><label>Blast ID</label><input type="text" id="blastId" placeholder="e.g. BLT-2360-002"></div>
            <div class="form-group"><label>Bench</label><input type="text" id="blastBench" placeholder="e.g. BN-2360"></div>
            <div class="form-group"><label>No. of Holes</label><input type="number" id="blastHoles" value="12"></div>
            <div class="form-group"><label>ANFO (t)</label><input type="number" id="blastAnfo" value="45"></div>
            <div class="form-group"><label>Powder Factor (kg/t)</label><input type="number" id="blastPF" value="0.35" step="0.01"></div>
            <div class="form-group"><label>Blast Time</label><input type="time" id="blastTime2" value="07:30"></div>
          </div>
          <div class="form-group" style="margin-top:10px"><label>Blast Result Notes</label><textarea id="blastNotes" placeholder="Fragmentation, flyrock status, muckpile condition..."></textarea></div>
          <div class="btn-row"><button class="primary-btn" onclick="logBlast()">LOG BLAST EVENT</button></div>
        </div>
        <div class="card">
          <div class="card-title">Blast History</div>
          <div class="timeline" id="blastTimeline">
            <div class="tl-item">
              <div class="tl-time">07:35</div>
              <div class="tl-dot green"></div>
              <div class="tl-content">
                <div class="tl-title">BLT-2360-001 — BN-2360</div>
                <div class="tl-desc">12 holes, 45t ANFO, PF 0.35. Good fragmentation. Muckpile ready.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div id="prepLog" class="sub-content hidden">
        <div class="card">
          <div class="card-title">Preparation Activity Log</div>
          <div class="form-grid">
            <div class="form-group"><label>Area</label><input type="text" id="prepArea" placeholder="BN-2340 South Ramp"></div>
            <div class="form-group"><label>Activity</label><select id="prepAct"><option>Road Construction</option><option>Bench Cleanup</option><option>Water Drainage</option><option>Ramp Extension</option><option>Slope Scaling</option></select></div>
            <div class="form-group"><label>Equipment Used</label><input type="text" id="prepEquip" placeholder="DZ-01, GR-01"></div>
            <div class="form-group"><label>Status</label><select id="prepStatus"><option>In Progress</option><option>Completed</option><option>Pending</option></select></div>
          </div>
          <div class="btn-row"><button class="primary-btn" onclick="logPrep()">LOG PREP ACTIVITY</button></div>
        </div>
      </div>
      
      <div id="instructions" class="sub-content hidden">
        <div class="card">
          <div class="card-title">Operating Instructions</div>
          <div class="form-grid">
            <div class="form-group"><label>Instruction Type</label><select id="instType"><option>Safety</option><option>Operational</option><option>Environmental</option><option>Grade Control</option></select></div>
            <div class="form-group"><label>Addressed To</label><input type="text" id="instTo" placeholder="All Operators / Specific team"></div>
          </div>
          <div class="form-group" style="margin-top:8px"><label>Instruction Details</label><textarea id="instBody" rows="4" placeholder="Enter detailed instruction here..."></textarea></div>
          <div class="btn-row"><button class="primary-btn" onclick="logInstruction()">ISSUE INSTRUCTION</button></div>
        </div>
        <div class="card">
          <div class="card-title">Active Instructions</div>
          <div id="instructionsList">
            <div class="tl-item"><div class="tl-time">06:00</div><div class="tl-dot orange"></div><div class="tl-content"><div class="tl-title">[Safety] Blasting Exclusion Zone</div><div class="tl-desc">300m exclusion zone active during blast BLT-2360-001. All personnel to muster point.</div></div></div>
          </div>
        </div>
      </div>
    `;
  }
  
  else if (sec === 'breakdown') {
    main.innerHTML = `
      <div class="section-title">Breakdown Management</div>
      <div class="section-sub">// Report, track, and resolve equipment breakdowns</div>
      
      <div class="card">
        <div class="card-title">Report Breakdown</div>
        <div class="form-grid">
          <div class="form-group">
            <label>Equipment ID</label>
            <select id="bdEqId">
              ${AppState.data.equipment.map(e=>`<option value="${e.id}">${e.id} — ${e.type}</option>`).join('')}
            </select>
          </div>
          <div class="form-group"><label>Failure Time</label><input type="time" id="bdTime" value="${new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false})}"></div>
          <div class="form-group"><label>Failure Type</label><select id="bdType"><option>Mechanical</option><option>Electrical</option><option>Hydraulic</option><option>Tyre</option><option>Structural</option></select></div>
          <div class="form-group"><label>Estimated Repair (hrs)</label><input type="number" id="bdEstimate" value="2" step="0.5"></div>
        </div>
        <div class="form-group" style="margin-top:8px"><label>Description</label><textarea id="bdDesc" placeholder="Describe the breakdown in detail..."></textarea></div>
        <div class="btn-row">
          <button class="primary-btn" onclick="reportBreakdown()">REPORT BREAKDOWN</button>
        </div>
      </div>
      
      <div class="card">
        <div class="card-title">Active Breakdowns</div>
        <div id="breakdownList">
          ${AppState.data.equipment.filter(e=>e.breakdown).map(e=>`
            <div class="tl-item">
              <div class="tl-time">Down</div>
              <div class="tl-dot red"></div>
              <div class="tl-content">
                <div class="tl-title">${e.id} — ${e.model}</div>
                <div class="tl-desc">Status: ${e.status} | Zone was: ${e.zone}</div>
              </div>
            </div>
          `).join('') || '<p style="color:var(--text-dim);font-size:12px;padding:8px">No active breakdowns</p>'}
        </div>
      </div>
    `;
  }
  
  else if (sec === 'reports') {
    const rpts = AppState.data.reports.filter(r => r.dept === 'mining');
    main.innerHTML = `
      <div class="section-title">Mining Reports</div>
      <div class="section-sub">// Daily production summaries auto-synced to CEO Dashboard</div>
      <div style="display:flex;gap:10px;margin-bottom:16px;">
        <button class="primary-btn" onclick="submitMorningReport()">+ Submit Report</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${rpts.map(r=>`
          <div class="card" style="border-left:3px solid var(--cyan)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <strong>${r.title}</strong>
              <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-dim)">${r.time}</span>
            </div>
            <p style="font-size:13px;color:var(--text-secondary)">${r.full}</p>
          </div>
        `).join('')}
      </div>
    `;
  }
  
  else if (sec === 'messages') {
    const msgs = AppState.data.messages.filter(m => m.to === 'mining' || m.fromRole === 'mining');
    main.innerHTML = `
      <div class="section-title">Messages</div>
      <div class="section-sub">// Internal communications with CEO and other departments</div>
      
      <div class="card">
        <div class="card-title">Compose Message</div>
        <div class="form-grid">
          <div class="form-group"><label>To</label><select id="mEngTo"><option value="ceo">CEO</option><option value="geology">Grade Control</option><option value="processing">Processing Plant</option></select></div>
          <div class="form-group"><label>Subject</label><input type="text" id="mEngSubj" placeholder="Subject..."></div>
        </div>
        <div class="form-group" style="margin-top:8px"><label>Message</label><textarea id="mEngBody" rows="3" placeholder="Type your message..."></textarea></div>
        <div class="btn-row"><button class="primary-btn" onclick="sendDeptMessage('mining')">SEND MESSAGE</button></div>
      </div>
      
      <div class="card">
        <div class="card-title">Inbox / Sent</div>
        ${msgs.length === 0 ? '<p style="color:var(--text-dim);font-size:12px;padding:4px">No messages</p>' :
          msgs.map(m=>`
            <div class="dept-msg-item from-${m.fromRole}">
              <div class="dept-msg-header">
                <span class="dept-msg-from">${m.from} → ${m.to}</span>
                <span class="dept-msg-time">${m.time}</span>
              </div>
              <div style="font-size:12px;color:var(--gold-bright);margin-bottom:2px">${m.subject}</div>
              <div class="dept-msg-body">${m.body}</div>
            </div>
          `).join('')
        }
      </div>
    `;
  }
}

function renderEquipTable(eq) {
  return `
    <table class="eq-table">
      <thead><tr>
        <th>ID</th><th>Type</th><th>Model</th><th>Zone</th><th>Hours</th><th>Capacity</th><th>Status</th><th>Actions</th>
      </tr></thead>
      <tbody>
        ${eq.map(e => `
          <tr>
            <td><strong>${e.id}</strong></td>
            <td>${e.type}</td>
            <td>${e.model}</td>
            <td>${e.zone || '—'}</td>
            <td>${e.hours}h</td>
            <td>${e.capacity ? (e.type==='Truck'?e.capacity+'t':e.capacity+'m³') : '—'}</td>
            <td>
              <select class="eq-status-sel" data-id="${e.id}" style="background:var(--bg-input);border:1px solid var(--border);color:var(--text-primary);padding:2px 6px;font-size:11px;border-radius:2px">
                <option ${e.status==='Active'?'selected':''}>Active</option>
                <option ${e.status==='Idle'?'selected':''}>Idle</option>
                <option ${e.status==='Down'?'selected':''}>Down</option>
                <option ${e.status==='Maintenance'?'selected':''}>Maintenance</option>
              </select>
            </td>
            <td><button onclick="editEquip('${e.id}')" style="background:none;border:1px solid var(--border-bright);color:var(--text-secondary);padding:2px 8px;cursor:pointer;font-size:11px;border-radius:2px">Edit</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function calcCycleTime() {
  const eqId = document.getElementById('calcEqId').value;
  const hours = parseFloat(document.getElementById('calcHours').value) || 8;
  const avail = parseFloat(document.getElementById('calcAvail').value) / 100 || 0.85;
  const util = parseFloat(document.getElementById('calcUtil').value) / 100 || 0.80;
  
  const eq = AppState.data.equipment.find(e => e.id === eqId);
  if (!eq) return;
  
  const effectiveHours = hours * avail * util;
  let result = '';
  
  if (eq.type === 'Truck') {
    const cycles = Math.floor((effectiveHours * 60) / eq.cycleTime);
    const tonnage = Math.round(cycles * eq.capacity);
    result = `
      <div class="calc-result">
        <div class="cr-title">Truck Production Estimate — ${eq.id}</div>
        <div class="calc-row"><span>Shift Hours</span><span>${hours}h</span></div>
        <div class="calc-row"><span>Effective Hours</span><span>${effectiveHours.toFixed(1)}h</span></div>
        <div class="calc-row"><span>Cycle Time</span><span>${eq.cycleTime} min</span></div>
        <div class="calc-row"><span>Truck Capacity</span><span>${eq.capacity}t</span></div>
        <div class="calc-row"><span>No. of Cycles</span><span>${cycles} cycles</span></div>
        <div class="calc-row"><span>Estimated Tonnage</span><span>${tonnage.toLocaleString()} t</span></div>
      </div>`;
  } else if (eq.type === 'Excavator') {
    const cycles = Math.floor((effectiveHours * 3600) / eq.cycleTime);
    const buckets = cycles;
    const tonnage = Math.round(cycles * eq.capacity * 1.8); // density ~1.8 t/m³
    result = `
      <div class="calc-result">
        <div class="cr-title">Excavator Production Estimate — ${eq.id}</div>
        <div class="calc-row"><span>Shift Hours</span><span>${hours}h</span></div>
        <div class="calc-row"><span>Effective Hours</span><span>${effectiveHours.toFixed(1)}h</span></div>
        <div class="calc-row"><span>Cycle Time</span><span>${eq.cycleTime} sec</span></div>
        <div class="calc-row"><span>Bucket Capacity</span><span>${eq.capacity} m³</span></div>
        <div class="calc-row"><span>No. of Buckets</span><span>${buckets.toLocaleString()}</span></div>
        <div class="calc-row"><span>Estimated Tonnage</span><span>${tonnage.toLocaleString()} t</span></div>
      </div>`;
  }
  
  document.getElementById('calcResult').innerHTML = result;
}

function saveDailyPlan() {
  const dp = AppState.data.dailyPlan;
  dp.shift = document.getElementById('dpShift').value;
  dp.plannedTonnage = parseInt(document.getElementById('dpTonnage').value) || 8500;
  dp.blastingScheduled = document.getElementById('dpBlast').value === 'yes';
  dp.blastTime = document.getElementById('dpBlastTime').value;
  dp.prepAreas = document.getElementById('dpPrep').value.split(',').map(s => s.trim());
  dp.notes = document.getElementById('dpNotes').value;
  dp.submittedAt = new Date().toLocaleTimeString('en-US', { hour12: false });
  
  // Add report
  AppState.data.reports.unshift({
    dept: 'mining',
    title: 'Daily Plan — ' + dp.shift + ' Shift',
    time: dp.submittedAt,
    summary: `Target: ${dp.plannedTonnage.toLocaleString()} t. Blast: ${dp.blastingScheduled ? 'Yes @ ' + dp.blastTime : 'No'}`,
    full: dp.notes,
  });
  
  document.getElementById('mShift').textContent = dp.shift;
  showToast('✓ Daily plan submitted & synced to CEO Dashboard');
  miningSection('dailyplan');
}

function logBlast() {
  const id = document.getElementById('blastId').value || 'BLT-NEW';
  const bench = document.getElementById('blastBench').value || '—';
  const holes = document.getElementById('blastHoles').value;
  const anfo = document.getElementById('blastAnfo').value;
  const notes = document.getElementById('blastNotes').value || 'No notes.';
  const time = document.getElementById('blastTime2').value;
  
  const tl = document.getElementById('blastTimeline');
  const item = document.createElement('div');
  item.className = 'tl-item';
  item.innerHTML = `<div class="tl-time">${time}</div><div class="tl-dot green"></div><div class="tl-content"><div class="tl-title">${id} — ${bench}</div><div class="tl-desc">${holes} holes, ${anfo}t ANFO. ${notes}</div></div>`;
  tl.insertBefore(item, tl.firstChild);
  
  AppState.data.reports.unshift({ dept: 'mining', title: 'Blast ' + id, time, summary: `${holes} holes at ${bench}. ${anfo}t ANFO.`, full: notes });
  showToast('💥 Blast event logged');
}

function logPrep() { showToast('✓ Preparation activity logged'); }
function logInstruction() {
  const type = document.getElementById('instType')?.value;
  const body = document.getElementById('instBody')?.value;
  const to = document.getElementById('instTo')?.value;
  if (!body?.trim()) return;
  const list = document.getElementById('instructionsList');
  const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  const item = document.createElement('div');
  item.className = 'tl-item';
  item.innerHTML = `<div class="tl-time">${time}</div><div class="tl-dot orange"></div><div class="tl-content"><div class="tl-title">[${type}] To: ${to || 'All'}</div><div class="tl-desc">${body}</div></div>`;
  list.insertBefore(item, list.firstChild);
  showToast('📋 Instruction issued');
}

function reportBreakdown() {
  const id = document.getElementById('bdEqId').value;
  const desc = document.getElementById('bdDesc').value || 'No description';
  const time = document.getElementById('bdTime').value;
  const type = document.getElementById('bdType').value;
  
  const eq = AppState.data.equipment.find(e => e.id === id);
  if (eq) { eq.status = 'Down'; eq.breakdown = true; }
  
  AppState.data.reports.unshift({ dept: 'mining', title: `Breakdown — ${id}`, time, summary: `${type} failure on ${id}.`, full: desc });
  
  updateSidebarStats();
  showToast(`⚠ Breakdown reported for ${id}`);
  miningSection('breakdown');
}

function updateSidebarStats() {
  const active = AppState.data.equipment.filter(e => e.status === 'Active').length;
  const down = AppState.data.equipment.filter(e => e.breakdown).length;
  document.getElementById('mActiveEquip').textContent = active;
  document.getElementById('mBreakdowns').textContent = down;
}

function filterEq(status) {
  let eq = AppState.data.equipment;
  if (status !== 'all') eq = eq.filter(e => e.status === status);
  document.getElementById('eqTableWrap').innerHTML = renderEquipTable(eq);
}

function editEquip(id) {
  const eq = AppState.data.equipment.find(e => e.id === id);
  if (!eq) return;
  document.getElementById('modalMsgTo').value = 'ceo';
  document.getElementById('modalMsgSubject').value = `Equipment Update: ${id}`;
  document.getElementById('modalMsgBody').value = `Updating ${id} (${eq.model}). Current status: ${eq.status}. Zone: ${eq.zone}.`;
  document.getElementById('msgModal').classList.remove('hidden');
}

// ========== GEOLOGY SECTIONS ==========
function geoSection(sec) {
  document.querySelectorAll('#view-geology .eng-navbtn').forEach(b => b.classList.remove('active'));
  event?.target?.classList.add('active');
  
  const main = document.getElementById('geoMain');
  
  if (sec === 'demarcation') {
    const zones = AppState.data.oreZones;
    main.innerHTML = `
      <div class="section-title">Ore Demarcation</div>
      <div class="section-sub">// Define, update and manage ore zones. All updates sync to CEO Dashboard & Block Model.</div>
      
      <div class="card">
        <div class="card-title">Add / Update Ore Zone</div>
        <div class="form-grid">
          <div class="form-group"><label>Zone ID</label><input type="text" id="ozId" placeholder="e.g. ORE-05"></div>
          <div class="form-group"><label>Bench</label><input type="text" id="ozBench" placeholder="e.g. BN-2340"></div>
          <div class="form-group"><label>Area / Location</label><input type="text" id="ozArea" placeholder="e.g. Central Pit East"></div>
          <div class="form-group"><label>Grade (g/t Au)</label><input type="number" id="ozGrade" placeholder="e.g. 2.5" step="0.01"></div>
          <div class="form-group"><label>Tonnage (t)</label><input type="number" id="ozTonnage" placeholder="e.g. 1500"></div>
          <div class="form-group"><label>Category</label><select id="ozCat"><option value="high">High Grade (>2.0 g/t)</option><option value="mid">Mid Grade (1.0–2.0 g/t)</option><option value="low">Low Grade (<1.0 g/t)</option><option value="waste">Waste</option></select></div>
        </div>
        <div class="form-group" style="margin-top:8px"><label>Notes</label><textarea id="ozNotes" placeholder="Sampling basis, confidence level, instructions..."></textarea></div>
        <div class="btn-row">
          <button class="primary-btn" onclick="addOreZone()">ADD ORE ZONE</button>
          <small style="color:var(--text-dim);font-family:var(--font-mono);font-size:11px">Will automatically cut from Block Model</small>
        </div>
      </div>
      
      <div class="section-title" style="font-size:14px;margin-top:4px">Active Ore Zones</div>
      <div class="ore-zones-grid" id="oreZonesGrid">
        ${renderOreZoneCards(zones)}
      </div>
    `;
  }
  
  else if (sec === 'blockmodel') {
    main.innerHTML = `
      <div class="section-title">Block Model</div>
      <div class="section-sub">// Visualize the resource block model with live ore demarcation overlay</div>
      
      <div class="block-legend">
        <div class="bl-item"><div class="bl-swatch" style="background:#c8960f"></div><span>Bonanza >3.0 g/t</span></div>
        <div class="bl-item"><div class="bl-swatch" style="background:#886620"></div><span>High 2.0–3.0 g/t</span></div>
        <div class="bl-item"><div class="bl-swatch" style="background:#4a5a30"></div><span>Mid 1.0–2.0 g/t</span></div>
        <div class="bl-item"><div class="bl-swatch" style="background:#2a3a4a"></div><span>Low <1.0 g/t</span></div>
        <div class="bl-item"><div class="bl-swatch" style="background:#1a1a2a"></div><span>Waste</span></div>
        <div class="bl-item"><div class="bl-swatch" style="background:transparent;border:1px dashed var(--text-dim)"></div><span>Mined Out</span></div>
      </div>
      
      <div class="block-model" id="blockModelGrid">
        ${AppState.data.blockModel.map((b,i) => {
          const color = b.category === 'bonanza' ? '#c8960f' : b.category === 'high' ? '#886620' : b.category === 'mid' ? '#4a5a30' : b.category === 'low' ? '#2a3a4a' : '#1a1a2a';
          return `<div class="block ${b.mined?'mined':''}" 
            style="background:${b.mined?'transparent':color}" 
            data-grade="${b.grade}" data-cat="${b.category}" data-mined="${b.mined}"
            title="${b.grade} g/t | ${b.category}" 
            onmouseenter="showBlockTip(event,${b.grade},'${b.category}')"
            onmouseleave="hideBlockTip()"
            onclick="toggleBlockMined(${i})">
          </div>`;
        }).join('')}
      </div>
      
      <div class="btn-row" style="margin-top:12px">
        <button class="primary-btn" onclick="cutBlockModel()">CUT DEMARCATIONS FROM BLOCK MODEL</button>
        <button class="secondary-btn" onclick="regenerateBlocks()">REGENERATE</button>
      </div>
      
      <div id="blockTip" class="block-tooltip hidden"></div>
    `;
  }
  
  else if (sec === 'selection') {
    main.innerHTML = `
      <div class="section-title">Selections & Rejects</div>
      <div class="section-sub">// Log selective mining decisions within ore demarcations with full justification</div>
      
      <div class="card">
        <div class="card-title">New Selection/Exclusion</div>
        <div class="form-grid">
          <div class="form-group"><label>Parent Zone</label><select id="selZone">${AppState.data.oreZones.map(z=>`<option value="${z.id}">${z.id} — ${z.area}</option>`).join('')}</select></div>
          <div class="form-group"><label>Type</label><select id="selType"><option>Exclusion</option><option>High-Grade Selection</option><option>Mixed Stockpile</option></select></div>
          <div class="form-group"><label>Area Description</label><input type="text" id="selArea" placeholder="e.g. NW Corner, 20x30m"></div>
          <div class="form-group"><label>Estimated Tonnage (t)</label><input type="number" id="selTonnage" placeholder="e.g. 150"></div>
          <div class="form-group"><label>Grade Range</label><input type="text" id="selGrade" placeholder="e.g. 0.5–1.0 g/t"></div>
          <div class="form-group"><label>Sampling Basis</label><select id="selBasis"><option>Chip Sampling</option><option>RC Drilling</option><option>DD Drilling</option><option>Mapping</option><option>Other</option></select></div>
        </div>
        <div class="form-group" style="margin-top:8px"><label>Justification</label><textarea id="selJust" rows="3" placeholder="Full justification for the selection/exclusion decision..."></textarea></div>
        <div class="btn-row"><button class="primary-btn" onclick="addSelection()">RECORD SELECTION</button></div>
      </div>
      
      <div class="card">
        <div class="card-title">Recorded Selections</div>
        <div id="selectionsList">
          ${AppState.data.selections.map(s=>`
            <div class="dept-msg-item">
              <div class="dept-msg-header">
                <span class="dept-msg-from">${s.type} — ${s.zoneId} / ${s.area}</span>
                <span class="dept-msg-time">${s.date}</span>
              </div>
              <div style="font-size:12px;color:var(--text-dim);margin-bottom:4px">Tonnage: ${s.tonnage}t | By: ${s.createdBy}</div>
              <div class="dept-msg-body">${s.reason}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
  
  else if (sec === 'updates') {
    main.innerHTML = `
      <div class="section-title">Daily Updates</div>
      <div class="section-sub">// Submit end-of-day geological status report to CEO Dashboard</div>
      
      <div class="card">
        <div class="card-title">Submit Geological Update</div>
        <div class="form-grid">
          <div class="form-group"><label>Date</label><input type="date" id="guDate" value="${new Date().toISOString().split('T')[0]}"></div>
          <div class="form-group"><label>Total Ore Dispatched (t)</label><input type="number" id="guOre" value="4210"></div>
          <div class="form-group"><label>Avg Grade Dispatched (g/t)</label><input type="number" id="guGrade" value="2.41" step="0.01"></div>
          <div class="form-group"><label>Dominant Zone</label><select id="guZone">${AppState.data.oreZones.map(z=>`<option>${z.id}</option>`).join('')}</select></div>
        </div>
        <div class="form-group" style="margin-top:8px"><label>Geological Notes</label><textarea id="guNotes" rows="3" placeholder="Describe geological observations, grade variations, structural features..."></textarea></div>
        <div class="btn-row"><button class="primary-btn" onclick="submitGeoUpdate()">SUBMIT GEO UPDATE</button></div>
      </div>
      
      <div class="card">
        <div class="card-title">Recent Updates</div>
        ${AppState.data.reports.filter(r=>r.dept==='geology').map(r=>`
          <div class="dept-msg-item">
            <div class="dept-msg-header"><span class="dept-msg-from">${r.title}</span><span class="dept-msg-time">${r.time}</span></div>
            <div class="dept-msg-body">${r.full}</div>
          </div>
        `).join('')}
      </div>
    `;
  }
  
  else if (sec === 'messages') {
    const msgs = AppState.data.messages.filter(m => m.to === 'geology' || m.fromRole === 'geology');
    main.innerHTML = `
      <div class="section-title">Messages</div>
      <div class="section-sub">// Communications with CEO and Mining</div>
      <div class="card">
        <div class="card-title">Compose</div>
        <div class="form-grid">
          <div class="form-group"><label>To</label><select id="gEngTo"><option value="ceo">CEO</option><option value="mining">Mining</option><option value="processing">Processing</option></select></div>
          <div class="form-group"><label>Subject</label><input type="text" id="gEngSubj" placeholder="Subject..."></div>
        </div>
        <div class="form-group" style="margin-top:8px"><label>Message</label><textarea id="gEngBody" rows="3" placeholder="Type message..."></textarea></div>
        <div class="btn-row"><button class="primary-btn" onclick="sendDeptMessage('geology')">SEND</button></div>
      </div>
      <div class="card">
        <div class="card-title">Inbox / Sent</div>
        ${msgs.length === 0 ? '<p style="color:var(--text-dim);font-size:12px">No messages</p>' :
          msgs.map(m=>`<div class="dept-msg-item from-${m.fromRole}"><div class="dept-msg-header"><span class="dept-msg-from">${m.from} → ${m.to}</span><span class="dept-msg-time">${m.time}</span></div><div style="font-size:12px;color:var(--gold-bright);margin-bottom:2px">${m.subject}</div><div class="dept-msg-body">${m.body}</div></div>`).join('')
        }
      </div>
    `;
  }
}

function renderOreZoneCards(zones) {
  return zones.map(z => {
    const pct = Math.round(z.mined / z.tonnage * 100);
    const barColor = z.category === 'high' ? 'var(--gold-bright)' : z.category === 'mid' ? 'var(--orange)' : 'var(--text-secondary)';
    return `
      <div class="ore-zone-card ${z.category}">
        <div class="oz-header">
          <div class="oz-id">${z.id}</div>
          <div class="oz-grade-badge ${z.category === 'high' ? 'high' : 'mid'}">${z.grade} g/t</div>
        </div>
        <div class="oz-data">
          <div class="oz-datum"><span class="oz-datum-label">Area</span><span class="oz-datum-val">${z.area}</span></div>
          <div class="oz-datum"><span class="oz-datum-label">Bench</span><span class="oz-datum-val">${z.bench}</span></div>
          <div class="oz-datum"><span class="oz-datum-label">Tonnage</span><span class="oz-datum-val">${z.tonnage.toLocaleString()} t</span></div>
          <div class="oz-datum"><span class="oz-datum-label">Mined</span><span class="oz-datum-val">${z.mined.toLocaleString()} t (${pct}%)</span></div>
          <div class="oz-datum"><span class="oz-datum-label">Status</span><span class="oz-datum-val">${z.status}</span></div>
          <div class="oz-datum"><span class="oz-datum-label">Equipment</span><span class="oz-datum-val">${z.equipment.join(', ') || 'None'}</span></div>
        </div>
        <div class="ore-bar-wrap"><div class="ore-bar" style="width:${pct}%;background:${barColor}"></div></div>
        <div class="oz-actions" style="margin-top:10px">
          <button class="secondary-btn" style="font-size:11px;padding:4px 10px" onclick="editOreZone('${z.id}')">Edit</button>
          <button class="danger-btn" style="font-size:11px;padding:4px 10px" onclick="removeOreZone('${z.id}')">Remove</button>
        </div>
      </div>
    `;
  }).join('');
}

function addOreZone() {
  const id = document.getElementById('ozId').value.trim();
  const bench = document.getElementById('ozBench').value.trim();
  const area = document.getElementById('ozArea').value.trim();
  const grade = parseFloat(document.getElementById('ozGrade').value);
  const tonnage = parseInt(document.getElementById('ozTonnage').value);
  const category = document.getElementById('ozCat').value;
  
  if (!id || !grade || !tonnage) { showToast('⚠ Fill in Zone ID, Grade and Tonnage'); return; }
  
  const exists = AppState.data.oreZones.findIndex(z => z.id === id);
  const zone = { id, bench, area, grade, category, tonnage, mined: 0, equipment: [], trucks: [], status: 'Active' };
  
  if (exists >= 0) { AppState.data.oreZones[exists] = zone; showToast(`✓ Zone ${id} updated`); }
  else { AppState.data.oreZones.push(zone); showToast(`✓ Zone ${id} added & synced to block model`); }
  
  // Auto-update geo stats
  updateGeoStats();
  
  // Add report
  AppState.data.reports.unshift({ dept: 'geology', title: 'Ore Zone ' + id, time: new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}), summary: `${id}: ${grade} g/t, ${tonnage.toLocaleString()} t at ${area}`, full: document.getElementById('ozNotes')?.value || '' });
  
  document.getElementById('oreZonesGrid').innerHTML = renderOreZoneCards(AppState.data.oreZones);
}

function removeOreZone(id) {
  AppState.data.oreZones = AppState.data.oreZones.filter(z => z.id !== id);
  updateGeoStats();
  document.getElementById('oreZonesGrid').innerHTML = renderOreZoneCards(AppState.data.oreZones);
  showToast(`Zone ${id} removed`);
}

function editOreZone(id) {
  const z = AppState.data.oreZones.find(oz => oz.id === id);
  if (!z) return;
  document.getElementById('ozId').value = z.id;
  document.getElementById('ozBench').value = z.bench;
  document.getElementById('ozArea').value = z.area;
  document.getElementById('ozGrade').value = z.grade;
  document.getElementById('ozTonnage').value = z.tonnage;
  document.getElementById('ozCat').value = z.category;
  window.scrollTo(0, 0);
  showToast(`Editing ${id} — modify fields and click ADD to update`);
}

function updateGeoStats() {
  const zones = AppState.data.oreZones.filter(z => z.status === 'Active');
  document.getElementById('gActiveZones').textContent = zones.length;
  const totalMined = zones.reduce((s, z) => s + z.mined, 0);
  const avgGrade = zones.length > 0 ? (zones.reduce((s, z) => s + z.grade * z.mined, 0) / Math.max(totalMined, 1)).toFixed(2) : '0.00';
  document.getElementById('gAvgGrade').textContent = avgGrade + ' g/t';
  document.getElementById('gOreSent').textContent = totalMined.toLocaleString() + 't';
}

function showBlockTip(e, grade, cat) {
  const tip = document.getElementById('blockTip');
  if (!tip) return;
  tip.classList.remove('hidden');
  tip.style.left = e.clientX + 12 + 'px';
  tip.style.top = e.clientY - 30 + 'px';
  tip.innerHTML = `<strong>${grade} g/t</strong> — ${cat}`;
}

function hideBlockTip() {
  const tip = document.getElementById('blockTip');
  if (tip) tip.classList.add('hidden');
}

function toggleBlockMined(idx) {
  if (AppState.data.blockModel[idx]) {
    AppState.data.blockModel[idx].mined = !AppState.data.blockModel[idx].mined;
    geoSection('blockmodel');
  }
}

function cutBlockModel() {
  let cut = 0;
  AppState.data.oreZones.forEach(z => {
    AppState.data.blockModel.forEach((b, i) => {
      if (b.grade >= z.grade * 0.8 && b.grade <= z.grade * 1.2 && Math.random() < 0.3) {
        AppState.data.blockModel[i].mined = true;
        cut++;
      }
    });
  });
  geoSection('blockmodel');
  showToast(`✓ Cut ${cut} blocks from model based on demarcations`);
}

function regenerateBlocks() {
  generateBlockModel();
  geoSection('blockmodel');
  showToast('🔄 Block model regenerated');
}

function addSelection() {
  const zone = document.getElementById('selZone').value;
  const type = document.getElementById('selType').value;
  const area = document.getElementById('selArea').value;
  const tonnage = parseInt(document.getElementById('selTonnage').value) || 0;
  const just = document.getElementById('selJust').value;
  
  const sel = { zoneId: zone, type, area, reason: just, tonnage, date: new Date().toLocaleDateString(), createdBy: 'Grade Control' };
  AppState.data.selections.push(sel);
  
  AppState.data.reports.unshift({ dept: 'geology', title: `${type} in ${zone}`, time: new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}), summary: `${area}: ${tonnage}t — ${just.slice(0,50)}`, full: just });
  
  geoSection('selection');
  showToast(`✓ Selection recorded for ${zone}`);
}

function submitGeoUpdate() {
  const ore = document.getElementById('guOre').value;
  const grade = document.getElementById('guGrade').value;
  const notes = document.getElementById('guNotes').value;
  const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  
  AppState.data.reports.unshift({ dept: 'geology', title: 'Geological Daily Update', time, summary: `${parseInt(ore).toLocaleString()}t at ${grade} g/t dispatched.`, full: notes || 'Geological update submitted.' });
  
  // Update KPIs
  document.getElementById('gOreSent').textContent = parseInt(ore).toLocaleString() + 't';
  document.getElementById('gAvgGrade').textContent = grade + ' g/t';
  
  showToast('✓ Geological update submitted & synced to CEO');
}

// ========== PROCESSING SECTIONS ==========
function procSection(sec) {
  document.querySelectorAll('#view-processing .eng-navbtn').forEach(b => b.classList.remove('active'));
  event?.target?.classList.add('active');
  
  const main = document.getElementById('procMain');
  const proc = AppState.data.processing;
  
  if (sec === 'crushing') {
    main.innerHTML = `
      <div class="section-title">Crushing & Feeder</div>
      <div class="section-sub">// Monitor and control primary/secondary crushing circuits and feed conveyor</div>
      
      <div class="process-flow">
        <div class="pf-stage active">
          <div class="pf-icon">⬡</div>
          <div class="pf-name">ROM Feed</div>
          <div class="pf-val">${proc.feedRate}</div>
          <div class="pf-unit">t/h</div>
        </div>
        <div class="pf-arrow">→</div>
        <div class="pf-stage active">
          <div class="pf-icon">⚙</div>
          <div class="pf-name">Primary Crusher</div>
          <div class="pf-val">CSS 150</div>
          <div class="pf-unit">mm</div>
        </div>
        <div class="pf-arrow">→</div>
        <div class="pf-stage active">
          <div class="pf-icon">⚙</div>
          <div class="pf-name">Secondary Crusher</div>
          <div class="pf-val">CSS 25</div>
          <div class="pf-unit">mm</div>
        </div>
        <div class="pf-arrow">→</div>
        <div class="pf-stage active">
          <div class="pf-icon">—</div>
          <div class="pf-name">Conveyor</div>
          <div class="pf-val">${proc.feedRate}</div>
          <div class="pf-unit">t/h</div>
        </div>
        <div class="pf-arrow">→</div>
        <div class="pf-stage active">
          <div class="pf-icon">◎</div>
          <div class="pf-name">Screening</div>
          <div class="pf-val">-10mm</div>
          <div class="pf-unit">P80</div>
        </div>
      </div>
      
      <div class="card">
        <div class="card-title">Crusher Parameters — Update</div>
        <div class="form-grid">
          <div class="form-group"><label>Feed Rate (t/h)</label><input type="number" id="pFeed" value="${proc.feedRate}"></div>
          <div class="form-group"><label>Primary CSS (mm)</label><input type="number" id="pCSS1" value="150"></div>
          <div class="form-group"><label>Secondary CSS (mm)</label><input type="number" id="pCSS2" value="25"></div>
          <div class="form-group"><label>Crusher Status</label>
            <select id="pStatus2">
              <option ${proc.status==='Running'?'selected':''}>Running</option>
              <option>Idle</option>
              <option>Maintenance</option>
              <option>Emergency Stop</option>
            </select>
          </div>
        </div>
        <div class="btn-row"><button class="primary-btn" onclick="updateCrusher()">UPDATE CRUSHER</button></div>
      </div>
      
      <div class="gauge-row">
        <div class="gauge-card">
          <div class="gauge-label">Feed Rate</div>
          <div class="gauge-circle" style="border-color:var(--cyan)"><div class="gauge-val">${proc.feedRate}</div></div>
          <div style="font-size:11px;color:var(--text-dim)">t/h</div>
        </div>
        <div class="gauge-card">
          <div class="gauge-label">Throughput Today</div>
          <div class="gauge-circle" style="border-color:var(--gold)"><div class="gauge-val" style="font-size:16px">${proc.throughputToday.toLocaleString()}</div></div>
          <div style="font-size:11px;color:var(--text-dim)">tonnes</div>
        </div>
        <div class="gauge-card">
          <div class="gauge-label">Plant Status</div>
          <div class="gauge-circle" style="border-color:var(--green)"><div class="gauge-val" style="font-size:14px;color:var(--green)">ON</div></div>
          <div style="font-size:11px;color:var(--green)">${proc.status}</div>
        </div>
      </div>
    `;
  }
  
  else if (sec === 'processing') {
    main.innerHTML = `
      <div class="section-title">Processing Parameters</div>
      <div class="section-sub">// SAG/Ball Mill, CIL circuit, reagent dosing and recovery tracking</div>
      
      <div class="process-flow">
        <div class="pf-stage active"><div class="pf-icon">◎</div><div class="pf-name">SAG Mill</div><div class="pf-val">72</div><div class="pf-unit">% load</div></div>
        <div class="pf-arrow">→</div>
        <div class="pf-stage active"><div class="pf-icon">◎</div><div class="pf-name">Ball Mill</div><div class="pf-val">${proc.ballMillLoad}</div><div class="pf-unit">% load</div></div>
        <div class="pf-arrow">→</div>
        <div class="pf-stage active"><div class="pf-icon">⬡</div><div class="pf-name">Classification</div><div class="pf-val">${proc.grindSize}</div><div class="pf-unit">%P80 µm</div></div>
        <div class="pf-arrow">→</div>
        <div class="pf-stage active"><div class="pf-icon">⬡</div><div class="pf-name">CIL Circuit</div><div class="pf-val">${proc.recovery}</div><div class="pf-unit">% recovery</div></div>
        <div class="pf-arrow">→</div>
        <div class="pf-stage active"><div class="pf-icon">◈</div><div class="pf-name">Elution / ADR</div><div class="pf-val">Au+</div><div class="pf-unit">strip</div></div>
      </div>
      
      <div class="card">
        <div class="card-title">Update Processing Parameters</div>
        <div class="form-grid">
          <div class="form-group"><label>Ball Mill Load (%)</label><input type="number" id="ppBML" value="${proc.ballMillLoad}" min="0" max="100"></div>
          <div class="form-group"><label>Recovery (%)</label><input type="number" id="ppRec" value="${proc.recovery}" step="0.1"></div>
          <div class="form-group"><label>pH</label><input type="number" id="ppPH" value="${proc.ph}" step="0.1" min="8" max="13"></div>
          <div class="form-group"><label>Grind Size P80 (µm)</label><input type="number" id="ppGrind" value="${proc.grindSize}"></div>
          <div class="form-group"><label>Cyanide (kg/t)</label><input type="number" id="ppCN" value="${proc.cyanideConsumption}" step="0.01"></div>
          <div class="form-group"><label>Tails Density</label><input type="number" id="ppTails" value="${proc.tailsDensity}" step="0.01"></div>
        </div>
        <div class="btn-row"><button class="primary-btn" onclick="updateProcessing()">UPDATE PARAMETERS</button></div>
      </div>
      
      <div class="gauge-row">
        <div class="gauge-card">
          <div class="gauge-label">Recovery</div>
          <div class="gauge-circle" style="border-color:var(--gold)"><div class="gauge-val" style="font-size:16px">${proc.recovery}%</div></div>
        </div>
        <div class="gauge-card">
          <div class="gauge-label">Ball Mill Load</div>
          <div class="gauge-circle" style="border-color:var(--cyan)"><div class="gauge-val">${proc.ballMillLoad}%</div></div>
        </div>
        <div class="gauge-card">
          <div class="gauge-label">pH Level</div>
          <div class="gauge-circle" style="border-color:var(--green)"><div class="gauge-val">${proc.ph}</div></div>
        </div>
        <div class="gauge-card">
          <div class="gauge-label">CN Dose</div>
          <div class="gauge-circle" style="border-color:var(--orange)"><div class="gauge-val" style="font-size:16px">${proc.cyanideConsumption}</div></div>
          <div style="font-size:11px;color:var(--text-dim)">kg/t</div>
        </div>
      </div>
    `;
  }
  
  else if (sec === 'throughput') {
    main.innerHTML = `
      <div class="section-title">Throughput Log</div>
      <div class="section-sub">// Hourly throughput records and shift summaries</div>
      
      <div class="card">
        <div class="card-title">Log Hourly Throughput</div>
        <div class="form-grid">
          <div class="form-group"><label>Hour</label><input type="time" id="tpHour" value="${new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false})}"></div>
          <div class="form-group"><label>Tonnage Processed (t)</label><input type="number" id="tpTonnage" placeholder="e.g. 420"></div>
          <div class="form-group"><label>Grade In (g/t)</label><input type="number" id="tpGrade" placeholder="e.g. 2.41" step="0.01"></div>
          <div class="form-group"><label>Recovery (%)</label><input type="number" id="tpRecov" placeholder="e.g. 91.4" step="0.1"></div>
        </div>
        <div class="btn-row"><button class="primary-btn" onclick="logThroughput()">LOG THROUGHPUT</button></div>
      </div>
      
      <div class="card">
        <div class="card-title">Today's Throughput Log</div>
        <table class="mini-table">
          <thead><tr><th>Hour</th><th>Tonnage (t)</th><th>Grade (g/t)</th><th>Recovery (%)</th></tr></thead>
          <tbody id="throughputBody">
            <tr><td>07:00</td><td>415</td><td>2.38</td><td>91.2</td></tr>
            <tr><td>08:00</td><td>422</td><td>2.41</td><td>91.4</td></tr>
            <tr><td>09:00</td><td>418</td><td>2.43</td><td>91.5</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }
  
  else if (sec === 'maintenance') {
    main.innerHTML = `
      <div class="section-title">Plant Maintenance</div>
      <div class="section-sub">// Schedule and log plant maintenance activities</div>
      
      <div class="card">
        <div class="card-title">Log Maintenance Event</div>
        <div class="form-grid">
          <div class="form-group"><label>Equipment / Circuit</label><input type="text" id="mntEquip" placeholder="e.g. Secondary Crusher, Pump P-03"></div>
          <div class="form-group"><label>Type</label><select id="mntType"><option>Planned PM</option><option>Corrective</option><option>Predictive</option><option>Breakdown</option></select></div>
          <div class="form-group"><label>Duration (hrs)</label><input type="number" id="mntDur" step="0.5" value="2"></div>
          <div class="form-group"><label>Technician</label><input type="text" id="mntTech" placeholder="Name / Team"></div>
        </div>
        <div class="form-group" style="margin-top:8px"><label>Work Done</label><textarea id="mntDesc" rows="3" placeholder="Describe maintenance work performed..."></textarea></div>
        <div class="btn-row"><button class="primary-btn" onclick="logMaintenance()">LOG MAINTENANCE</button></div>
      </div>
      
      <div class="card">
        <div class="card-title">Maintenance History</div>
        <div id="maintTimeline" class="timeline">
          <div class="tl-item"><div class="tl-time">06:50</div><div class="tl-dot green"></div><div class="tl-content"><div class="tl-title">Secondary Crusher — Vibration Sensor</div><div class="tl-desc">Alarm cleared. Sensor recalibrated. Duration: 0.5h. Tech: J. Smith</div></div></div>
        </div>
      </div>
    `;
  }
  
  else if (sec === 'messages') {
    const msgs = AppState.data.messages.filter(m => m.to === 'processing' || m.fromRole === 'processing');
    main.innerHTML = `
      <div class="section-title">Messages</div>
      <div class="section-sub">// Communications with CEO and Mining</div>
      <div class="card">
        <div class="card-title">Compose</div>
        <div class="form-grid">
          <div class="form-group"><label>To</label><select id="pEngTo"><option value="ceo">CEO</option><option value="mining">Mining</option><option value="geology">Grade Control</option></select></div>
          <div class="form-group"><label>Subject</label><input type="text" id="pEngSubj" placeholder="Subject..."></div>
        </div>
        <div class="form-group" style="margin-top:8px"><label>Message</label><textarea id="pEngBody" rows="3" placeholder="Type message..."></textarea></div>
        <div class="btn-row"><button class="primary-btn" onclick="sendDeptMessage('processing')">SEND</button></div>
      </div>
      <div class="card">
        <div class="card-title">Inbox / Sent</div>
        ${msgs.length === 0 ? '<p style="color:var(--text-dim);font-size:12px">No messages</p>' :
          msgs.map(m=>`<div class="dept-msg-item from-${m.fromRole}"><div class="dept-msg-header"><span class="dept-msg-from">${m.from} → ${m.to}</span><span class="dept-msg-time">${m.time}</span></div><div style="font-size:12px;color:var(--gold-bright);margin-bottom:2px">${m.subject}</div><div class="dept-msg-body">${m.body}</div></div>`).join('')
        }
      </div>
    `;
  }
}

function updateCrusher() {
  const rate = parseFloat(document.getElementById('pFeed').value);
  const status = document.getElementById('pStatus2').value;
  AppState.data.processing.feedRate = rate;
  AppState.data.processing.status = status;
  document.getElementById('pFeedRate').textContent = rate + ' t/h';
  document.getElementById('pStatus').textContent = status;
  document.getElementById('pStatus').className = status === 'Running' ? 'green' : 'orange';
  AppState.data.reports.unshift({ dept: 'processing', title: 'Crusher Update', time: new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}), summary: `Feed rate: ${rate} t/h. Status: ${status}`, full: `Feed rate updated to ${rate} t/h. Status: ${status}` });
  showToast('✓ Crusher parameters updated & synced');
}

function updateProcessing() {
  const proc = AppState.data.processing;
  proc.ballMillLoad = parseFloat(document.getElementById('ppBML').value);
  proc.recovery = parseFloat(document.getElementById('ppRec').value);
  proc.ph = parseFloat(document.getElementById('ppPH').value);
  proc.grindSize = parseFloat(document.getElementById('ppGrind').value);
  proc.cyanideConsumption = parseFloat(document.getElementById('ppCN').value);
  proc.tailsDensity = parseFloat(document.getElementById('ppTails').value);
  document.getElementById('pRecovery').textContent = proc.recovery + '%';
  AppState.data.reports.unshift({ dept: 'processing', title: 'Processing Parameter Update', time: new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}), summary: `Recovery: ${proc.recovery}%. pH: ${proc.ph}. Ball Mill: ${proc.ballMillLoad}%`, full: `Parameters updated.` });
  showToast('✓ Processing parameters updated & synced to CEO');
}

function logThroughput() {
  const hour = document.getElementById('tpHour').value;
  const tonnage = document.getElementById('tpTonnage').value;
  const grade = document.getElementById('tpGrade').value;
  const recov = document.getElementById('tpRecov').value;
  if (!tonnage) return;
  const tbody = document.getElementById('throughputBody');
  const row = document.createElement('tr');
  row.innerHTML = `<td>${hour}</td><td>${tonnage}</td><td>${grade}</td><td>${recov}</td>`;
  tbody.appendChild(row);
  AppState.data.processing.throughputToday += parseInt(tonnage);
  showToast('✓ Throughput logged');
}

function logMaintenance() {
  const equip = document.getElementById('mntEquip').value || 'General';
  const type = document.getElementById('mntType').value;
  const dur = document.getElementById('mntDur').value;
  const desc = document.getElementById('mntDesc').value;
  const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  const tl = document.getElementById('maintTimeline');
  const item = document.createElement('div');
  item.className = 'tl-item';
  item.innerHTML = `<div class="tl-time">${time}</div><div class="tl-dot orange"></div><div class="tl-content"><div class="tl-title">${equip} — ${type}</div><div class="tl-desc">${desc} | Duration: ${dur}h</div></div>`;
  tl.insertBefore(item, tl.firstChild);
  showToast('✓ Maintenance logged');
}

// ========== SHARED FUNCTIONS ==========
function sendDeptMessage(fromDept) {
  const toId = `${fromDept === 'mining' ? 'mEngTo' : fromDept === 'geology' ? 'gEngTo' : 'pEngTo'}`;
  const subjId = `${fromDept === 'mining' ? 'mEngSubj' : fromDept === 'geology' ? 'gEngSubj' : 'pEngSubj'}`;
  const bodyId = `${fromDept === 'mining' ? 'mEngBody' : fromDept === 'geology' ? 'gEngBody' : 'pEngBody'}`;
  
  const to = document.getElementById(toId)?.value;
  const subj = document.getElementById(subjId)?.value || 'Update';
  const body = document.getElementById(bodyId)?.value;
  
  if (!body?.trim()) { showToast('⚠ Enter message content'); return; }
  
  const deptNames = { mining: 'Mining Eng.', geology: 'Grade Control', processing: 'Processing', ceo: 'CEO' };
  
  const msg = {
    id: AppState.msgNextId++,
    from: deptNames[fromDept] || fromDept,
    fromRole: fromDept,
    to: to || 'ceo',
    subject: subj,
    body: body.trim(),
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    read: false,
  };
  AppState.data.messages.push(msg);
  showToast(`✉ Message sent to ${deptNames[to] || to}`);
  
  // Clear
  if (document.getElementById(bodyId)) document.getElementById(bodyId).value = '';
  if (document.getElementById(subjId)) document.getElementById(subjId).value = '';
}

function showSubTab(btn, tabId) {
  btn.closest('.eng-main').querySelectorAll('.sub-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  btn.closest('.eng-main').querySelectorAll('.sub-content').forEach(c => c.classList.add('hidden'));
  document.getElementById(tabId)?.classList.remove('hidden');
}

function openAddEquipment() {
  document.getElementById('modalMsgSubject').value = '';
  document.getElementById('modalMsgBody').placeholder = 'Enter new equipment ID, type, model, capacity...';
  document.getElementById('modalMsgBody').value = '';
  document.getElementById('modalMsgTo').value = 'mining';
  document.getElementById('msgModal').classList.remove('hidden');
}

function sendModalMessage() {
  const subj = document.getElementById('modalMsgSubject').value;
  const body = document.getElementById('modalMsgBody').value;
  const to = document.getElementById('modalMsgTo').value;
  if (!body.trim()) return;
  
  const msg = { id: AppState.msgNextId++, from: 'User', fromRole: AppState.currentRole || 'user', to, subject: subj, body: body.trim(), time: new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}), read: false };
  AppState.data.messages.push(msg);
  closeModal('msgModal');
  showToast('✉ Message sent');
}

function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.add('hidden'), 3000);
}

function submitMorningReport() {
  const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  AppState.data.reports.unshift({ dept: 'mining', title: 'Mining Report — ' + time, time, summary: 'Report submitted from Mining Engineering interface.', full: `Equipment: ${AppState.data.equipment.filter(e=>e.status==='Active').length} active. Zones: ${AppState.data.oreZones.length} active. Plan: ${AppState.data.dailyPlan.plannedTonnage?.toLocaleString()}t` });
  showToast('✓ Report submitted to CEO Dashboard');
  miningSection('reports');
}

// ========== AUTO SIMULATE (live data) ==========
setInterval(() => {
  // Slightly vary processing data
  AppState.data.processing.feedRate = Math.max(380, Math.min(460, AppState.data.processing.feedRate + (Math.random() - 0.5) * 5));
  AppState.data.processing.recovery = Math.max(88, Math.min(94, AppState.data.processing.recovery + (Math.random() - 0.5) * 0.3));
  AppState.data.processing.throughputToday += Math.round(AppState.data.processing.feedRate / 60);
  
  // Update ore mined
  AppState.data.oreZones.forEach(z => {
    if (z.status === 'Active' && z.equipment.length > 0) {
      z.mined = Math.min(z.tonnage, z.mined + Math.round(Math.random() * 8));
    }
  });
  
  // Refresh CEO if visible
  if (AppState.currentView === 'ceo') {
    renderKPIs();
  }
  
  updateGeoStats();
  
  // Update sidebar stats
  const pRate = Math.round(AppState.data.processing.feedRate);
  const pRec = AppState.data.processing.recovery.toFixed(1);
  if (document.getElementById('pFeedRate')) document.getElementById('pFeedRate').textContent = pRate + ' t/h';
  if (document.getElementById('pRecovery')) document.getElementById('pRecovery').textContent = pRec + '%';
  
}, 5000);

// ========== INIT ==========
// Show splash on start
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('splash').classList.remove('hidden');
});
