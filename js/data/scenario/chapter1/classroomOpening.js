// 챕터 1 - 입학 첫날: 교실에서 시작 -> 독백 -> 친구들과 대화(퀘스트) -> 구익쌤 안내 -> 강당 이동 -> 동아리 설명회
// 흐름: 새 게임 시작 시 intro_classroom 컷신 재생 (Game에서 호출)
//       친구와 대화가 끝나면 dialogueLinks.js 설정으로 meet_* 컷신 재생 -> 네 명 모두 만났으면 kim_announcement
//       강당 이동 후에는 기존 동아리 설명회 컷신(club_intro, opening.js)이 이어짐
// 기록: met_taehun / met_chanhwan / met_boseong / met_seongju = true (새 게임 시작 때 false로 초기화)
import { showChapterTransition } from '../../cutsceneParts.js';

const say = (speaker, ...texts) => texts.map((text) => ({ speaker, text }));

// 교실에서 만나는 친구들 (key: 기록/컷신 이름에 사용, 순서는 대화 완료 확인 순서)
const FRIENDS = [
  { key: 'chanhwan', id: 'friend_chanhwan' },
  { key: 'boseong', id: 'friend_boseong' },
  { key: 'seongju', id: 'friend_seongju' },
  { key: 'taehun', id: 'friend_taehun' },
];

export const dialogues = {
  opening_monologue: say('{playerName}', '...', '오늘은 입학식 날.', '아직 아는 사람이 한 명도 없다.', '...', '누구랑 친해져야 하지?'),

  // 친구들의 자기소개 (퀘스트 meet_classmates 진행 중에 말을 걸면 나옴, classroom.js)
  intro_taehun: [
    ...say('태훈', '안녕! 난 태훈이여. 강대표라 불러. 앞으로 잘 부탁한다!'),
    ...say('태훈', '{playerName:vocative}, 같은 반이니까 금방 친해질 거다. 점심 같이 먹자!'),
  ],
  intro_chanhwan: [
    ...say('찬환', '난 찬환이라 한다. 사투리 쓴다고 놀리지 마래이.'),
    ...say('찬환', '{playerName:vocative}, 우리 친하게 지내자. 밥 먹을 때 불러라!'),
  ],
  intro_boseong: [
    ...say('보성', '난 보성이야. 얼굴은 완벽한데 키 정병이있어.'),
    ...say('보성', '{playerName:vocative}, 마치고 라파할래? 아~ 라면파티알지ㅋㅋ'),
  ],
  intro_seongju: [
    ...say('성주', '난 성주라고한다, 잘안부탁해ㅋ'),
    ...say('성주', '3년간 잘 지내던가 해보자.'),
  ],

  // 교실 구석의 민채 (퀘스트와 관계없는 대화)
  minchae_classroom_chat: say('민채', '병약해보인다고? 한대맞을래?'),

  // 모두 만난 뒤 구익쌤의 안내
  kim_announce: say('구익쌤', '얘들아!', '이제 동아리 설명회를 시작하겠다.', '모두 강당으로 이동하자.'),
};

// 교실 문 밖(맵 왼쪽 바깥)으로 걸어 나가는 연출용 위치
const OUT = { col: -3, row: 7 };
const WALK_SPEED = 220;

const npcWalk = (npcId, ...points) => points.map((to) => ({ type: 'moveNpc', npcId, to, speed: WALK_SPEED }));
const focusNpc = (npcId) => ({ type: 'cameraFocus', target: { npcId } });

