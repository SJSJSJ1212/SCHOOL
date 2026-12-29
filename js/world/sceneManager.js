// 현재 맵과 맵 전환을 관리 (맵 만들기는 MapLoader가 담당)
export class SceneManager {
  // events: 맵에 들어갔을 때 알릴 이벤트 버스 (없어도 동작)
  constructor(mapLoader, events = null) {
    this.loader = mapLoader;
    this.events = events;
    this.mapId = null;
    this.name = '';
    this.map = null;
    this.npcs = [];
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
    this.npcs = scene.npcs;
    this.exits = scene.exits;

    const start = spawn ?? scene.playerStart;
    player.x = start.col * this.map.tileSize;
    player.y = start.row * this.map.tileSize;

    // 맵에 들어갔음을 알림 (퀘스트 등이 이 이벤트를 듣고 반응)
    this.events?.emit('mapEntered', { mapId });
    return true;
  }

  // 플레이어 중심이 출입구에 들어갔으면 맵을 전환하고 true 반환
  checkExits(player) {
    const size = this.map.tileSize;
    const col = (player.x + player.width / 2) / size;
    const row = (player.y + player.height / 2) / size;

    const exit = this.exits.find(
      (area) =>
        col >= area.x && col < area.x + area.width &&
        row >= area.y && row < area.y + area.height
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