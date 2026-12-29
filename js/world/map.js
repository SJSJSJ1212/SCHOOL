// 타일맵: 맵 데이터의 타일 글자를 타일 종류로 바꿔 보관하고 그림
import { tileTypes } from '../data/tiles.js';

export class TileMap {
  constructor(mapData) {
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
    const size = this.tileSize;

    // 화면에 보이는 타일만 그림
    const startCol = Math.floor(camera.x / size);
    const startRow = Math.floor(camera.y / size);
    const endCol = Math.min(this.columns - 1, Math.floor((camera.x + camera.width) / size));
    const endRow = Math.min(this.rows - 1, Math.floor((camera.y + camera.height) / size));

    for (let row = startRow; row <= endRow; row++) {
      for (let col = startCol; col <= endCol; col++) {
        const { colors } = this.grid[row][col];
        ctx.fillStyle = colors[(row + col) % colors.length];
        ctx.fillRect(col * size, row * size, size, size);
      }
    }
  }
}