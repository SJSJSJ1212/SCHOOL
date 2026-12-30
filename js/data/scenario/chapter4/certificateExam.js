// 챕터 4 - 3학년 <졸업 시즌>: 첫 번째 이벤트 "한식산업기사 필기시험"
// 흐름: 챕터 전환 -> 3학년 6반 교실 자유 탐색 -> 친구 모두에게 힌트 듣기(퀘스트 exam_study)
//       -> 구익쌤 등장 -> 시험 -> 결과 대사 -> 퀘스트 완료
// 힌트: 친구와 대화가 끝나면(dialogueLinks.js) exam_hint_* 컷신이 기록을 남기고, 모두 들었으면 exam_begin으로 이어짐
// 저장: records.certificateExam = { passed, score, total } (엔딩에서 구익쌤 대사/연출에 사용 예정)
//       records.chapter4_exam_done = true
// 시험 문제/합격 기준은 data/exams/hansikExam.js
import { showChapterTransition, collectCutscenes, resetCollection } from '../../cutsceneParts.js';
import { hansikExam } from '../../exams/hansikExam.js';
import { songdoOpening } from './songdoWalk.js';

// 힌트를 알려 주는 친구들 (모두 들어야 시험이 시작됨)
const HINT_FRIENDS = ['seongju', 'boseong', 'chanhwan', 'minseo', 'minji', 'gwangbin', 'taehun'];

export const dialogues = {
  exam_study_start: [
    { speaker: '{playerName}', text: '곧 자격증 시험이다. 친구들한테 물어보면서 공부해 볼까?' },
  ],

  // ----- 친구들의 힌트 (문제: data/exams/hansikExam.js, 문제를 바꾸면 힌트도 함께 수정) -----
  exam_hint_seongju: [
    { speaker: '성주', text: '높은 온도의 기름에 넣어 익히는 건 튀기기야.' },
    { speaker: '성주', text: '돈까스를 생각하면 안 까먹어.' },
  ],
  exam_hint_boseong: [
    { speaker: '보성', text: '시금치나물 순서는 외웠어?' },
    { speaker: '보성', text: '데치고, 찬물에 헹구고, 물기를 짜고, 마지막에 무치는 거야!' },
  ],
  exam_hint_chanhwan: [
    { speaker: '찬환', text: '밥 짓기 전에 쌀은 30분에서 1시간 정도 불리는 거다.' },
    { speaker: '찬환', text: '하루 종일 불리면 큰일 난데이.' },
  ],
  exam_hint_minseo: [
    { speaker: '민서', text: '냉장 보관 온도는 0~10℃! 이건 꼭 나온대.' },
  ],
  exam_hint_minji: [
    { speaker: '희정', text: '식중독 예방은 청결, 신속, 그리고 가열이나 냉각이야.' },
    { speaker: '희정', text: '조리한 음식을 실온에 오래 두면 절대 안 돼.' },
  ],
  exam_hint_gwangbin: [
    { speaker: '광빈', text: 'Zzz... 어? 나 안 잤어.' },
    { speaker: '광빈', text: `${hansikExam.questionCount}문제 중에 ${hansikExam.passScore}문제만 맞히면 합격이래... Zzz...` },
  ],
  exam_hint_taehun: [
    { speaker: '태훈', text: "문제를 끝까지 읽어라. '알맞지 않은 것'을 고르는 문제도 있다!" },
  ],

  // ----- 시험 시작 -----
  exam_intro: [
    { speaker: '구익쌤', text: '시험 시간이다.' },
    { speaker: '구익쌤', text: '이제 여러분의 마지막 큰 시험이 남았습니다.' },
    { speaker: '구익쌤', text: '오늘은 한식산업기사 필기시험을 보는 날입니다.' },
    { speaker: '구익쌤', text: '그동안 배운 것을 믿고 끝까지 최선을 다하세요.' },
  ],
  exam_friends_nervous: [
    { speaker: '보성', text: '...심장 터질 것 같아.' },
    { speaker: '찬환', text: '다 외웠는데 왜 다 까먹은 것 같노.' },
    { speaker: '성주', text: '하... 귀찮은데 떨리기까지 하네.' },
    { speaker: '태훈', text: '우리 여기까지 같이 왔잖아. 할 수 있다!' },
  ],
  exam_pass_talk: [
    { speaker: '구익쌤', text: '시험 결과가 나왔다.' },
    { speaker: '구익쌤', text: '합격이다. 그동안 정말 고생했다.' },
    { speaker: '보성', text: '와, 진짜 대단하다!' },
  ],
  exam_fail_talk: [
    { speaker: '구익쌤', text: '시험 결과가 나왔다.' },
    { speaker: '구익쌤', text: '아쉽지만 이번에는 합격하지 못했구나. 고개 들어라.' },
    { speaker: '보성', text: '괜찮아. 다음이 있잖아.' },
  ],
};

const examGame = {
  type: 'miniGame',
  id: 'hansikExam',
  recordKey: 'certificateExam', // 시험 결과를 이 이름으로 저장
  onSuccess: 'exam_pass',
  onFailure: 'exam_fail',
};

// 시험이 끝난 뒤의 공통 처리 (합격/불합격 모두)
const examDone = [
  { type: 'setRecord', key: 'chapter4_exam_done', value: true },
  { type: 'questComplete', questId: 'certificate_exam' },
  // 며칠 후 송도 바닷가로 이어짐 (songdoWalk.js)
  ...songdoOpening,
];

// 챕터 전환 + 교실 자유 탐색 시작 (다른 컷신 끝에 이어 붙일 수 있게 배열로 내보냄)
export const chapter4Opening = [
  ...showChapterTransition({
    timeText: '시간은 빠르게 흘러...',
    title: '3학년',
    subtitle: '<졸업 시즌>',
    chapter: 4,
    whileBlack: [
      { type: 'sceneTransition', mapId: 'classroom_3' },
      ...resetCollection('exam_hint', HINT_FRIENDS),
    ],
  }),
  { type: 'dialogue', dialogueId: 'exam_study_start' },
  { type: 'questStart', questId: 'exam_study' },
];

const kimWalk = (to) => ({ type: 'moveNpc', npcId: 'teacher_kim', to, speed: 160 });

export const cutscenes = {
  chapter4_start: chapter4Opening,

  ...collectCutscenes('exam_hint', HINT_FRIENDS, 'exam_begin'),

  // 힌트를 모두 들은 뒤: 구익쌤이 들어와 시험 시작
  exam_begin: [
    { type: 'questComplete', questId: 'exam_study' },
    { type: 'wait', duration: 1 },
    { type: 'cameraFocus', target: { npcId: 'teacher_kim' } },
    kimWalk({ col: 8, row: 6 }),
    kimWalk({ col: 8, row: 3 }),
    kimWalk({ col: 10, row: 3 }),
    { type: 'questStart', questId: 'certificate_exam' },
    { type: 'dialogue', dialogueId: 'exam_intro' },
    { type: 'dialogue', dialogueId: 'exam_friends_nervous' },
    examGame,
  ],
  exam_pass: [{ type: 'dialogue', dialogueId: 'exam_pass_talk' }, ...examDone],
  exam_fail: [{ type: 'dialogue', dialogueId: 'exam_fail_talk' }, ...examDone],
};

export const quests = {
  exam_study: {
    title: '자격증 시험 공부하기',
    objective: '교실의 친구들 모두에게 시험 힌트를 듣자.',
    type: 'main',
  },
  certificate_exam: {
    title: '한식산업기사 시험',
    objective: '한식산업기사 필기시험을 보자.',
    type: 'main',
  },
};