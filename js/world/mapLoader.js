<<<<<<< HEAD
// 맵 데이터를 읽어 게임에서 쓸 수 있는 객체(타일맵, NPC, 오브젝트 등)로 만들어 줌
import { TileMap } from './map.js';
import { NPC } from './npc.js';
import { objectTypes } from './objects/objectTypes.js';
import { tileTypes } from '../data/tiles.js';
import { mapThemes } from '../data/mapThemes.js';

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
      map: new TileMap(data, mapThemes[mapId]), // 충돌은 타일 종류에서 자동 생성
      interactables: this.createInteractables(data),
      exits: data.exits ?? [],
      playerStart: data.playerStart,
    };
  }

  // 맵 데이터의 npcs와 objects로 상호작용 가능한 오브젝트를 모두 생성
  createInteractables(data) {
    const npcs = (data.npcs ?? []).map(
      (placement) =>
        new NPC({ ...this.characters[placement.id], ...placement }, data.tileSize)
    );
    const objects = (data.objects ?? []).map(
      (object) => new objectTypes[object.type](object, data.tileSize)
    );
    return [...npcs, ...objects];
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
    for (const object of data.objects ?? []) {
      if (!objectTypes[object.type]) {
        throw new Error(`[${mapId}] 알 수 없는 오브젝트 type: ${object.type}`);
      }
      if (object.to && !this.maps[object.to]) {
        throw new Error(`[${mapId}] 오브젝트 ${object.id}가 없는 맵을 가리킵니다: ${object.to}`);
      }
    }
    for (const exit of data.exits ?? []) {
      if (!this.maps[exit.to]) {
        throw new Error(`[${mapId}] 출입구가 없는 맵을 가리킵니다: ${exit.to}`);
      }
    }
  }
}
=======
// 맵 데이터를 읽어 게임에서 쓸 수 있는 객체(타일맵, NPC, 오브젝트 등)로 만들어 줌
import { TileMap } from './map.js';
import { NPC } from './npc.js';
import { objectTypes } from './objects/objectTypes.js';
import { tileTypes } from '../data/tiles.js';
import { mapThemes } from '../data/mapThemes.js';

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
      map: new TileMap(data, mapThemes[mapId]), // 충돌은 타일 종류에서 자동 생성
      interactables: this.createInteractables(data),
      exits: data.exits ?? [],
      playerStart: data.playerStart,
    };
  }

  // 맵 데이터의 npcs와 objects로 상호작용 가능한 오브젝트를 모두 생성
  createInteractables(data) {
    const npcs = (data.npcs ?? []).map(
      (placement) =>
        new NPC({ ...this.characters[placement.id], ...placement }, data.tileSize)
    );
    const objects = (data.objects ?? []).map(
      (object) => new objectTypes[object.type](object, data.tileSize)
    );
    return [...npcs, ...objects];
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
    for (const object of data.objects ?? []) {
      if (!objectTypes[object.type]) {
        throw new Error(`[${mapId}] 알 수 없는 오브젝트 type: ${object.type}`);
      }
      if (object.to && !this.maps[object.to]) {
        throw new Error(`[${mapId}] 오브젝트 ${object.id}가 없는 맵을 가리킵니다: ${object.to}`);
      }
    }
    for (const exit of data.exits ?? []) {
      if (!this.maps[exit.to]) {
        throw new Error(`[${mapId}] 출입구가 없는 맵을 가리킵니다: ${exit.to}`);
      }
    }
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
