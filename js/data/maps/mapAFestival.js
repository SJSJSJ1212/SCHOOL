// 맵 A 축제 버전 (챕터 2): 축제 준비가 한창인 학교
// 기존 맵 A(mapA.js)는 시작 컷신에서 쓰이므로 그대로 두고, 같은 크기로 따로 만든 맵
// 타일: C 부스 천막, T 테이블, S 조리대, F 깃발 장식, P 광장 바닥 (뜻은 data/tiles.js)
// 동아리실에서 나오면 이 맵으로 오고, 다시 동아리실로 돌아가는 출입구는 없음 (축제 당일 맵은 mapAFestivalDay.js)
export const mapAFestival = {
  name: '맵 A (축제 준비)',
  tileSize: 32,
  columns: 40,
  rows: 30,
  tiles: [
    'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
    '........................................',
    '........................................',
    '....CCCCCCCC....CCCCCCCC....CCCCCCCC....',
    '.....TT..TT......TT..TT......TT..TT.....',
    '........................................',
    '........................................',
    '..FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF..',
    '........................................',
    '........................................',
    '......TTTT............TTTT..............',
    '........................................',
    '........................................',
    '........................................',
    '........................................',
    '........................................',
    '......SSSSSS................TTTTTT......',
    '......SSSSSS................TTTTTT......',
    '........................................',
    '........................................',
    '..............PPPPPPPPPPPP..............',
    '..............PPPPPPPPPPPP..............',
    '..............PPPPPPPPPPPP..............',
    '..............PPPPPPPPPPPP..............',
    '..............PPPPPPPPPPPP..............',
    '........................................',
    '........................................',
    '........................................',
    '........................................',
    'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
  ],
  playerStart: { col: 20, row: 8 },
  npcs: [
    // ===== 부스의 메인 캐릭터 (가입한 동아리의 캐릭터는 퀘스트 상태에 따라 대화가 바뀜, 위에서부터 먼저 맞는 것) =====
    // wander: false -> 부스 자리를 지킴
    {
      id: 'friend_chanhwan', col: 7, row: 4, wander: false,
      dialogueRules: [
        { when: { club: 'hanryuae', quest: { id: 'festival_hanryuae', state: 'completed' } }, dialogueId: 'festival_chanhwan_done' },
        { when: { club: 'hanryuae', quest: { id: 'festival_hanryuae', state: 'active' } }, dialogueId: 'festival_prep_offer_hanryuae' },
        { when: { club: 'hanryuae', record: { key: 'helped_chanhwan', value: false } }, dialogueId: 'festival_chanhwan_alone' },
        { dialogueId: 'festival_chanhwan_booth' },
      ],
    },
    {
      id: 'friend_boseong', col: 19, row: 4, wander: false,
      dialogueRules: [
        { when: { club: 'escoffier', quest: { id: 'festival_escoffier', state: 'completed' } }, dialogueId: 'festival_boseong_done' },
        { when: { club: 'escoffier', quest: { id: 'festival_escoffier', state: 'active' } }, dialogueId: 'festival_prep_offer_escoffier' },
        { when: { club: 'escoffier', record: { key: 'helped_boseong', value: false } }, dialogueId: 'festival_boseong_alone' },
        { dialogueId: 'festival_boseong_booth' },
      ],
    },
    {
      id: 'friend_seongju', col: 31, row: 4, wander: false,
      dialogueRules: [
        { when: { club: 'neulpum', quest: { id: 'festival_neulpum', state: 'completed' } }, dialogueId: 'festival_seongju_done' },
        { when: { club: 'neulpum', quest: { id: 'festival_neulpum', state: 'active' } }, dialogueId: 'festival_prep_offer_neulpum' },
        { when: { club: 'neulpum', record: { key: 'helped_seongju', value: false } }, dialogueId: 'festival_seongju_alone' },
        { dialogueId: 'festival_seongju_booth' },
      ],
    },
    // ===== 그 밖의 인물 (구익쌤은 축제 당일에만 등장) =====
    // 태훈: 부스들을 구경하며 한 칸씩 돌아다님
    // 탈락 루트에서는 떡꼬치 노점을 함께 준비함 (scenario/chapter2/festivalRejected.js)
    {
      id: 'friend_taehun', col: 14, row: 12, dialogueId: 'festival_taehun_walk', wander: { range: 3, interval: 1.5 },
      dialogueRules: [
        { when: { route: 'rejected', quest: { id: 'festival_rejected', state: 'completed' } }, dialogueId: 'festival_taehun_done' },
        { when: { route: 'rejected', quest: { id: 'festival_rejected', state: 'active' } }, dialogueId: 'festival_prep_offer_rejected' },
        { when: { route: 'rejected', record: { key: 'helped_taehun', exists: false } }, dialogueId: 'festival_intro_rejected' },
      ],
    },
    { id: 'student_a', col: 7, row: 9 },
    { id: 'student_b', col: 24, row: 9 },
    { id: 'student_c', col: 9, row: 15 },
    { id: 'student_d', col: 30, row: 15 },
  ],
  // 출입구 없음: 동아리실로 돌아가는 문은 없앴음 (축제 준비가 이미 시작되었으므로)
  exits: [],
};