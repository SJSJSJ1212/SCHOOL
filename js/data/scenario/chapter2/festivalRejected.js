// 챕터 2 - 탈락 루트의 축제: 태훈과 떡꼬치 노점을 준비하는 사이드 퀘스트
// 흐름: 중간고사 뒤 챕터 전환(festivalStart.js의 chapter2Opening) -> 축제 준비 중인 맵 A에서 태훈과 대화
//       -> 같이 한다(퀘스트 시작 -> 태훈에게 말을 걸어 미니게임 -> 성공하면 완료) / 구경만 한다(퀘스트 없음)
//       -> 축제 당일(festivalDay.js)부터는 동아리 루트와 같은 이야기로 이어짐
// 기록: helped_taehun = true / false, prepared_taehun = true, affinity_taehun = 1
// 태훈의 대화 규칙은 맵 데이터(mapAFestival.js, mapAFestivalDay.js, auditorium.js)에 있음
import { festivalDayOpening } from './festivalDay.js';

const say = (speaker, ...texts) => texts.map((text) => ({ speaker, text }));

export const dialogues = {
  festival_intro_rejected: [
    ...say('태훈', '다들 동아리 부스 준비한다고 바쁘노.'),
    ...say('태훈', '우리는 동아리가 없으니까 할 것도 없고...'),
    ...say('태훈', '...잠깐. 동아리만 장사하라는 법 있나?'),
    {
      speaker: '태훈',
      text: '우리 둘이 떡꼬치 노점 하나 차리자! 어떻노?',
      choices: [
        { text: '좋아, 같이 하자!', value: 'help', cutscene: 'festival_help_rejected' },
        { text: '이번엔 구경만 할래.', value: 'refuse', cutscene: 'festival_refuse_rejected' },
      ],
    },
  ],
  festival_reply_help_rejected: say('태훈', '역시 니밖에 없다!', '재료는 내가 다 구해 놨다. 준비되면 말 걸어라!'),
  festival_reply_refuse_rejected: say('태훈', '그래? 그럼 뭐, 먹으러나 다니자.', '구경도 축제의 일부 아이가.'),

  festival_prep_offer_rejected: [
    {
      speaker: '태훈',
      text: '연습 삼아 떡꼬치 몇 개 꽂아 보자. 준비됐나?',
      choices: [
        { text: '떡꼬치를 만든다.', value: 'start', cutscene: 'festival_prep_play_rejected' },
        { text: '조금 이따가 하자.', value: 'later' },
      ],
    },
  ],
  festival_prep_thanks_rejected: say('태훈', '와, 이거 동아리 부스보다 맛있는 거 아이가?', '면접 떨어진 게 신의 한 수였다! 이건 니 몫이다.'),
  festival_prep_retry_rejected: say('태훈', '아... 순서가 다 꼬였다. 꼬치만 꼬인 게 아니노.', '괜찮다, 떨어져 본 사람은 안 무섭다. 다시 하자!'),
  festival_taehun_done: say('태훈', '떡꼬치 준비 끝! 축제 날만 기다리면 된다.'),

  festival_day_taehun_stall: say('태훈', '우리 떡꼬치 벌써 다 팔렸다! 동아리 없어도 되네.', '가게는 내가 볼 테니까 다른 부스도 다 돌아봐라!'),

  // 도중에 게임을 껐을 때 강당에서 축제로 돌아가는 대사
  festival_return_rejected: say('태훈', '여기서 뭐 하노? 축제 하는 데로 가자!'),
};

const TAEHUN_SIDE = { col: 16, row: 12 }; // 축제 맵에서 태훈(14, 12) 근처
const enterFestival = { type: 'sceneTransition', mapId: 'mapA_festival', spawn: TAEHUN_SIDE };

export const cutscenes = {
  // chapter2Opening이 탈락 루트일 때 이어 붙이는 장면 (이름 규칙은 cutsceneParts.js의 clubBranch)
  festival_enter_rejected: [enterFestival],
  festival_start_rejected: [
    { type: 'wait', duration: 0.5 },
    { type: 'dialogue', dialogueId: 'festival_intro_rejected' },
  ],

  festival_help_rejected: [
    { type: 'dialogue', dialogueId: 'festival_reply_help_rejected' },
    { type: 'setRecord', key: 'helped_taehun', value: true },
    { type: 'questStart', questId: 'festival_rejected' },
  ],
  festival_refuse_rejected: [
    { type: 'dialogue', dialogueId: 'festival_reply_refuse_rejected' },
    { type: 'setRecord', key: 'helped_taehun', value: false },
    { type: 'wait', duration: 1 },
    ...festivalDayOpening,
  ],

  festival_prep_play_rejected: [
    {
      type: 'miniGame',
      id: 'skewer',
      onSuccess: 'festival_prep_success_rejected',
      onFailure: 'festival_prep_failure_rejected',
    },
  ],
  festival_prep_success_rejected: [
    { type: 'dialogue', dialogueId: 'festival_prep_thanks_rejected' },
    { type: 'giveItem', itemId: 'reward_tteokkochi' },
    { type: 'setRecord', key: 'prepared_taehun', value: true },
    { type: 'setRecord', key: 'affinity_taehun', value: 1 },
    { type: 'questComplete', questId: 'festival_rejected' },
    { type: 'wait', duration: 2 },
    ...festivalDayOpening,
  ],
  festival_prep_failure_rejected: [
    { type: 'dialogue', dialogueId: 'festival_prep_retry_rejected' },
  ],

  // 도중에 게임을 끄고 강당에서 다시 시작했을 때: 태훈과 함께 축제로 돌아감
  //   준비를 이미 끝냈거나 거절했으면 축제 당일로, 아니면 축제 준비 맵으로
  festival_return_rejected: [
    {
      type: 'branch',
      cases: [
        { when: { record: { key: 'helped_taehun', value: false } }, cutscene: 'festival_day_start' },
        { when: { quest: { id: 'festival_rejected', state: 'completed' } }, cutscene: 'festival_day_start' },
        { cutscene: 'festival_return_prep' },
      ],
    },
  ],
  festival_return_prep: [
    { type: 'fadeOut', duration: 1 },
    enterFestival,
    { type: 'fadeIn', duration: 1 },
  ],
};

export const quests = {
  festival_rejected: {
    title: '우리만의 떡꼬치 노점',
    objective: '태훈과 함께 떡꼬치를 만들자.',
    type: 'sub',
  },
};
