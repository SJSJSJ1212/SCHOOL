// 챕터 2 - 축제 준비: 맵 A(축제 버전)에서 메인 캐릭터를 도와 미니게임을 하고, 성공하면 퀘스트 완료
// 흐름: 도와주기를 고른 경우 -> 부스의 메인 캐릭터에게 말을 걸어 시작 -> 미니게임 -> 감사 인사 + 보상 + 기록 -> 퀘스트 완료
//       -> 퀘스트 완료 표시 -> 이틀 후 축제 당일 (festivalDay.js)
//       거절한 경우 -> 퀘스트 없이 바로 축제 당일 (festivalStart.js의 festival_refuse_*)
// 이 파일에 있는 것: 대화, 컷신(festival_prep_*)
// NPC의 대화 규칙은 맵 데이터(data/maps/mapAFestival.js)에 있고, 퀘스트는 festivalStart.js에 있음
// 미니게임 id는 minigame/index.js 참고, 보상 기록: prepared_이름 = true, affinity_이름 = 1 (호감도)
import { festivalDayOpening } from './festivalDay.js';

export const dialogues = {
  // ===== 한류애: 찬환과 약과 만들기 =====
  // 퀘스트 중 말을 걸면 나옴 (고르면 미니게임 컷신이 재생됨)
  festival_prep_offer_hanryuae: [
    { speaker: '찬환', text: '왔나! 축제에서 팔 약과를 미리 만들어 둬야 하는데...' },
    {
      speaker: '찬환',
      text: '네가 옆에서 같이 해 주면 훨씬 빠르겠다. 할래?',
      choices: [
        { text: '약과를 만든다.', value: 'start', cutscene: 'festival_prep_play_hanryuae' },
        { text: '조금 이따가 하자.', value: 'later' },
      ],
    },
  ],
  festival_prep_thanks_hanryuae: [
    { speaker: '찬환', text: '와, 약과 진짜 잘 나왔다!' },
    { speaker: '찬환', text: '고맙다. 덕분에 한시름 놨다. 이건 답례로 가져가라.' },
  ],
  festival_prep_retry_hanryuae: [
    { speaker: '찬환', text: '아... 약과가 다 타 버렸다.' },
    { speaker: '찬환', text: '괜찮다, 다시 해 보자.' },
  ],
  festival_chanhwan_done: [
    { speaker: '찬환', text: '약과는 이제 걱정 없다. 축제 당일에는 팍팍 팔아 보자!' },
  ],
  festival_chanhwan_alone: [
    { speaker: '찬환', text: '...나 혼자 하는 중이다. 신경 쓰지 마라.' },
  ],
  festival_chanhwan_booth: [
    { speaker: '찬환', text: '축제 준비 때문에 정신이 없다. 약과 반죽이 끝이 없노.' },
  ],

  // ===== 에스코피에: 보성과 알리오 올리오 만들기 =====
  festival_prep_offer_escoffier: [
    { speaker: '보성', text: '축제 메뉴로 알리오 올리오를 하기로 했는데...' },
    {
      speaker: '보성',
      text: '자신이 없어서 그래. 옆에서 도와줄래?',
      choices: [
        { text: '알리오 올리오를 만든다.', value: 'start', cutscene: 'festival_prep_play_escoffier' },
        { text: '조금 이따가 하자.', value: 'later' },
      ],
    },
  ],
  festival_prep_thanks_escoffier: [
    { speaker: '보성', text: '...맛있다! 이게 내가 만든 거라니.' },
    { speaker: '보성', text: '아, 네가 도와줬지. 고마워. 이건 답례야.' },
  ],
  festival_prep_retry_escoffier: [
    { speaker: '보성', text: '으악, 면이 다 불어 버렸어...' },
    { speaker: '보성', text: '다시 해 보자. 이번엔 잘될 거야.' },
  ],
  festival_boseong_done: [
    { speaker: '보성', text: '이제 좀 자신이 생겼어. 축제 날이 기대되네!' },
  ],
  festival_boseong_alone: [
    { speaker: '보성', text: '...괜찮아. 나 혼자 연습하는 중이야.' },
  ],
  festival_boseong_booth: [
    { speaker: '보성', text: '이번에는 꼭 성공하고 싶어. 마늘 냄새가 벌써 온몸에 뱄다.' },
  ],

  // ===== 늘픔: 성주와 붕어 잡기 =====
  festival_prep_offer_neulpum: [
    { speaker: '성주', text: '붕어빵을 팔려면 붕어... 아니, 붕어 모양 틀이 아니라...' },
    {
      speaker: '성주',
      text: '아무튼 붕어를 잡아와야 한다는데, 같이 가 줄래...?',
      choices: [
        { text: '붕어를 잡는다.', value: 'start', cutscene: 'festival_prep_play_neulpum' },
        { text: '조금 이따가 하자.', value: 'later' },
      ],
    },
  ],
  festival_prep_thanks_neulpum: [
    { speaker: '성주', text: '오... 진짜 잡아왔네. 대단하다.' },
    { speaker: '성주', text: '이걸로 부자가 되는 거다. 이건 네 몫이야.' },
  ],
  festival_prep_retry_neulpum: [
    { speaker: '성주', text: '아... 놓쳤다. 귀찮지만 다시 해 보자...' },
  ],
  festival_seongju_done: [
    { speaker: '성주', text: '붕어 덕분에 준비 끝이다... 이제 좀 쉬어도 되겠지.' },
  ],
  festival_seongju_alone: [
    { speaker: '성주', text: '...혼자 천천히 하는 중이야. 귀찮지만.' },
  ],
  festival_seongju_booth: [
    { speaker: '성주', text: '하... 축제 준비 귀찮다. 빨리 끝내고 싶다.' },
  ],

  // ===== 그 밖의 인물 (축제 분위기의 한마디) =====
  festival_taehun_walk: [
    { speaker: '태훈', text: '부스 구경 중이다. 전부 맛있어 보이노!' },
  ],
  festival_kim_walk: [
    { speaker: '구익쌤', text: '다들 준비는 잘 되고 있니? 불 조심, 칼 조심이다.' },
  ],
  festival_student_a: [
    { speaker: '학생', text: '축제 준비 때문에 정신이 없다.' },
  ],
  festival_student_b: [
    { speaker: '학생', text: '빨리 끝내야 하는데...' },
  ],
  festival_student_c: [
    { speaker: '학생', text: '이번에는 꼭 성공하고 싶다.' },
  ],
  festival_student_d: [
    { speaker: '학생', text: '장식은 이쪽에 다는 게 맞나?' },
  ],
};