// 구익쌤과 친구들, 플레이어가 차례로 교실 문으로 나감
const walkOutTogether = [
  focusNpc('teacher_kim'),
  ...npcWalk('teacher_kim', { col: 8, row: 3 }, { col: 8, row: 6 }, { col: 1, row: 6 }, { col: -3, row: 6 }),
  focusNpc('friend_taehun'),
  ...npcWalk('friend_taehun', OUT),
  focusNpc('friend_chanhwan'),
  ...npcWalk('friend_chanhwan', OUT),
  focusNpc('friend_boseong'),
  ...npcWalk('friend_boseong', OUT),
  focusNpc('friend_seongju'),
  ...npcWalk('friend_seongju', OUT),
  focusNpc('friend_minchae'),
  ...npcWalk('friend_minchae', { col: 1, row: 11 }, { col: 1, row: 7 }, OUT),
  { type: 'cameraFocus', target: 'player' },
  { type: 'movePlayer', to: { col: 7, row: 7 }, speed: WALK_SPEED, first: 'x' },
  { type: 'movePlayer', to: OUT, speed: WALK_SPEED },
];

// 친구와의 대화 완료 확인: 순서대로 확인하며 모두 만났으면 kim_announcement로 이어짐
const meetChecks = Object.fromEntries(
  FRIENDS.map(({ key }, index) => [
    `meet_check_${index + 1}`,
    [{
      type: 'branch',
      cases: [{
        when: { record: { key: `met_${key}`, value: true } },
        cutscene: index + 1 < FRIENDS.length ? `meet_check_${index + 2}` : 'kim_announcement',
      }],
    }],
  ])
);

// 친구 한 명과 대화가 끝났을 때: 만난 기록 -> 모두 만났는지 확인
const meetCutscenes = Object.fromEntries(
  FRIENDS.map(({ key }) => [
    `meet_${key}`,
    [
      { type: 'setRecord', key: `met_${key}`, value: true },
      { type: 'branch', cases: [{ cutscene: 'meet_check_1' }] },
    ],
  ])
);

export const cutscenes = {
  // 새 게임 시작: 입학 타이틀 -> 1학년 6반 교실 -> 독백 -> 퀘스트 시작
  intro_classroom: [
    ...showChapterTransition({
      title: '1학년 1학기',
      subtitle: '<입학>',
      chapter: 1,
      fadeOut: 0, // 바로 검은 화면에서 시작 (교실이 먼저 보이지 않게)
      blackHold: 0.5,
      whileBlack: [
        { type: 'sceneTransition', mapId: 'classroom', spawn: { col: 7, row: 9 } }, // 플레이어의 자리
        { type: 'moveNpc', npcId: 'teacher_kim', to: { col: -3, row: 6 }, instant: true }, // 구익쌤은 아직 교실 밖
        ...FRIENDS.map(({ key }) => ({ type: 'setRecord', key: `met_${key}`, value: false })),
      ],
    }),
    { type: 'dialogue', dialogueId: 'opening_monologue' },
    { type: 'questStart', questId: 'meet_classmates' },
  ],

  ...meetCutscenes,
  ...meetChecks,

  // 모두 만난 뒤: 퀘스트 완료 -> 구익쌤 등장 -> 안내 -> 함께 이동 -> 강당 -> 동아리 설명회
  kim_announcement: [
    { type: 'questComplete', questId: 'meet_classmates' },
    { type: 'wait', duration: 0.8 },
    focusNpc('teacher_kim'),
    ...npcWalk('teacher_kim', { col: 8, row: 6 }, { col: 8, row: 3 }, { col: 10, row: 3 }, { col: 10, row: 2 }),
    { type: 'dialogue', dialogueId: 'kim_announce' },
    ...walkOutTogether,
    { type: 'fadeOut', duration: 1.5 },
    { type: 'sceneTransition', mapId: 'auditorium', spawn: { col: 14, row: 13 } },
    { type: 'wait', duration: 0.5 },
    { type: 'fadeIn', duration: 1.5 },
    // 기존 동아리 설명회 (opening.js): 끝나면 choose_club 퀘스트가 시작됨
    { type: 'branch', cases: [{ cutscene: 'club_intro' }] },
  ],
};

export const quests = {
  meet_classmates: {
    title: '교실의 친구들과 대화하기',
    objective: '교실의 친구들(찬환, 보성, 성주, 태훈)과 대화하자.',
    type: 'main',
  },
};