// 교실 데이터 (# 는 책상)
// 입학 첫날(1학년 6반)의 시작 장소이자, 중간고사 이벤트가 진행되는 같은 교실
export const classroom = {
  name: '교실',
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
  playerStart: { col: 2, row: 7 },
  npcs: [
    // 담임 구익쌤: 교실 앞쪽. 중간고사 퀘스트 중에는 시험 이야기를 함
    {
      id: 'teacher_kim', col: 10, row: 2,
      dialogueRules: [
        { when: { quest: { id: 'midterm', state: 'active' } }, dialogueId: 'kim_midterm_reminder' },
        { dialogueId: 'kim_classroom_chat' }, // when이 없으면 항상 맞음 = 기본 대화
      ],
    },
    // 친구들: 입학 첫날(meet_classmates 진행 중)에는 자기소개, 중간고사 퀘스트 중에는 공부 제안, 그 외에는 평소 대화
    {
      id: 'friend_taehun', col: 5, row: 7, dialogueId: 'taehun_classroom_chat',
      dialogueRules: [
        { when: { quest: { id: 'meet_classmates', state: 'active' } }, dialogueId: 'intro_taehun' },
        { when: { quest: { id: 'midterm', state: 'active' } }, dialogueId: 'taehun_study_offer' },
      ],
    },
    {
      id: 'friend_chanhwan', col: 9, row: 7, dialogueId: 'chanhwan_classroom_chat',
      dialogueRules: [
        { when: { quest: { id: 'meet_classmates', state: 'active' } }, dialogueId: 'intro_chanhwan' },
        { when: { quest: { id: 'midterm', state: 'active' } }, dialogueId: 'chanhwan_study_offer' },
      ],
    },
    {
      id: 'friend_boseong', col: 13, row: 7, dialogueId: 'boseong_classroom_chat',
      dialogueRules: [
        { when: { quest: { id: 'meet_classmates', state: 'active' } }, dialogueId: 'intro_boseong' },
        { when: { quest: { id: 'midterm', state: 'active' } }, dialogueId: 'boseong_study_offer' },
      ],
    },
    {
      id: 'friend_seongju', col: 17, row: 7, dialogueId: 'seongju_classroom_chat',
      dialogueRules: [
        { when: { quest: { id: 'meet_classmates', state: 'active' } }, dialogueId: 'intro_seongju' },
        { when: { quest: { id: 'midterm', state: 'active' } }, dialogueId: 'seongju_study_offer' },
      ],
    },
    // 민채: 교실 왼쪽 아래 구석을 돌아다님 (위쪽은 이름표에 가려지므로)
    { id: 'friend_minchae', col: 2, row: 11, wander: { range: 1, interval: 1.8 } },
  ],
  exits: [
    // 맵 B로 가는 출구: 중간고사가 진행 중일 때(시험 이벤트)만 막음 (시작 전 / 완료 후에는 열림)
    { x: 0, y: 6, width: 1, height: 3, to: 'mapB', spawn: { col: 27, row: 9 }, when: { quest: { id: 'midterm', state: 'locked' } } },
    { x: 0, y: 6, width: 1, height: 3, to: 'mapB', spawn: { col: 27, row: 9 }, when: { quest: { id: 'midterm', state: 'completed' } } },
  ],
};