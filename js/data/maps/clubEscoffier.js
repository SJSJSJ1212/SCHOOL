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
        { when: { applied: true }, dialogueId: 'escoffier_leader_closed' }, // 지원은 한 번만 가능
      ],
    },
    // 메인 캐릭터 보성
    {
      id: 'friend_boseong', col: 15, row: 8, dialogueId: 'boseong_club_intro',
      // 축제 선택을 아직 안 했다면 다시 물어봄 (선택 전에 새로고침했을 때)
      dialogueRules: [
        {
          when: { club: 'escoffier', quest: { id: 'midterm', state: 'completed' }, record: { key: 'helped_boseong', exists: false } },
          dialogueId: 'festival_intro_escoffier',
        },
      ],
    },
  ],
  exits: [
    // 중간고사 이후(챕터 2)에는 축제 준비 중인 맵 A로 나감 (부스 앞)
    { x: 0, y: 6, width: 1, height: 3, to: 'mapA_festival', spawn: { col: 20, row: 6 }, when: { quest: { id: 'midterm', state: 'completed' } } },
    // 그 전에는 왼쪽 출입구로 강당으로 돌아감
    { x: 0, y: 6, width: 1, height: 3, to: 'auditorium', spawn: { col: 3, row: 9 } },
  ],
};