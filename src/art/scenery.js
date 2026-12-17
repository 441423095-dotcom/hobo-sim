// The street itself: the painted ground, the building facades on both sides,
// the corner shop and the cardboard begging mat. All of it is drawn once into
// canvas textures at startup.

import { canvasTexture, seeded } from './pixel.js';
import { WORLD, LEFT_PAVEMENT, ROAD, RIGHT_PAVEMENT, SHOP } from '../world.js';

const LEFT_BUILDING_WIDTH = 112;
const RIGHT_BUILDING_WIDTH = 112;

export function buildWorldArt(scene) {
  // Every district lays its own ground, so the paving under the beggar's feet
  // says which street he is standing in before he has looked up.
  canvasTexture(scene, 'ground', WORLD.width, WORLD.height, (ctx, w, h) =>
    drawGround(ctx, w, h, 'market')
  );

  for (const id of FACADE_DISTRICTS) {
    canvasTexture(scene, `ground-${id}`, WORLD.width, WORLD.height, (ctx, w, h) =>
      drawGround(ctx, w, h, id)
    );
  }

  // Every district builds its own two sides of the street, so the market is
  // brick and shop awnings, the station is pale stone, the business district is
  // glass, and the camp and the black street are patched tin and boarded walls.
  for (const id of FACADE_DISTRICTS) {
    canvasTexture(scene, `bld-${id}-left`, LEFT_BUILDING_WIDTH, WORLD.height, (ctx, w, h) =>
      drawFacade(ctx, w, h, facadeSeed(id, false), false, id)
    );
    canvasTexture(scene, `bld-${id}-right`, RIGHT_BUILDING_WIDTH, WORLD.height, (ctx, w, h) =>
      drawFacade(ctx, w, h, facadeSeed(id, true), true, id)
    );
  }

  canvasTexture(scene, 'shopfront', SHOP.width, SHOP.height, drawShopfront);
  canvasTexture(scene, 'stall', 76, 56, drawStall);
  canvasTexture(scene, 'pawnshop', 112, 176, drawPawnshop);
  canvasTexture(scene, 'grocerystore', 112, 176, (ctx, w, h) =>
    drawStoreFront(ctx, w, h, {
      wall: '#2c2a1e',
      awning: ['#6f8a4a', '#d8c8a8'],
      sign: '#1d2416',
      glyph: '杂',
      glyphColour: '#dfe8c4',
      window: '#4a6a3a',
      door: '#3a2e1c'
    })
  );
  canvasTexture(scene, 'clothesstore', 112, 176, (ctx, w, h) =>
    drawStoreFront(ctx, w, h, {
      wall: '#2e2434',
      awning: ['#7b5b86', '#e0d4e8'],
      sign: '#1f1a26',
      glyph: '衣',
      glyphColour: '#f0dcff',
      window: '#5a4468',
      door: '#332a3a'
    })
  );
  canvasTexture(scene, 'blackmarket', 112, 176, (ctx, w, h) =>
    drawStoreFront(ctx, w, h, {
      wall: '#1a1614',
      awning: ['#3a1f1a', '#2a1a16'],
      sign: '#160f0d',
      glyph: '黑',
      glyphColour: '#d9563f',
      window: '#2a1a18',
      door: '#241a14',
      doorLeft: true,
      lantern: true
    })
  );
  canvasTexture(scene, 'repairshop', 112, 176, drawRepairShop);
  canvasTexture(scene, 'workbench', 68, 44, drawWorkbench);
  canvasTexture(scene, 'tree', 40, 58, drawTree);
  canvasTexture(scene, 'stationclock', 48, 120, drawStationClock);
  canvasTexture(scene, 'bridge', 640, 100, drawBridge);
  canvasTexture(scene, 'beg-mat', 40, 24, drawBegMat);
  canvasTexture(scene, 'shadow', 40, 18, drawShadow);

  canvasTexture(scene, 'homearch', 130, 96, drawHomeArch);
  canvasTexture(scene, 'tent', 200, 150, drawTent);
  canvasTexture(scene, 'passage', 224, 200, drawPassage);

  // The alleys cut between two blocks, and what is left lying in them.
  canvasTexture(scene, 'alley', 224, 78, drawAlley);
  canvasTexture(scene, 'fence', 96, 78, drawFence);
  canvasTexture(scene, 'cardboardpile', 56, 36, drawCardboardPile);
  canvasTexture(scene, 'trashbags', 48, 34, drawTrashBags);
  canvasTexture(scene, 'shack', 86, 64, drawShack);
  canvasTexture(scene, 'dumpster', 74, 54, drawDumpster);
  canvasTexture(scene, 'manhole', 36, 20, drawManhole);
  canvasTexture(scene, 'brazier', 34, 30, drawBrazier);
  canvasTexture(scene, 'backdoor', 40, 56, drawBackdoor);

  // Street furniture: crossings, lights, parked cars, works and awnings.
  canvasTexture(scene, 'crosswalk', 96, 54, drawCrosswalk);
  canvasTexture(scene, 'trafficlight', 22, 64, drawTrafficLight);
  canvasTexture(scene, 'parkedcar', 54, 96, drawParkedCar);
  canvasTexture(scene, 'hoarding', 200, 46, drawHoarding);
  canvasTexture(scene, 'awning', 120, 26, drawAwning);
  canvasTexture(scene, 'streetlamp', 22, 88, drawStreetLamp);
  canvasTexture(scene, 'stationcanopy', 200, 92, drawStationCanopy);
  canvasTexture(scene, 'hedge', 96, 34, drawHedge);
  canvasTexture(scene, 'grass', 28, 18, drawGrass);
  canvasTexture(scene, 'flowers', 32, 22, drawFlowers);
  canvasTexture(scene, 'neonsign', 26, 96, drawNeonSign);

  // The bays the street-food carts are set into, the houses the gangs have moved
  // into, and the odds and ends people leave against the walls.
  canvasTexture(scene, 'stallbay', 132, 124, drawStallBay);
  canvasTexture(scene, 'ruin', 120, 130, drawRuin);
  canvasTexture(scene, 'planter', 30, 34, drawPlanter);
  canvasTexture(scene, 'crate', 32, 28, drawCrate);
  canvasTexture(scene, 'bike', 46, 28, drawBike);
  canvasTexture(scene, 'bollard', 12, 22, drawBollard);
  canvasTexture(scene, 'standpipe', 16, 74, drawStandpipe);

  // The yard behind the night market, and the buses rusting at the depot.
  canvasTexture(scene, 'stool', 22, 16, drawStool);
  canvasTexture(scene, 'buswreck', 96, 250, drawBusWreck);
  canvasTexture(scene, 'busstop', 30, 68, drawBusStop);

  // The street-food carts, one per block, each with its own hanging sign.
  for (const cart of STREET_CARTS) {
    canvasTexture(scene, `foodstall-${cart.name}`, 120, 88, (ctx, w, h) =>
      drawFoodStall(ctx, w, h, cart.name, cart.colour)
    );
  }
  canvasTexture(scene, 'vending', 44, 74, drawVending);
  canvasTexture(scene, 'slotmachine', 48, 64, drawSlotMachine);
  canvasTexture(scene, 'bench', 66, 34, drawBench);
  canvasTexture(scene, 'slot-cherry', 20, 20, (ctx, w, h) => drawSlotSymbol(ctx, w, h, 'cherry'));
  canvasTexture(scene, 'slot-bell', 20, 20, (ctx, w, h) => drawSlotSymbol(ctx, w, h, 'bell'));
  canvasTexture(scene, 'slot-star', 20, 20, (ctx, w, h) => drawSlotSymbol(ctx, w, h, 'star'));
  canvasTexture(scene, 'slot-seven', 20, 20, (ctx, w, h) => drawSlotSymbol(ctx, w, h, 'seven'));
  canvasTexture(scene, 'furn-bed', 72, 44, drawFurnBed);
  canvasTexture(scene, 'furn-table', 62, 44, drawFurnTable);
  canvasTexture(scene, 'furn-fire', 56, 62, drawFurnFire);
  canvasTexture(scene, 'furn-rug', 96, 30, drawFurnRug);
}

// What each street is paved with. The city is one grid, so the road stays where
// it is; what changes is the stone, the joints, the kerb and what has been
// ground into it — a market of small pavers, a station of pale slabs, a back
// alley of cracked concrete, a park with grass pushing through, a depot of oil
// and gravel.
const GROUNDS = {
  market: {
    pave: '#8b8577',
    joint: 32,
    slab: 80,
    jointCol: 'rgba(30,26,20,0.16)',
    road: '#474541',
    mark: '#b9a45f',
    kerb: '#9a9487',
    grit: ['rgba(120,114,100,0.5)', 'rgba(58,53,46,0.32)'],
    puddles: 3
  },
  square: {
    pave: '#9c9990',
    joint: 64,
    slab: 128,
    jointCol: 'rgba(40,38,34,0.2)',
    road: '#4e4c48',
    mark: '#d8d2c0',
    kerb: '#b8b2a4',
    grit: ['rgba(168,164,152,0.45)', 'rgba(70,68,62,0.28)'],
    puddles: 2
  },
  alley: {
    pave: '#6d6659',
    joint: 24,
    slab: 56,
    jointCol: 'rgba(24,20,16,0.26)',
    road: '#3c3a36',
    mark: null,
    kerb: '#7a7466',
    grit: ['rgba(96,88,74,0.5)', 'rgba(40,36,30,0.4)'],
    puddles: 6,
    grime: true
  },
  park: {
    pave: '#7d7a63',
    joint: 40,
    slab: 96,
    jointCol: 'rgba(30,36,22,0.2)',
    road: '#45443c',
    mark: '#9aa06a',
    kerb: '#8d8a70',
    grit: ['rgba(104,118,74,0.45)', 'rgba(58,64,40,0.34)'],
    puddles: 2,
    grass: true
  },
  camp: {
    pave: '#7a6a52',
    joint: 48,
    slab: 110,
    jointCol: 'rgba(34,26,16,0.22)',
    road: '#4a4136',
    mark: null,
    kerb: '#8a7a60',
    grit: ['rgba(126,104,76,0.5)', 'rgba(56,44,30,0.36)'],
    puddles: 1,
    dirt: true
  },
  slum: {
    pave: '#5e574e',
    joint: 22,
    slab: 50,
    jointCol: 'rgba(18,14,12,0.3)',
    road: '#343230',
    mark: null,
    kerb: '#6a6358',
    grit: ['rgba(74,66,56,0.55)', 'rgba(28,24,20,0.45)'],
    puddles: 5,
    grime: true
  },
  commerce: {
    pave: '#7f858c',
    joint: 56,
    slab: 112,
    jointCol: 'rgba(24,28,34,0.22)',
    road: '#3e4247',
    mark: '#c8d2da',
    kerb: '#9aa2aa',
    grit: ['rgba(136,146,156,0.45)', 'rgba(44,50,58,0.3)'],
    puddles: 2,
    rails: true
  },
  nightlot: {
    pave: '#8a7c62',
    joint: 46,
    slab: 100,
    jointCol: 'rgba(36,28,16,0.2)',
    road: '#4a443a',
    mark: '#a89858',
    kerb: '#9a8c70',
    grit: ['rgba(136,120,92,0.5)', 'rgba(60,50,34,0.32)'],
    puddles: 2,
    paint: true
  },
  depot: {
    pave: '#6f7375',
    joint: 58,
    slab: 120,
    jointCol: 'rgba(24,26,28,0.22)',
    road: '#3c3f41',
    mark: '#c8c2a8',
    kerb: '#8a8e90',
    grit: ['rgba(116,122,124,0.5)', 'rgba(36,40,42,0.34)'],
    puddles: 3,
    oil: true
  }
};