// 동아리별 축제 준비 컷신 세트 (구조가 같아서 한 번에 만듦)
//   club: 동아리 id, miniGame: 미니게임 id, friend: 기록 이름에 쓸 캐릭터 이름, reward: 보상 아이템 id
function prepCutscenes({ club, miniGame, friend, reward }) {
  return {
    // 미니게임 시작: 끝나면 결과에 따라 성공/실패 컷신이 이어서 재생됨
    [`festival_prep_play_${club}`]: [
      {
        type: 'miniGame',
        id: miniGame,
        onSuccess: `festival_prep_success_${club}`,
        onFailure: `festival_prep_failure_${club}`,
      },
    ],
    // 성공: 감사 인사 -> 보상 -> 호감도/선택 기록 저장 -> 퀘스트 완료(완료 표시가 보이도록 잠시 대기) -> 축제 당일
    [`festival_prep_success_${club}`]: [
      { type: 'dialogue', dialogueId: `festival_prep_thanks_${club}` },
      { type: 'giveItem', itemId: reward },
      { type: 'setRecord', key: `prepared_${friend}`, value: true },
      { type: 'setRecord', key: `affinity_${friend}`, value: 1 },
      { type: 'questComplete', questId: `festival_${club}` },
      { type: 'wait', duration: 2 },
      ...festivalDayOpening,
    ],
    // 실패: 다시 도전할 수 있음 (퀘스트는 그대로 진행 중)
    [`festival_prep_failure_${club}`]: [
      { type: 'dialogue', dialogueId: `festival_prep_retry_${club}` },
    ],
  };
}

export const cutscenes = {
  ...prepCutscenes({ club: 'hanryuae', miniGame: 'yakgwa', friend: 'chanhwan', reward: 'reward_yakgwa' }),
  ...prepCutscenes({ club: 'escoffier', miniGame: 'aglio', friend: 'boseong', reward: 'reward_aglio_olio' }),
  ...prepCutscenes({ club: 'neulpum', miniGame: 'fishing', friend: 'seongju', reward: 'reward_crucian_carp' }),
};