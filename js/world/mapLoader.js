// 맵 데이터를 읽어 게임에서 쓸 수 있는 객체(타일맵, NPC 등)로 만들어 줌
import { TileMap } from './map.js';
import { NPC } from './npc.js';
import { tileTypes } from '../data/tiles.js';

export class MapLoader {
  constructor(maps, characters) {
    this.maps = maps;
    this.characters = characters;

    // 시작할 때 모든 맵 데이터를 검사해서 작성 실수를 바로 알려 줌
    for (const [mapId, data] of Object.entries(maps)) {
      this.validate(mapId, data);
    }
  }

  // 맵 하나를 만들어 반환 (없는 맵이면 null)
  load(mapId) {
    const data = this.maps[mapId];
    if (!data) {
      console.warn(`맵을 찾을 수 없습니다: ${mapId}`);
      return null;
    }

    return {
      name: data.name,
      map: new TileMap(data), // 충돌은 타일 종류에서 자동 생성
      npcs: this.createNpcs(data),
      exits: data.exits ?? [],
      playerStart: data.playerStart,
    };
  }

  // 맵 데이터의 npcs 배치 + 캐릭터 정보로 NPC 생성
  createNpcs(data) {
    return (data.npcs ?? []).map(
      (placement) =>
        new NPC({ ...this.characters[placement.id], ...placement }, data.tileSize)
    );
  }

  // 맵 데이터에 잘못된 곳이 있으면 어디인지 알려 주며 멈춤
  validate(mapId, data) {
    const { tiles, columns, rows } = data;

    if (tiles.length !== rows) {
      throw new Error(`[${mapId}] rows는 ${rows}인데 tiles는 ${tiles.length}줄입니다.`);
    }

    tiles.forEach((line, index) => {
      if (line.length !== columns) {
        throw new Error(`[${mapId}] tiles ${index + 1}번째 줄이 ${line.length}칸입니다. (columns: ${columns})`);
      }
      for (const char of line) {
        if (!tileTypes[char]) {
          throw new Error(`[${mapId}] tiles ${index + 1}번째 줄에 알 수 없는 타일 '${char}'이 있습니다.`);
        }
      }
    });

    if (!data.playerStart) {
      throw new Error(`[${mapId}] playerStart가 없습니다.`);
    }
    for (const npc of data.npcs ?? []) {
      if (!this.characters[npc.id]) {
        throw new Error(`[${mapId}] 알 수 없는 NPC id: ${npc.id}`);
      }
    }
    for (const exit of data.exits ?? []) {
      if (!this.maps[exit.to]) {
        throw new Error(`[${mapId}] 출입구가 없는 맵을 가리킵니다: ${exit.to}`);
      }
    }
  }
}