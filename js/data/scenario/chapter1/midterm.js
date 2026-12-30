// 챕터 1 - 퀘스트 2: 중간고사 (공지 -> 친구 한 명에게 공부 -> 시험 -> 성적 발표)
// 이 파일에 있는 것: 대화, 컷신(midterm_announce, midterm_이름), 퀘스트(midterm)
// 공지(midtermAnnounce)는 동아리 합격 컷신(clubJoin.js)의 마지막에 이어서 재생됨
import { chapter2Opening } from '../chapter2/festivalStart.js';
import { timeSkip } from '../../cutsceneParts.js';
export const dialogues = {
  // ===== 챕터 1 - 퀘스트 2: 중간고사 =====
  // 해설은 speaker를 비워 두면 이름 없이 표시됨
  midterm_time_passes: [
    { speaker: '', text: '동아리 생활에 조금씩 적응해 갈 무렵...' },
  ],
  midterm_announcement: [
    { speaker: '구익쌤', text: '다음 주부터 중간고사가 시작됩니다.' },
    { speaker: '구익쌤', text: '시험 준비는 미리미리 해 두도록 하세요.' },
  ],

  // 교실에서 구익쌤 (중간고사 퀘스트 중 / 평소)
  kim_midterm_reminder: [
    { speaker: '구익쌤', text: '중간고사가 코앞이다. 친구와 함께 공부해 보는 것도 좋은 방법이지.' },
  ],

  // 공부 제안: 중간고사 퀘스트 중에 친구에게 말을 걸면 나옴 (한 명만 고를 수 있음)
  // '배운다'를 고르면 그 친구와의 공부 컷신(midterm_이름)이 시작됨
  taehun_study_offer: [
    { speaker: '태훈', text: '중간고사...? 벌써부터 머리가 아프노.' },
    {
      speaker: '태훈',
      text: '근데 내가 또 공부는 좀 한다 아이가. 같이 할래?',
      choices: [
        { text: '태훈에게 배운다.', value: 'study_taehun', cutscene: 'midterm_taehun' },
        { text: '다음에 하자.', value: 'later' },
      ],
    },
  ],
  chanhwan_study_offer: [
    { speaker: '찬환', text: '시험 기간엔 든든하게 먹어야 머리가 돌아가노.' },
    {
      speaker: '찬환',
      text: '비빔밥 먹고 같이 공부할래?',
      choices: [
        { text: '찬환에게 배운다.', value: 'study_chanhwan', cutscene: 'midterm_chanhwan' },
        { text: '다음에 하자.', value: 'later' },
      ],
    },
  ],
  boseong_study_offer: [
    { speaker: '보성', text: '시험? 대충 하면 되는 거 아니야?' },
    {
      speaker: '보성',
      text: '나 공부도 꽤 하는 편이거든. 같이 할래?',
      choices: [
        { text: '보성에게 배운다.', value: 'study_boseong', cutscene: 'midterm_boseong' },
        { text: '다음에 하자.', value: 'later' },
      ],
    },
  ],
  seongju_study_offer: [
    { speaker: '성주', text: '어... 시험 공부...? 나 조금 해 두긴 했는데...' },
    {
      speaker: '성주',
      text: '같이 할래...? 모르는 거 있으면 알려 줄게.',
      choices: [
        { text: '성주에게 배운다.', value: 'study_seongju', cutscene: 'midterm_seongju' },
        { text: '다음에 하자.', value: 'later' },
      ],
    },
  ],

  // 공부하는 장면 (친구의 성격이 드러남, 임시 대사)
  study_taehun: [
    { speaker: '태훈', text: '자, 시험은 기세다. 일단 책부터 펴라.' },
    { speaker: '{playerName}', text: '...그게 공부법이야?' },
    { speaker: '태훈', text: '두 번째 비법은 모르면 3번을 찍는 거다. 내 인생 철칙이다!' },
    { speaker: '{playerName}', text: '(왠지 불안하다...)' },
  ],
  study_chanhwan: [
    { speaker: '찬환', text: '일단 비빔밥부터 먹고 시작하자. 배고프면 집중이 안 되노.' },
    { speaker: '찬환', text: '...아, 밥 먹다 보니 시간이 이래 됐네. 오늘은 여기까지 하자.' },
    { speaker: '{playerName}', text: '(공부는 언제 하지...?)' },
  ],
  study_boseong: [
    { speaker: '보성', text: '공부는 일단 자세가 중요하지. 이 각도가 제일 잘생겨 보인다니까.' },
    { speaker: '{playerName}', text: '공부하는 얘기를 해 줘...' },
    { speaker: '보성', text: '아, 맞다. 이건 나올 것 같고, 이건 안 나올 것 같아. 느낌이 그래!' },
    { speaker: '{playerName}', text: '(그래도 나름 설명이 되긴 한다...)' },
  ],
  study_seongju: [
    { speaker: '성주', text: '여기는 이 공식만 알면 쉬워... 이렇게 풀면 돼.' },
    { speaker: '{playerName}', text: '...와, 설명이 진짜 쉽다.' },
    { speaker: '성주', text: '아, 아니야... 그냥 외운 거야... 쑥스럽네.' },
  ],

  // 시험 이후: 성적 발표 (공부를 가르쳐 준 친구와 플레이어는 같은 점수)
  midterm_exam_days: [
    { speaker: '', text: '그렇게 중간고사가 지나가고, 며칠 뒤 성적표가 나왔다.' },
  ],
  exam_result_taehun: [
    { speaker: '{playerName}', text: '...0점?' },
    { speaker: '태훈', text: '어? 니도 0점이가? 우리 완전 운명 공동체네 ㅋㅋ' },
    { speaker: '구익쌤', text: '웃을 일이 아니다. 둘 다 방과 후에 남도록.' },
  ],
  exam_result_chanhwan: [
    { speaker: '{playerName}', text: '30점...' },
    { speaker: '찬환', text: '내도 30점이다... 비빔밥을 덜 먹었어야 했나.' },
  ],
  exam_result_boseong: [
    { speaker: '{playerName}', text: '70점... 나쁘지 않네.' },
    { speaker: '보성', text: '거봐, 내가 평타는 친다고 했지? 나도 70점이다!' },
  ],
  exam_result_seongju: [
    { speaker: '{playerName}', text: '...100점?! 내가?' },
    { speaker: '성주', text: '어, 어... 축하해! 나도 100점이야... 우연이겠지, 우연.' },
    { speaker: '구익쌤', text: '두 사람 모두 눈에 띄는 성적이구나. 잘했다.' },
  ],
  // 나머지 친구들의 반응 (각자 자신의 점수: 태훈 0 / 찬환 30 / 보성 70 / 성주 100)
  exam_reaction_taehun: [
    { speaker: '태훈', text: '0점이라니... 시험지가 나를 배신했노.' },
  ],
  exam_reaction_chanhwan: [
    { speaker: '찬환', text: '30점이네... 다음엔 책부터 펴고 밥을 먹어야겠노.' },
  ],
  exam_reaction_boseong: [
    { speaker: '보성', text: '70점이면 선방이지! 역시 나다.' },
  ],
  exam_reaction_seongju: [
    { speaker: '성주', text: '어... 100점이네. 다행이다...' },
    { speaker: '성주', text: '(다들 쳐다보고 있어... 부끄러워...)' },
  ],
  // 마무리: 다음 메인 퀘스트(1학년 2학기 축제)로 이어짐
  midterm_closing: [
    { speaker: '', text: '중간고사가 끝나고, 학교는 다시 평소의 분위기를 되찾았다.' },
    { speaker: '구익쌤', text: '다들 수고했다. 2학기에는 축제가 있으니 동아리 활동도 열심히 하도록.' },
  ],
};

