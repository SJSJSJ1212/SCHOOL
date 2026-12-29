// 에스코피에 동아리실 데이터 (# 는 조리대)
export const clubEscoffier = {
  name: '에스코피에 동아리실',
  tileSize: 32,
  columns: 20,
  rows: 15,
  tiles: [
    '....................',
    '...######..######...',
    '...######..######...',
    '....................',
    '....................',
    '....................',
    '....................',
    '....................',
    '....................',
    '........####........',
    '........####........',
    '....................',
    '....................',
    '....................',
    '....................',
  ],
  playerStart: { col: 3, row: 7 },
  npcs: [
    // 동아리장: 소개 후 가입 의사를 묻는 대화 (플레이어 상태에 따라 대화가 바뀜, 위에서부터 먼저 맞는 것)
    {
      id: 'club_escoffier_leader', col: 9, row: 4, dialogueId: 'escoffier_room_talk',
      dialogueRules: [
        { when: { club: 'escoffier' }, dialogueId: 'escoffier_leader_member' },
        { when: { hasClub: true }, dialogueId: 'escoffier_leader_closed' },
        { when: { rejectedBy: 'escoffier' }, dialogueId: 'escoffier_leader_closed' },
      ],
    },
    // 메인 캐릭터: 임시 대사(TODO), 실제 대사는 dialogues.js에서 작성
    { id: 'friend_boseong', col: 15, row: 8, dialogueId: 'boseong_club_intro' },
  ],
  exits: [
    // 왼쪽 출입구: 강당으로 돌아감
    { x: 0, y: 6, width: 1, height: 3, to: 'auditorium', spawn: { col: 3, row: 9 } },
  ],
};