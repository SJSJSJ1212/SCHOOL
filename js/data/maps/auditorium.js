// 강당 데이터 (= 는 무대, # 는 기둥)
export const auditorium = {
  name: '강당',
  tileSize: 32,
  columns: 30,
  rows: 20,
  tiles: [
    '..............................',
    '........==============........',
    '........==============........',
    '........==============........',
    '........==============........',
    '........==============........',
    '........==============........',
    '..............................',
    '....#....................#....',
    '....#....................#....',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
  ],
  // 플레이어는 객석 가운데
  playerStart: { col: 14, row: 13 },
  npcs: [
    // 무대 뒤쪽에 서 있는 세 동아리장 (컷신에서 앞으로 나왔다가 돌아감)
    { id: 'club_hanryuae_leader', col: 11, row: 2 },
    { id: 'club_escoffier_leader', col: 15, row: 2 },
    { id: 'club_neulpum_leader', col: 19, row: 2 },
    { id: 'teacher_kim', col: 6, row: 5 },
    // 객석: 플레이어(14, 13)가 가운데, 친구들이 양옆에 나란히 앉아 있음
    {
      id: 'friend_taehun', col: 12, row: 13,
      // 탈락 루트에서 도중에 게임을 껐을 때 이어 가는 대화
      dialogueRules: [
        { when: { route: 'rejected', quest: { id: 'midterm', state: 'locked' } }, dialogueId: 'rejected_taehun_talk' },
        { when: { route: 'rejected', quest: { id: 'midterm', state: 'completed' }, record: { key: 'class_event_argue', exists: false } }, dialogueId: 'festival_return_rejected' },
      ],
    },
    { id: 'friend_chanhwan', col: 13, row: 13 },
    { id: 'friend_boseong', col: 15, row: 13 },
    { id: 'friend_seongju', col: 16, row: 13 },
  ],
  // 동아리실 입구 (E로 입장). 문은 왼쪽 벽에 있음
  objects: [
    { type: 'door', id: 'door_hanryuae', label: '한류애', prompt: '입장', col: 1, row: 4, to: 'club_hanryuae' },
    { type: 'door', id: 'door_escoffier', label: '에스코피에', prompt: '입장', col: 1, row: 9, to: 'club_escoffier' },
    { type: 'door', id: 'door_neulpum', label: '늘픔', prompt: '입장', col: 1, row: 14, to: 'club_neulpum' },
  ],
  exits: [
    // 아래쪽 문으로 나가면 맵 B: 동아리에 지원(합격/불합격)하기 전에는 막혀 있음 (설명회와 면접 순서를 건너뛰지 않게)
    { x: 13, y: 19, width: 4, height: 1, to: 'mapB', spawn: { col: 4, row: 9 }, when: { applied: true } },
  ],
};