// 중간고사 공지: 시간이 흐른 뒤 교실에서 담임(구익쌤)이 알리고 퀘스트 시작
// 동아리 합격 컷신의 마지막에 이어서 재생됨 (따로 확인할 때는 'midterm_announce')
// timeText: 시간이 흐를 때 보이는 글자 (탈락 루트는 rejectedRoute.js에서 다른 글자를 사용)
export const midtermAnnounceWith = (timeText) => [
  // 검은 화면 + 글자가 나오는 동안 교실로 이동 (맵 이동이 눈에 보이지 않음)
  ...timeSkip(timeText, {
    whileBlack: [{ type: 'sceneTransition', mapId: 'classroom' }],
  }),
  { type: 'wait', duration: 0.5 },
  { type: 'cameraFocus', target: { npcId: 'teacher_kim' }, duration: 0.6 },
  { type: 'dialogue', dialogueId: 'midterm_announcement' },
  { type: 'questStart', questId: 'midterm' },
];
export const midtermAnnounce = midtermAnnounceWith('동아리 생활에 조금씩 적응해 갈 무렵...');

// 중간고사 공부 컷신 세트 (친구 한 명 선택): 공부 -> 시험 -> 성적 발표 -> 결과 저장 -> 퀘스트 완료
// 점수는 엔딩에 영향을 주지 않는 기록용 (공부를 가르쳐 준 친구와 플레이어가 같은 점수)
const MIDTERM_SCORES = { taehun: 4, chanhwan: 28, boseong: 62, seongju: 100 };

function midtermRoutes() {
  const friends = Object.keys(MIDTERM_SCORES);
  const routes = {};

  for (const tutor of friends) {
        routes[`midterm_${tutor}`] = [
      { type: 'dialogue', dialogueId: `study_${tutor}` },
      ...timeSkip('시험 당일'), // 같은 교실에서 검은 화면만 거침 (맵 이동 없음)
      { type: 'dialogue', dialogueId: `exam_result_${tutor}` },
      // 나머지 친구들은 각자 자신의 점수에 맞는 반응
      ...friends
        .filter((friend) => friend !== tutor)
        .map((friend) => ({ type: 'dialogue', dialogueId: `exam_reaction_${friend}` })),
      { type: 'dialogue', dialogueId: 'midterm_closing' },
      { type: 'setRecord', key: 'midterm', value: { tutor, score: MIDTERM_SCORES[tutor] } },
      { type: 'questComplete', questId: 'midterm' },
      ...chapter2Opening, // 5개월 후... -> 1학년 - 2학기 -> 축제 시작
    ];
  }
  return routes;
}

export const cutscenes = {
  // 중간고사 공지만 따로 재생할 때 사용
  midterm_announce: midtermAnnounce,

  // 친구 4명 중 한 명에게 공부를 배움
  ...midtermRoutes(),
};

export const quests = {
  // 동아리 가입 직후 교실에서 중간고사 공지를 들으면 시작되고, 시험이 끝나면 완료됨
  midterm: {
    title: '중간고사',
    objective: '중간고사를 준비하자.',
    type: 'main',
  },
};