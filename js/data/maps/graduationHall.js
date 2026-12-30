// 졸업식장 (챕터 4): 위쪽 연단(=), 좌석 3줄 x 10칸 = 30석
// 맨 뒷줄(row 12)이 3학년 6반 자리, 나머지 좌석은 엑스트라 학생이 앉아 있음
// 왼쪽 끝(col 1)은 통로: 졸업장을 받으러 갈 때 이 길로 걸어감
const COLUMNS = 24;
const ROWS = 18;
const SEAT_COLS = [3, 5, 7, 9, 11, 13, 15, 17, 19, 21];
const BACK_ROW = 12;

// 3학년 6반 자리 (NPC id -> 열). 주인공은 가운데(col 11)
export const classSeats = {
  friend_gwangbin: 3,
  friend_minseo: 5,
  friend_boseong: 7,
  friend_seongju: 9,
  friend_juyong: 13,
  friend_chanhwan: 15,
  friend_taehun: 17,
  friend_minji: 19,
};
export const PLAYER_SEAT_COL = 11;
export const SEAT_ROW = BACK_ROW;

// 엑스트라 학생: 앞 두 줄 20명 + 맨 뒷줄 끝 1명
const extras = [];
for (const row of [8, 10]) {
  for (const col of SEAT_COLS) extras.push({ id: 'student_seat', col, row });
}
extras.push({ id: 'student_seat', col: 21, row: BACK_ROW });

const stageRow = '.'.repeat(6) + '='.repeat(12) + '.'.repeat(6);

export const graduationHall = {
  name: '졸업식장',
  tileSize: 32,
  columns: COLUMNS,
  rows: ROWS,
  tiles: [
    '#'.repeat(COLUMNS),
    stageRow,
    stageRow,
    stageRow,
    stageRow,
    ...Array(ROWS - 5).fill('.'.repeat(COLUMNS)),
  ],
  playerStart: { col: PLAYER_SEAT_COL, row: BACK_ROW },
  npcs: [
    { id: 'teacher_kim', col: 12, row: 2, dialogueId: 'grad_kim_talk' },
    ...Object.entries(classSeats).map(([id, col]) => ({ id, col, row: BACK_ROW, dialogueId: `grad_talk_${id}` })),
    ...extras,
  ],
  exits: [],
};