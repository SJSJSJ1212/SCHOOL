<<<<<<< HEAD
// 타일 종류 정의: 맵 데이터의 글자 하나가 어떤 타일인지 설명
// solid: true면 지나갈 수 없음(충돌). 그림은 world/tilePainter.js, 맵별 분위기는 data/mapThemes.js
// 새 타일은 여기에 글자를 추가하고 tilePainter.js의 special에 그리는 방법을 추가
export const tileTypes = {
  '.': { name: '바닥', solid: false },
  '#': { name: '벽', solid: true },
  '=': { name: '무대', solid: false },
  // 축제 맵용 타일
  'C': { name: '부스 천막', solid: true },
  'T': { name: '테이블', solid: true },
  'S': { name: '조리대', solid: true },
  'F': { name: '장식(깃발)', solid: false },
  'P': { name: '광장 바닥', solid: false },
  // 송도 바닷가용 타일
  '~': { name: '바다', solid: true },
  'B': { name: '방파제', solid: true },
  'R': { name: '난간', solid: true },
  'H': { name: '벤치', solid: true },
  'L': { name: '가로등', solid: true },
};
=======
// 타일 종류 정의: 맵 데이터의 글자 하나가 어떤 타일인지 설명
// solid: true면 지나갈 수 없음(충돌). 그림은 world/tilePainter.js, 맵별 분위기는 data/mapThemes.js
// 새 타일은 여기에 글자를 추가하고 tilePainter.js의 special에 그리는 방법을 추가
export const tileTypes = {
  '.': { name: '바닥', solid: false },
  '#': { name: '벽', solid: true },
  '=': { name: '무대', solid: false },
  // 축제 맵용 타일
  'C': { name: '부스 천막', solid: true },
  'T': { name: '테이블', solid: true },
  'S': { name: '조리대', solid: true },
  'F': { name: '장식(깃발)', solid: false },
  'P': { name: '광장 바닥', solid: false },
  // 송도 바닷가용 타일
  '~': { name: '바다', solid: true },
  'B': { name: '방파제', solid: true },
  'R': { name: '난간', solid: true },
  'H': { name: '벤치', solid: true },
  'L': { name: '가로등', solid: true },
};
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
