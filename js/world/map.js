// 타일맵: 타일 정보를 관리하고 그림
const TILE_FLOOR = 0;
const TILE_WALL = 1;

// 지나갈 수 없는 타일 종류 (가구 등이 생기면 여기에 추가)
const SOLID_TILES = new Set([TILE_WALL]);

export class TileMap {
  constructor(mapData) {
    this.tileSize = mapData.tileSize;
    this.columns = mapData.columns;
    this.rows = mapData.rows;
    this.width = this.columns * this.tileSize; // 픽셀 단위
    this.height = this.rows * this.tileSize;
    this.tiles = this.createTiles(mapData.walls);
  }

  // 벽 목록을 2차원 타일 배열로 변환
  createTiles(walls) {
    const tiles = Array.from({ length: this.rows }, () =>
      new Array(this.columns).fill(TILE_FLOOR)
    );

    for (const wall of walls) {
      for (let row = wall.y; row < wall.y + wall.height; row++) {
        for (let col = wall.x; col < wall.x + wall.width; col++) {
          tiles[row][col] = TILE_WALL;
        }
      }
    }

    return tiles;
  }

  // 맵 밖도 막힌 곳으로 취급
  isSolid(col, row) {
    if (col < 0 || row < 0 || col >= this.columns || row >= this.rows) {
      return true;
    }
    return SOLID_TILES.has(this.tiles[row][col]);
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
        if (this.tiles[row][col] === TILE_WALL) {
          ctx.fillStyle = '#c98b5b';
        } else {
          ctx.fillStyle = (row + col) % 2 === 0 ? '#3d4166' : '#2d3047';
        }
        ctx.fillRect(col * size, row * size, size, size);
      }
    }
  }
}