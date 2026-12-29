// 맵 데이터 (단위: 타일 칸). 새 장소는 maps에 항목을 추가
// exits의 spawn은 도착 맵의 위치이며, 출입구와 겹치지 않게 지정
export const startPoint = { mapId: 'mapA', spawn: { col: 19.5, row: 14.5 } };

export const maps = {
  mapA: {
    name: '맵 A',
    tileSize: 32,
    columns: 40,
    rows: 30,
    walls: [
      { x: 14, y: 11, width: 12, height: 2 },
      { x: 12, y: 16, width: 2, height: 6 },
      { x: 24, y: 15, width: 2, height: 7 },
      { x: 17, y: 20, width: 4, height: 2 },
      { x: 6, y: 5, width: 2, height: 8 },
      { x: 30, y: 20, width: 6, height: 2 },
    ],
    exits: [
      { x: 39, y: 13, width: 1, height: 3, to: 'mapB', spawn: { col: 2, row: 9 } },
    ],
  },
  mapB: {
    name: '맵 B',
    tileSize: 32,
    columns: 30,
    rows: 20,
    walls: [
      { x: 8, y: 3, width: 2, height: 5 },
      { x: 12, y: 13, width: 8, height: 2 },
      { x: 22, y: 6, width: 2, height: 8 },
    ],
    exits: [
      { x: 0, y: 8, width: 1, height: 3, to: 'mapA', spawn: { col: 37, row: 14 } },
    ],
  },
};