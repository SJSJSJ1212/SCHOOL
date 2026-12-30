<<<<<<< HEAD
// 타일맵: 맵 데이터의 타일 글자를 타일 종류로 바꿔 보관하고 그림
import { tileTypes } from '../data/tiles.js';
import { defaultTheme } from '../data/mapThemes.js';
import { WALL_HEIGHT, paintMap } from './tilePainter.js';

export class TileMap {
  // theme: 바닥과 벽의 분위기 (data/mapThemes.js)
  constructor(mapData, theme = defaultTheme) {
    this.data = mapData;
    this.theme = theme;
    this.wallHeight = WALL_HEIGHT; // 카메라가 맵 위쪽 벽까지 보여 주는 데 사용
    this.tileSize = mapData.tileSize;
    this.columns = mapData.columns;
    this.rows = mapData.rows;
    this.width = this.columns * this.tileSize; // 픽셀 단위
    this.height = this.rows * this.tileSize;

    // 글자 -> 타일 종류 (충돌 정보 solid도 여기서 결정됨)
    this.grid = mapData.tiles.map((line) => [...line].map((char) => tileTypes[char]));
  }

  // 맵 밖도 막힌 곳으로 취급
  isSolid(col, row) {
    if (col < 0 || row < 0 || col >= this.columns || row >= this.rows) {
      return true;
    }
    return this.grid[row][col].solid;
  }

  render(ctx, camera) {
    this.image ??= paintMap(this.data, this.theme); // 처음 보일 때 한 번만 그려 둠

    // 화면에 보이는 부분만 그림. 그림의 맨 위는 벽이라 맵 좌표로는 -WALL_HEIGHT부터 시작
    const x = Math.round(camera.x);
    const y = Math.round(camera.y);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      this.image,
      x, y + WALL_HEIGHT, camera.width, camera.height,
      x, y, camera.width, camera.height,
    );
  }
}
=======
// 타일맵: 맵 데이터의 타일 글자를 타일 종류로 바꿔 보관하고 그림
import { tileTypes } from '../data/tiles.js';
import { defaultTheme } from '../data/mapThemes.js';
import { WALL_HEIGHT, paintMap } from './tilePainter.js';

export class TileMap {
  // theme: 바닥과 벽의 분위기 (data/mapThemes.js)
  constructor(mapData, theme = defaultTheme) {
    this.data = mapData;
    this.theme = theme;
    this.wallHeight = WALL_HEIGHT; // 카메라가 맵 위쪽 벽까지 보여 주는 데 사용
    this.tileSize = mapData.tileSize;
    this.columns = mapData.columns;
    this.rows = mapData.rows;
    this.width = this.columns * this.tileSize; // 픽셀 단위
    this.height = this.rows * this.tileSize;

    // 글자 -> 타일 종류 (충돌 정보 solid도 여기서 결정됨)
    this.grid = mapData.tiles.map((line) => [...line].map((char) => tileTypes[char]));
  }

  // 맵 밖도 막힌 곳으로 취급
  isSolid(col, row) {
    if (col < 0 || row < 0 || col >= this.columns || row >= this.rows) {
      return true;
    }
    return this.grid[row][col].solid;
  }

  render(ctx, camera) {
    this.image ??= paintMap(this.data, this.theme); // 처음 보일 때 한 번만 그려 둠

    // 화면에 보이는 부분만 그림. 그림의 맨 위는 벽이라 맵 좌표로는 -WALL_HEIGHT부터 시작
    const x = Math.round(camera.x);
    const y = Math.round(camera.y);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      this.image,
      x, y + WALL_HEIGHT, camera.width, camera.height,
      x, y, camera.width, camera.height,
    );
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
