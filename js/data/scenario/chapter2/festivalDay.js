// 챕터 2 - 축제 당일: 이틀 후 -> 축제 당일 -> 부스 세 곳에서 시식 -> 퀘스트 완료 -> 교실(afterFestival.js)로 이어짐
// 시작: 축제 준비 퀘스트 완료(festivalPrep.js) 또는 도움 거절(festivalStart.js) 뒤에 festivalDayOpening을 이어 붙임
// 시식: 부스 주인에게 말을 걸어 대화가 끝나면(dialogueLinks.js) taste_* 컷신이 기록을 남기고 모두 먹었는지 확인
// 기록: tasted_hanryuae / tasted_escoffier / tasted_neulpum = true (축제 당일 시작 때 false로 초기화)
import { showChapterTransition } from '../../cutsceneParts.js';
import { afterFestivalOpening } from './afterFestival.js';

const say = (speaker, ...texts) => texts.map((text) => ({ speaker, text }));

const CLUBS = ['hanryuae', 'escoffier', 'neulpum'];

export const dialogues = {
  // ----- 시식 (speaker를 비우면 이름 없는 해설) -----
  festival_day_chanhwan_taste: [
    ...say('찬환', '어서 와라! 우리 부스 약과 한 번 먹어 봐라.'),
    ...say('', '약과를 한 입 먹었다.'),
    ...say('{playerName}', '맛있다!'),
    ...say('찬환', '그치? 열심히 만든 보람이 있노!'),
  ],
  festival_day_boseong_taste: [
    ...say('보성', '어서 와! 우리 알리오 올리오, 맛은 내가 보장해.'),
    ...say('', '알리오 올리오를 한 입 먹었다.'),
    ...say('{playerName}', '의외로 맛있네!'),
    ...say('보성', '당연하지! (...사실 나도 처음만들어본거지만)'),
  ],
  festival_day_seongju_taste: [
    ...say('성주', '붕어빵 사 가... 아마 맛있어.'),
    ...say('', '붕어빵을 한 입 먹었다.'),
    ...say('{playerName}', '맛이...왜이래!'),
    ...say('성주', '...아 맞다 소금...ㅋ'),
  ],
  festival_day_chanhwan_done: say('찬환', '약과 다 먹었제? 다른 부스도 돌아봐라!'),
  festival_day_boseong_done: say('보성', '다른 부스도 가 봐! 우리 거가 제일이지만.'),
  festival_day_seongju_done: say('성주', '붕어빵은 식으면 맛없다... 이미 먹었지?'),

  // ----- 그 밖의 인물 -----
  festival_day_taehun: say('태훈', '이 부스 저 부스 다 먹어 보는 중이다! 너도 다 돌아봤나?'),
  festival_day_kim: say('구익쌤', '축제를 즐기고 있니? 부스를 전부 돌아보렴.'),
  festival_day_minchae: say('민채', '아니 메이드복을 나보고 왜 입으라는거야....'),
  festival_day_student_a: say('학생', '축제 분위기 정말 좋다!'),
  festival_day_student_b: say('학생', '약과 먹으러 가야지!'),
  festival_day_student_c: say('학생', '알리오 올리오 줄이 엄청 길어.'),
  festival_day_student_d: say('학생', '붕어빵 냄새 때문에 못 참겠다.'),
};

// 축제 당일 시작: 암전 -> 이틀 후... -> 축제 당일 -> 축제 맵 -> 퀘스트 시작
export const festivalDayOpening = [
  ...showChapterTransition({
    timeText: '이틀 후...',
    title: '축제 당일',
    whileBlack: [
      { type: 'sceneTransition', mapId: 'mapA_festival_day' },
      ...CLUBS.map((club) => ({ type: 'setRecord', key: `tasted_${club}`, value: false })),
    ],
  }),
  { type: 'questStart', questId: 'festival_day' },
];

// 모두 먹었는지 확인: 순서대로 확인하며 모두 먹었으면 festival_day_complete로 이어짐
const tasteChecks = Object.fromEntries(
  CLUBS.map((club, index) => [
    `taste_check_${index + 1}`,
    [{
      type: 'branch',
      cases: [{
        when: { record: { key: `tasted_${club}`, value: true } },
        cutscene: index + 1 < CLUBS.length ? `taste_check_${index + 2}` : 'festival_day_complete',
      }],
    }],
  ])
);

const tasteCutscenes = Object.fromEntries(
  CLUBS.map((club) => [
    `taste_${club}`,
    [
      { type: 'setRecord', key: `tasted_${club}`, value: true },
      { type: 'branch', cases: [{ cutscene: 'taste_check_1' }] },
    ],
  ])
);

export const cutscenes = {
  festival_day_start: festivalDayOpening, // 축제 당일만 따로 재생해 볼 때 사용

  ...tasteCutscenes,
  ...tasteChecks,

  // 세 부스 모두 시식: 퀘스트 완료 -> 축제가 끝난 뒤의 교실로 이어짐 (afterFestival.js)
  festival_day_complete: [
    { type: 'questComplete', questId: 'festival_day' },
    { type: 'wait', duration: 2 },
    ...afterFestivalOpening,
  ],
};

export const quests = {
  festival_day: {
    title: '축제를 즐기자!',
    objective: '모든 부스(한류애, 에스코피에, 늘픔)에서 음식을 시식하자.',
    type: 'main',
  },
};