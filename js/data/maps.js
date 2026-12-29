// 맵 데이터 (단위: 타일 칸)
export const testMap = {
  tileSize: 32,
  columns: 40,
  rows: 30,
  // x, y: 왼쪽 위 칸 / width, height: 칸 수
  walls: [
    { x: 14, y: 11, width: 12, height: 2 },
    { x: 12, y: 16, width: 2, height: 6 },
    { x: 24, y: 15, width: 2, height: 7 },
    { x: 17, y: 20, width: 4, height: 2 },
    { x: 6, y: 5, width: 2, height: 8 },
    { x: 30, y: 20, width: 6, height: 2 },
  ],
};