// 챕터 2 - 1학년 2학기: 축제 시작
// 흐름: 중간고사 성적 발표 -> "5개월 후..." -> "1학년 - 2학기" -> 자신이 가입한 동아리실 -> 메인 캐릭터와 대화
//       -> 선택: 친구를 도와준다(동아리별 축제 준비 퀘스트 시작) / 혼자 축제를 즐긴다
// 선택은 records.festival 에 저장되어 마지막 스토리의 분기점으로 쓰임 ('help' 또는 'alone')
// chapter2Opening은 중간고사 컷신(chapter1/midterm.js)의 마지막에 이어서 재생됨
import { timeSkip, clubBranch } from '../../cutsceneParts.js';

export const dialogues = {
  // ===== 한류애 (찬환) =====
  // 선택지: 고르면 해당 컷신(festival_help_*, festival_alone_*)이 재생됨
  festival_intro_hanryuae: [
    { speaker: '찬환', text: '야, 이제 곧 축제인데...' },
    { speaker: '찬환', text: '우리 부스 메뉴를 아직 제대로 못 정했어.' },
    { speaker: '찬환', text: '선배들은 빨리 결정하라는데 머리가 아프다.' },
    {
      speaker: '{playerName}',
      text: '(어떻게 할까?)',
      choices: [
        { text: '찬환을 도와준다.', value: 'help', cutscene: 'festival_help_hanryuae' },
        { text: '난 혼자 축제를 즐겨야지~', value: 'alone', cutscene: 'festival_alone_hanryuae' },
      ],
    },
  ],
  festival_reply_help_hanryuae: [
    { speaker: '{playerName}', text: '메뉴라면 같이 고민해 보자.' },
    { speaker: '찬환', text: '진짜가? 고맙노! 그럼 같이 생각해 보자.' },
  ],
  festival_reply_alone_hanryuae: [
    { speaker: '찬환', text: '아... 그래? 알았다. 내가 어떻게든 해 볼게...' },
  ],

  // ===== 에스코피에 (보성) =====
  festival_intro_escoffier: [
    { speaker: '보성', text: '야, 이제 축제인데...' },
    { speaker: '보성', text: '선배들이 계속 혼내서 자신감이 없다.' },
    { speaker: '보성', text: '내가 잘할 수 있을까...' },
    {
      speaker: '{playerName}',
      text: '(어떻게 할까?)',
      choices: [
        { text: '보성을 격려하고 도와준다.', value: 'help', cutscene: 'festival_help_escoffier' },
        { text: '난 혼자 축제를 즐겨야지~', value: 'alone', cutscene: 'festival_alone_escoffier' },
      ],
    },
  ],
  festival_reply_help_escoffier: [
    { speaker: '{playerName}', text: '걱정 마. 넌 충분히 잘할 수 있어. 내가 옆에서 도울게.' },
    { speaker: '보성', text: '...그렇게 말해 주니까 좀 힘이 나네. 같이 해 보자!' },
  ],
  festival_reply_alone_escoffier: [
    { speaker: '보성', text: '그, 그래... 괜찮아. 나 혼자 해 볼게...' },
  ],

  // ===== 늘픔 (성주) =====
  festival_intro_neulpum: [
    { speaker: '성주', text: '야, 이제 축제인데...' },
    { speaker: '성주', text: '귀찮다...' },
    { speaker: '성주', text: '근데 안 하면 선배들한테 혼나겠지.' },
    {
      speaker: '{playerName}',
      text: '(어떻게 할까?)',
      choices: [
        { text: '성주를 도와준다.', value: 'help', cutscene: 'festival_help_neulpum' },
        { text: '난 혼자 축제를 즐겨야지~', value: 'alone', cutscene: 'festival_alone_neulpum' },
      ],
    },
  ],
  festival_reply_help_neulpum: [
    { speaker: '{playerName}', text: '귀찮아도 같이 하면 금방 끝날 거야.' },
    { speaker: '성주', text: '...그래, 네가 도와주면 할 만하겠다.' },
  ],
  festival_reply_alone_neulpum: [
    { speaker: '성주', text: '그래... 나 혼자 어떻게든 해 볼게. 귀찮지만...' },
  ],
};

// 중간고사 성적 발표 뒤에 이어지는 장면
//   1) 검은 화면: "5개월 후..." -> "1학년 - 2학기" (검은 동안 가입한 동아리실로 이동)
//   2) 동아리실에서 메인 캐릭터와 대화 + 선택
export const chapter2Opening = [
  ...timeSkip(['5개월 후...', '1학년 - 2학기'], { whileBlack: [clubBranch('festival_enter')] }),
  clubBranch('festival_start'),
];

// 동아리별 컷신 세트 (구조가 같아서 한 번에 만듦)
//   club: 동아리 id, clubMap: 동아리실 맵 id
function festivalCutscenes(club, clubMap) {
  return {
    // 화면이 검은 동안: 플레이어를 동아리실로 이동 (메인 캐릭터는 (15, 8)에 서 있음)
    [`festival_enter_${club}`]: [
      { type: 'sceneTransition', mapId: clubMap, spawn: { col: 13, row: 8 } },
    ],
    // 밝아진 뒤: 메인 캐릭터의 이야기 + 선택지 (고르면 아래 help / alone 컷신이 재생됨)
    [`festival_start_${club}`]: [
      { type: 'wait', duration: 0.5 },
      { type: 'dialogue', dialogueId: `festival_intro_${club}` },
    ],
    // 도와줌: 선택 기록 -> 동아리별 축제 준비 퀘스트 시작
    [`festival_help_${club}`]: [
      { type: 'dialogue', dialogueId: `festival_reply_help_${club}` },
      { type: 'setRecord', key: 'festival', value: { choice: 'help' } },
      { type: 'questStart', questId: `festival_${club}` },
    ],
    // 혼자 즐김: 선택 기록만 남김 (퀘스트 없음)
    [`festival_alone_${club}`]: [
      { type: 'dialogue', dialogueId: `festival_reply_alone_${club}` },
      { type: 'setRecord', key: 'festival', value: { choice: 'alone' } },
    ],
  };
}

export const cutscenes = {
  // 학기 전환부터 따로 재생해 볼 때 사용
  chapter2_start: chapter2Opening,

  ...festivalCutscenes('hanryuae', 'club_hanryuae'),
  ...festivalCutscenes('escoffier', 'club_escoffier'),
  ...festivalCutscenes('neulpum', 'club_neulpum'),
};

// 동아리별 메인 퀘스트: 친구를 도와주기로 하면 시작됨 (완료 조건은 이후 단계에서 추가)
export const quests = {
  festival_hanryuae: {
    title: '축제 준비 (한류애)',
    objective: '찬환과 함께 축제 부스 메뉴를 정하자.',
    type: 'main',
  },
  festival_escoffier: {
    title: '축제 준비 (에스코피에)',
    objective: '자신감을 잃은 보성을 격려해 주자.',
    type: 'main',
  },
  festival_neulpum: {
    title: '축제 준비 (늘픔)',
    objective: '귀찮아하는 성주와 함께 축제를 준비하자.',
    type: 'main',
  },
};