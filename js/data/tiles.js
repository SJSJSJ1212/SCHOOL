// 타일 종류 정의: 맵 데이터의 글자 하나가 어떤 타일인지 설명
// solid: true면 지나갈 수 없음(충돌), colors: 그릴 색 (여러 개면 체크무늬)
// 새 타일(책상, 문 등)은 여기에 글자를 하나 추가
export const tileTypes = {
  '.': { name: '바닥', solid: false, colors: ['#3d4166', '#2d3047'] },
  '#': { name: '벽', solid: true, colors: ['#c98b5b'] },
  '=': { name: '무대', solid: false, colors: ['#7a5c3e', '#6e5238'] },
};