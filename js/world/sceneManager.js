// 현재 맵과 맵 전환을 관리 (맵 만들기는 MapLoader가 담당)
import { matchesCondition } from '../story/conditions.js';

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

  // 플레이어 중심이 출입구에 들어갔으면 맵을 전환하고 true 반환
  // state: { playerData, quests } - 출입구에 when 조건이 있으면 확인에 사용
  //   (같은 자리에 출입구를 여러 개 두고 조건에 맞는 첫 번째로 이동: 스토리 진행에 따라 목적지가 바뀜)
  checkExits(player, state = {}) {
    const size = this.map.tileSize;
    const col = (player.x + player.width / 2) / size;
    const row = (player.y + player.height / 2) / size;

    const exit = this.exits.find(
      (area) =>
        col >= area.x && col < area.x + area.width &&
        row >= area.y && row < area.y + area.height &&
        matchesCondition(area.when, state.playerData, state.quests)
    );
    if (!exit) return false;

    return this.load(exit.to, exit.spawn, player);
  }

  renderExits(ctx) {
    const size = this.map.tileSize;
    ctx.fillStyle = '#facc15';
    for (const exit of this.exits) {
      ctx.fillRect(exit.x * size, exit.y * size, exit.width * size, exit.height * size);
    }
  }
}