export const WALL_X = 56, WALL_W = 84, GROUND = 28, COL = 13, ROW = 15, MAX_ZOMBIES = 70;
export const BOMBER_STAGE = 50; // lower this to test the Bomber
export const BOMBER_SECONDS = 120;
export const KILLS_PER_STAGE = 25;
export const SOLDIER_X = { rifle: 54, gunner: 28, bomber: 2 };

export const TYPES = {
  walker: { hp: 1, speed: 40, coin: 1, bite: 1, w: 30, h: 36 },
  runner: { hp: 0.5, speed: 85, coin: 1, bite: 1, w: 28, h: 34, from: 3 },
  tank: { hp: 5, speed: 22, coin: 5, bite: 3, w: 44, h: 52, from: 5 },
};

const SLOTS = [];
for (let d = 0; SLOTS.length < MAX_ZOMBIES; d++)
  for (let row = 0; row <= d; row++) SLOTS.push({ col: d - row, row });

export const fresh = () => ({
  coins: 0, hp: 20, stage: 1, kills: 0, wall: 1, rifle: 1, gunner: 0, bomber: 0,
  zombies: [], blood: [], corpses: [], fire: { rifle: 0, gunner: 0, bomber: 0 }, shake: 0, biting: false, trails: [], fx: [], bombs: [], shownH: 90, drop: 0, spawn: 0, time: 0, nextId: 1,
  cool: { rifle: 0, gunner: 0, bomber: 0 }, pop: { rifle: 0, gunner: 0, bomber: 0 },
  aim: { rifle: 0.4, gunner: 0.4, bomber: 0.2 },
});

export const damage = {
  rifle: (l) => (10 + l * 5) * 2 ** Math.floor(l / 20),
  gunner: (l) => (4 + l * 3) * 2 ** Math.floor(l / 20),
};
export const cost = {
  wall: (g) => Math.round(80 * 1.9 ** (g.wall - 1)),
  rifle: (g) => Math.round(5 * 1.11 ** (g.rifle - 1)),
  gunner: (g) => Math.round(60 * 1.11 ** g.gunner),
  bomber: () => 50000,
};

export function purchase(g, key) {
  if (g.hp <= 0 || g.coins < cost[key](g)) return false;
  if (key === 'bomber' && (g.stage < BOMBER_STAGE || g.bomber > 0)) return false;
  g.coins -= cost[key](g);
  const hire = (key === 'gunner' && !g.gunner) || key === 'bomber';
  if (key === 'bomber') g.bomber = BOMBER_SECONDS;
  else g[key]++;
  if (hire) g.drop = 1;
  if (key === 'wall') g.hp = 20;
  else g.pop[key] = 0.4;
  const label = key === 'wall' ? 'WALL UP!' : hire ? `NEW ${key.toUpperCase()}!` : 'LEVEL UP!';
  g.fx.push({ id: g.nextId++, x: WALL_X + 30, y: g.shownH + GROUND + 18, age: 0, label });
  return true;
}

function hurt(g, z, amount, sfx) {
  if (z.hp <= 0) return;
  z.hp -= amount;
  z.flash = 0.1;
  z.x += z.type === 'tank' ? 1 : 4;
  if (g.blood.length < 25) g.blood.push({ id: g.nextId++, x: z.x + TYPES[z.type].w / 2, y: z.y + TYPES[z.type].h / 2, age: 0 });
  if (z.hp > 0) return;
  g.corpses.push({ id: g.nextId++, x: z.x, y: z.y, type: z.type, skin: z.skin, age: 0 });
  g.zombies.splice(g.zombies.indexOf(z), 1);
  g.coins += Math.ceil((2 * 1.12 ** (g.stage - 1) + g.stage) * TYPES[z.type].coin);
  g.kills++;
  sfx('coin');
  if (g.kills >= KILLS_PER_STAGE) {
    g.kills = 0;
    g.stage++;
    g.hp = Math.min(20, g.hp + 5);
  }
}

function spawn(g, W) {
  const open = Object.keys(TYPES).filter((k) => g.stage >= (TYPES[k].from || 1));
  const r = Math.random();
  const type = open.includes('tank') && r < 0.1 ? 'tank' : open.includes('runner') && r < 0.35 ? 'runner' : 'walker';
  g.zombies.push({ id: g.nextId++, type, x: W, y: 0, hp: 25 * 1.115 ** (g.stage - 1) * TYPES[type].hp, skin: g.nextId % 3 });
}