function drawGround(ctx, w, h, id) {
  const look = GROUNDS[id] || GROUNDS.market;

  ctx.fillStyle = '#1b1814';
  ctx.fillRect(0, 0, w, h);

  pavement(ctx, LEFT_PAVEMENT.x, LEFT_PAVEMENT.width, h, seeded(3), look);
  pavement(ctx, RIGHT_PAVEMENT.x, RIGHT_PAVEMENT.width, h, seeded(5), look);

  drawRoad(ctx, h, seeded(7), look);

  // Kerbs either side of the road.
  ctx.fillStyle = look.kerb;
  ctx.fillRect(ROAD.x - 4, 0, 4, h);
  ctx.fillRect(ROAD.x + ROAD.width, 0, 4, h);

  // What this particular street has ground into it.
  if (look.grass) drawVerges(ctx, h, look);
  if (look.paint) drawStallMarks(ctx, h);
  if (look.oil) drawOilStains(ctx, h);
  if (look.dirt) drawDirt(ctx, h);

  // Warm light spilling out of the corner shop.
  if (id === 'market') {
    const glow = ctx.createRadialGradient(SHOP.doorX, SHOP.doorY, 8, SHOP.doorX, SHOP.doorY, 130);
    glow.addColorStop(0, 'rgba(242,196,106,0.32)');
    glow.addColorStop(1, 'rgba(242,196,106,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(SHOP.doorX, SHOP.doorY, 130, 0, Math.PI * 2);
    ctx.fill();
  }
}

function pavement(ctx, x, w, h, r, look) {
  ctx.fillStyle = look.pave;
  ctx.fillRect(x, 0, w, h);

  for (let y = 0; y < h; y += look.joint) {
    ctx.fillStyle = look.jointCol;
    ctx.fillRect(x, y, w, 2);
  }

  for (let row = 0; row * look.joint < h; row++) {
    const offset = (row % 2) * (look.slab / 2);
    for (let px = x - offset; px < x + w; px += look.slab) {
      const startX = Math.max(x, px);
      if (startX < x + w) {
        ctx.fillStyle = look.jointCol;
        ctx.fillRect(startX, row * look.joint, 2, look.joint);
      }
    }
  }

  for (let i = 0; i < 420; i++) {
    const px = x + Math.floor(r() * w);
    const py = Math.floor(r() * h);
    ctx.fillStyle = r() > 0.5 ? look.grit[0] : look.grit[1];
    ctx.fillRect(px, py, 4, 4);
  }

  // A few cracks, so the slabs do not read as a flat grid.
  for (let i = 0; i < 7; i++) {
    let cx = x + r() * w;
    let cy = r() * h;
    ctx.strokeStyle = 'rgba(35,31,25,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let k = 0; k < 5; k++) {
      cx += (r() - 0.5) * 26;
      cy += 12 + r() * 18;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  // Puddles catching the sky.
  for (let i = 0; i < look.puddles; i++) {
    const px = x + 20 + r() * (w - 40);
    const py = r() * h;
    ctx.fillStyle = 'rgba(40,46,48,0.35)';
    ctx.beginPath();
    ctx.ellipse(px, py, 16 + r() * 14, 6 + r() * 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(150,160,158,0.12)';
    ctx.beginPath();
    ctx.ellipse(px - 3, py - 2, 9, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawRoad(ctx, h, r, look) {
  ctx.fillStyle = look.road;
  ctx.fillRect(ROAD.x, 0, ROAD.width, h);

  for (let i = 0; i < 900; i++) {
    const x = ROAD.x + r() * ROAD.width;
    const y = r() * h;
    ctx.fillStyle = r() > 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(Math.floor(x), Math.floor(y), 4, 4);
  }

  // Tram rails down the business district, rusted into the asphalt.
  if (look.rails) {
    ctx.fillStyle = 'rgba(150,158,164,0.5)';
    ctx.fillRect(ROAD.x + 18, 0, 3, h);
    ctx.fillRect(ROAD.x + ROAD.width - 21, 0, 3, h);
    ctx.fillStyle = 'rgba(30,32,34,0.5)';
    ctx.fillRect(ROAD.x + 21, 0, 2, h);
    ctx.fillRect(ROAD.x + ROAD.width - 18, 0, 2, h);
  }

  if (look.mark) {
    ctx.fillStyle = look.mark;
    for (let y = 10; y < h; y += 58) {
      ctx.fillRect(ROAD.x + ROAD.width / 2 - 4, y, 8, 28);
    }
  }

  // A manhole and a couple of drains.
  ctx.fillStyle = 'rgba(20,19,17,0.7)';
  ctx.beginPath();
  ctx.arc(ROAD.x + ROAD.width / 2, 704, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(10,9,8,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(ROAD.x + ROAD.width / 2, 704, 16, 0, Math.PI * 2);
  ctx.stroke();
}

/// Grass pushing up between the paving in the park, along both kerbs.
function drawVerges(ctx, h, look) {
  const r = seeded(91);

  for (let y = 0; y < h; y += 34) {
    for (const x0 of [LEFT_PAVEMENT.x + 4, RIGHT_PAVEMENT.x + RIGHT_PAVEMENT.width - 22]) {
      if (r() < 0.45) continue;

      ctx.fillStyle = r() > 0.5 ? 'rgba(84,116,62,0.55)' : 'rgba(64,94,48,0.5)';
      ctx.fillRect(x0, y, 18, 6);

      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#4f7a3a';
        ctx.fillRect(x0 + 2 + i * 4, y - 3 - (i % 2) * 2, 2, 4);
      }
    }
  }

  // Fallen leaves ground into the joints.
  for (let i = 0; i < 260; i++) {
    const x = LEFT_PAVEMENT.x + r() * (RIGHT_PAVEMENT.x + RIGHT_PAVEMENT.width - LEFT_PAVEMENT.x);
    if (x > ROAD.x - 6 && x < ROAD.x + ROAD.width + 6) continue;
    ctx.fillStyle = r() > 0.5 ? 'rgba(122,96,44,0.4)' : 'rgba(92,84,40,0.35)';
    ctx.fillRect(Math.floor(x), Math.floor(r() * h), 3, 2);
  }
}

/// The painted squares the night market's stalls stand in, faded to ghosts.
function drawStallMarks(ctx, h) {
  ctx.strokeStyle = 'rgba(232,214,164,0.14)';
  ctx.lineWidth = 2;

  for (let y = 120; y < h - 120; y += 240) {
    ctx.strokeRect(LEFT_PAVEMENT.x + 12, y, 132, 96);
    ctx.strokeRect(RIGHT_PAVEMENT.x + 14, y + 110, 132, 96);
  }
}

/// Oil and diesel soaked into the concrete of the bus yard.
function drawOilStains(ctx, h) {
  const r = seeded(613);

  for (let i = 0; i < 26; i++) {
    const x = r() * 640;
    const y = r() * h;

    ctx.fillStyle = 'rgba(12,12,14,0.3)';
    ctx.beginPath();
    ctx.ellipse(x, y, 12 + r() * 26, 6 + r() * 12, r() * 3, 0, Math.PI * 2);
    ctx.fill();

    if (r() > 0.6) {
      ctx.fillStyle = 'rgba(60,80,70,0.18)';
      ctx.beginPath();
      ctx.ellipse(x - 3, y - 2, 6 + r() * 10, 3 + r() * 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/// Bare earth worn through the paving out at the camp.
function drawDirt(ctx, h) {
  const r = seeded(377);

  for (let i = 0; i < 30; i++) {
    const x = r() * 640;
    const y = r() * h;

    ctx.fillStyle = 'rgba(92,72,48,0.32)';
    ctx.beginPath();
    ctx.ellipse(x, y, 20 + r() * 30, 10 + r() * 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 180; i++) {
    ctx.fillStyle = r() > 0.5 ? 'rgba(126,104,74,0.4)' : 'rgba(64,50,34,0.4)';
    ctx.fillRect(Math.floor(r() * 640), Math.floor(r() * h), 3, 3);
  }
}

// The two sides of the street are not one long wall: each stretch along them is
// a building of its own, with its own age, height, colour and window type, and
// between any two of them there is a gap of a yard's width. Blocks are set back
// from the back of the strip by a few pixels, which is what reads as a lower roof
// standing against the dark behind it, so the skyline is uneven the whole way
// down the street and old buildings sit next to new ones.

const FACADE_DISTRICTS = [
  'market',
  'square',
  'alley',
  'park',
  'camp',
  'slum',
  'commerce',
  'nightlot',
  'depot'
];

const FACADES = {
  market: {
    back: '#14100c',
    walls: ['#5a4433', '#6a5040', '#4c3a2c', '#74604b'],
    roof: '#33261c',
    windows: ['#232830', '#2b3038'],
    lit: ['#c99a4e', '#d8b06a'],
    style: 'brick',
    awning: ['#8a3a2e', '#c8b48a']
  },
  square: {
    back: '#101318',
    walls: ['#5c5b54', '#6b6a62', '#4e4d47', '#76746a'],
    roof: '#3a3a38',
    windows: ['#232830', '#2b3038'],
    lit: ['#d9c07a', '#efe0a8'],
    style: 'stone'
  },
  alley: {
    back: '#0d0d0b',
    walls: ['#3b3630', '#46403a', '#302c27', '#4f463c'],
    roof: '#232019',
    windows: ['#1c2024', '#22262a'],
    lit: ['#b98a48', '#8a7448'],
    style: 'grim'
  },
  park: {
    back: '#12150f',
    walls: ['#6d6552', '#7a715c', '#5c5648', '#847a64'],
    roof: '#3b3630',
    windows: ['#252a30', '#2d3238'],
    lit: ['#d8c48a', '#e8d8a8'],
    style: 'plaster'
  },
  camp: {
    back: '#14110b',
    walls: ['#4a4436', '#544c3c', '#3e3830', '#5c5342'],
    roof: '#2e2a20',
    windows: ['#232018', '#2a2620'],
    lit: ['#b89a58', '#8a7a48'],
    style: 'tin'
  },
  slum: {
    back: '#0f0b09',
    walls: ['#3a2e28', '#463832', '#2e2620', '#4f4038'],
    roof: '#221a16',
    windows: ['#1a1a1c', '#201e1c'],
    lit: ['#a87a44', '#7a5a38'],
    style: 'slum'
  },
  commerce: {
    back: '#0c1016',
    walls: ['#2c3440', '#343e4c', '#262e38', '#3c4654'],
    roof: '#1c2230',
    windows: ['#1a2430', '#202a36'],
    lit: ['#9fd4e8', '#cfe8f4'],
    style: 'glass'
  },
  nightlot: {
    back: '#120d08',
    walls: ['#5a4632', '#66503a', '#4c3c2c', '#705a42'],
    roof: '#312418',
    windows: ['#241c14', '#2a2218'],
    lit: ['#d8a44a', '#e8c07a'],
    style: 'plaster'
  },
  depot: {
    back: '#0c0e10',
    walls: ['#4a4f52', '#555a5c', '#3e4346', '#606568'],
    roof: '#2a2d2f',
    windows: ['#1e2224', '#24282a'],
    lit: ['#c8b06a', '#8a7a48'],
    style: 'stone'
  }
};

function facadeSeed(id, isRight) {
  let seed = 41 + (isRight ? 613 : 0);
  for (let i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) % 9929;
  return seed;
}

// One module of frontage. A gap between two buildings is one to three of these,
// so the openings read as part of the street rather than as a crack in a wall.
const GAP_CELL = 46;

function drawFacade(ctx, w, h, seed, isRight, district) {
  const r = seeded(seed);
  const look = FACADES[district] || FACADES.market;

  // The dark air the roofs stand against.
  ctx.fillStyle = look.back;
  ctx.fillRect(0, 0, w, h);

  let y = -26;

  while (y < h) {
    const height = 128 + Math.floor(r() * 156);
    drawBuilding(ctx, w, y, height, isRight, look, r, district);
    y += height;

    // One to three modules of air between this block and the next: a yard, a lot
    // behind a low wall, or an alley running back off the street. Blocks that
    // touch the end of the strip take a narrower gap rather than a sliver.
    let gap = GAP_CELL * (1 + Math.floor(r() * 3));
    while (y + gap > h + 30 && gap > GAP_CELL) gap -= GAP_CELL;

    if (y + gap <= h + 30) {
      drawGap(ctx, w, y, gap, isRight, r, district);
      y += gap;
    } else {
      y += 3;
    }
  }

  // Dirt and smoke ground into the top of the strip.
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = 'rgba(8,7,5,0.22)';
    ctx.fillRect(Math.floor(r() * w), Math.floor(r() * h), 6 + Math.floor(r() * 10), 4);
  }
}

/// The opening between two buildings: the ground it opens onto, whatever stands
/// in it, and the shadow the taller block above throws down into it.
function drawGap(ctx, w, y, gap, isRight, r, district) {
  const roll = r();

  ctx.fillStyle = '#15130f';
  ctx.fillRect(0, y, w, gap);

  if (roll < 0.36) drawGapAlley(ctx, w, y, gap, isRight, r);
  else if (roll < 0.72) drawGapYard(ctx, w, y, gap, isRight, r);
  else drawGapTrees(ctx, w, y, gap, isRight, r);

  // The block above keeps the light out of the top of the opening.
  const shade = ctx.createLinearGradient(0, y, 0, y + gap);
  shade.addColorStop(0, 'rgba(3,2,2,0.7)');
  shade.addColorStop(0.42, 'rgba(3,2,2,0.24)');
  shade.addColorStop(1, 'rgba(3,2,2,0.05)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, y, w, gap);

  // And the two walls on either side darken the ends, so it reads as a hole.
  const side = ctx.createLinearGradient(0, 0, w, 0);
  side.addColorStop(0, isRight ? 'rgba(3,3,3,0.5)' : 'rgba(3,3,3,0.06)');
  side.addColorStop(0.22, 'rgba(3,3,3,0.04)');
  side.addColorStop(0.78, 'rgba(3,3,3,0.04)');
  side.addColorStop(1, isRight ? 'rgba(3,3,3,0.06)' : 'rgba(3,3,3,0.5)');
  ctx.fillStyle = side;
  ctx.fillRect(0, y, w, gap);

  // A string of lanterns still up from the market nights, or just the cable the
  // pigeons have claimed, hung across the opening.
  if ((district === 'market' || district === 'nightlot') && r() < 0.5) {
    drawGapLanterns(ctx, w, y, gap, r);
    if (r() < 0.55) drawGapBirds(ctx, w, y, gap, r);
  } else if (r() < 0.4) {
    ctx.strokeStyle = 'rgba(18,15,12,0.8)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y + gap * 0.26);
    ctx.quadraticCurveTo(w / 2, y + gap * 0.26 + 5, w, y + gap * 0.26);
    ctx.stroke();
    drawGapBirds(ctx, w, y, gap, r);
  }
}

/// An alley going back off the street: cracked concrete, a drain, a puddle, a
/// bulb over a door at the far end.
function drawGapAlley(ctx, w, y, gap, isRight, r) {
  ctx.fillStyle = '#2a2823';
  ctx.fillRect(0, y, w, gap);

  ctx.fillStyle = 'rgba(12,11,9,0.5)';
  for (let gy = y + 7; gy < y + gap; gy += 13) ctx.fillRect(0, gy, w, 1);

  ctx.fillStyle = 'rgba(10,9,7,0.35)';
  for (let gx = 11; gx < w; gx += 23) ctx.fillRect(gx, y, 1, gap);

  // The drain that runs down the middle of it.
  ctx.fillStyle = '#1b1a16';
  ctx.fillRect(0, y + gap * 0.46, w, Math.max(4, gap * 0.09));
  ctx.fillStyle = 'rgba(140,140,128,0.14)';
  ctx.fillRect(0, y + gap * 0.46, w, 1);

  // Water standing in a low spot, catching what light there is.
  const px = w * (0.3 + r() * 0.35);
  const py = y + gap * (0.2 + r() * 0.3);

  ctx.fillStyle = 'rgba(88,116,130,0.28)';
  ctx.beginPath();
  ctx.ellipse(px, py, 12 + r() * 9, Math.max(3, gap * 0.09), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(200,225,235,0.12)';
  ctx.beginPath();
  ctx.ellipse(px - 3, py - 2, 6, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Somebody's rubbish stacked against one wall.
  ctx.fillStyle = '#262420';
  ctx.fillRect(w * 0.14, y + gap * 0.1, 17, Math.max(8, gap * 0.14));
  ctx.fillStyle = '#33302a';
  ctx.fillRect(18 + w * 0.14, y + gap * 0.13, 12, Math.max(7, gap * 0.1));

  // A door at the far end, with a bulb over it that is still on.
  const backX = isRight ? w - 14 : 2;

  ctx.fillStyle = 'rgba(240,196,124,0.1)';
  ctx.beginPath();
  ctx.ellipse(backX + 6, y + gap * 0.5, 18, Math.max(8, gap * 0.3), 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#141210';
  ctx.fillRect(backX, y + gap * 0.34, 12, Math.max(12, gap * 0.3));
  ctx.fillStyle = 'rgba(250,214,150,0.75)';
  ctx.fillRect(backX + 5, y + gap * 0.5 - 1, 2, 2);

  // Cables strung across the opening.
  ctx.strokeStyle = 'rgba(16,14,12,0.8)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, y + gap * 0.62);
  ctx.lineTo(w, y + gap * 0.58);
  ctx.stroke();
}

/// A yard behind a low brick wall: you can see over it into the weedy back lot.
function drawGapYard(ctx, w, y, gap, isRight, r) {
  ctx.fillStyle = '#221e17';
  ctx.fillRect(0, y, w, gap);

  for (let i = 0; i < Math.max(6, gap * 0.5); i++) {
    ctx.fillStyle = r() > 0.5 ? 'rgba(74,96,58,0.45)' : 'rgba(56,74,46,0.4)';
    ctx.fillRect(Math.floor(r() * w), y + Math.floor(r() * gap), 3, 2);
  }

  const wallX = isRight ? w * 0.56 : w * 0.42;

  // The lot behind the wall is in its shadow.
  ctx.fillStyle = 'rgba(8,7,5,0.55)';
  ctx.fillRect(isRight ? wallX + 11 : 0, y, isRight ? w - wallX - 11 : wallX, gap);

  for (let by = y; by < y + gap; by += 7) {
    ctx.fillStyle = Math.floor((by - y) / 7) % 2 ? '#4a3d30' : '#3e3328';
    ctx.fillRect(wallX, by, 11, 7);
  }

  ctx.fillStyle = 'rgba(255,236,200,0.16)';
  ctx.fillRect(wallX, y, 3, gap);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(wallX + 9, y, 2, gap);

  // Rubble and a crate left out in the rain, this side of the wall.
  const front = isRight ? wallX : wallX + 11;
  const boxX = isRight ? front - 22 : front + 8;

  ctx.fillStyle = '#3a2f22';
  ctx.fillRect(boxX, y + gap * 0.3, 14, 12);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(boxX, y + gap * 0.3 + 12, 14, 2);

  ctx.fillStyle = '#4a4438';
  ctx.fillRect(isRight ? front - 18 : front + 14, y + gap * 0.66, 8, 6);
}

/// A scrubby back lot with a tree or two, the ground showing through the gaps
/// between the buildings.
function drawGapTrees(ctx, w, y, gap, isRight, r) {
  ctx.fillStyle = '#1d1a14';
  ctx.fillRect(0, y, w, gap);

  for (let i = 0; i < Math.max(8, gap * 0.7); i++) {
    ctx.fillStyle = r() > 0.5 ? 'rgba(74,96,58,0.5)' : 'rgba(52,70,44,0.45)';
    ctx.fillRect(Math.floor(r() * w), y + Math.floor(r() * gap), 3, 2);
  }

  const count = gap > 78 ? 2 : 1;

  for (let i = 0; i < count; i++) {
    const across = count > 1 && i === 1 ? 0.9 : r() * 0.9;
    const cx = w * (0.26 + 0.42 * across);
    const cy = y + gap * (0.34 + r() * 0.34);
    const rad = Math.max(9, Math.min(16, gap * 0.24));

    // The shadow it lays on the ground, thrown away from the kerb.
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(cx + (isRight ? 5 : -5), cy + 6, rad, rad * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3a2e22';
    ctx.fillRect(cx - 2, cy - 3, 4, 8);

    const leaf = ['#31502c', '#3a5b33', '#294525'];
    for (let j = 0; j < 5; j++) {
      const a = (j / 5) * Math.PI * 2;
      ctx.fillStyle = leaf[j % leaf.length];
      ctx.beginPath();
      ctx.arc(
        cx + Math.cos(a) * rad * 0.42,
        cy + Math.sin(a) * rad * 0.42 - 2,
        rad * 0.62,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }
}

/// One building: wall, roof parapet, windows, and whatever it has grown on it.
function drawBuilding(ctx, w, y, height, isRight, look, r, district) {
  // Set back from the back of the strip: the leftover is the air above a roof
  // lower than its neighbours'.
  const inset = r() < 0.42 ? 0 : 6 + Math.floor(r() * 16);
  const wallX = isRight ? 0 : inset;
  const wallW = w - inset;

  ctx.fillStyle = look.walls[Math.floor(r() * look.walls.length)];
  ctx.fillRect(wallX, y, wallW, height);

  drawWallPattern(ctx, wallX, y, wallW, height, look, r);

  // Painted onto the brick decades ago and half worn away since, under every-
  // thing else that has gone up on the wall since.
  if (height > 140 && r() < 0.36) drawGhostSign(ctx, wallX, wallW, y, height, r);

  // The roof on top of the block.
  ctx.fillStyle = look.roof;
  ctx.fillRect(wallX, y, wallW, 8);
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillRect(wallX, y + 8, wallW, 3);

  // The back of the block is in shadow; the pavement side catches the light.
  ctx.fillStyle = 'rgba(10,8,6,0.42)';
  ctx.fillRect(isRight ? wallX + wallW - 5 : wallX, y, 5, height);
  ctx.fillStyle = 'rgba(255,226,180,0.05)';
  ctx.fillRect(isRight ? wallX : wallX + wallW - 3, y, 3, height);

  const colA = isRight ? wallX + 10 : wallX + wallW - 48;
  const colB = isRight ? wallX + 52 : wallX + wallW - 90;
  const cols = [colA, colB].filter((x) => x >= wallX + 2 && x + 38 <= wallX + wallW - 2);

  const rows = Math.max(1, Math.floor((height - 28) / 46));
  for (let row = 0; row < rows; row++) {
    const wy = y + 22 + row * 46;
    if (wy + 34 > y + height - 4) break;
    for (const wx of cols) drawWindow(ctx, wx, wy, 38, 34, look, r, district);
  }

  // Some frontage steps out over the pavement, some is cut back into itself.
  // That is what stops a row of buildings reading as one long flat wall.
  if (height > 150 && r() < 0.55) drawBay(ctx, wallX, wallW, y, height, isRight, look, r);
  if (height > 170 && r() < 0.45) drawRecess(ctx, wallX, wallW, y, height, isRight, r);

  const streetX = isRight ? wallX + 8 : wallX + wallW - 46;

  // A tank on the roof of the odd block, a fire escape down the side of another.
  if (r() < 0.34) drawRoofTank(ctx, wallX, wallW, y, isRight);
  if (r() < 0.5) drawRoofClutter(ctx, wallX, wallW, y, r);
  if (r() < 0.32 && height > 168) drawFireEscape(ctx, wallX, wallW, y, height, isRight);

  // An air conditioner under a window, dripping down the wall.
  if (cols.length && r() < 0.45 && height > 130) {
    const ax = cols[0] + 4;
    const ay = y + 62 + Math.floor(r() * Math.max(1, height - 100));

    ctx.fillStyle = '#8a8d8a';
    ctx.fillRect(ax, ay, 20, 11);
    ctx.fillStyle = '#5a5d5a';
    ctx.fillRect(ax + 2, ay + 3, 16, 4);
    ctx.fillStyle = 'rgba(40,50,40,0.35)';
    ctx.fillRect(ax + 6, ay + 11, 8, 6);
  }

  // A shop awning over the pavement in the market: red and cream stripes.
  if (look.awning && r() < 0.46) {
    const aw = 26;
    const ax = isRight ? wallX : wallX + wallW - aw;
    const ay = y + 40 + Math.floor(r() * Math.max(1, height - 90));

    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = look.awning[(Math.floor(r() * 2) + i) % 2];
      ctx.fillRect(ax, ay + i * 6, aw, 6);
    }

    ctx.fillStyle = 'rgba(12,10,8,0.4)';
    ctx.fillRect(ax, ay + 30, aw, 3);
  }

  // The street's own noise: lit box signs, banners and the little printed
  // squares pasted over everything.
  if (r() < 0.55) drawBoxSign(ctx, wallX, wallW, y, height, isRight, r, district);
  if (r() < 0.26) drawBanner(ctx, wallX, wallW, y, height, isRight, r);
  if (r() < 0.5) drawStickerAds(ctx, wallX, wallW, y, height, isRight, r);

  if (district === 'slum' || district === 'alley' || district === 'nightlot' || district === 'camp') {
    if (r() < 0.5) drawGraffiti(ctx, wallX, wallW, y, height, r, isRight);
    if (r() < 0.4) {
      // Somebody's washing strung across the street side of the wall.
      const ly = y + 50 + Math.floor(r() * Math.max(1, height - 90));
      const lx = isRight ? wallX + 4 : wallX + wallW - 26;

      ctx.strokeStyle = 'rgba(180,170,150,0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + 22, ly + 3);
      ctx.stroke();

      const cloth = ['#8a8070', '#5a6a70', '#7a5a52'];
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = cloth[Math.floor(r() * cloth.length)];
        ctx.fillRect(lx + 3 + i * 7, ly + 2, 5, 9);
      }
    }
  }

  if (district === 'park' || ((district === 'market' || district === 'alley') && r() < 0.3)) {
    // Ivy climbing the pavement side, and a window box or two above it.
    const vx = isRight ? wallX + 2 : wallX + wallW - 14;

    for (let i = 0; i < Math.floor(height / 22); i++) {
      if (r() < 0.45) continue;
      ctx.fillStyle = r() > 0.5 ? '#3f6a3a' : '#4f7d42';
      ctx.fillRect(vx + Math.floor(r() * 10), y + 14 + i * 22, 4, 4);
    }
  }

  if (district === 'commerce') {
    // A strip of neon down the pavement side of the tower.
    if (r() < 0.4) {
      const nx = isRight ? wallX + 6 : wallX + wallW - 12;
      const ny = y + 30 + Math.floor(r() * Math.max(1, height - 80));

      ctx.fillStyle = r() > 0.5 ? 'rgba(120,220,240,0.75)' : 'rgba(240,140,200,0.7)';
      ctx.fillRect(nx, ny, 5, 46);
      ctx.fillStyle = 'rgba(120,220,240,0.16)';
      ctx.fillRect(nx - 4, ny - 4, 13, 54);
    }
  }

  if (district === 'square' && r() < 0.4) {
    // Pilasters, so the station front reads as stone rather than brick.
    ctx.fillStyle = 'rgba(255,240,210,0.06)';
    ctx.fillRect(streetX + 46, y + 10, 5, height - 14);
    ctx.fillStyle = 'rgba(10,10,12,0.22)';
    ctx.fillRect(streetX + 51, y + 10, 2, height - 14);
  }

  // Posters pasted over each other, and the drainpipe that runs down the whole
  // front of these buildings.
  if (r() < 0.42) {
    const px = isRight ? wallX + 6 : wallX + wallW - 26;
    const py = y + 34 + Math.floor(r() * Math.max(10, height - 130));
    const sheets = 1 + Math.floor(r() * 3);

    for (let i = 0; i < sheets; i++) {
      ctx.fillStyle = i % 2 ? 'rgba(226,214,186,0.42)' : 'rgba(198,172,134,0.34)';
      ctx.fillRect(px, py + i * 15, 18, 13);
      ctx.fillStyle = 'rgba(30,26,22,0.35)';
      ctx.fillRect(px + 2, py + i * 15 + 4, 12, 1);
      ctx.fillRect(px + 2, py + i * 15 + 8, 9, 1);
    }
  }

  if (r() < 0.5) {
    const pipeX = isRight ? wallX + 3 : wallX + wallW - 7;

    ctx.fillStyle = 'rgba(38,34,30,0.9)';
    ctx.fillRect(pipeX, y + 6, 4, height - 8);
    ctx.fillStyle = 'rgba(255,232,196,0.1)';
    ctx.fillRect(pipeX, y + 6, 1, height - 8);
    ctx.fillStyle = 'rgba(20,18,16,0.9)';
    for (let by = y + 30; by < y + height - 20; by += 40) ctx.fillRect(pipeX - 2, by, 8, 2);
  }

  // What the street actually touches: a plinth, a doorway with a step out onto
  // the pavement, and a lamp over the ones still in use.
  drawGroundFloor(ctx, wallX, wallW, y, height, isRight, r);
}

function drawWallPattern(ctx, x, y, w, h, look, r) {
  if (look.style === 'brick' || look.style === 'slum') {
    ctx.strokeStyle = 'rgba(20,15,12,0.26)';
    ctx.lineWidth = 1;

    let row = 0;
    for (let by = y + 8; by < y + h; by += 9, row++) {
      ctx.beginPath();
      ctx.moveTo(x, by);
      ctx.lineTo(x + w, by);
      ctx.stroke();

      const offset = row % 2 ? 8 : 0;
      for (let bx = x + offset; bx < x + w; bx += 16) {
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx, Math.min(by + 9, y + h));
        ctx.stroke();
      }
    }

    if (look.style === 'slum') {
      // Damp patches and a boarded-up ground floor.
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = 'rgba(20,14,10,0.35)';
        ctx.fillRect(x + Math.floor(r() * w * 0.6), y + Math.floor(r() * h), 20, 14);
      }
    }

    return;
  }

  if (look.style === 'stone') {
    ctx.strokeStyle = 'rgba(20,20,22,0.22)';
    ctx.lineWidth = 1;

    for (let by = y + 14; by < y + h; by += 14) {
      ctx.beginPath();
      ctx.moveTo(x, by);
      ctx.lineTo(x + w, by);
      ctx.stroke();
    }

    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = 'rgba(240,236,220,0.05)';
      ctx.fillRect(x + Math.floor(r() * w), y + Math.floor(r() * h), 14, 6);
    }

    return;
  }

  if (look.style === 'plaster') {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = r() > 0.5 ? 'rgba(240,236,220,0.05)' : 'rgba(30,28,20,0.12)';
      ctx.fillRect(x + Math.floor(r() * w), y + Math.floor(r() * h), 16, 10);
    }

    return;
  }

  if (look.style === 'tin') {
    for (let bx = x; bx < x + w; bx += 5) {
      ctx.fillStyle = (Math.floor((bx - x) / 5) % 2 ? 'rgba(0,0,0,0.16)' : 'rgba(255,240,200,0.04)');
      ctx.fillRect(bx, y, 2, h);
    }

    ctx.strokeStyle = 'rgba(30,26,20,0.5)';
    ctx.lineWidth = 2;
    for (let by = y + 26; by < y + h; by += 52) {
      ctx.beginPath();
      ctx.moveTo(x, by);
      ctx.lineTo(x + w, by);
      ctx.stroke();
    }

    return;
  }

  if (look.style === 'glass') {
    ctx.strokeStyle = 'rgba(10,14,20,0.45)';
    ctx.lineWidth = 1;

    for (let bx = x + 14; bx < x + w; bx += 14) {
      ctx.beginPath();
      ctx.moveTo(bx, y);
      ctx.lineTo(bx, y + h);
      ctx.stroke();
    }

    for (let by = y + 18; by < y + h; by += 18) {
      ctx.beginPath();
      ctx.moveTo(x, by);
      ctx.lineTo(x + w, by);
      ctx.stroke();
    }

    return;
  }

  // grim: exposed brick under years of soot.
  ctx.strokeStyle = 'rgba(14,12,10,0.3)';
  ctx.lineWidth = 1;
  for (let by = y + 10; by < y + h; by += 12) {
    ctx.beginPath();
    ctx.moveTo(x, by);
    ctx.lineTo(x + w, by);
    ctx.stroke();
  }
}

function drawWindow(ctx, x, y, w, h, look, r, district) {
  const lit = r() > (district === 'slum' || district === 'alley' || district === 'nightlot' || district === 'camp' ? 0.72 : 0.55);

  ctx.fillStyle = 'rgba(12,10,8,0.9)';
  ctx.fillRect(x - 2, y - 2, w + 4, h + 4);

  ctx.fillStyle = lit
    ? look.lit[Math.floor(r() * look.lit.length)]
    : look.windows[Math.floor(r() * look.windows.length)];
  ctx.fillRect(x, y, w, h);

  if (district === 'commerce') {
    ctx.fillStyle = 'rgba(8,10,14,0.5)';
    for (let gy = y + 8; gy < y + h; gy += 9) ctx.fillRect(x, gy, w, 2);
    ctx.fillRect(x + w - 2, y, 2, h);
    ctx.fillStyle = 'rgba(200,230,255,0.08)';
    ctx.fillRect(x + 3, y + 2, w * 0.35, h - 4);
    return;
  }

  if (lit) {
    // A room behind the glass: a curtain, a lamp, somebody still up.
    ctx.fillStyle = 'rgba(60,40,20,0.28)';
    ctx.fillRect(x + 3, y + 3, w * 0.4, h - 6);
    ctx.fillStyle = 'rgba(255,236,190,0.22)';
    ctx.fillRect(x + w * 0.5, y + 4, w * 0.34, h - 10);
  } else {
    ctx.fillStyle = 'rgba(120,140,160,0.1)';
    ctx.fillRect(x + 2, y + 2, w * 0.3, h - 6);
  }

  ctx.fillStyle = 'rgba(12,10,8,0.85)';
  ctx.fillRect(x + w / 2 - 1, y, 2, h);

  if ((district === 'slum' || district === 'alley' || district === 'nightlot') && r() > 0.55) {
    // Boards across a window nobody has paid to fix.
    ctx.fillStyle = '#3a2c20';
    ctx.fillRect(x - 3, y + 7, w + 6, 6);
    ctx.fillRect(x - 3, y + 20, w + 6, 5);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(x - 3, y + 13, w + 6, 2);
  }

  if (district === 'park' && r() > 0.6) {
    ctx.fillStyle = '#4a3a2a';
    ctx.fillRect(x - 2, y + h, w + 4, 6);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = r() > 0.5 ? '#c25a72' : '#d8b45a';
      ctx.fillRect(x + 2 + i * 7, y + h - 1, 4, 4);
    }
  }

  // Rain has run off the sill and left its streaks down the wall below.
  ctx.fillStyle = 'rgba(16,13,10,0.2)';
  ctx.fillRect(x + 2, y + h + 2, Math.max(6, w * 0.28), 9);
  ctx.fillRect(x + w * 0.62, y + h + 2, Math.max(4, w * 0.2), 12);
}

function drawFireEscape(ctx, wallX, wallW, y, height, isRight) {
  const x = isRight ? wallX + 2 : wallX + wallW - 20;

  ctx.strokeStyle = 'rgba(28,26,24,0.9)';
  ctx.lineWidth = 2;

  for (let ly = y + 40; ly < y + height - 30; ly += 60) {
    ctx.beginPath();
    ctx.moveTo(x, ly);
    ctx.lineTo(x + 18, ly);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 2, ly);
    ctx.lineTo(x + 16, ly + 60);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(20,18,16,0.9)';
  ctx.fillRect(x, y + 40, 2, height - 70);
}

/// Rooftop clutter: a chimney, a stair hut, a dish, a pole of washing. What
/// makes a skyline look lived in rather than drawn.
function drawRoofClutter(ctx, wallX, wallW, y, r) {
  const kind = Math.floor(r() * 4);
  const x = wallX + 8 + Math.floor(r() * Math.max(1, wallW - 30));

  if (kind === 0) {
    ctx.fillStyle = '#3a2f26';
    ctx.fillRect(x, y - 16, 10, 16);
    ctx.fillStyle = '#2a211a';
    ctx.fillRect(x + 1, y - 18, 8, 3);
    return;
  }

  if (kind === 1) {
    ctx.fillStyle = '#332c24';
    ctx.fillRect(x, y - 20, 22, 20);
    ctx.fillStyle = 'rgba(255,236,200,0.12)';
    ctx.fillRect(x, y - 20, 22, 2);
    ctx.fillStyle = '#221c16';
    ctx.fillRect(x + 8, y - 12, 6, 12);
    return;
  }

  if (kind === 2) {
    ctx.strokeStyle = 'rgba(150,150,140,0.7)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 8, y);
    ctx.lineTo(x + 8, y - 16);
    ctx.stroke();
    ctx.fillStyle = 'rgba(190,190,180,0.6)';
    ctx.beginPath();
    ctx.arc(x + 8, y - 18, 4, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // A pole with somebody's washing on it.
  ctx.strokeStyle = 'rgba(160,150,130,0.6)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y - 12);
  ctx.lineTo(x + 26, y - 14);
  ctx.stroke();

  const cloth = ['#8a8070', '#6a7a80', '#8a6a58'];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = cloth[i % cloth.length];
    ctx.fillRect(x + 3 + i * 8, y - 12, 5, 8);
  }
}

function drawRoofTank(ctx, wallX, wallW, y, isRight) {
  const x = isRight ? wallX + wallW - 34 : wallX + 10;

  ctx.fillStyle = '#3a3630';
  ctx.fillRect(x, y - 16, 24, 14);
  ctx.fillStyle = '#4a453c';
  ctx.fillRect(x + 2, y - 14, 20, 4);
  ctx.fillStyle = '#2a2620';
  ctx.fillRect(x + 4, y - 2, 3, 7);
  ctx.fillRect(x + 17, y - 2, 3, 7);
}

function drawGraffiti(ctx, wallX, wallW, y, height, r, isRight) {
  const gx = isRight ? wallX + 14 : wallX + wallW - 60;
  const gy = y + 30 + Math.floor(r() * Math.max(1, height - 70));
  const colours = ['#8a3a5a', '#3a6a7a', '#b8a04a'];

  ctx.strokeStyle = colours[Math.floor(r() * colours.length)];
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(gx, gy);
  ctx.quadraticCurveTo(gx + 10, gy - 12, gx + 22, gy + 4);
  ctx.quadraticCurveTo(gx + 32, gy + 14, gx + 44, gy - 2);
  ctx.stroke();
}

// The vertical box signs every shop along a Chinese street hangs out: a board
// with a character or two lit up inside it, and the halo the tube throws on the
// brick around it. What it says changes with the street it hangs in.
const SIGN_GLYPHS = {
  market: ['面', '茶', '烟', '宿', '澡', '药'],
  square: ['邮', '报', '书', '药'],
  commerce: ['网', '咖', '酒', '会'],
  nightlot: ['烤', '串', '啤', '汤'],
  depot: ['修', '配']
};

function drawBoxSign(ctx, wallX, wallW, y, height, isRight, r, district) {
  const glyphs = SIGN_GLYPHS[district];
  if (!glyphs) return;

  const sx = isRight ? wallX + 2 : wallX + wallW - 16;
  const sy = y + 24 + Math.floor(r() * Math.max(8, height - 104));
  const sh = 34 + Math.floor(r() * 30);

  // Mounting bracket back to the wall.
  ctx.fillStyle = '#221f1a';
  ctx.fillRect(isRight ? sx + 14 : sx - 3, sy + 2, 3, sh - 4);

  // The board, dark, with its lit face towards the street.
  ctx.fillStyle = '#14110d';
  ctx.fillRect(sx, sy, 14, sh);
  ctx.fillStyle = 'rgba(255,238,206,0.07)';
  ctx.fillRect(sx + 1, sy + 1, 12, sh - 2);

  const neon = district === 'commerce';
  const litCol = neon ? (r() > 0.5 ? '#78dce8' : '#f08cc8') : '#f7d9a0';
  const haloCol = neon
    ? (litCol === '#78dce8' ? 'rgba(120,220,240,0.24)' : 'rgba(240,140,200,0.24)')
    : 'rgba(250,206,140,0.22)';

  const glow = ctx.createRadialGradient(sx + 7, sy + sh / 2, 3, sx + 7, sy + sh / 2, 34);
  glow.addColorStop(0, haloCol);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sx - 26, sy - 30, 66, sh + 60);

  ctx.fillStyle = litCol;
  ctx.font = 'bold 13px "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (sh > 54 && r() > 0.5) {
    ctx.fillText(glyphs[Math.floor(r() * glyphs.length)], sx + 7, sy + sh * 0.28);
    ctx.fillText(glyphs[Math.floor(r() * glyphs.length)], sx + 7, sy + sh * 0.72);
  } else {
    ctx.fillText(glyphs[Math.floor(r() * glyphs.length)], sx + 7, sy + sh / 2);
  }
}

// A character painted straight onto the brick decades ago, advertising
// something nobody remembers, half worn away by the weather since.
const GHOST_GLYPHS = ['米', '面', '酒', '茶', '布', '车', '宿', '烟', '粮', '酱'];

function drawGhostSign(ctx, wallX, wallW, y, height, r) {
  const size = 42 + Math.floor(r() * 26);
  const gx = wallX + 10 + size / 2 + Math.floor(r() * Math.max(4, wallW - size - 20));
  const gy = y + size + 16 + Math.floor(r() * Math.max(6, height - size - 60));

  ctx.save();
  ctx.globalAlpha = 0.13 + r() * 0.1;
  ctx.fillStyle = r() > 0.5 ? '#e2d2a8' : '#b8744e';
  ctx.font = `bold ${size}px "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(GHOST_GLYPHS[Math.floor(r() * GHOST_GLYPHS.length)], gx, gy);
  ctx.restore();

  // The weather has taken bites out of it.
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = 'rgba(8,7,5,0.26)';
    ctx.fillRect(
      gx - size / 2 + Math.floor(r() * size),
      gy - size / 2 + Math.floor(r() * size),
      5 + Math.floor(r() * 8),
      3
    );
  }
}

// A red banner strung tight across a frontage, its white lettering already
// gone to dashes after a few winters in the sun.
function drawBanner(ctx, wallX, wallW, y, height, isRight, r) {
  const bw = 46 + Math.floor(r() * 44);
  const bx = isRight ? wallX + 4 : wallX + wallW - bw - 4;
  const by = y + 30 + Math.floor(r() * Math.max(10, height - 84));

  ctx.fillStyle = '#9e3226';
  ctx.fillRect(bx, by, bw, 11);
  ctx.fillStyle = '#b8442f';
  ctx.fillRect(bx, by, bw, 3);
  ctx.fillStyle = 'rgba(64,18,14,0.4)';
  ctx.fillRect(bx, by + 9, bw, 2);

  // The lettering, sun-bleached to dashes.
  ctx.fillStyle = 'rgba(244,238,220,0.75)';
  for (let tx = bx + 4; tx < bx + bw - 8; tx += 6 + Math.floor(r() * 3)) {
    ctx.fillRect(tx, by + 3, 3, 5);
  }

  // The folds at the two ends, where it is tied off.
  ctx.fillStyle = 'rgba(60,16,12,0.55)';
  ctx.fillRect(bx, by, 2, 11);
  ctx.fillRect(bx + bw - 2, by, 2, 11);
}

// The little printed squares pasted over every wall and drainpipe, half torn
// off again by whoever came before.
function drawStickerAds(ctx, wallX, wallW, y, height, isRight, r) {
  const n = 2 + Math.floor(r() * 4);
  const cx = isRight ? wallX + 2 : wallX + wallW - 22;
  const cy = y + height - 62 + Math.floor(r() * 40);

  for (let i = 0; i < n; i++) {
    const px = cx + Math.floor(r() * 16);
    const py = cy + Math.floor(r() * 26);

    ctx.fillStyle = r() > 0.3 ? 'rgba(232,226,208,0.5)' : 'rgba(204,128,96,0.45)';
    ctx.fillRect(px, py, 15, 10);
    ctx.fillStyle = 'rgba(42,38,30,0.4)';
    ctx.fillRect(px + 2, py + 3, 11, 1);
    ctx.fillRect(px + 2, py + 6, 7, 1);

    // Half of it torn away.
    if (r() > 0.6) {
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(px, py, 7, 10);
    }
  }
}

// A string of red lanterns hung across an opening for the market nights and
// never taken down, with the light they still throw.
function drawGapLanterns(ctx, w, y, gap, r) {
  const cy = y + gap * 0.26;

  ctx.strokeStyle = 'rgba(18,15,12,0.85)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, cy - 3);
  ctx.quadraticCurveTo(w / 2, cy + 3, w, cy - 3);
  ctx.stroke();

  for (let i = 0; i < 3; i++) {
    const lx = w * (0.2 + 0.3 * i) + 6;
    const ly = cy + 1 + (i % 2) * 2;

    const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 16);
    glow.addColorStop(0, 'rgba(240,120,80,0.26)');
    glow.addColorStop(1, 'rgba(240,120,80,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#c23a28';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e0b040';
    ctx.fillRect(lx - 2, ly - 9, 4, 3);
    ctx.fillRect(lx - 2, ly + 6, 4, 3);
    ctx.fillStyle = 'rgba(255,180,140,0.5)';
    ctx.fillRect(lx - 1, ly - 4, 2, 8);
  }
}

// The pigeons that own every cable on the street.
function drawGapBirds(ctx, w, y, gap, r) {
  const count = 1 + Math.floor(r() * 3);

  for (let i = 0; i < count; i++) {
    const bx = w * (0.18 + r() * 0.6);
    const by = y + gap * 0.26 + 1 + (i % 2) * 2;

    ctx.fillStyle = 'rgba(12,10,8,0.85)';
    ctx.beginPath();
    ctx.ellipse(bx, by, 3, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(bx + 3, by - 2, 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(bx - 6, by - 1, 3, 1.5);
  }
}

function drawShopfront(ctx, w, h) {
  ctx.fillStyle = '#2b2119';
  ctx.fillRect(0, 0, w, h);

  // Striped awning over the pavement.
  const stripes = ['#c8b48a', '#9e4032'];
  for (let i = 0; i * 16 < w; i++) {
    ctx.fillStyle = stripes[i % 2];
    ctx.fillRect(i * 16, 0, 16, 30);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(0, 30, w, 6);

  // Sign board: lettering suggested with bars rather than words.
  ctx.fillStyle = '#161310';
  ctx.fillRect(8, 40, w - 16, 24);
  ctx.fillStyle = '#f2c46a';
  ctx.fillRect(18, 50, 24, 5);
  ctx.fillRect(48, 50, 16, 5);
  ctx.fillRect(70, 50, 30, 5);

  // Door on the pavement side, where the player can reach it.
  ctx.fillStyle = '#141110';
  ctx.fillRect(12, 70, 40, 92);
  ctx.fillStyle = '#f0c977';
  ctx.fillRect(16, 76, 32, 34);
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(16, 116, 32, 42);
  ctx.fillStyle = '#d9b26a';
  ctx.fillRect(42, 132, 4, 10);

  // Lit shop window with goods on the shelves.
  ctx.fillStyle = '#1a1611';
  ctx.fillRect(66, 70, 54, 74);
  ctx.fillStyle = '#e8b95e';
  ctx.fillRect(70, 74, 46, 66);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(70, 74, 46, 10);
  ctx.fillStyle = 'rgba(40,28,18,0.55)';
  ctx.fillRect(70, 98, 46, 3);
  ctx.fillRect(70, 120, 46, 3);

  const goods = ['#b8442f', '#4f7a55', '#3d4a63', '#a07c4f', '#c9c2b0', '#6b5236'];
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = goods[i];
    ctx.fillRect(74 + i * 7, 88, 5, 8);
    ctx.fillRect(74 + i * 7, 108, 5, 8);
  }

  ctx.fillStyle = '#544a3d';
  ctx.fillRect(0, h - 14, w, 14);
}

function drawStall(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 6, w / 2 - 2, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Poles holding the tarp up.
  ctx.fillStyle = '#5a4432';
  ctx.fillRect(6, 14, 4, 40);
  ctx.fillRect(w - 10, 14, 4, 40);

  // Striped awning.
  for (let i = 0; i * 10 < w; i++) {
    ctx.fillStyle = i % 2 ? '#d8c8a8' : '#a8483a';
    ctx.fillRect(i * 10, 0, 10, 16);
  }
  ctx.fillStyle = '#8a3a2e';
  ctx.fillRect(0, 16, w, 4);

  // Table with a pile of scrap on it.
  ctx.fillStyle = '#8d6a44';
  ctx.fillRect(2, 30, w - 4, 5);
  ctx.fillStyle = '#6f5233';
  ctx.fillRect(2, 35, w - 4, 14);

  const junk = ['#b8442f', '#4f7a55', '#c9c2b0', '#a07c4f', '#6b5236', '#8a8f96'];
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = junk[i % junk.length];
    ctx.fillRect(8 + i * 9, 22 + (i % 2) * 4, 6, 7);
  }

  // Crates under the table.
  ctx.fillStyle = '#7a5c3a';
  ctx.fillRect(8, 38, 18, 14);
  ctx.fillStyle = '#5d4528';
  ctx.fillRect(8, 44, 18, 2);
  ctx.fillStyle = '#7a5c3a';
  ctx.fillRect(46, 40, 22, 12);
}

function drawPawnshop(ctx, w, h) {
  ctx.fillStyle = '#2a2119';
  ctx.fillRect(0, 0, w, h);

  // Sign board with the shop's mark.
  ctx.fillStyle = '#3b1f1a';
  ctx.fillRect(6, 8, w - 12, 46);
  ctx.strokeStyle = '#c9a45c';
  ctx.lineWidth = 2;
  ctx.strokeRect(9, 11, w - 18, 40);

  ctx.fillStyle = '#f2c46a';
  ctx.font = 'bold 32px "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('当', w / 2, 32);

  // The three hanging balls every pawn shop is supposed to have.
  ctx.fillStyle = '#5a4020';
  ctx.fillRect(34, 56, 48, 4);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#5a4020';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40 + i * 16, 60);
    ctx.lineTo(40 + i * 16, 66);
    ctx.stroke();

    ctx.fillStyle = '#e0b040';
    ctx.beginPath();
    ctx.arc(40 + i * 16, 72, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Barred window.
  ctx.fillStyle = '#141110';
  ctx.fillRect(14, 92, 44, 54);
  ctx.fillStyle = '#2f4a44';
  ctx.fillRect(18, 96, 36, 46);
  ctx.fillStyle = 'rgba(20,30,28,0.9)';
  for (let i = 0; i < 3; i++) ctx.fillRect(20 + i * 10, 96, 3, 46);

  // Door on the pavement side.
  ctx.fillStyle = '#141110';
  ctx.fillRect(70, 88, 34, 76);
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(74, 92, 26, 68);
  ctx.fillStyle = '#d9b26a';
  ctx.fillRect(94, 128, 4, 8);

  ctx.fillStyle = 'rgba(242,196,106,0.22)';
  ctx.beginPath();
  ctx.arc(87, 84, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#544a3d';
  ctx.fillRect(0, h - 14, w, 14);
}

function drawTree(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 4, w * 0.3, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#4a3a28';
  ctx.fillRect(w / 2 - 4, h * 0.6, 8, h * 0.4);
  ctx.fillStyle = '#3a2d1f';
  ctx.fillRect(w / 2 - 4, h * 0.6, 3, h * 0.4);

  ctx.fillStyle = '#2f4a2c';
  ctx.beginPath();
  ctx.arc(w / 2, h * 0.36, w * 0.44, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3d5c37';
  ctx.beginPath();
  ctx.arc(w * 0.32, h * 0.45, w * 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(w * 0.7, h * 0.44, w * 0.32, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#4d7044';
  ctx.beginPath();
  ctx.arc(w * 0.44, h * 0.24, w * 0.24, 0, Math.PI * 2);
  ctx.fill();
}

function drawStationClock(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 6, w * 0.34, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3a3f45';
  ctx.fillRect(w / 2 - 4, 26, 8, h - 30);
  ctx.fillStyle = '#4e555c';
  ctx.fillRect(w / 2 - 4, 26, 3, h - 30);

  ctx.fillStyle = '#1c2126';
  ctx.beginPath();
  ctx.arc(w / 2, 26, 21, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#e8e2d0';
  ctx.beginPath();
  ctx.arc(w / 2, 26, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c2126';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w / 2, 26, 16, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#1c2126';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2, 26);
  ctx.lineTo(w / 2, 16);
  ctx.moveTo(w / 2, 26);
  ctx.lineTo(w / 2 + 8, 30);
  ctx.stroke();
}

function drawBridge(ctx, w, h) {
  // Stone band across the street, with the dark underpass beneath it.
  ctx.fillStyle = '#14110d';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#4a463f';
  ctx.fillRect(0, 0, w, 26);
  ctx.fillStyle = '#5c574e';
  ctx.fillRect(0, 0, w, 8);

  ctx.strokeStyle = 'rgba(20,17,13,0.45)';
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 26);
    ctx.stroke();
  }

  // Buttresses holding the span up.
  ctx.fillStyle = '#3f3b35';
  ctx.fillRect(0, 0, 120, h);
  ctx.fillRect(w - 120, 0, 120, h);
  ctx.fillStyle = 'rgba(10,8,6,0.55)';
  ctx.fillRect(0, 26, 120, h - 26);
  ctx.fillRect(w - 120, 26, 120, h - 26);

  // Moss and stains on the stone.
  ctx.fillStyle = 'rgba(60,90,60,0.22)';
  ctx.fillRect(60, 4, 90, 14);
  ctx.fillRect(300, 6, 120, 12);
  ctx.fillRect(470, 2, 70, 16);
}

function drawStoreFront(ctx, w, h, o) {
  ctx.fillStyle = o.wall;
  ctx.fillRect(0, 0, w, h);

  // Striped awning.
  for (let i = 0; i * 16 < w; i++) {
    ctx.fillStyle = o.awning[i % 2];
    ctx.fillRect(i * 16, 0, 16, 30);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(0, 30, w, 6);

  // Sign board with the shop's mark.
  ctx.fillStyle = o.sign;
  ctx.fillRect(8, 40, w - 16, 26);
  ctx.strokeStyle = 'rgba(220,200,160,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(10, 42, w - 20, 22);

  ctx.fillStyle = o.glyphColour;
  ctx.font = 'bold 18px "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(o.glyph, w / 2, 54);

  const doorX = o.doorLeft ? 10 : 68;
  const winX = o.doorLeft ? 50 : 14;

  // Window with goods behind it.
  ctx.fillStyle = '#141110';
  ctx.fillRect(winX - 3, 76, 48, 60);
  ctx.fillStyle = o.window;
  ctx.fillRect(winX, 79, 42, 54);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(winX, 79, 42, 10);
  ctx.fillStyle = 'rgba(20,17,13,0.6)';
  ctx.fillRect(winX, 100, 42, 3);
  ctx.fillRect(winX, 118, 42, 3);

  const goods = ['#d8c8a8', '#8a6a44', '#c9c2b0', '#a8483a'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = goods[i];
    ctx.fillRect(winX + 4 + i * 9, 90, 6, 8);
    ctx.fillRect(winX + 6 + i * 9, 108, 6, 8);
  }

  // Door, set on the pavement side.
  ctx.fillStyle = '#141110';
  ctx.fillRect(doorX - 4, 76, 40, 74);
  ctx.fillStyle = o.door;
  ctx.fillRect(doorX, 80, 32, 66);
  ctx.fillStyle = 'rgba(242,196,106,0.22)';
  ctx.fillRect(doorX + 2, 84, 28, 22);
  ctx.fillStyle = '#d9b26a';
  ctx.fillRect(doorX + 26, 124, 4, 8);

  if (o.lantern) {
    const lx = o.doorLeft ? 26 : w - 26;
    ctx.fillStyle = 'rgba(217,86,63,0.25)';
    ctx.beginPath();
    ctx.arc(lx, 74, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9563f';
    ctx.beginPath();
    ctx.ellipse(lx, 74, 8, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2c46a';
    ctx.fillRect(lx - 1, 62, 2, 4);
  }

  ctx.fillStyle = '#544a3d';
  ctx.fillRect(0, h - 14, w, 14);
}

/// 老修's shop in the back alley: old brick, a roller door jammed halfway down, a
/// bench under it with a bicycle wheel leaning against the wall, and the bare bulb
/// he works by. The sign was painted once and never finished.
function drawRepairShop(ctx, w, h) {
  ctx.fillStyle = '#34302a';
  ctx.fillRect(0, 0, w, h);

  // Brick courses, so the shop belongs to the alley and not the market.
  ctx.fillStyle = 'rgba(92,84,70,0.28)';
  for (let y = 4; y < 62; y += 11) {
    for (let x = y % 22 === 0 ? -10 : 0; x < w; x += 22) {
      ctx.fillRect(x + 1, y, 20, 8);
    }
  }

  // The sign, and the one character he got as far as painting.
  ctx.fillStyle = '#1b1814';
  ctx.fillRect(8, 12, w - 16, 28);
  ctx.strokeStyle = 'rgba(220,196,150,0.3)';
  ctx.lineWidth = 1;
  ctx.strokeRect(10, 14, w - 20, 24);

  ctx.fillStyle = '#e8cf9a';
  ctx.font = 'bold 20px "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('修', w / 2 - 14, 27);

  ctx.fillStyle = 'rgba(232,207,154,0.4)';
  ctx.fillRect(w / 2 + 4, 21, 22, 2);
  ctx.fillRect(w / 2 + 4, 27, 15, 2);
  ctx.fillRect(w / 2 + 4, 33, 19, 2);

  // The opening under the shutter.
  ctx.fillStyle = '#141110';
  ctx.fillRect(10, 48, w - 20, 104);

  // The bench, a vice bolted to one end and a few tools laid out on it.
  ctx.fillStyle = '#6a5334';
  ctx.fillRect(16, 108, w - 32, 10);
  ctx.fillStyle = '#4f3d24';
  ctx.fillRect(16, 116, w - 32, 4);
  ctx.fillStyle = '#5a6167';
  ctx.fillRect(22, 100, 12, 8);
  ctx.fillStyle = '#8f979e';
  ctx.fillRect(22, 100, 12, 3);
  ctx.fillStyle = '#c2c8ce';
  ctx.fillRect(40, 102, 14, 3);
  ctx.fillRect(58, 101, 9, 3);
  ctx.fillStyle = '#9a5a3f';
  ctx.fillRect(72, 103, 8, 4);

  // Legs, and a scrap box under the bench.
  ctx.fillStyle = '#3d2f1d';
  ctx.fillRect(20, 120, 5, 30);
  ctx.fillRect(w - 25, 120, 5, 30);
  ctx.fillStyle = '#6b5133';
  ctx.fillRect(34, 126, 26, 16);
  ctx.fillStyle = '#54402a';
  ctx.fillRect(34, 134, 26, 3);

  // A bicycle wheel leaning on the wall at the right.
  ctx.strokeStyle = '#2a2724';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(w - 24, 94, 15, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#9aa0a6';
  ctx.lineWidth = 1;
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    ctx.beginPath();
    ctx.moveTo(w - 24, 94);
    ctx.lineTo(w - 24 + Math.cos(a) * 14, 94 + Math.sin(a) * 14);
    ctx.stroke();
  }

  // The roller door, jammed halfway down over the opening.
  ctx.fillStyle = '#5c5f60';
  ctx.fillRect(10, 48, w - 20, 34);
  for (let y = 50; y < 82; y += 5) {
    ctx.fillStyle = y % 10 === 0 ? '#6a6e70' : '#4e5254';
    ctx.fillRect(11, y, w - 22, 3);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(10, 82, w - 20, 4);

  // The bulb over the bench, and the warm pool it throws.
  ctx.fillStyle = 'rgba(242,196,106,0.16)';
  ctx.beginPath();
  ctx.arc(30, 62, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f2c46a';
  ctx.fillRect(29, 50, 2, 8);
  ctx.beginPath();
  ctx.arc(30, 62, 4, 0, Math.PI * 2);
  ctx.fill();

  // The kerb at the foot of the frontage.
  ctx.fillStyle = '#544a3d';
  ctx.fillRect(0, h - 14, w, 14);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(0, h - 16, w, 3);
}

function drawWorkbench(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 4, w / 2 - 4, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs.
  ctx.fillStyle = '#3a2d1f';
  ctx.fillRect(6, 20, 7, 22);
  ctx.fillRect(w - 13, 20, 7, 22);

  // Bench top with planks.
  ctx.fillStyle = '#8d6a44';
  ctx.fillRect(0, 12, w, 12);
  ctx.fillStyle = '#7a5b3a';
  ctx.fillRect(0, 20, w, 4);
  ctx.fillStyle = 'rgba(40,28,18,0.5)';
  ctx.fillRect(22, 12, 2, 12);
  ctx.fillRect(46, 12, 2, 12);

  // A vice bolted to the left end.
  ctx.fillStyle = '#6f7378';
  ctx.fillRect(2, 4, 14, 10);
  ctx.fillStyle = '#9aa0a6';
  ctx.fillRect(2, 4, 14, 4);
  ctx.fillStyle = '#3a3e42';
  ctx.fillRect(15, 7, 6, 4);

  // Tools and shavings on top.
  ctx.fillStyle = '#5a4632';
  ctx.fillRect(30, 6, 16, 3);
  ctx.fillStyle = '#c6ccd4';
  ctx.fillRect(44, 5, 10, 3);
  ctx.fillStyle = '#9a5a3f';
  ctx.fillRect(26, 9, 6, 3);
  ctx.fillRect(55, 8, 5, 4);

  // Scrap box on the ground.
  ctx.fillStyle = '#7a5c3a';
  ctx.fillRect(20, 30, 26, 12);
  ctx.fillStyle = '#5d4528';
  ctx.fillRect(20, 35, 26, 2);
}

function drawVending(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 3, w / 2 - 4, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body.
  ctx.fillStyle = '#8a3a32';
  ctx.fillRect(2, 2, w - 4, h - 6);
  ctx.fillStyle = '#a8483a';
  ctx.fillRect(4, 4, w - 8, h - 12);

  // Lit glass front with cans behind it.
  ctx.fillStyle = '#141110';
  ctx.fillRect(7, 10, w - 14, 34);
  ctx.fillStyle = '#d8e6ea';
  ctx.fillRect(9, 12, w - 18, 30);
  const cans = ['#b8442f', '#4f7a55', '#c9a45c', '#3d4a63'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = cans[i];
    ctx.fillRect(11 + (i % 2) * 13, 15 + Math.floor(i / 2) * 14, 9, 11);
  }

  // Button row and coin slot.
  ctx.fillStyle = '#2a2018';
  ctx.fillRect(7, 48, w - 14, 8);
  ctx.fillStyle = '#f2c46a';
  ctx.fillRect(10, 50, 6, 4);
  ctx.fillStyle = '#d8e6ea';
  ctx.fillRect(w - 16, 50, 6, 4);

  // Cup slot at the bottom.
  ctx.fillStyle = '#141110';
  ctx.fillRect(11, h - 18, w - 22, 10);
  ctx.fillStyle = '#3a2c22';
  ctx.fillRect(13, h - 16, w - 26, 6);
}

function drawSlotMachine(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 3, w / 2 - 4, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2a2018';
  ctx.fillRect(3, 2, w - 10, h - 6);
  ctx.fillStyle = '#4a2f3a';
  ctx.fillRect(5, 4, w - 14, h - 10);

  // Reel window.
  ctx.fillStyle = '#141110';
  ctx.fillRect(9, 12, w - 22, 22);
  ctx.fillStyle = '#e8e2d0';
  ctx.fillRect(11, 14, w - 26, 18);
  ctx.fillStyle = 'rgba(30,24,18,0.55)';
  ctx.fillRect(11 + (w - 26) / 3, 14, 1, 18);
  ctx.fillRect(11 + ((w - 26) / 3) * 2, 14, 2, 18);

  // Coin slot and tray.
  ctx.fillStyle = '#f2c46a';
  ctx.fillRect(12, 40, 10, 4);
  ctx.fillStyle = '#141110';
  ctx.fillRect(11, h - 20, w - 26, 8);
  ctx.fillStyle = '#3a2c22';
  ctx.fillRect(13, h - 18, w - 30, 4);

  // Pull lever on the right.
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(w - 8, 18, 4, 26);
  ctx.fillStyle = '#d9563f';
  ctx.beginPath();
  ctx.arc(w - 6, 16, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawBench(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 3, w / 2 - 5, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs.
  ctx.fillStyle = '#3a2d1f';
  ctx.fillRect(6, 18, 5, 14);
  ctx.fillRect(w - 11, 18, 5, 14);

  // Backrest and seat slats.
  ctx.fillStyle = '#7a5c3a';
  ctx.fillRect(2, 2, w - 4, 7);
  ctx.fillStyle = '#8d6a44';
  ctx.fillRect(2, 11, w - 4, 8);
  ctx.fillStyle = 'rgba(40,28,18,0.5)';
  ctx.fillRect(2, 9, w - 4, 2);
  ctx.fillRect(2, 19, w - 4, 2);
}

function drawSlotSymbol(ctx, w, h, kind) {
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';

  if (kind === 'cherry') {
    ctx.strokeStyle = '#4f7a55';
    ctx.beginPath();
    ctx.moveTo(w / 2, 6);
    ctx.lineTo(w / 2 - 4, 12);
    ctx.moveTo(w / 2, 6);
    ctx.lineTo(w / 2 + 4, 12);
    ctx.stroke();

    ctx.fillStyle = '#b8442f';
    ctx.beginPath();
    ctx.arc(w / 2 - 5, 15, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(w / 2 + 5, 15, 4, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (kind === 'bell') {
    ctx.fillStyle = '#e0b040';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 7, 15);
    ctx.quadraticCurveTo(w / 2 - 7, 5, w / 2, 5);
    ctx.quadraticCurveTo(w / 2 + 7, 5, w / 2 + 7, 15);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(w / 2 - 9, 15, 18, 3);
    ctx.fillStyle = '#8a6a44';
    ctx.beginPath();
    ctx.arc(w / 2, 19, 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (kind === 'star') {
    ctx.fillStyle = '#f2c46a';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 9 : 4;
      const x = w / 2 + Math.cos(angle) * r;
      const y = h / 2 + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    return;
  }

  ctx.fillStyle = '#d9563f';
  ctx.font = 'bold 18px "PingFang SC", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('7', w / 2, h / 2 + 1);
}

function drawTent(ctx, w, h) {
  // Not a tent but a lean-to: a sheet of corrugated iron propped against the
  // wall on two posts, a tarp thrown over it, and a few patches sewn on where
  // the rain gets in. Somewhere to keep the wind off, and no more.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 4, w / 2 - 6, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // The iron sheet, leaning from the top down to the ground.
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h * 0.06);
  ctx.lineTo(w * 0.7, h * 0.02);
  ctx.lineTo(w * 0.94, h - 10);
  ctx.lineTo(w * 0.2, h - 8);
  ctx.closePath();
  ctx.fillStyle = '#4a4a46';
  ctx.fill();

  // Corrugation: ridges running down the sheet.
  ctx.strokeStyle = 'rgba(28,28,26,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const x = w * 0.12 + i * (w * 0.085);
    ctx.beginPath();
    ctx.moveTo(x, h * 0.1);
    ctx.lineTo(x + w * 0.12, h - 10);
    ctx.stroke();
  }

  // Rust eating the edges.
  ctx.fillStyle = 'rgba(138,90,58,0.42)';
  for (let i = 0; i < 9; i++) {
    ctx.fillRect(
      w * 0.14 + ((i * 53) % Math.floor(w * 0.7)),
      h * 0.16 + ((i * 37) % Math.floor(h * 0.6)),
      14,
      9
    );
  }

  // Tarpaulin patches over the worst of it: one dark green, one dark blue.
  ctx.fillStyle = '#2f4a3a';
  ctx.beginPath();
  ctx.moveTo(w * 0.22, h * 0.2);
  ctx.lineTo(w * 0.58, h * 0.14);
  ctx.lineTo(w * 0.62, h * 0.46);
  ctx.lineTo(w * 0.26, h * 0.52);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#2b3a52';
  ctx.beginPath();
  ctx.moveTo(w * 0.6, h * 0.3);
  ctx.lineTo(w * 0.88, h * 0.26);
  ctx.lineTo(w * 0.9, h * 0.62);
  ctx.lineTo(w * 0.64, h * 0.66);
  ctx.closePath();
  ctx.fill();

  // The stitching along the green patch.
  ctx.strokeStyle = 'rgba(200,190,160,0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 8; i++) {
    const t = i / 8;
    const sx = w * 0.22 + t * w * 0.36;
    const sy = h * 0.2 - t * h * 0.06;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx, sy + 5);
    ctx.stroke();
  }

  // Two posts holding the front edge up, and the rope tying it down.
  ctx.fillStyle = '#4a3a26';
  ctx.fillRect(w * 0.82, h * 0.2, 7, h * 0.78);
  ctx.fillRect(w * 0.14, h * 0.42, 6, h * 0.56);
  ctx.fillStyle = 'rgba(255,236,200,0.16)';
  ctx.fillRect(w * 0.82, h * 0.2, 2, h * 0.78);

  ctx.strokeStyle = 'rgba(160,150,120,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(w * 0.86, h * 0.2);
  ctx.lineTo(w * 0.98, h * 0.78);
  ctx.stroke();

  // The opening: a dark gap with a flattened cardboard doorstep.
  ctx.fillStyle = '#0d0b08';
  ctx.beginPath();
  ctx.moveTo(w * 0.3, h * 0.5);
  ctx.lineTo(w * 0.62, h * 0.46);
  ctx.lineTo(w * 0.66, h - 10);
  ctx.lineTo(w * 0.28, h - 10);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(242,196,106,0.16)';
  ctx.beginPath();
  ctx.moveTo(w * 0.3, h * 0.5);
  ctx.lineTo(w * 0.62, h * 0.46);
  ctx.lineTo(w * 0.62, h * 0.86);
  ctx.lineTo(w * 0.3, h * 0.9);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#5a4a34';
  ctx.fillRect(w * 0.26, h - 12, w * 0.42, 6);

  // A drum and a crate stacked by the side.
  ctx.fillStyle = '#3a3f45';
  ctx.fillRect(w * 0.02, h * 0.66, 22, 30);
  ctx.fillStyle = '#4a5058';
  ctx.fillRect(w * 0.02, h * 0.66, 22, 4);
  ctx.fillStyle = '#4a3a26';
  ctx.fillRect(w * 0.9, h * 0.7, 18, 24);
}

function drawBrazier(ctx, w, h) {
  // A cut-down oil drum with ash in the bottom and a rusty rim. Cold.
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 3, w / 2 - 3, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2f3236';
  ctx.beginPath();
  ctx.moveTo(6, 8);
  ctx.lineTo(w - 6, 8);
  ctx.lineTo(w - 9, h - 4);
  ctx.lineTo(9, h - 4);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#3e444a';
  ctx.fillRect(8, 12, 4, h - 18);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(w - 14, 12, 4, h - 18);

  // The rim, and last night's ash inside it.
  ctx.fillStyle = '#4a5058';
  ctx.beginPath();
  ctx.ellipse(w / 2, 8, w / 2 - 6, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1b18';
  ctx.beginPath();
  ctx.ellipse(w / 2, 8, w / 2 - 9, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(138,90,58,0.45)';
  ctx.fillRect(9, h - 12, 6, 5);
  ctx.fillRect(w - 16, 16, 5, 7);
}

function drawManhole(ctx, w, h) {
  // A cast-iron cover set into the pavement, its ribs worn smooth.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 2, w / 2 - 2, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3a3a38';
  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2, w / 2 - 2, h / 2 - 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#56564f';
  ctx.lineWidth = 1;
  for (let x = 7; x < w - 6; x += 5) {
    ctx.beginPath();
    ctx.moveTo(x, 5);
    ctx.lineTo(x, h - 5);
    ctx.stroke();
  }

  ctx.strokeStyle = '#24241f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2, w / 2 - 3, h / 2 - 4, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawDumpster(ctx, w, h) {
  // A green skip with the lid ajar and a little of somebody's week spilling out.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 3, w / 2 - 4, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2f4a3a';
  ctx.fillRect(4, 16, w - 8, h - 20);
  ctx.fillStyle = '#3a5a46';
  ctx.fillRect(4, 16, w - 8, 7);

  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(4, h - 12, w - 8, 8);

  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  for (let x = 10; x < w - 8; x += 12) ctx.fillRect(x, 20, 3, h - 34);

  ctx.fillStyle = '#456a52';
  ctx.beginPath();
  ctx.moveTo(2, 18);
  ctx.lineTo(w - 6, 8);
  ctx.lineTo(w - 2, 18);
  ctx.lineTo(6, 26);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1d2a22';
  ctx.fillRect(10, 4, 8, 8);
}

function drawPassage(ctx, w, h) {
  // A dirt cross-street cut through the building band.
  ctx.fillStyle = '#5a4f3f';
  ctx.fillRect(0, 0, w, h);

  const r = seeded(41);
  for (let i = 0; i < 700; i++) {
    const x = Math.floor(r() * w);
    const y = Math.floor(r() * h);
    ctx.fillStyle = r() > 0.5 ? 'rgba(60,50,38,0.5)' : 'rgba(130,116,94,0.4)';
    ctx.fillRect(x, y, 4, 4);
  }

  // Kerbs along the top and bottom.
  ctx.fillStyle = '#9a9487';
  ctx.fillRect(0, 0, w, 6);
  ctx.fillRect(0, h - 6, w, 6);
  ctx.fillStyle = 'rgba(20,17,13,0.35)';
  ctx.fillRect(0, 6, w, 3);
  ctx.fillRect(0, h - 9, w, 3);

  // Arrows painted on the ground, pointing both ways.
  ctx.strokeStyle = 'rgba(216,200,168,0.6)';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const base = side < 0 ? 74 : w - 74;
    for (const off of [0, 40]) {
      const tip = base - side * off;
      ctx.beginPath();
      ctx.moveTo(tip + side * 26, h / 2 - 42);
      ctx.lineTo(tip, h / 2);
      ctx.lineTo(tip + side * 26, h / 2 + 42);
      ctx.stroke();
    }
  }

  // A lamp at each mouth of the passage.
  for (const x of [18, w - 18]) {
    ctx.fillStyle = 'rgba(242,196,106,0.22)';
    ctx.beginPath();
    ctx.arc(x, 26, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a3f45';
    ctx.fillRect(x - 2, 14, 4, 22);
    ctx.fillStyle = '#f2c46a';
    ctx.beginPath();
    ctx.arc(x, 12, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHomeArch(ctx, w, h) {
  // A dark opening under the bridge, screened with a ragged blanket.
  ctx.fillStyle = '#100d0a';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#3f3b35';
  ctx.fillRect(0, 0, w, 12);
  ctx.fillStyle = '#4a463f';
  ctx.fillRect(0, 0, w, 5);

  // The doorway itself.
  ctx.fillStyle = '#070605';
  ctx.beginPath();
  ctx.moveTo(20, h);
  ctx.lineTo(20, 46);
  ctx.quadraticCurveTo(w / 2, 8, w - 20, 46);
  ctx.lineTo(w - 20, h);
  ctx.closePath();
  ctx.fill();

  // Curtain in front of it.
  ctx.fillStyle = '#5a4432';
  ctx.beginPath();
  ctx.moveTo(28, h - 6);
  ctx.lineTo(30, 52);
  ctx.lineTo(52, 40);
  ctx.lineTo(66, 50);
  ctx.lineTo(84, 38);
  ctx.lineTo(102, 52);
  ctx.lineTo(102, h - 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6d5340';
  ctx.fillRect(30, 52, 12, h - 58);
  ctx.fillRect(58, 46, 10, h - 52);
  ctx.fillRect(86, 50, 12, h - 56);

  ctx.fillStyle = 'rgba(242,196,106,0.16)';
  ctx.beginPath();
  ctx.arc(w / 2, h - 18, 22, 0, Math.PI * 2);
  ctx.fill();
}

function drawFurnBed(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 3, w / 2 - 3, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#a07c4f';
  ctx.fillRect(2, h - 24, w - 4, 22);
  ctx.fillStyle = '#c19a68';
  ctx.fillRect(2, h - 24, w - 4, 5);
  ctx.fillStyle = 'rgba(60,42,22,0.5)';
  ctx.fillRect(2, h - 12, w - 4, 2);

  // Blanket and pillow.
  ctx.fillStyle = '#7b5b86';
  ctx.fillRect(10, h - 21, w - 20, 15);
  ctx.fillStyle = '#8f6c9c';
  ctx.fillRect(14, h - 19, w - 28, 6);
  ctx.fillStyle = '#cdc3ac';
  ctx.fillRect(w - 24, h - 22, 16, 9);
}

function drawFurnTable(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 3, w / 2 - 3, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#7a5c3a';
  ctx.fillRect(4, 12, w - 8, h - 16);
  ctx.fillStyle = '#8d6a44';
  ctx.fillRect(4, 12, w - 8, 6);
  ctx.fillStyle = 'rgba(50,34,18,0.55)';
  ctx.fillRect(w / 2 - 1, 18, 2, h - 22);

  // A stub of candle on top.
  ctx.fillStyle = '#e8e2d0';
  ctx.fillRect(w / 2 - 3, 4, 6, 9);
  ctx.fillStyle = '#f2c46a';
  ctx.beginPath();
  ctx.ellipse(w / 2, 2, 3, 4, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawFurnFire(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 3, w / 2 - 4, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Barrel.
  ctx.fillStyle = '#4a463f';
  ctx.fillRect(6, 22, w - 12, h - 24);
  ctx.fillStyle = '#5c574e';
  ctx.fillRect(6, 30, w - 12, 4);
  ctx.fillRect(6, h - 14, w - 12, 4);

  // Fire inside.
  ctx.fillStyle = '#2a1a12';
  ctx.fillRect(12, 26, w - 24, 12);
  ctx.fillStyle = '#d9563f';
  ctx.beginPath();
  ctx.moveTo(w / 2 - 12, 38);
  ctx.quadraticCurveTo(w / 2 - 4, 12, w / 2, 22);
  ctx.quadraticCurveTo(w / 2 + 6, 10, w / 2 + 12, 38);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2c46a';
  ctx.beginPath();
  ctx.moveTo(w / 2 - 6, 38);
  ctx.quadraticCurveTo(w / 2 - 1, 22, w / 2 + 1, 30);
  ctx.quadraticCurveTo(w / 2 + 5, 22, w / 2 + 6, 38);
  ctx.closePath();
  ctx.fill();
}

function drawFurnRug(ctx, w, h) {
  ctx.fillStyle = '#6a4230';
  ctx.fillRect(0, 4, w, h - 8);
  ctx.fillStyle = '#8a5a3f';
  ctx.fillRect(3, 7, w - 6, h - 14);
  ctx.fillStyle = '#a8785a';
  ctx.fillRect(6, 10, w - 12, 3);
  ctx.fillRect(6, h - 13, w - 12, 3);

  ctx.fillStyle = 'rgba(40,26,16,0.4)';
  for (let x = 12; x < w - 12; x += 14) {
    ctx.fillRect(x, 15, 2, h - 30);
  }
}

function drawBegMat(ctx, w, h) {
  ctx.fillStyle = '#8d6c43';
  ctx.fillRect(2, 6, w - 4, h - 10);
  ctx.fillStyle = '#a6835a';
  ctx.fillRect(4, 8, w - 8, h - 16);
  ctx.fillStyle = 'rgba(40,30,18,0.35)';
  ctx.fillRect(2, h - 8, w - 4, 4);

  // A bowl left out for coins.
  ctx.fillStyle = '#171310';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 9, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfc6b2';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 10, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c46a';
  ctx.fillRect(w / 2 - 2, h - 12, 4, 2);
}

function drawShadow(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.42)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.fill();
}


// ------------------------------------------------------------- the alleys

function drawAlley(ctx, w, h) {
  ctx.fillStyle = '#12100d';
  ctx.fillRect(0, 0, w, h);

  // Cobbles, wet with something.
  const r = seeded(41);
  for (let y = 0; y < h; y += 9) {
    for (let x = ((y / 9) % 2) * 8; x < w; x += 16) {
      ctx.fillStyle = r() > 0.5 ? 'rgba(58,52,44,0.5)' : 'rgba(44,39,33,0.5)';
      ctx.fillRect(x, y, 14, 7);
    }
  }

  // A puddle catching the far light.
  ctx.fillStyle = 'rgba(90,127,168,0.16)';
  ctx.beginPath();
  ctx.ellipse(w * 0.42, h * 0.62, 30, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Brick edges where the buildings were cut.
  ctx.fillStyle = '#2a211a';
  ctx.fillRect(0, 0, 6, h);
  ctx.fillRect(w - 6, 0, 6, h);

  // A lamp at the far end.
  const glow = ctx.createRadialGradient(w * 0.82, h * 0.3, 4, w * 0.82, h * 0.3, 44);
  glow.addColorStop(0, 'rgba(242,196,106,0.22)');
  glow.addColorStop(1, 'rgba(242,196,106,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(w * 0.82, h * 0.3, 44, 0, Math.PI * 2);
  ctx.fill();

  // Something scrawled on the wall.
  ctx.strokeStyle = 'rgba(196,85,63,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.16, h * 0.32);
  ctx.lineTo(w * 0.24, h * 0.52);
  ctx.lineTo(w * 0.2, h * 0.56);
  ctx.moveTo(w * 0.24, h * 0.34);
  ctx.lineTo(w * 0.17, h * 0.54);
  ctx.stroke();
}

function drawFence(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Rails.
  ctx.fillStyle = '#4c525a';
  ctx.fillRect(0, h * 0.16, w, 5);
  ctx.fillRect(0, h * 0.7, w, 5);

  // Bars.
  for (let x = 4; x < w - 4; x += 11) {
    ctx.fillStyle = x % 22 === 4 ? '#565d66' : '#4a5058';
    ctx.fillRect(x, h * 0.05, 4, h * 0.86);

    // A rust fleck here and there.
    if (x % 33 === 4) {
      ctx.fillStyle = 'rgba(150,90,50,0.55)';
      ctx.fillRect(x, h * 0.35, 4, 6);
    }
  }

  // Spiked tops.
  ctx.fillStyle = '#5b626b';
  for (let x = 4; x < w - 4; x += 11) {
    ctx.beginPath();
    ctx.moveTo(x - 1, h * 0.06);
    ctx.lineTo(x + 2, h * 0.0);
    ctx.lineTo(x + 5, h * 0.06);
    ctx.closePath();
    ctx.fill();
  }
}

function drawCardboardPile(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  const boxes = [
    { x: 2, y: h - 22, w: 26, h: 20 },
    { x: 26, y: h - 18, w: 22, h: 16 },
    { x: 10, y: h - 38, w: 24, h: 18 }
  ];

  for (const box of boxes) {
    ctx.fillStyle = '#6b5236';
    ctx.fillRect(box.x, box.y, box.w, box.h);
    ctx.fillStyle = '#8a6a44';
    ctx.fillRect(box.x + 2, box.y + 2, box.w - 4, box.h * 0.4);
    ctx.fillStyle = 'rgba(30,24,16,0.45)';
    ctx.fillRect(box.x + box.w * 0.5 - 1, box.y, 2, box.h);
  }
}

function drawTrashBags(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  const bags = [
    { x: w * 0.3, y: h * 0.66, rx: 15, ry: 13 },
    { x: w * 0.66, y: h * 0.72, rx: 12, ry: 11 },
    { x: w * 0.5, y: h * 0.44, rx: 11, ry: 10 }
  ];

  for (const bag of bags) {
    ctx.fillStyle = '#26262a';
    ctx.beginPath();
    ctx.ellipse(bag.x, bag.y, bag.rx, bag.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(120,130,140,0.22)';
    ctx.beginPath();
    ctx.ellipse(bag.x - bag.rx * 0.3, bag.y - bag.ry * 0.35, bag.rx * 0.4, bag.ry * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tied neck.
    ctx.fillStyle = '#3a3a3e';
    ctx.fillRect(bag.x - 3, bag.y - bag.ry - 4, 6, 5);
  }
}

function drawShack(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Posts.
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(4, h * 0.28, 5, h * 0.7);
  ctx.fillRect(w - 9, h * 0.34, 5, h * 0.64);

  // A tarp thrown over them.
  ctx.fillStyle = '#3f4a52';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.4);
  ctx.lineTo(w * 0.5, h * 0.1);
  ctx.lineTo(w, h * 0.46);
  ctx.lineTo(w, h * 0.58);
  ctx.lineTo(0, h * 0.52);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(20,26,30,0.5)';
  ctx.fillRect(0, h * 0.44, w, 4);

  // A crate inside, and a bit of bedding.
  ctx.fillStyle = '#6a5236';
  ctx.fillRect(w * 0.18, h * 0.62, 22, 18);
  ctx.fillStyle = '#8a6a44';
  ctx.fillRect(w * 0.18 + 2, h * 0.62 + 2, 18, 6);
  ctx.fillStyle = '#7a6f5c';
  ctx.fillRect(w * 0.52, h * 0.72, 30, 12);
}

function drawBackdoor(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // The frame.
  ctx.fillStyle = '#1e1a15';
  ctx.fillRect(0, 0, w, h);

  // The steel door.
  ctx.fillStyle = '#3a3f46';
  ctx.fillRect(4, 10, w - 8, h - 10);
  ctx.fillStyle = '#4a5158';
  ctx.fillRect(6, 12, w - 12, 6);

  // Panel lines and a handle.
  ctx.strokeStyle = 'rgba(20,22,26,0.8)';
  ctx.lineWidth = 1;
  ctx.strokeRect(8, 24, w - 16, 20);
  ctx.fillStyle = '#c9c2b0';
  ctx.fillRect(w - 12, h * 0.52, 5, 3);

  // A bare bulb over it.
  ctx.fillStyle = 'rgba(242,196,106,0.85)';
  ctx.beginPath();
  ctx.arc(w * 0.5, 6, 3, 0, Math.PI * 2);
  ctx.fill();
}

// ------------------------------------------------------- the street furniture

function drawCrosswalk(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(216,210,196,0.5)';
  for (let x = 4; x < w - 4; x += 18) {
    ctx.fillRect(x, 2, 9, h - 4);
  }
}

function drawTrafficLight(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Pole.
  ctx.fillStyle = '#3a3f46';
  ctx.fillRect(w * 0.5 - 2, h * 0.32, 4, h * 0.68);

  // The head.
  ctx.fillStyle = '#20242a';
  ctx.fillRect(w * 0.5 - 8, 2, 16, h * 0.36);
  ctx.strokeStyle = '#4a5158';
  ctx.lineWidth = 1;
  ctx.strokeRect(w * 0.5 - 8, 2, 16, h * 0.36);

  const lights = ['#8a3a30', '#8a7a30', '#3a7a44'];
  lights.forEach((colour, i) => {
    ctx.fillStyle = i === 0 ? colour : 'rgba(60,60,64,0.9)';
    ctx.beginPath();
    ctx.arc(w * 0.5, 9 + i * 8, 3, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawParkedCar(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Shadow.
  ctx.fillStyle = 'rgba(10,9,7,0.28)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.94, w * 0.44, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body.
  ctx.fillStyle = '#5a5f68';
  roundRectPath(ctx, w * 0.08, h * 0.06, w * 0.84, h * 0.84, 8);
  ctx.fill();

  // Roof and windows.
  ctx.fillStyle = '#3a3f48';
  roundRectPath(ctx, w * 0.16, h * 0.24, w * 0.68, h * 0.34, 6);
  ctx.fill();

  ctx.fillStyle = 'rgba(120,150,170,0.5)';
  roundRectPath(ctx, w * 0.2, h * 0.28, w * 0.26, h * 0.24, 4);
  ctx.fill();
  roundRectPath(ctx, w * 0.54, h * 0.28, w * 0.26, h * 0.24, 4);
  ctx.fill();

  // Wheels.
  ctx.fillStyle = '#1a1a1c';
  ctx.fillRect(w * 0.02, h * 0.22, 6, h * 0.16);
  ctx.fillRect(w * 0.92, h * 0.22, 6, h * 0.16);
  ctx.fillRect(w * 0.02, h * 0.6, 6, h * 0.16);
  ctx.fillRect(w * 0.92, h * 0.6, 6, h * 0.16);

  // Lights.
  ctx.fillStyle = 'rgba(242,196,106,0.85)';
  ctx.fillRect(w * 0.2, h * 0.08, 8, 3);
  ctx.fillRect(w * 0.72, h * 0.08, 8, 3);
}

function drawHoarding(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = '#3f4a52';
  ctx.fillRect(0, 0, w, h);

  // Panels.
  ctx.fillStyle = 'rgba(20,26,30,0.55)';
  for (let x = 40; x < w; x += 40) {
    ctx.fillRect(x, 0, 2, h);
  }

  // Hazard stripes along the bottom.
  for (let x = 0; x < w; x += 22) {
    ctx.fillStyle = (x / 22) % 2 === 0 ? '#d9a44a' : '#26221c';
    ctx.beginPath();
    ctx.moveTo(x, h);
    ctx.lineTo(x + 11, h);
    ctx.lineTo(x + 22, h - 12);
    ctx.lineTo(x + 11, h - 12);
    ctx.closePath();
    ctx.fill();
  }

  // A poster.
  ctx.fillStyle = '#cfc6b2';
  ctx.fillRect(w * 0.4, 8, 34, 20);
  ctx.fillStyle = 'rgba(60,52,40,0.7)';
  ctx.fillRect(w * 0.4 + 4, 12, 26, 3);
  ctx.fillRect(w * 0.4 + 4, 18, 18, 3);
}

function drawAwning(ctx, w, h) {  ctx.clearRect(0, 0, w, h);

  const colours = ['#8a4a3a', '#d8c8a8'];
  const stripe = 15;

  for (let x = 0, i = 0; x < w; x += stripe, i++) {
    ctx.fillStyle = colours[i % 2];
    ctx.fillRect(x, 0, Math.min(stripe, w - x), h - 6);
  }

  // Scalloped edge.
  for (let x = 0; x < w; x += stripe) {
    ctx.fillStyle = colours[((x / stripe) | 0) % 2];
    ctx.beginPath();
    ctx.arc(x + stripe / 2, h - 6, stripe / 2, 0, Math.PI);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(20,16,12,0.35)';
  ctx.fillRect(0, h - 3, w, 3);
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}


/// The station's entrance: a steel and glass canopy on two columns, with a
/// hanging board and the clock over the doors.
function drawStationCanopy(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Canopy roof, seen from underneath.
  ctx.fillStyle = 'rgba(16,20,24,0.92)';
  ctx.fillRect(0, 0, w, 14);
  ctx.fillStyle = '#3c444c';
  ctx.fillRect(0, 14, w, 4);
  ctx.fillStyle = 'rgba(150,190,210,0.16)';
  ctx.fillRect(6, 18, w - 12, 8);

  // Ribs under the glass.
  ctx.fillStyle = '#2e343a';
  for (let x = 10; x < w - 10; x += 26) ctx.fillRect(x, 14, 3, 12);

  // Columns down to the paving.
  ctx.fillStyle = '#2a3036';
  ctx.fillRect(12, 18, 7, h - 18);
  ctx.fillRect(w - 19, 18, 7, h - 18);
  ctx.fillStyle = 'rgba(255,240,210,0.08)';
  ctx.fillRect(13, 18, 2, h - 18);

  // The board hanging over the entrance, with the station's name on it.
  ctx.fillStyle = '#161a1e';
  ctx.fillRect(w / 2 - 42, 22, 84, 24);
  ctx.strokeStyle = 'rgba(200,170,110,0.55)';
  ctx.lineWidth = 1;
  ctx.strokeRect(w / 2 - 42, 22, 84, 24);

  ctx.fillStyle = '#efe4c8';
  ctx.font = 'bold 14px "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('火车站', w / 2, 34);

  // A hanging lamp at either end of the canopy.
  for (const lx of [34, w - 34]) {
    ctx.strokeStyle = '#2e343a';
    ctx.beginPath();
    ctx.moveTo(lx, 26);
    ctx.lineTo(lx, 46);
    ctx.stroke();

    ctx.fillStyle = '#20242a';
    ctx.fillRect(lx - 7, 46, 14, 5);
    ctx.fillStyle = 'rgba(242,196,106,0.85)';
    ctx.fillRect(lx - 5, 51, 10, 3);

    const glow = ctx.createRadialGradient(lx, 56, 2, lx, 56, 22);
    glow.addColorStop(0, 'rgba(242,196,106,0.3)');
    glow.addColorStop(1, 'rgba(242,196,106,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, 56, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  // The clock on the middle column.
  ctx.fillStyle = '#e8dcc2';
  ctx.beginPath();
  ctx.arc(w / 2, 62, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2a3036';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2, 62);
  ctx.lineTo(w / 2, 55);
  ctx.moveTo(w / 2, 62);
  ctx.lineTo(w / 2 + 6, 65);
  ctx.stroke();
}

/// A clipped hedge: the park's own kind of street furniture.
function drawHedge(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(10,9,7,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 3, w / 2 - 2, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#33502f';
  roundRectPath(ctx, 0, 4, w, h - 8, 8);
  ctx.fill();

  for (let i = 0; i < 90; i++) {
    const x = Math.random() * w;
    const y = 6 + Math.random() * (h - 12);
    ctx.fillStyle = i % 3 === 0 ? '#4a7040' : i % 3 === 1 ? '#2a4428' : '#5c8a4e';
    ctx.fillRect(Math.floor(x), Math.floor(y), 3, 3);
  }

  // A few flowers showing through.
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#d8788a' : '#e8d06a';
    ctx.fillRect(8 + i * 18, 8 + ((i * 7) % (h - 18)), 4, 4);
  }
}

/// A vertical bar sign in neon, hung off the business district's walls.
function drawNeonSign(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Bracket back to the wall.
  ctx.fillStyle = '#20262c';
  ctx.fillRect(0, 6, w, 6);

  // The sign board.
  ctx.fillStyle = '#12171c';
  roundRectPath(ctx, 2, 12, w - 4, h - 16, 5);
  ctx.fill();

  // The glass tube inside it.
  const colours = ['#78dce8', '#f08cc8', '#f2c46a'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = colours[i % colours.length];
    ctx.fillRect(8, 24 + i * 18, w - 16, 4);
  }

  const glow = ctx.createLinearGradient(0, 12, 0, h);
  glow.addColorStop(0, 'rgba(120,220,232,0.22)');
  glow.addColorStop(1, 'rgba(240,140,200,0.18)');
  ctx.fillStyle = glow;
  roundRectPath(ctx, 0, 10, w, h - 12, 6);
  ctx.fill();
}

// The food carts that stand at the kerb in the middle of every block. Each one
// hangs its own sign, so the market street reads like a Chinese street and not
// like a row of anonymous shopfronts.
const STREET_CARTS = [
  { name: '兰州拉面', colour: '#b8442f' },
  { name: '沙县小吃', colour: '#3f6a3a' },
  { name: '烧烤摊', colour: '#a05a2a' },
  { name: '盒饭', colour: '#4a5a3a' },
  { name: '麻辣烫', colour: '#9a2f2a' },
  { name: '煎饼摊', colour: '#c08a2a' },
  { name: '奶茶', colour: '#7a4a6a' }
];

/// A street-food cart: a glass cabinet, a striped canopy and a sign with the
/// stall's name on it.
function drawFoodStall(ctx, w, h, name, colour) {
  ctx.clearRect(0, 0, w, h);

  // Shadow on the paving.
  ctx.fillStyle = 'rgba(10,9,7,0.32)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 6, w / 2 - 6, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Canopy posts.
  ctx.fillStyle = '#5a4432';
  ctx.fillRect(6, 8, 4, 46);
  ctx.fillRect(w - 22, 8, 4, 46);

  // Striped canopy.
  for (let i = 0; i * 12 < w - 16; i++) {
    ctx.fillStyle = i % 2 ? '#efe3c8' : colour;
    ctx.fillRect(6 + i * 12, 0, 12, 12);
  }
  ctx.fillStyle = 'rgba(12,10,8,0.3)';
  ctx.fillRect(6, 12, w - 16, 3);

  // The sign hanging under the canopy.
  ctx.fillStyle = '#181310';
  ctx.fillRect(w / 2 - 44, 18, 88, 20);
  ctx.strokeStyle = 'rgba(242,196,106,0.6)';
  ctx.lineWidth = 1;
  ctx.strokeRect(w / 2 - 44, 18, 88, 20);

  ctx.fillStyle = '#f7edd8';
  ctx.font = 'bold 13px "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, w / 2, 29);

  // Cart body.
  ctx.fillStyle = '#6a655c';
  roundRectPath(ctx, 10, 44, w - 32, 32, 5);
  ctx.fill();

  // The glass cabinet with the day's food in it.
  ctx.fillStyle = '#2a3136';
  roundRectPath(ctx, 14, 46, w - 52, 26, 4);
  ctx.fill();
  ctx.fillStyle = 'rgba(200,230,240,0.22)';
  ctx.fillRect(16, 48, w - 56, 8);

  const bites = ['#d8b06a', '#c4553f', '#8fb27a', '#e8dcc2'];
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = bites[i % bites.length];
    ctx.fillRect(18 + i * 9, 58, 6, 8);
  }

  // Counter and wheels.
  ctx.fillStyle = '#4a453c';
  ctx.fillRect(10, 74, w - 32, 4);
  ctx.fillStyle = '#1a1a1c';
  ctx.beginPath();
  ctx.arc(30, 80, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(w - 46, 80, 6, 0, Math.PI * 2);
  ctx.fill();

  // Steam off the pot.
  ctx.strokeStyle = 'rgba(240,240,230,0.28)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.moveTo(w - 40 + i * 10, 44);
    ctx.quadraticCurveTo(w - 46 + i * 10, 32, w - 38 + i * 10, 22);
    ctx.stroke();
  }
}

function drawStreetLamp(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Base and post.
  ctx.fillStyle = '#3a3f46';
  ctx.fillRect(w * 0.5 - 5, h - 8, 10, 8);
  ctx.fillRect(w * 0.5 - 2, h * 0.16, 4, h - 22);

  // The arm and the head.
  ctx.fillRect(w * 0.5 - 2, h * 0.16, 10, 4);

  ctx.fillStyle = '#20242a';
  ctx.fillRect(w * 0.5 + 4, h * 0.18, 14, 8);

  ctx.fillStyle = 'rgba(242,196,106,0.9)';
  ctx.fillRect(w * 0.5 + 6, h * 0.2, 10, 3);

  // A soft halo round the head.
  const glow = ctx.createRadialGradient(w * 0.75, h * 0.22, 2, w * 0.75, h * 0.22, 18);
  glow.addColorStop(0, 'rgba(242,196,106,0.35)');
  glow.addColorStop(1, 'rgba(242,196,106,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(w * 0.75, h * 0.22, 18, 0, Math.PI * 2);
  ctx.fill();
}


function drawStool(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Shadow.
  ctx.fillStyle = 'rgba(10,9,7,0.28)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h - 2, w * 0.42, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs.
  ctx.fillStyle = '#7a2f24';
  ctx.fillRect(w * 0.16, h * 0.45, 3, h * 0.5);
  ctx.fillRect(w * 0.78, h * 0.45, 3, h * 0.5);

  // The seat.
  ctx.fillStyle = '#b8452f';
  roundRectPath(ctx, w * 0.08, h * 0.2, w * 0.84, h * 0.3, 3);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,220,190,0.18)';
  ctx.fillRect(w * 0.12, h * 0.24, w * 0.7, 2);
}

/// A city bus with its seats still in and everything else gone, up on blocks.
function drawBusWreck(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Shadow, and the blocks the body stands on.
  ctx.fillStyle = 'rgba(8,7,6,0.35)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h - 3, w * 0.42, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2c2a26';
  ctx.fillRect(w * 0.18, h * 0.9, 12, h * 0.06);
  ctx.fillRect(w * 0.7, h * 0.9, 12, h * 0.06);

  const x = w * 0.12;
  const bw = w * 0.76;

  // The body, long and boxy, in the faded paint of a city bus.
  ctx.fillStyle = '#5a6658';
  roundRectPath(ctx, x, h * 0.06, bw, h * 0.86, 10);
  ctx.fill();

  // A cream band along the side, worn to nothing in places.
  ctx.fillStyle = 'rgba(214,206,178,0.4)';
  ctx.fillRect(x + 2, h * 0.32, bw - 4, h * 0.06);

  // Roof.
  ctx.fillStyle = '#454f44';
  roundRectPath(ctx, x + 4, h * 0.08, bw - 8, h * 0.16, 8);
  ctx.fill();

  // Windows: some still glass, some punched out.
  for (let i = 0; i < 4; i++) {
    const py = h * 0.13 + i * h * 0.16;
    const broken = i === 1 || i === 3;

    ctx.fillStyle = broken ? '#0d0f0e' : 'rgba(120,150,150,0.35)';
    roundRectPath(ctx, x + 6, py, bw - 12, h * 0.11, 4);
    ctx.fill();

    if (!broken) {
      ctx.fillStyle = 'rgba(220,240,236,0.16)';
      ctx.fillRect(x + 8, py + 3, (bw - 16) * 0.4, h * 0.02);
    }
  }

  // The door, hanging open.
  ctx.fillStyle = '#20241f';
  ctx.fillRect(x + bw - 16, h * 0.46, 12, h * 0.3);

  // Rust bleeding down the panels.
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = 'rgba(120,64,32,0.32)';
    ctx.fillRect(x + 6 + ((i * 37) % (bw - 16)), h * 0.5 + ((i * 23) % (h * 0.34)), 3, 10);
  }

  // Wheels, one of them gone.
  ctx.fillStyle = '#141514';
  ctx.fillRect(x - 2, h * 0.68, 8, h * 0.12);
  ctx.fillRect(x + bw - 6, h * 0.66, 8, h * 0.12);
  ctx.fillRect(x - 2, h * 0.86, 8, h * 0.1);
}


/// A bus stop: a post, a round sign with a little bus on it, and the timetable
/// bolted underneath.
function drawBusStop(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // Shadow.
  ctx.fillStyle = 'rgba(10,9,7,0.3)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h - 2, w * 0.4, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // The post.
  ctx.fillStyle = '#4a5058';
  ctx.fillRect(w * 0.5 - 2, h * 0.22, 4, h * 0.78);

  // The sign.
  ctx.fillStyle = '#2c3a4a';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.2, w * 0.36, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#d8c8a8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.2, w * 0.3, 0, Math.PI * 2);
  ctx.stroke();

  // A little bus, in profile.
  ctx.fillStyle = '#e8dcc2';
  ctx.fillRect(w * 0.32, h * 0.15, w * 0.36, h * 0.08);
  ctx.fillStyle = '#2c3a4a';
  ctx.fillRect(w * 0.36, h * 0.17, w * 0.08, h * 0.03);
  ctx.fillRect(w * 0.48, h * 0.17, w * 0.08, h * 0.03);
  ctx.fillStyle = '#e8dcc2';
  ctx.beginPath();
  ctx.arc(w * 0.4, h * 0.24, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(w * 0.62, h * 0.24, 1.6, 0, Math.PI * 2);
  ctx.fill();

  // The timetable plate.
  ctx.fillStyle = '#20242a';
  ctx.fillRect(w * 0.36, h * 0.44, w * 0.28, h * 0.22);
  ctx.fillStyle = 'rgba(216,200,168,0.6)';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(w * 0.39, h * 0.47 + i * h * 0.045, w * 0.22, 1.5);
  }
}


/// A tuft of grass pushing up between the paving stones.
function drawGrass(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(10,12,8,0.28)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h - 2, w * 0.42, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  const blades = ['#4f7a3a', '#5e8c44', '#3f6630', '#6a9a4c'];

  for (let i = 0; i < 7; i++) {
    const bx = w * 0.2 + (i * w * 0.6) / 6;
    const lean = (i % 3) - 1;

    ctx.strokeStyle = blades[i % blades.length];
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx, h - 2);
    ctx.quadraticCurveTo(bx + lean * 3, h * 0.45, bx + lean * 6, h * 0.12 + (i % 2) * 3);
    ctx.stroke();
  }
}

/// A little bed of flowers: green undergrowth and three or four blooms.
function drawFlowers(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(10,12,8,0.28)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h - 2, w * 0.44, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3f6630';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.66, w * 0.42, h * 0.26, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#4f7a3a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const bx = w * 0.24 + i * w * 0.18;
    ctx.beginPath();
    ctx.moveTo(bx, h - 3);
    ctx.lineTo(bx + (i % 2 ? 2 : -2), h * 0.34);
    ctx.stroke();
  }

  const blooms = ['#d96b8a', '#e8c45a', '#c9a0e0', '#e8895a'];

  for (let i = 0; i < 4; i++) {
    const bx = w * 0.24 + i * w * 0.18;
    const by = h * 0.32;

    ctx.fillStyle = blooms[i % blooms.length];
    ctx.beginPath();
    ctx.arc(bx, by, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,246,214,0.85)';
    ctx.beginPath();
    ctx.arc(bx, by, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
}


// ------------------------------------------------------- bays, nooks, doorways

/// A bay window shoving out over the pavement: its own little roof, a face of
/// glass, and the shadow it drops down the wall under it. Drawn inside the
/// building band, so the light and the shade have to do the work of the depth.
function drawBay(ctx, wallX, wallW, y, height, isRight, look, r) {
  const bw = 34 + Math.floor(r() * 24);
  const bh = 40 + Math.floor(r() * 32);
  const by = y + 34 + Math.floor(r() * Math.max(10, height - bh - 100));

  // It starts at the street edge of the wall and reaches into it.
  const bx = isRight ? wallX : wallX + wallW - bw;

  // The shadow it throws down the wall and along under it.
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.fillRect(isRight ? bx + 7 : bx - 7, by + 7, bw + 10, bh + 9);

  // The body of it, a shade lighter than the wall: it stands nearer the light.
  ctx.fillStyle = 'rgba(255,232,196,0.1)';
  ctx.fillRect(bx, by, bw, bh);

  // Its roof, with a lip of light along the top and a hard shadow under it.
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(bx, by - 4, bw, 5);
  ctx.fillStyle = 'rgba(255,238,206,0.16)';
  ctx.fillRect(bx, by - 6, bw, 2);

  // The glass in the face of it.
  const gx = bx + 5;
  const gw = bw - 10;
  const gy = by + 8;
  const gh = bh - 18;

  ctx.fillStyle = r() > 0.62 ? look.lit[0] : look.windows[0];
  ctx.fillRect(gx, gy, gw, gh);

  ctx.fillStyle = 'rgba(12,10,8,0.8)';
  ctx.fillRect(gx + gw / 2 - 1, gy, 2, gh);
  ctx.fillRect(gx, gy + gh / 2 - 1, gw, 2);

  ctx.fillStyle = 'rgba(200,225,235,0.12)';
  ctx.fillRect(gx + 2, gy + 2, Math.max(4, gw * 0.3), gh - 4);

  // The sill it stands on.
  ctx.fillStyle = 'rgba(255,238,206,0.14)';
  ctx.fillRect(bx - 2, by + bh - 4, bw + 4, 4);

  // The side facing across the street catches the light; the back does not.
  ctx.fillStyle = 'rgba(255,240,210,0.16)';
  ctx.fillRect(isRight ? bx : bx + bw - 2, by, 2, bh);
}

/// A hole cut back into the wall: a doorway bricked up, a light well, a stair
/// going down into a cellar. The near edges catch the light, the back is black.
function drawRecess(ctx, wallX, wallW, y, height, isRight, r) {
  const rw = 28 + Math.floor(r() * 20);
  const rh = 58 + Math.floor(r() * 62);
  const ry = y + 30 + Math.floor(r() * Math.max(10, height - rh - 90));
  const rx = isRight ? wallX : wallX + wallW - rw;

  // The dark inside it.
  ctx.fillStyle = 'rgba(4,3,3,0.86)';
  ctx.fillRect(rx, ry, rw, rh);

  // The far wall, a little less black, and a slot of light down one corner.
  ctx.fillStyle = 'rgba(62,56,48,0.45)';
  ctx.fillRect(isRight ? rx + rw - 7 : rx, ry, 7, rh);

  // The reveal: one edge lit, one edge black, which is what makes the hole read.
  ctx.fillStyle = 'rgba(255,232,196,0.16)';
  ctx.fillRect(isRight ? rx - 3 : rx + rw, ry, 3, rh);
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(isRight ? rx + rw : rx - 3, ry, 3, rh);

  // A rusted rail across the bottom of it.
  ctx.fillStyle = 'rgba(24,22,20,0.9)';
  ctx.fillRect(rx + 3, ry + rh - 14, rw - 6, 2);
  ctx.fillRect(rx + 3, ry + rh - 8, rw - 6, 2);
}

/// The bottom few feet of a building, where it meets the pavement: a plinth, a
/// doorway set back behind its reveal, and a step out onto the street.
function drawGroundFloor(ctx, wallX, wallW, y, height, isRight, r) {
  const baseY = y + height;
  const bandH = 34 + Math.floor(r() * 16);
  const top = baseY - bandH;

  // The plinth, darker than the wall above it, with grime along the bottom.
  ctx.fillStyle = 'rgba(0,0,0,0.26)';
  ctx.fillRect(wallX, top, wallW, bandH);
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.fillRect(wallX, baseY - 5, wallW, 5);

  // The step out onto the pavement, on the street side.
  const stepX = isRight ? wallX : wallX + wallW - 8;
  ctx.fillStyle = 'rgba(210,200,175,0.14)';
  ctx.fillRect(stepX, top, 8, bandH);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(isRight ? stepX + 8 : stepX - 2, top, 2, bandH);

  // The doorway itself, set back a few pixels behind its reveal.
  const doorW = 24 + Math.floor(r() * 8);
  const inset = Math.floor(r() * 8);
  const doorX = isRight ? wallX + 8 + inset : wallX + wallW - 8 - doorW - inset;
  const doorTop = top + 6;

  ctx.fillStyle = 'rgba(240,226,196,0.1)';
  ctx.fillRect(isRight ? doorX - 3 : doorX + doorW, doorTop, 3, bandH - 6);

  const shut = r();

  if (shut < 0.34) {
    // A roller shutter, down since the shop closed.
    ctx.fillStyle = '#3c3a36';
    ctx.fillRect(doorX, doorTop, doorW, bandH - 6);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let sy = doorTop + 2; sy < baseY - 6; sy += 4) ctx.fillRect(doorX, sy, doorW, 1);
  } else if (shut < 0.58) {
    // Boards across an opening nobody has been paid to fix.
    ctx.fillStyle = '#141110';
    ctx.fillRect(doorX, doorTop, doorW, bandH - 6);
    ctx.fillStyle = '#3e3226';
    ctx.fillRect(doorX - 2, doorTop + 6, doorW + 4, 5);
    ctx.fillRect(doorX - 2, doorTop + 18, doorW + 4, 4);
  } else {
    // A doorway with a light on over it and a strip of it laid on the step.
    ctx.fillStyle = '#100e0c';
    ctx.fillRect(doorX, doorTop, doorW, bandH - 6);
    ctx.fillStyle = 'rgba(250,214,150,0.5)';
    ctx.fillRect(doorX + 4, doorTop + 4, doorW - 8, 2);
    ctx.fillStyle = 'rgba(250,214,150,0.09)';
    ctx.fillRect(doorX, baseY - 12, doorW, 12);
  }

  // A lamp bracket over the door of the odd building.
  if (r() < 0.45) {
    const lx = doorX + doorW / 2;

    ctx.fillStyle = '#2a2622';
    ctx.fillRect(lx - 1, doorTop - 13, 2, 9);
    ctx.fillStyle = 'rgba(250,206,140,0.75)';
    ctx.fillRect(lx - 2, doorTop - 6, 5, 3);

    const glow = ctx.createRadialGradient(lx, doorTop - 4, 2, lx, doorTop - 4, 22);
    glow.addColorStop(0, 'rgba(250,206,140,0.16)');
    glow.addColorStop(1, 'rgba(250,206,140,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 22, doorTop - 26, 44, 44);
  }

  // A potted plant by the door of whoever still cares about the doorstep.
  if (r() < 0.4) {
    const potX = isRight ? doorX + doorW + 5 : doorX - 14;

    ctx.fillStyle = '#5c4a38';
    ctx.fillRect(potX, baseY - 13, 10, 9);
    ctx.fillStyle = '#6d5a44';
    ctx.fillRect(potX, baseY - 13, 10, 2);
    ctx.fillStyle = '#3f6a3a';
    ctx.fillRect(potX + 2, baseY - 20, 6, 7);
    ctx.fillStyle = '#4f7d42';
    ctx.fillRect(potX + 1, baseY - 18, 3, 5);
    ctx.fillRect(potX + 6, baseY - 17, 3, 4);
  }
}

// --------------------------------------------------------- the bay a cart sits in

/// The recess a street-food cart is set into: a hole in the building line with a
/// lintel over it, a step out onto the pavement and a bulb burning inside. The
/// cart itself goes over the top of this, so it reads as a stall in a doorway
/// rather than as somebody's table left out in the middle of the street.
function drawStallBay(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  // The hole itself, cut into the frontage.
  ctx.fillStyle = 'rgba(10,8,6,0.92)';
  ctx.fillRect(4, 0, w - 8, h - 10);

  // The back wall of the bay, a shade off black so the cart has something to
  // stand against.
  ctx.fillStyle = 'rgba(30,26,21,0.9)';
  ctx.fillRect(12, 10, w - 24, h - 26);

  // The two reveals: the near one catching what light there is, the far one not.
  ctx.fillStyle = 'rgba(240,226,196,0.12)';
  ctx.fillRect(4, 0, 4, h - 10);
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(w - 8, 0, 4, h - 10);

  // The lintel across the top of the opening.
  ctx.fillStyle = 'rgba(14,12,10,0.95)';
  ctx.fillRect(0, 0, w, 6);

  // The step out onto the pavement.
  ctx.fillStyle = 'rgba(150,142,126,0.16)';
  ctx.fillRect(2, h - 14, w - 4, 6);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(2, h - 8, w - 4, 2);

  // The bulb over it, and the pool of light it lays on the back wall.
  const glow = ctx.createRadialGradient(w / 2, 16, 3, w / 2, 16, 54);
  glow.addColorStop(0, 'rgba(250,206,140,0.22)');
  glow.addColorStop(1, 'rgba(250,206,140,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(252,220,160,0.8)';
  ctx.fillRect(w / 2 - 2, 10, 4, 4);
}

// ----------------------------------------------------------- the corners of the map

/// A house at the corner of the block that nobody has lived in for years: half
/// the roof come down, the windows boarded, the door off its hinges. The gangs
/// sleep in what is left of its doorway.
function drawRuin(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  const r = seeded(9071);

  // The wall, in two tired tones, with the render coming off it in sheets.
  ctx.fillStyle = '#332c25';
  ctx.fillRect(0, 22, w, h - 22);

  for (let i = 0; i < 18; i++) {
    ctx.fillStyle = r() > 0.5 ? 'rgba(72,58,46,0.55)' : 'rgba(26,20,16,0.6)';
    ctx.fillRect(
      Math.floor(r() * w),
      26 + Math.floor(r() * (h - 62)),
      9 + Math.floor(r() * 16),
      7 + Math.floor(r() * 12)
    );
  }

  // The roof, broken off and sagging in the middle.
  ctx.fillStyle = '#1b1713';
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.lineTo(16, 12);
  ctx.lineTo(34, 24);
  ctx.lineTo(52, 6);
  ctx.lineTo(72, 22);
  ctx.lineTo(90, 10);
  ctx.lineTo(w, 24);
  ctx.lineTo(w, 30);
  ctx.lineTo(0, 30);
  ctx.closePath();
  ctx.fill();

  // Beams hanging out of the broken edge.
  ctx.strokeStyle = '#4a3a2c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(26, 24);
  ctx.lineTo(18, 44);
  ctx.moveTo(70, 22);
  ctx.lineTo(78, 40);
  ctx.stroke();

  drawBoardedWindow(ctx, 12, 44, 32, 30, r);
  drawBoardedWindow(ctx, 76, 52, 32, 30, r);

  // The doorway: no door in it, a strip of tarpaulin nailed across the top, and
  // the black of the house behind.
  ctx.fillStyle = '#0a0907';
  ctx.fillRect(40, h - 62, 44, 62);

  ctx.fillStyle = 'rgba(96,80,60,0.7)';
  ctx.beginPath();
  ctx.moveTo(38, h - 62);
  ctx.lineTo(86, h - 66);
  ctx.lineTo(84, h - 46);
  ctx.lineTo(42, h - 43);
  ctx.closePath();
  ctx.fill();

  // The step, cracked, and bricks fallen off it.
  ctx.fillStyle = 'rgba(120,110,96,0.3)';
  ctx.fillRect(36, h - 8, 52, 6);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(36, h - 3, 52, 3);

  ctx.fillStyle = '#3e352c';
  ctx.fillRect(96, h - 11, 9, 6);
  ctx.fillRect(12, h - 10, 7, 5);

  // Weeds at the foot of it.
  ctx.strokeStyle = '#3f6630';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const bx = 4 + i * 13;

    ctx.beginPath();
    ctx.moveTo(bx, h - 2);
    ctx.lineTo(bx + (i % 2 ? 3 : -3), h - 12 - (i % 3) * 4);
    ctx.stroke();
  }

  // So much dirt ground into it that it reads as part of the street.
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = 'rgba(8,7,5,0.28)';
    ctx.fillRect(Math.floor(r() * w), 30 + Math.floor(r() * (h - 42)), 8, 4);
  }
}

function drawBoardedWindow(ctx, x, y, w, h, r) {
  ctx.fillStyle = 'rgba(6,5,4,0.9)';
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = '#3e3226';
  ctx.fillRect(x - 2, y + 5, w + 4, 5);
  ctx.fillRect(x - 2, y + h - 13, w + 4, 5);

  if (r() > 0.5) {
    ctx.fillStyle = '#332a20';
    ctx.fillRect(x + 4, y + 12, w + 4, 4);
  }

  ctx.fillStyle = 'rgba(255,232,196,0.06)';
  ctx.fillRect(x, y, 2, h);
}

// --------------------------------------------------------------- odds and ends

/// A concrete planter somebody still waters, with a shrub half dead in it.
function drawPlanter(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(10,9,7,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 2, w * 0.44, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // The shrub.
  const leaf = ['#3f6a3a', '#4f7d42', '#35562f'];

  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = leaf[i % leaf.length];
    ctx.beginPath();
    ctx.arc(w * 0.28 + (i % 3) * 8, h * 0.4 - (i % 2) * 8, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // The planter itself.
  ctx.fillStyle = '#4a4740';
  ctx.fillRect(w * 0.14, h * 0.62, w * 0.72, h * 0.36);
  ctx.fillStyle = '#5c584f';
  ctx.fillRect(w * 0.14, h * 0.62, w * 0.72, 3);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(w * 0.14, h - 4, w * 0.72, 4);

  // Soil showing at the top.
  ctx.fillStyle = '#241c14';
  ctx.fillRect(w * 0.2, h * 0.6, w * 0.6, 4);
}

/// A wooden crate left out for whoever wants it.
function drawCrate(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(10,9,7,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 2, w * 0.44, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#5a4632';
  ctx.fillRect(w * 0.1, h * 0.16, w * 0.8, h * 0.8);

  ctx.fillStyle = '#6a5440';
  for (let i = 0; i < 3; i++) ctx.fillRect(w * 0.1, h * 0.24 + i * h * 0.22, w * 0.8, 2);

  ctx.strokeStyle = 'rgba(20,15,10,0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(w * 0.1, h * 0.16, w * 0.8, h * 0.8);

  ctx.fillStyle = '#4a3828';
  ctx.fillRect(w * 0.14, h * 0.62, w * 0.72, 4);
}

/// A bicycle left leaning against the wall.
function drawBike(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(10,9,7,0.3)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h - 2, w * 0.44, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  const wheelY = h - 8;

  ctx.strokeStyle = '#2a2724';
  ctx.lineWidth = 2;
  for (const wx of [w * 0.26, w * 0.74]) {
    ctx.beginPath();
    ctx.arc(wx, wheelY, 9, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.strokeStyle = '#6a7078';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.26, wheelY);
  ctx.lineTo(w * 0.46, wheelY - 13);
  ctx.lineTo(w * 0.74, wheelY);
  ctx.moveTo(w * 0.46, wheelY - 13);
  ctx.lineTo(w * 0.6, wheelY - 17);
  ctx.stroke();

  ctx.fillStyle = '#241f1b';
  ctx.fillRect(w * 0.2, wheelY - 18, 9, 3);

  ctx.strokeStyle = '#8a8f94';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.6, wheelY - 17);
  ctx.lineTo(w * 0.64, wheelY - 23);
  ctx.stroke();

  ctx.fillStyle = '#8a8f94';
  ctx.fillRect(w * 0.6, wheelY - 24, 10, 2);
}

/// A short post keeping the cars off the pavement.
function drawBollard(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(10,9,7,0.3)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h - 2, w * 0.5, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3e4248';
  ctx.fillRect(w * 0.3, h * 0.18, w * 0.4, h * 0.82);
  ctx.fillStyle = '#565a60';
  ctx.fillRect(w * 0.3, h * 0.18, 2, h * 0.82);
  ctx.fillStyle = 'rgba(220,220,210,0.35)';
  ctx.fillRect(w * 0.3, h * 0.36, w * 0.4, 3);
}

/// A standpipe running down the front of a building, with its brackets.
function drawStandpipe(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(10,9,7,0.25)';
  ctx.fillRect(w * 0.2, 4, 3, h - 4);

  ctx.fillStyle = '#4a4640';
  ctx.fillRect(w * 0.35, 2, w * 0.34, h - 6);
  ctx.fillStyle = 'rgba(240,230,210,0.12)';
  ctx.fillRect(w * 0.35, 2, 2, h - 6);

  ctx.fillStyle = '#2c2824';
  for (let by = 12; by < h - 8; by += 22) ctx.fillRect(w * 0.28, by, w * 0.44, 3);

  ctx.fillStyle = '#3a3630';
  ctx.fillRect(w * 0.28, 0, w * 0.48, 4);
}
