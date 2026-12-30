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
    // 담임 구익쌤: 교실 앞
    { id: 'teacher_kim', col: 10, row: 2, dialogueId: 'exam_kim_talk' },
    // 1학년부터 함께한 같은 반 친구들
    { id: 'friend_boseong', col: 7, row: 7, dialogueId: 'exam_boseong_talk' },
    { id: 'friend_chanhwan', col: 13, row: 7, dialogueId: 'exam_chanhwan_talk' },
    { id: 'friend_seongju', col: 7, row: 12, dialogueId: 'exam_seongju_talk' },
    { id: 'friend_taehun', col: 13, row: 12, dialogueId: 'exam_taehun_talk' },
  ],
  exits: [],
};