export function update(g, dt, W, H, sfx) {
  if (g.hp <= 0) return;
  g.time += dt;
  g.trails = g.trails.filter((t) => (t.life -= dt) > 0);
  g.fx = g.fx.filter((f) => (f.age += dt) < 0.8);
  g.blood = g.blood.filter((b) => (b.age += dt) < 0.28);
  g.corpses = g.corpses.filter((c) => (c.age += dt) < 0.6);
  g.shake = Math.max(0, g.shake - dt);
  for (const z of g.zombies) z.flash = Math.max(0, (z.flash || 0) - dt);
  g.drop = Math.max(0, g.drop - dt * 2.5);
  g.bomber = Math.max(0, g.bomber - dt);
  const wallH = Math.min(90 + (g.wall - 1) * 16, H * 0.55);
  g.shownH = Math.min(wallH, g.shownH + 50 * dt);

  g.spawn -= dt;
  if (g.spawn <= 0 && g.zombies.length < MAX_ZOMBIES) {
    spawn(g, W);
    g.spawn = Math.max(0.2, 1.2 - g.stage * 0.05);
  }

  const faster = 1 + Math.min(0.6, g.stage * 0.012);
  let inPile = 0, bites = 0;
  for (const z of g.zombies) {
    const type = TYPES[z.type];
    const slot = SLOTS[inPile];
    const tx = WALL_X + WALL_W + slot.col * COL;
    const ty = slot.row * ROW;
    z.x = Math.max(tx, z.x - type.speed * faster * dt);
    if (z.x < tx + 20) {
      inPile++;
      z.y += Math.sign(ty - z.y) * Math.min(Math.abs(ty - z.y), 60 * dt);
      if (z.y + type.h >= wallH) bites += type.bite;
    }
  }
  g.hp = Math.max(0, g.hp - bites * dt);
  g.biting = bites > 0;
  if (g.biting) g.shake = Math.max(g.shake, 0.1);

  // bombs fly in an arc, then damage everything near the landing spot
  g.bombs = g.bombs.filter((b) => {
    b.t += dt / 0.45;
    if (b.t < 1) return true;
    [...g.zombies].filter((z) => Math.hypot(z.x + 15 - b.x2, z.y + 25 - b.y2) < 75).forEach((z) => hurt(g, z, b.power, sfx));
    g.fx.push({ id: g.nextId++, x: b.x2, y: b.y2, age: 0, label: 'BOOM!' });
    sfx('bomb');
    g.shake = 0.35;
    return false;
  });

  const squad = [
    ['rifle', true, 0.6, damage.rifle(g.rifle)],
    ['gunner', g.gunner > 0, 0.18, damage.gunner(g.gunner)],
    ['bomber', g.bomber > 0, 0.9, damage.rifle(g.rifle) * 20],
  ];
  for (const [key, active, rate, power] of squad) {
    g.cool[key] -= dt;
    g.fire[key] = Math.max(0, g.fire[key] - dt);
    g.pop[key] = Math.max(0, g.pop[key] - dt);
    if (!active) continue;
    // highest zombie first, then the closest
    const t = g.zombies.filter((z) => z.x < W - 20).sort((a, b) => b.y - a.y || a.x - b.x)[0];
    if (!t) continue;
    const px = WALL_X + SOLDIER_X[key] + 14, py = g.shownH + GROUND + 13;
    const tx = t.x + TYPES[t.type].w / 2, ty = t.y + GROUND + TYPES[t.type].h / 2;
    g.aim[key] = Math.atan2(py - ty, tx - px); // positive = pointing down
    if (g.cool[key] > 0 || g.drop > 0) continue;
    g.cool[key] = rate;
    g.fire[key] = 0.07;
    const x1 = px + Math.cos(g.aim[key]) * 13, y1 = py - Math.sin(g.aim[key]) * 13;
    if (key === 'bomber') g.bombs.push({ id: g.nextId++, x1, y1, x2: tx, y2: ty, t: 0, power });
    else {
      g.trails.push({ id: g.nextId++, x1, y1, x2: tx, y2: ty, life: 0.12 });
      sfx(key);
      hurt(g, t, power, sfx);
    }
  }
}
