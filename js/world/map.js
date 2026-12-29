// 타일맵: 맵 크기를 관리하고 바닥을 그림
export class TileMap {
  constructor(mapData) {
    this.tileSize = mapData.tileSize;
    this.columns = mapData.columns;
    this.rows = mapData.rows;
    this.width = this.columns * this.tileSize; // 픽셀 단위
    this.height = this.rows * this.tileSize;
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
        // 움직임이 잘 보이도록 체크무늬로 표시
        ctx.fillStyle = (row + col) % 2 === 0 ? '#3d4166' : '#2d3047';
        ctx.fillRect(col * size, row * size, size, size);
      }
    }
  }
}