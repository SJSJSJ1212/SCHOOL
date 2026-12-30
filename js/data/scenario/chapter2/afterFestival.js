// 챕터 2 - 축제가 끝난 뒤의 교실: 자유 탐색 -> 친구들의 이벤트 3개 -> 구익쌤의 요리대회 공지 -> 챕터 3 <요리대회>
// 시작: 축제 당일 퀘스트를 완료하면(festivalDay.js) afterFestivalOpening이 이어서 재생됨
// 이벤트: 친구에게 말을 걸어 대화가 끝나면(dialogueLinks.js) class_event_* 컷신이 기록을 남기고, 셋 다 봤으면 구익쌤 등장
// 기록: class_event_argue / class_event_sleep / class_event_late
import { timeSkip, collectCutscenes, resetCollection } from '../../cutsceneParts.js';
import { chapter3Opening } from '../chapter3/contest.js';

const say = (speaker, ...texts) => texts.map((text) => ({ speaker, text }));

const EVENTS = ['argue', 'sleep', 'late'];

export const dialogues = {
  // ----- 이벤트 1: 보성과 성주의 말다툼 -----
  class_event_argue: [
    ...say('성주', '구름 발생 실험이니까 당연히 구름이지!'),
    ...say('보성', '땅이랑 멀어야 구름이지!', '그건 안개야!'),
  ],
  class_after_seongju: say('성주', '아무리 생각해도 구름인데...'),
  class_after_boseong: say('보성', '안개라니까. 안개.'),

  // ----- 이벤트 2: 자고 있는 광빈 -----
  class_event_sleep: say('광빈', 'Zzz...'),

  // ----- 이벤트 3: 지각한 찬환 -----
  class_event_late: [
    ...say('민서', '너 또 왜 지각해!'),
    ...say('희정', '지각비 내!'),
    ...say('찬환', '어, 어? 아니 그게... 버스가 안 왔다 아이가!', '...지, 지각비는 내일 주면 안 되나?'),
  ],
  class_after_minseo: say('민서', '내일은 진짜 일찍 와라?'),
  class_after_minji: say('희정', '지각비, 내일까지야. 적어 뒀어.'),
  class_after_chanhwan: say('찬환', '내 지갑에 동전밖에 없는데 우짜노...'),

  // ----- 구익쌤의 요리대회 공지 -----
  kim_contest_notice: say(
    '구익쌤',
    '얘들아.', '이번 학교 요리대회가 열린다.', '참가자는...', '성주.', '보성.', '그리고...', '{playerName}.', '준비하도록.'
  ),
};

// 축제가 끝난 뒤 교실로 이동해서 자유 탐색 시작
export const afterFestivalOpening = [
  ...timeSkip('즐거운 축제였다.', {
    whileBlack: [
      { type: 'sceneTransition', mapId: 'classroom_after_festival' },
      ...resetCollection('class_event', EVENTS),
    ],
  }),
  { type: 'questStart', questId: 'after_festival' },
];

const kimWalk = (to) => ({ type: 'moveNpc', npcId: 'teacher_kim', to, speed: 160 });

export const cutscenes = {
  after_festival_start: afterFestivalOpening, // 이 장면만 따로 재생해 볼 때 사용

  ...collectCutscenes('class_event', EVENTS, 'contest_notice'),

  // 이벤트를 모두 본 뒤: 구익쌤이 들어와 공지 -> 챕터 3으로 이어짐
  contest_notice: [
    { type: 'questComplete', questId: 'after_festival' },
    { type: 'wait', duration: 1 },
    { type: 'cameraFocus', target: { npcId: 'teacher_kim' } },
    kimWalk({ col: 8, row: 6 }),
    kimWalk({ col: 8, row: 3 }),
    kimWalk({ col: 10, row: 3 }),
    { type: 'wait', duration: 0.5 },
    { type: 'dialogue', dialogueId: 'kim_contest_notice' },
    { type: 'wait', duration: 0.5 },
    ...chapter3Opening,
  ],
};

export const quests = {
  after_festival: {
    title: '축제가 끝난 교실',
    objective: '교실의 친구들에게 말을 걸어 보자.',
    type: 'main',
  },
};