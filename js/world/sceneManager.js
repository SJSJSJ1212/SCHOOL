<<<<<<< HEAD
// 현재 맵과 맵 전환을 관리 (맵 만들기는 MapLoader가 담당)
import { paintExit } from './tilePainter.js';
import { matchesCondition } from '../story/conditions.js';
import { audio } from '../audio/audioManager.js';

export class SceneManager {
  // events: 맵에 들어갔을 때 알릴 이벤트 버스 (없어도 동작)
  constructor(mapLoader, events = null) {
    this.loader = mapLoader;
    this.events = events;
    this.mapId = null;
    this.name = '';
    this.map = null;
    this.interactables = []; // NPC, 문, 상자 등 상호작용 가능한 오브젝트
    this.obstacles = []; // 그중 통과할 수 없는 것 (충돌에 사용)
    this.exits = [];
  }

  // 맵을 불러오고 플레이어를 시작 위치(타일 칸)로 이동
  // spawn을 생략하면 맵의 playerStart를 사용
  load(mapId, spawn, player) {
    const scene = this.loader.load(mapId);
    if (!scene) return false;

    this.mapId = mapId;
    this.name = scene.name;
    this.map = scene.map;
    this.interactables = scene.interactables;
    this.obstacles = scene.interactables.filter((object) => object.solid);
    this.exits = scene.exits;

    const start = spawn ?? scene.playerStart;
    player.x = start.col * this.map.tileSize;
    player.y = start.row * this.map.tileSize;

    // 맵에 들어갔음을 알림 (퀘스트 등이 이 이벤트를 듣고 반응)
    this.events?.emit('mapEntered', { mapId });
    return true;
  }

  // 지금 사용할 수 있는 출입구인지 확인: when 조건이 맞아야 함
  // state: { playerData, quests } (같은 자리에 출입구를 여러 개 두고 조건에 맞는 첫 번째로 이동할 수 있음)
  isExitActive(area, state) {
    return matchesCondition(area.when, state.playerData, state.quests);
  }

  // 플레이어 중심이 출입구에 들어갔으면 맵을 전환하고 true 반환
  checkExits(player, state = {}) {
    const size = this.map.tileSize;
    const col = (player.x + player.width / 2) / size;
    const row = (player.y + player.height / 2) / size;

    const exit = this.exits.find(
      (area) =>
        col >= area.x && col < area.x + area.width &&
        row >= area.y && row < area.y + area.height &&
        this.isExitActive(area, state)
    );
    if (!exit) return false;

    const moved = this.load(exit.to, exit.spawn, player);
    if (moved) audio.playSe('door');
    return moved;
  }

  // 사용할 수 있는 출입구만 표시 (막힌 출입구는 그리지 않음)
  renderExits(ctx, state = {}) {
    for (const exit of this.exits) {
      if (!this.isExitActive(exit, state)) continue;
      paintExit(ctx, exit, this.map);
    }
  }
}
=======
// 현재 맵과 맵 전환을 관리 (맵 만들기는 MapLoader가 담당)
import { paintExit } from './tilePainter.js';
import { matchesCondition } from '../story/conditions.js';
import { audio } from '../audio/audioManager.js';

export class SceneManager {
  // events: 맵에 들어갔을 때 알릴 이벤트 버스 (없어도 동작)
  constructor(mapLoader, events = null) {
    this.loader = mapLoader;
    this.events = events;
    this.mapId = null;
    this.name = '';
    this.map = null;
    this.interactables = []; // NPC, 문, 상자 등 상호작용 가능한 오브젝트
    this.obstacles = []; // 그중 통과할 수 없는 것 (충돌에 사용)
    this.exits = [];
  }

  // 맵을 불러오고 플레이어를 시작 위치(타일 칸)로 이동
  // spawn을 생략하면 맵의 playerStart를 사용
  load(mapId, spawn, player) {
    const scene = this.loader.load(mapId);
    if (!scene) return false;

    this.mapId = mapId;
    this.name = scene.name;
    this.map = scene.map;
    this.interactables = scene.interactables;
    this.obstacles = scene.interactables.filter((object) => object.solid);
    this.exits = scene.exits;

    const start = spawn ?? scene.playerStart;
    player.x = start.col * this.map.tileSize;
    player.y = start.row * this.map.tileSize;

    // 맵에 들어갔음을 알림 (퀘스트 등이 이 이벤트를 듣고 반응)
    this.events?.emit('mapEntered', { mapId });
    return true;
  }

  // 지금 사용할 수 있는 출입구인지 확인: when 조건이 맞아야 함
  // state: { playerData, quests } (같은 자리에 출입구를 여러 개 두고 조건에 맞는 첫 번째로 이동할 수 있음)
  isExitActive(area, state) {
    return matchesCondition(area.when, state.playerData, state.quests);
  }

  // 플레이어 중심이 출입구에 들어갔으면 맵을 전환하고 true 반환
  checkExits(player, state = {}) {
    const size = this.map.tileSize;
    const col = (player.x + player.width / 2) / size;
    const row = (player.y + player.height / 2) / size;

    const exit = this.exits.find(
      (area) =>
        col >= area.x && col < area.x + area.width &&
        row >= area.y && row < area.y + area.height &&
        this.isExitActive(area, state)
    );
    if (!exit) return false;

    const moved = this.load(exit.to, exit.spawn, player);
    if (moved) audio.playSe('door');
    return moved;
  }

  // 사용할 수 있는 출입구만 표시 (막힌 출입구는 그리지 않음)
  renderExits(ctx, state = {}) {
    for (const exit of this.exits) {
      if (!this.isExitActive(exit, state)) continue;
      paintExit(ctx, exit, this.map);
    }
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
