// 3학년 6반 교실 (# 는 책상)
export const classroom3 = {
  name: '3학년 6반 교실',
  tileSize: 32,
  columns: 20,
  rows: 15,
  tiles: [
    '....................',
    '....................',
    '....................',
    '....................',
    '....###..###..###...',
    '....###..###..###...',
    '....................',
    '....................',
    '....................',
    '....###..###..###...',
    '....###..###..###...',
    '....................',
    '....................',
    '....................',
    '....................',
  ],
  playerStart: { col: 10, row: 7 },
  npcs: [
    // 담임 구익쌤: 교실 밖(왼쪽)에서 기다리다가 시험 시간이 되면 들어옴
    { id: 'teacher_kim', col: -3, row: 6, wander: false },
    // 같은 반 친구들: 말을 걸면 시험 힌트를 알려 줌 (scenario/chapter4/certificateExam.js)
    { id: 'friend_boseong', col: 4, row: 2, dialogueId: 'exam_hint_boseong' },
    { id: 'friend_minseo', col: 15, row: 2, dialogueId: 'exam_hint_minseo' },
    { id: 'friend_chanhwan', col: 13, row: 7, dialogueId: 'exam_hint_chanhwan' },
    { id: 'friend_gwangbin', col: 17, row: 5, dialogueId: 'exam_hint_gwangbin', wander: false }, // 자리에서 졸고 있음
    { id: 'friend_minji', col: 3, row: 12, dialogueId: 'exam_hint_minji' },
    { id: 'friend_seongju', col: 8, row: 12, dialogueId: 'exam_hint_seongju' },
    { id: 'friend_taehun', col: 14, row: 12, dialogueId: 'exam_hint_taehun' },
  ],
  exits: [],
};