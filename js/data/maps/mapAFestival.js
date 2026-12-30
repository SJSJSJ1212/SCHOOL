// 맵 A 축제 버전 (챕터 2): 축제 준비가 한창인 학교
// 기존 맵 A(mapA.js)는 시작 컷신에서 쓰이므로 그대로 두고, 같은 크기로 따로 만든 맵
// 타일: C 부스 천막, T 테이블, S 조리대, F 깃발 장식, P 광장 바닥 (뜻은 data/tiles.js)
// 한류애/에스코피에/늘픔 부스의 문(E)으로 각 동아리실에 들어갈 수 있고, 동아리실을 나오면 이 맵으로 돌아옴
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
    {
      id: 'friend_chanhwan', col: 7, row: 4,
      dialogueRules: [
        { when: { club: 'hanryuae', quest: { id: 'festival_hanryuae', state: 'completed' } }, dialogueId: 'festival_chanhwan_done' },
        { when: { club: 'hanryuae', quest: { id: 'festival_hanryuae', state: 'active' } }, dialogueId: 'festival_prep_offer_hanryuae' },
        { when: { club: 'hanryuae', record: { key: 'helped_chanhwan', value: false } }, dialogueId: 'festival_chanhwan_alone' },
        { dialogueId: 'festival_chanhwan_booth' },
      ],
    },
    {
      id: 'friend_boseong', col: 19, row: 4,
      dialogueRules: [
        { when: { club: 'escoffier', quest: { id: 'festival_escoffier', state: 'completed' } }, dialogueId: 'festival_boseong_done' },
        { when: { club: 'escoffier', quest: { id: 'festival_escoffier', state: 'active' } }, dialogueId: 'festival_prep_offer_escoffier' },
        { when: { club: 'escoffier', record: { key: 'helped_boseong', value: false } }, dialogueId: 'festival_boseong_alone' },
        { dialogueId: 'festival_boseong_booth' },
      ],
    },
    {
      id: 'friend_seongju', col: 31, row: 4,
      dialogueRules: [
        { when: { club: 'neulpum', quest: { id: 'festival_neulpum', state: 'completed' } }, dialogueId: 'festival_seongju_done' },
        { when: { club: 'neulpum', quest: { id: 'festival_neulpum', state: 'active' } }, dialogueId: 'festival_prep_offer_neulpum' },
        { when: { club: 'neulpum', record: { key: 'helped_seongju', value: false } }, dialogueId: 'festival_seongju_alone' },
        { dialogueId: 'festival_seongju_booth' },
      ],
    },
    // ===== 그 밖의 인물 =====
    // 태훈: 부스들을 구경하며 한 칸씩 돌아다님
    { id: 'friend_taehun', col: 14, row: 12, dialogueId: 'festival_taehun_walk', wander: { range: 3, interval: 1.5 } },
        // (임시) 축제 당일 이벤트가 생기기 전까지: 구익쌤에게 말을 걸어 챕터 3(요리대회) 시작
    {
      id: 'teacher_kim', col: 20, row: 13, dialogueId: 'festival_kim_walk',
      dialogueRules: [
        {
          when: { hasClub: true, quest: { id: 'midterm', state: 'completed' }, record: { key: 'chapter3_done', exists: false } },
          dialogueId: 'kim_contest_ready',
        },
      ],
    },
    { id: 'student_a', col: 7, row: 9 },
    { id: 'student_b', col: 24, row: 9 },
    { id: 'student_c', col: 9, row: 15 },
    { id: 'student_d', col: 30, row: 15 },
  ],
  // 부스의 문 (E로 입장): 각 동아리실로 이동. 동아리실의 출입구로 나오면 부스 앞으로 돌아옴
  objects: [
    { type: 'door', id: 'booth_door_hanryuae', label: '한류애', prompt: '입장', col: 8, row: 4, to: 'club_hanryuae' },
    { type: 'door', id: 'booth_door_escoffier', label: '에스코피에', prompt: '입장', col: 20, row: 4, to: 'club_escoffier' },
    { type: 'door', id: 'booth_door_neulpum', label: '늘픔', prompt: '입장', col: 32, row: 4, to: 'club_neulpum' },
  ],
  // 출입구 없음: 축제 준비 기간에는 맵 A와 동아리실 사이만 오감
  exits: [],
};