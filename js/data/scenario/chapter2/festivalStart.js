// 챕터 2 - 1학년 2학기 <축제 시즌>: 축제 준비 시작
// 흐름: 중간고사 성적 발표 -> "5개월 후..." -> "1학년 - 2학기" -> 자신이 가입한 동아리실 -> 메인 캐릭터와 대화
//       -> 선택: 친구를 도와준다(축제 준비 퀘스트 시작) / 거절한다(퀘스트 없이 바로 축제 당일로)
// 선택 기록 (records): helped_chanhwan / helped_boseong / helped_seongju = true 또는 false
// chapter2Opening은 중간고사 컷신(chapter1/midterm.js)의 마지막에 이어서 재생됨
// 축제 준비 퀘스트의 진행(미니게임)은 festivalPrep.js, 축제 당일은 festivalDay.js에 있음
import { showChapterTransition, clubBranch } from '../../cutsceneParts.js';
import { festivalDayOpening } from './festivalDay.js';

export const dialogues = {
  // ===== 한류애 (찬환) =====
  // 선택지: 고르면 해당 컷신(festival_help_*, festival_refuse_*)이 재생됨
  festival_intro_hanryuae: [
    { speaker: '찬환', text: '야, 이제 곧 축제인데...' },
    { speaker: '찬환', text: '우리 부스에서 나만 계속 일하래.' },
    { speaker: '찬환', text: '선배들은 귀찮아서 일 안한다하고...' },
    {
      speaker: '찬환',
      text: '나만 뺑이쳐야하네.',
      choices: [
        { text: '내가 도와줄게ㅎ.', value: 'help', cutscene: 'festival_help_hanryuae' },
        { text: '그건 네가 알아서 해야지.', value: 'refuse', cutscene: 'festival_refuse_hanryuae' },
      ],
    },
  ],
  festival_reply_help_hanryuae: [
    { speaker: '찬환', text: '고맙다.' },
    { speaker: '찬환', text: '같이 하면 좀 안 힘들거 같다.' },
  ],
  festival_reply_refuse_hanryuae: [
    { speaker: '찬환', text: '...그래.' },
    { speaker: '찬환', text: '내가 어떻게든 해야지..' },
  ],

  // ===== 에스코피에 (보성) =====
  festival_intro_escoffier: [
    { speaker: '보성', text: '축제가 다가오니까 무섭다...' },
    {
      speaker: '보성',
      text: '또 선배들한테 혼났어.',
      choices: [
        { text: '맛있는 요리를 만들어줘 응원하기.', value: 'help', cutscene: 'festival_help_escoffier' },
        { text: '괜찮겠지 뭐.', value: 'refuse', cutscene: 'festival_refuse_escoffier' },
      ],
    },
  ],
  festival_reply_help_escoffier: [
    { speaker: '보성', text: '뭐? 나 소고기 아니면 안먹는데 기대한다?' },
  ],
  festival_reply_refuse_escoffier: [
    { speaker: '보성', text: '그래...나한테 친구가 어딨냐' },
  ],

  // ===== 늘픔 (성주) =====
  festival_intro_neulpum: [
    { speaker: '성주', text: '축제 준비 귀찮다...' },
    {
      speaker: '성주',
      text: '하.. 귀찮은데 혼자 붕어빵 장사나 할까.',
      choices: [
        { text: '같이 하자.', value: 'help', cutscene: 'festival_help_neulpum' },
        { text: '축제인데 부스에서 일이나해.', value: 'refuse', cutscene: 'festival_refuse_neulpum' },
      ],
    },
  ],
  festival_reply_help_neulpum: [
    { speaker: '성주', text: '오... 같이 부자가 되는거다?' },
  ],
  festival_reply_refuse_neulpum: [
    { speaker: '성주', text: '그래... 정없는놈...ㅋ' },
  ],
};

// 중간고사 성적 발표 뒤에 이어지는 장면
//   챕터 전환 연출 (검은 화면 동안 가입한 동아리실로 이동) -> 동아리실에서 메인 캐릭터와 대화
export const chapter2Opening = [
  ...showChapterTransition({
    timeText: '5개월 후...',
    title: '1학년 - 2학기',
    subtitle: '<축제 시즌>',
    chapter: 2,
    whileBlack: [clubBranch('festival_enter')], // 탈락 루트는 festivalRejected.js
  }),
  clubBranch('festival_start'),
];

// 동아리별 컷신 세트 (구조가 같아서 한 번에 만듦)
//   club: 동아리 id, clubMap: 동아리실 맵 id, recordKey: 선택을 저장할 기록 이름
function festivalCutscenes(club, clubMap, recordKey) {
  return {
    // 화면이 검은 동안: 플레이어를 동아리실로 이동 (메인 캐릭터는 (15, 8)에 서 있음)
    [`festival_enter_${club}`]: [
      { type: 'sceneTransition', mapId: clubMap, spawn: { col: 13, row: 8 } },
    ],
    // 밝아진 뒤: 메인 캐릭터의 고민 + 선택지 (고르면 아래 help / refuse 컷신이 재생됨)
    [`festival_start_${club}`]: [
      { type: 'wait', duration: 0.5 },
      { type: 'dialogue', dialogueId: `festival_intro_${club}` },
    ],
    // 도와줌: 기록 true -> 축제 준비 퀘스트 시작 (이후는 맵 A 축제 버전에서 진행)
    [`festival_help_${club}`]: [
      { type: 'dialogue', dialogueId: `festival_reply_help_${club}` },
      { type: 'setRecord', key: recordKey, value: true },
      { type: 'questStart', questId: `festival_${club}` },
    ],
    // 거절: 기록 false만 남김 (퀘스트는 발생하지 않고, 준비 없이 바로 축제 당일로 이어짐)
    [`festival_refuse_${club}`]: [
      { type: 'dialogue', dialogueId: `festival_reply_refuse_${club}` },
      { type: 'setRecord', key: recordKey, value: false },
      { type: 'wait', duration: 1 },
      ...festivalDayOpening,
    ],
  };
}

export const cutscenes = {
  // 챕터 전환부터 따로 재생해 볼 때 사용
  chapter2_start: chapter2Opening,

  ...festivalCutscenes('hanryuae', 'club_hanryuae', 'helped_chanhwan'),
  ...festivalCutscenes('escoffier', 'club_escoffier', 'helped_boseong'),
  ...festivalCutscenes('neulpum', 'club_neulpum', 'helped_seongju'),
};

// 동아리별 메인 퀘스트: 도와주기를 고르면 시작되고, 축제 준비 미니게임(festivalPrep.js)을 성공하면 완료됨
export const quests = {
  festival_hanryuae: {
    title: '축제 준비 (한류애)',
    objective: '찬환과 함께 약과를 만들자.',
    type: 'main',
  },
  festival_escoffier: {
    title: '축제 준비 (에스코피에)',
    objective: '보성과 함께 알리오 올리오를 만들자.',
    type: 'main',
  },
  festival_neulpum: {
    title: '축제 준비 (늘픔)',
    objective: '성주를 도와 붕어를 잡아오자.',
    type: 'main',
  },
};