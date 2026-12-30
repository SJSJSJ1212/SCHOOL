// 챕터 3 - 2학년 <요리대회>
// 흐름: 챕터 전환 -> 대회장 -> 예선(보성, 쉬움) -> 결승(성주, 어려움) -> 메달 -> 암전(다음 챕터 준비)
// 시작: 컷신 chapter3_start를 재생 (축제 당일 이벤트가 만들어지면 그 마지막에 ...chapter3Opening을 이어 붙이면 됨)
// 기록: contest_final_cleared(결승 성공 여부) / contest_medal / chapter3_done = true
import { showChapterTransition } from '../../cutsceneParts.js';
import { chapter4Opening } from '../chapter4/certificateExam.js';

export const dialogues = {
  // 시작 연결용 대화 (축제 당일 이벤트 완성 전까지 구익쌤에게 말을 걸어 시작)
  kim_contest_ready: [
    { speaker: '구익쌤', text: '축제도 끝났으니, 이제 교내 요리대회를 열 거다.' },
    {
      speaker: '구익쌤',
      text: '너도 참가할 거지?',
      choices: [
        { text: '참가한다.', value: 'join', cutscene: 'chapter3_start' },
        { text: '조금 이따가.', value: 'later' },
      ],
    },
  ],

  contest_intro: [
    { speaker: '구익쌤', text: '자, 조용! 지금부터 교내 요리대회를 시작하겠다.' },
    { speaker: '구익쌤', text: '심사는 안성재 심사위원님과 내가 맡는다.' },
    { speaker: '안성재', text: '여러분의 요리를 기대하겠습니다.' },
    { speaker: '학생', text: '으아... 너무 떨린다.' },
    { speaker: '보성', text: '나도 손이 떨려. 예선부터 너랑 붙네.' },
  ],
  contest_prelim_announce: [
    { speaker: '구익쌤', text: '예선이다. 상대는 보성!' },
    { speaker: '안성재', text: '시간이 정해져 있습니다. 침착하게 하세요.' },
    { speaker: '보성', text: '봐주는 거 없다? 잘 부탁해.' },
  ],
  contest_prelim_retry_talk: [
    { speaker: '보성', text: '아깝다! 한 번 더 해 보자.' },
  ],
  contest_prelim_win_talk: [
    { speaker: '보성', text: '하하, 역시 잘하는데?' },
    { speaker: '보성', text: '축하해! 결승에서도 응원할게.' },
    { speaker: '안성재', text: '예선 통과입니다.' },
  ],
  contest_final_announce: [
    { speaker: '구익쌤', text: '결승이다! 상대는 성주!' },
    { speaker: '성주', text: '...귀찮지만, 이번엔 진심으로 해 볼게.' },
    { speaker: '안성재', text: '결승은 난이도가 높습니다. 끝까지 최선을 다하세요.' },
  ],
  contest_final_medal: [
    { speaker: '성주', text: '훌륭한 Dish였어.ㅎ' },
    { speaker: '성주', text: '축하해!' },
    { speaker: '성주', text: '자, 이건 내가 직접 걸어 줄게.' },
    { speaker: '나', text: '어...? 이걸 나한테...?' },
  ],
  contest_judges_end: [
    { speaker: '안성재', text: '좋은 요리였습니다. 맛에서 노력이 느껴졌어요.' },
    { speaker: '구익쌤', text: '다들 정말 많이 컸구나. 오늘 대회는 여기까지다!' },
  ],
  contest_celebration: [
    { speaker: '학생', text: '와아아아!' },
    { speaker: '보성', text: '다 같이 한 컷 찍을까?' },
  ],

  // 대회장의 평소 대화
  contest_judge_talk: [
    { speaker: '안성재', text: '요리는 마음이 담겨야 맛있습니다.' },
  ],
  contest_student_a: [{ speaker: '학생', text: '다들 정말 대단하다...' }],
  contest_student_b: [{ speaker: '학생', text: '내년엔 나도 나가 볼래!' }],
};

// ===== 컷신 조각 =====
const prelimGame = {
  type: 'miniGame',
  id: 'contestEasy',
  onSuccess: 'contest_prelim_win',
  onFailure: 'contest_prelim_retry', // 예선은 통과할 때까지 다시 도전
};
const finalGame = {
  type: 'miniGame',
  id: 'contestHard',
  onSuccess: 'contest_final_win',
  onFailure: 'contest_final_lose', // 시간이 지나거나 실패해도 같은 엔딩으로 이어짐
};

// 결승이 끝난 뒤의 공통 연출 (결과와 관계없이 재생)
const contestEnding = [
  { type: 'wait', duration: 0.5 },
  { type: 'moveNpc', npcId: 'friend_seongju', to: { col: 10, row: 9 }, speed: 100 }, // 성주가 플레이어 옆으로 다가옴
  { type: 'dialogue', dialogueId: 'contest_final_medal' },
  { type: 'giveItem', itemId: 'medal_contest' },
  { type: 'setRecord', key: 'contest_medal', value: true },
  { type: 'dialogue', dialogueId: 'contest_judges_end' },
  { type: 'dialogue', dialogueId: 'contest_celebration' },
  { type: 'wait', duration: 1 },
  { type: 'setRecord', key: 'chapter3_done', value: true },
  { type: 'questComplete', questId: 'contest' },
  // 검은 화면 유지 (hold): 다음 챕터의 fadeIn이 나올 때까지 그대로 둠
  { type: 'fadeOut', duration: 2.5, hold: true },
    // 챕터 4로 이어짐: 이미 검은 화면에서 "시간은 빠르게 흘러..." -> 3학년 <졸업 시즌> -> 3학년 6반 교실 -> 시험
  ...chapter4Opening,
];

// 챕터 전환 + 대회 시작 (다른 컷신 끝에 이어 붙일 수 있게 배열로 내보냄)
export const chapter3Opening = [
  ...showChapterTransition({
    timeText: '즐거운 축제였다.',
    title: '2학년',
    subtitle: '<요리대회>',
    whileBlack: [{ type: 'sceneTransition', mapId: 'contest_hall' }],
  }),
  { type: 'questStart', questId: 'contest' },
  { type: 'dialogue', dialogueId: 'contest_intro' },
  { type: 'dialogue', dialogueId: 'contest_prelim_announce' },
  prelimGame,
];

export const cutscenes = {
  chapter3_start: chapter3Opening,

  contest_prelim_retry: [{ type: 'dialogue', dialogueId: 'contest_prelim_retry_talk' }, prelimGame],
  contest_prelim_win: [
    { type: 'dialogue', dialogueId: 'contest_prelim_win_talk' },
    { type: 'wait', duration: 0.5 },
    { type: 'dialogue', dialogueId: 'contest_final_announce' },
    finalGame,
  ],
  contest_final_win: [{ type: 'setRecord', key: 'contest_final_cleared', value: true }, ...contestEnding],
  contest_final_lose: [{ type: 'setRecord', key: 'contest_final_cleared', value: false }, ...contestEnding],
};

export const quests = {
  contest: {
    title: '요리대회',
    objective: '요리대회에 참가하자.',
    type: 'main',
  },
};