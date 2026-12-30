// 맵 A 축제 당일 버전 (챕터 2): 축제 준비 맵(mapAFestival.js)의 지형을 그대로 쓰고 NPC 대사만 바꿈
// 부스의 주인(찬환/보성/성주)에게 말을 걸면 음식을 시식함 (대사: scenario/chapter2/festivalDay.js)
import { mapAFestival } from './mapAFestival.js';

// 부스 주인: 시식 전에는 시식 대사, 시식 후에는 짧은 대사 (시식 기록 tasted_동아리)
const boothRules = (key, club) => [
  { when: { record: { key: `tasted_${club}`, value: true } }, dialogueId: `festival_day_${key}_done` },
  { dialogueId: `festival_day_${key}_taste` },
];
const BOOTH_RULES = {
  friend_chanhwan: boothRules('chanhwan', 'hanryuae'),
  friend_boseong: boothRules('boseong', 'escoffier'),
  friend_seongju: boothRules('seongju', 'neulpum'),
  // 태훈: 떡꼬치 노점을 함께 준비했으면 노점 이야기를 함 (탈락 루트)
  friend_taehun: [{ when: { record: { key: 'prepared_taehun', value: true } }, dialogueId: 'festival_day_taehun_stall' }],
};

// 그 밖의 인물의 축제 당일 대사
const DAY_DIALOGUES = {
  friend_taehun: 'festival_day_taehun',
  student_a: 'festival_day_student_a',
  student_b: 'festival_day_student_b',
  student_c: 'festival_day_student_c',
  student_d: 'festival_day_student_d',
};

export const mapAFestivalDay = {
  ...mapAFestival,
  name: '맵 A (축제 당일)',
  npcs: [
    ...mapAFestival.npcs.map((npc) => ({
      ...npc,
      dialogueRules: BOOTH_RULES[npc.id] ?? [],
      dialogueId: DAY_DIALOGUES[npc.id] ?? npc.dialogueId,
    })),
    // 구익쌤은 축제 준비 때는 없고 당일에만 나옴
    { id: 'teacher_kim', col: 20, row: 13, dialogueId: 'festival_day_kim' },
    // 민채: 늘픔 부스 오른쪽에 서 있음
    { id: 'friend_minchae', col: 37, row: 5, dialogueId: 'festival_day_minchae', wander: false },
  ],
};