// 타일 종류 정의: 맵 데이터의 글자 하나가 어떤 타일인지 설명
// solid: true면 지나갈 수 없음(충돌), colors: 그릴 색 (여러 개면 체크무늬)
// 새 타일(책상, 문 등)은 여기에 글자를 하나 추가
export const tileTypes = {
  '.': { name: '바닥', solid: false, colors: ['#3d4166', '#2d3047'] },
  '#': { name: '벽', solid: true, colors: ['#c98b5b'] },
  '=': { name: '무대', solid: false, colors: ['#7a5c3e', '#6e5238'] },
  // 축제 맵용 타일
  'C': { name: '부스 천막', solid: true, colors: ['#dc2626', '#f8fafc'] },
  'T': { name: '테이블', solid: true, colors: ['#b45309', '#92400e'] },
  'S': { name: '조리대', solid: true, colors: ['#9ca3af', '#6b7280'] },
  'F': { name: '장식(깃발)', solid: false, colors: ['#3d4166', '#fde68a'] },
  'P': { name: '광장 바닥', solid: false, colors: ['#4a4f7a', '#3d4166'] },
};