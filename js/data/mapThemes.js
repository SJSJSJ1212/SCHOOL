// 맵별 분위기: 맵 id -> 바닥, '#' 타일의 모습, 맵 위쪽 벽 (그리는 방법은 world/tilePainter.js)
//   floor: '.' 바닥   wood 나무 마루 / tile 조리실 타일 / hall 복도 / gym 강당 마루 / yard 운동장 잔디 / promenade 산책로
//   block: '#' 타일   desks 책상과 의자 / table 큰 책상 / counter 조리대 / lockers 사물함 / pillar 기둥 / hedge 화단 / wall 벽
//   wall: 맵 위쪽에 덧그리는 벽 (움직일 수 있는 범위는 바뀌지 않음)
//         classroom 칠판과 창문 / kitchen 조리실 / window 창문 / stage 무대 커튼 / building 학교 건물 / sky 하늘
const classroom = { floor: 'wood', block: 'desks', wall: 'classroom' };
const kitchen = { floor: 'tile', block: 'counter', wall: 'kitchen' };
const interview = { floor: 'wood', block: 'table', wall: 'window' };
const yard = { floor: 'yard', block: 'hedge', wall: 'building' };

export const defaultTheme = { floor: 'wood', block: 'table', wall: 'window' };

export const mapThemes = {
  classroom,
  classroom_after_festival: classroom,
  classroom_3: classroom,
  club_hanryuae: kitchen,
  club_escoffier: kitchen,
  club_neulpum: kitchen,
  contest_hall: { floor: 'tile', block: 'counter', wall: 'stage' },
  interview_room_hanryuae: interview,
  interview_room_escoffier: interview,
  interview_room_neulpum: interview,
  auditorium: { floor: 'gym', block: 'pillar', wall: 'stage' },
  graduation_hall: { floor: 'gym', block: 'wall', wall: 'stage' },
  mapA: yard,
  mapA_festival: yard,
  mapA_festival_day: yard,
  mapB: { floor: 'hall', block: 'lockers', wall: 'window' },
  songdo_beach: { floor: 'promenade', block: 'wall', wall: 'sky' },
};
