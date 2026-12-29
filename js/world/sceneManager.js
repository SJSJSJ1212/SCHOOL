// 현재 맵과 맵 전환을 관리
import { TileMap } from './map.js';
import { NPC } from './npc.js';

export class SceneManager {
  constructor(maps, characters) {
    this.maps = maps;
    this.characters = characters;
    this.name = '';
    this.map = null;
    this.npcs = [];
    this.exits = [];
  }

  // 맵을 불러오고 플레이어를 시작 위치(타일 칸)로 이동
  load(mapId, spawn, player) {
    const data = this.maps[mapId];
    if (!data) {
      console.warn(`맵을 찾을 수 없습니다: ${mapId}`);
      return;
    }

    this.name = data.name;
    this.map = new TileMap(data);
    this.exits = data.exits;
    this.npcs = this.characters
      .filter((character) => character.mapId === mapId)
      .map((character) => new NPC(character, this.map.tileSize));

    player.x = spawn.col * this.map.tileSize;
    player.y = spawn.row * this.map.tileSize;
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

    this.load(exit.to, exit.spawn, player);
    return true;
  }

  renderExits(ctx) {
    const size = this.map.tileSize;
    ctx.fillStyle = '#facc15';
    for (const exit of this.exits) {
      ctx.fillRect(exit.x * size, exit.y * size, exit.width * size, exit.height * size);
    }
  }
}