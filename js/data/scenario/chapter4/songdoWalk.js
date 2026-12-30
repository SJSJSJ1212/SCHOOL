// 챕터 4 - 졸업 시즌 마지막 자유 이동 이벤트: 송도 바닷가 산책
// 흐름: (시험 후) 며칠 후 -> 송도 바닷가 -> 걸으며 구역을 지날 때마다 친구들의 추억 대화 -> 길 끝 -> 흰 화면 + <졸업식> -> 검은 화면 (졸업식으로)
// 구역 위치는 data/triggers.js, 따라오는 친구들은 data/followers.js
// 기록: songdo_walk_done = true, trigger_beach_* = true
// 졸업식 이벤트는 beach_end 컷신 끝에 이어 붙이면 됨 (검은 화면이 유지되어 있음)
import { graduationOpening } from './graduation.js';

export const dialogues = {
  // 도착했을 때: 어디로 가야 하는지 알려 줌
  beach_start: [
    { speaker: '보성', text: '우와, 바다다!' },
    { speaker: '태훈', text: '저기 오른쪽 끝까지 다 같이 걸어가 보자!' },
  ],

  beach_memory_1: [
    { speaker: '찬환', text: '입학식 때는 서로 어색했는데...' },
    { speaker: '찬환', text: '벌써 졸업이라니.' },
    { speaker: '찬환', text: '시간 진짜 빠르다.' },
  ],
  beach_memory_2: [
    { speaker: '보성', text: '축제 준비하느라 다 같이 고생했던 게 아직도 기억난다.' },
    { speaker: '보성', text: '그래도 정말 재밌었지.' },
  ],
  beach_memory_3: [
    { speaker: '성주', text: '요리대회 때 긴장 엄청 했잖아.' },
    { speaker: '성주', text: '지금 생각하면 웃기다.' },
  ],
  beach_memory_4: [
    { speaker: '태훈', text: '중간고사도 있었고...' },
    { speaker: '태훈', text: '자격증 시험도 있었고...' },
    { speaker: '태훈', text: '생각보다 많은 일이 있었네.' },
  ],
  beach_memory_5: [
    { speaker: '찬환', text: '우리 정말 많이 성장했다.' },
    { speaker: '보성', text: '이제 집에 갈까?' },
    { speaker: '성주', text: '다음에 또 오자.' },
    { speaker: '태훈', text: '그래, 다음에 또 같이 오자!' },
  ],

  // 따라오는 친구에게 말을 걸었을 때
  beach_chanhwan_talk: [{ speaker: '찬환', text: '바다 바람 좋다.' }],
  beach_boseong_talk: [{ speaker: '보성', text: '이 길, 오래 기억날 것 같아.' }],
  beach_seongju_talk: [{ speaker: '성주', text: '걷는 건 귀찮은데... 오늘은 괜찮네.' }],
  beach_taehun_talk: [{ speaker: '태훈', text: '앞으로도 계속 연락하자!' }],
};

// 시험이 끝난 뒤 이어지는 장면: 며칠 후 -> 송도 바닷가 (certificateExam.js 끝에서 이어 붙임)
export const songdoOpening = [
  { type: 'fadeOut', duration: 1.5 },
  { type: 'wait', duration: 0.5 },
  { type: 'showTitle', text: '며칠 후...', duration: 2 },
  { type: 'sceneTransition', mapId: 'songdo_beach' },
  { type: 'wait', duration: 1 },
  { type: 'fadeIn', duration: 2 },
  { type: 'dialogue', dialogueId: 'beach_start' },
  { type: 'questStart', questId: 'songdo_walk' },
];

// 추억 대화 컷신 (구역을 지나갈 때 자동 재생): 대화만 있어서 걷는 흐름이 짧게만 멈춤
const memory = (id) => [{ type: 'dialogue', dialogueId: id }];

export const cutscenes = {
  songdo_start: songdoOpening, // 이 장면만 따로 재생해 볼 때 사용

  beach_memory_1: memory('beach_memory_1'),
  beach_memory_2: memory('beach_memory_2'),
  beach_memory_3: memory('beach_memory_3'),
  beach_memory_4: memory('beach_memory_4'),
  beach_memory_5: memory('beach_memory_5'),

  // 길 끝: 흰 화면 -> <졸업식> -> 검은 화면 (졸업식 이벤트가 이어질 준비 상태)
  beach_end: [
    { type: 'setRecord', key: 'songdo_walk_done', value: true },
    { type: 'questComplete', questId: 'songdo_walk' },
    { type: 'fadeOut', duration: 3, color: 'white' },
    { type: 'wait', duration: 1.5 },
    { type: 'showTitle', text: '<졸업식>', color: '#000000', duration: 3 },
    { type: 'fadeOut', duration: 2.5, color: 'black', hold: true },
    // 졸업식장으로 이어짐 (graduation.js): 검은 화면 동안 이동 -> 밝아지며 졸업식 시작
    ...graduationOpening,
  ],
};

export const quests = {
  songdo_walk: {
    title: '다 같이 바다를 둘러보자.',
    objective: '친구들과 함께 오른쪽 끝까지 걸어가자. →',
    type: 'main',
  },
};