<<<<<<< HEAD
// 따라오는 친구들: 플레이어가 지나온 길(trail)을 따라 일정 간격으로 걸음
// 친구 목록은 data/followers.js (맵 id -> NPC id 순서대로 플레이어 바로 뒤부터)
// 길을 그대로 따라가므로 벽이나 서로에게 끼지 않고, 플레이어를 막지 않도록 충돌 목록에서 뺌
const SPACING = 56; // 친구 사이 간격(픽셀)
const STEP = 4; // 플레이어가 이만큼 움직일 때마다 길에 점을 하나 찍음
const MAX_TRAIL = 400;

export class FollowerManager {
  constructor(followerData) {
    this.data = followerData;
    this.mapId = null;
    this.followers = []; // 현재 맵에서 따라오는 NPC들 (순서대로)
    this.trail = []; // 플레이어가 지나온 위치 (오래된 것이 앞)
  }

  // 매 프레임 호출 (자유롭게 움직이는 중에만)
  update(player, scene) {
    if (scene.mapId !== this.mapId) this.bind(player, scene);
    if (this.followers.length === 0) return;

    const last = this.trail[this.trail.length - 1];
    if (Math.hypot(player.x - last.x, player.y - last.y) >= STEP) {
      this.trail.push({ x: player.x, y: player.y });
      if (this.trail.length > MAX_TRAIL) this.trail.shift();
    }
    this.place(player);
  }

  // 새 맵에 들어오면 이 맵의 친구들을 찾고, 플레이어 뒤쪽에 길을 미리 깔아 둠
  bind(player, scene) {
    this.mapId = scene.mapId;
    const ids = this.data[scene.mapId] ?? [];
    this.followers = ids
      .map((id) => scene.interactables.find((object) => object.id === id))
      .filter(Boolean);

    // 따라오는 친구는 플레이어가 지나갈 수 있게 충돌 목록에서 뺌
    scene.obstacles = scene.obstacles.filter((object) => !this.followers.includes(object));

    this.trail = [];
    const seed = (this.followers.length + 1) * SPACING;
    for (let offset = seed; offset >= 0; offset -= STEP) {
      this.trail.push({ x: player.x - offset, y: player.y });
    }
  }

  // 각 친구를 길 위의 (순서 x 간격)만큼 뒤쪽 지점에 놓음
  place(player) {
    let prev = { x: player.x, y: player.y };
    let index = this.trail.length - 1;
    let travelled = 0;

    this.followers.forEach((npc, order) => {
      const want = (order + 1) * SPACING;

      while (index >= 0) {
        const step = Math.hypot(prev.x - this.trail[index].x, prev.y - this.trail[index].y);
        if (travelled + step >= want) break;
        travelled += step;
        prev = this.trail[index];
        index -= 1;
      }

      if (index < 0) {
        npc.x = this.trail[0].x;
        npc.y = this.trail[0].y;
        return;
      }

      const next = this.trail[index];
      const segment = Math.hypot(prev.x - next.x, prev.y - next.y);
      const ratio = segment === 0 ? 0 : (want - travelled) / segment;
      npc.x = prev.x + (next.x - prev.x) * ratio;
      npc.y = prev.y + (next.y - prev.y) * ratio;
    });
  }
}
=======
// 따라오는 친구들: 플레이어가 지나온 길(trail)을 따라 일정 간격으로 걸음
// 친구 목록은 data/followers.js (맵 id -> NPC id 순서대로 플레이어 바로 뒤부터)
// 길을 그대로 따라가므로 벽이나 서로에게 끼지 않고, 플레이어를 막지 않도록 충돌 목록에서 뺌
const SPACING = 56; // 친구 사이 간격(픽셀)
const STEP = 4; // 플레이어가 이만큼 움직일 때마다 길에 점을 하나 찍음
const MAX_TRAIL = 400;

export class FollowerManager {
  constructor(followerData) {
    this.data = followerData;
    this.mapId = null;
    this.followers = []; // 현재 맵에서 따라오는 NPC들 (순서대로)
    this.trail = []; // 플레이어가 지나온 위치 (오래된 것이 앞)
  }

  // 매 프레임 호출 (자유롭게 움직이는 중에만)
  update(player, scene) {
    if (scene.mapId !== this.mapId) this.bind(player, scene);
    if (this.followers.length === 0) return;

    const last = this.trail[this.trail.length - 1];
    if (Math.hypot(player.x - last.x, player.y - last.y) >= STEP) {
      this.trail.push({ x: player.x, y: player.y });
      if (this.trail.length > MAX_TRAIL) this.trail.shift();
    }
    this.place(player);
  }

  // 새 맵에 들어오면 이 맵의 친구들을 찾고, 플레이어 뒤쪽에 길을 미리 깔아 둠
  bind(player, scene) {
    this.mapId = scene.mapId;
    const ids = this.data[scene.mapId] ?? [];
    this.followers = ids
      .map((id) => scene.interactables.find((object) => object.id === id))
      .filter(Boolean);

    // 따라오는 친구는 플레이어가 지나갈 수 있게 충돌 목록에서 뺌
    scene.obstacles = scene.obstacles.filter((object) => !this.followers.includes(object));

    this.trail = [];
    const seed = (this.followers.length + 1) * SPACING;
    for (let offset = seed; offset >= 0; offset -= STEP) {
      this.trail.push({ x: player.x - offset, y: player.y });
    }
  }

  // 각 친구를 길 위의 (순서 x 간격)만큼 뒤쪽 지점에 놓음
  place(player) {
    let prev = { x: player.x, y: player.y };
    let index = this.trail.length - 1;
    let travelled = 0;

    this.followers.forEach((npc, order) => {
      const want = (order + 1) * SPACING;

      while (index >= 0) {
        const step = Math.hypot(prev.x - this.trail[index].x, prev.y - this.trail[index].y);
        if (travelled + step >= want) break;
        travelled += step;
        prev = this.trail[index];
        index -= 1;
      }

      if (index < 0) {
        npc.x = this.trail[0].x;
        npc.y = this.trail[0].y;
        return;
      }

      const next = this.trail[index];
      const segment = Math.hypot(prev.x - next.x, prev.y - next.y);
      const ratio = segment === 0 ? 0 : (want - travelled) / segment;
      npc.x = prev.x + (next.x - prev.x) * ratio;
      npc.y = prev.y + (next.y - prev.y) * ratio;
    });
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
