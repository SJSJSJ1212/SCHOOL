// 챕터 4 - 졸업식과 엔딩 (게임의 마지막 이벤트)
// 흐름: 검은 화면 -> 졸업식장 -> 호명(한 명씩: 일어남 -> 주인공 옆에서 한마디 -> 단상 -> 졸업장 -> 퇴장) -> 주인공 -> 친구들과 작별 -> END -> 크레딧 -> 감사 문구 -> 타이틀
// 지금까지의 선택이 반영되는 곳 (records):
//   helped_chanhwan / helped_boseong / helped_seongju  축제 때 친구를 도와줬는지 (자기 동아리 친구만 기록됨)
//   contest_final_cleared  요리대회 결승 성공 여부 / certificateExam { passed, score }  자격증 시험
//   route 'rejected'  동아리 면접 탈락 루트
// 저장: graduated, ending_done = true, 졸업장 아이템 diploma
// 대사를 바꾸려면 아래 dialogues의 grad_line_* 를 고치면 됨 (어떤 조건에서 나오는지는 cutscenes의 branch 참고)
import { classSeats, PLAYER_SEAT_COL, SEAT_ROW } from '../../maps/graduationHall.js';

// 같은 사람의 여러 줄을 편하게 쓰기 위한 도우미
const say = (speaker, ...texts) => texts.map((text) => ({ speaker, text }));

// 졸업장을 받는 순서 (가나다순). words: 선택에 따라 마지막 한마디가 달라지는 캐릭터 (없으면 grad_line_<NPC id>)
const GRADUATES = [
  { id: 'friend_gwangbin', name: '광빈' },
  { id: 'friend_minseo', name: '민서' },
  { id: 'friend_minchae', name: '민채' },
  { id: 'friend_boseong', name: '보성', words: 'boseong' },
  { id: 'friend_seongju', name: '성주', words: 'seongju' },
  { id: 'friend_juyong', name: '주용' },
  { id: 'friend_chanhwan', name: '찬환', words: 'chanhwan' },
  { id: 'friend_taehun', name: '태훈', words: 'taehun' },
  { id: 'friend_minji', name: '희정' },
];

export const dialogues = {
  // 호명: grad_call_<NPC id>
  ...Object.fromEntries(
    GRADUATES.map(({ id, name }) => [`grad_call_${id}`, say('구익쌤', `3학년 6반, ${name}.`)])
  ),
  grad_call_player: say('구익쌤', '3학년 6반, {playerName}.'),

  grad_intro: [
    ...say('구익쌤', '지금부터 졸업식을 시작하겠습니다.'),
    ...say('찬환', '...진짜 졸업이네.'),
    ...say('보성', '벌써 눈물 나려고 해.'),
    ...say('구익쌤', '호명하는 학생은 앞으로 나오세요.'),
  ],
  grad_receive: say('구익쌤', '졸업을 축하한다.'),

  // ----- 찬환 (한류애) -----
  grad_line_chanhwan_helped: say('찬환', '고마웠다.', '축제 때 네가 옆에서 도와준 덕분에 정말 즐거운 학교생활이었다.'),
  grad_line_chanhwan_refused: say('찬환', '...솔직히 그때는 좀 서운했다.', '그래도 지나고 보니 다 추억이다. 같이 졸업해서 다행이다.'),
  grad_line_chanhwan_default: say('찬환', '3년 동안 같은 반이라서 든든했다.', '졸업해도 연락하자!'),
  // ----- 보성 (에스코피에) -----
  grad_line_boseong_helped: say('보성', '고마웠어.', '축제 때 네가 옆에서 도와준 덕분에 자신감이 생겼어. 정말 즐거운 학교생활이었어.'),
  grad_line_boseong_refused: say('보성', '...그때 좀 외로웠는데.', '그래도 이렇게 같이 졸업하니까 다 괜찮아졌어.'),
  grad_line_boseong_default: say('보성', '요리대회 예선 때 너한테 지고 나서 더 열심히 했어.', '덕분에 많이 늘었다. 고마워!'),
  // ----- 성주 (늘픔) -----
  grad_line_seongju_helped: say('성주', '...고마웠다. 귀찮다는 말만 했지만.', '붕어 잡던 날, 네가 없었으면 큰일 났을 거다. 덕분에 즐거운 학교생활이었어.'),
  grad_line_seongju_refused: say('성주', '...그때 혼자 붕어빵 구웠던 거 기억나냐.', '귀찮았는데, 이상하게 그날이 오래 기억나더라. 졸업 축하해.'),
  grad_line_seongju_default: say('성주', '결승에서 메달 걸어 줬던 거, 기억나지?', '훌륭한 Dish였어.ㅎ'),
  // ----- 태훈 (탈락 루트의 친구) -----
  grad_line_taehun_rejected: say('태훈', '우리 둘 다 동아리 면접에서 떨어졌었잖아.', '그래도 여기까지 같이 왔네. 고맙다.'),
  grad_line_taehun_default: say('태훈', '1학년 때부터 같이여서 정말 든든했다.', '졸업해도 우리 계속 친구다!'),
  grad_line_taehun_exam_pass: say('태훈', '자격증도 땄다며? 진짜 대단하다.'),
  grad_line_taehun_exam_fail: say('태훈', '자격증은 아쉬웠지만, 다음에 또 도전하면 되지.'),

  // ----- 그 밖의 친구들 (선택과 관계없이 같은 한마디) -----
  grad_line_friend_gwangbin: say('광빈', '맨날 졸기만 했는데 벌써 졸업이네. 깨워 줘서 고마웠어.'),
  grad_line_friend_minseo: say('민서', '너랑 같은 반이라 재밌었어. 졸업해도 지각하지 마!'),
  grad_line_friend_minchae: say('민채', '아 졸업식날에도 피어싱을 잡네...ㅋ'),
  grad_line_friend_juyong: say('주용', '3년 동안 고마웠다. 나중에 네 가게 생기면 꼭 불러라.'),
  grad_line_friend_minji: say('희정', '그동안 고생 많았어. 우리 꼭 다시 모이자!'),

  // ----- 구익쌤: 졸업장 수여와 엔딩 대사 -----
  grad_kim_diploma: say('구익쌤', '{playerName}, 졸업을 축하한다. 자, 졸업장이다.'),
  grad_line_kim_contest_cleared: say('구익쌤', '요리대회 결승에서 끝까지 해내던 모습, 아직도 눈에 선하다.'),
  grad_line_kim_contest_failed: say('구익쌤', '요리대회 결승에서 졌어도 환하게 웃던 모습이 기억에 남는다.'),
  grad_line_kim_festival_helped: say('구익쌤', '축제 때 친구를 먼저 도와주던 네 모습도 기억난다. 마음이 따뜻한 학생이었다.'),
  grad_line_kim_festival_refused: say('구익쌤', '축제 때는 네 일에 집중하던 날도 있었지. 그것도 네 선택이었다.'),
  grad_line_kim_rejected: say('구익쌤', '동아리 면접에서 떨어졌을 때도 다시 일어난 것을 안다.'),
  grad_line_kim_exam_pass: say('구익쌤', '정말 자랑스럽다.', '3년 동안 많이 성장했구나.', '사회에 나가서도 좋은 요리사가 되길 바란다.'),
  grad_line_kim_exam_fail: say('구익쌤', '결과보다 중요한 건 여기까지 포기하지 않고 온 것이다.', '넌 충분히 성장했다.', '앞으로도 계속 도전하길 바란다.'),
  grad_line_kim_exam_none: say('구익쌤', '3년 동안 정말 수고했다.', '넌 충분히 성장했다.', '어디서든 좋은 요리사가 되길 바란다.'),

  // ----- 마지막 장면: 친구들과 작별 -----
  grad_final_friends: [
    ...say('해설', '졸업장을 든 채, 친구들을 바라본다.'),
    ...say('찬환', '졸업 축하해!'),
    ...say('보성', '수고했어!'),
    ...say('성주', '...잘 가라. 아니, 또 보자.'),
    ...say('태훈', '우리 계속 연락하자!'),
    ...say('해설', '친구들이 웃으며 손을 흔든다.'),
  ],

  // 졸업식장에서 말을 걸었을 때 (평소 대화)
  grad_kim_talk: say('구익쌤', '자, 모두 자리에 앉아 주세요.'),
  grad_talk_friend_gwangbin: say('광빈', '졸업이라니, 실감이 안 나.'),
  grad_talk_friend_minseo: say('민서', '다 같이 졸업해서 다행이야.'),
  grad_talk_friend_minchae: say('민채', '아 졸업식날에도 피어싱을 잡네...ㅋ'),
  grad_talk_friend_boseong: say('보성', '눈물 참는 중...'),
  grad_talk_friend_seongju: say('성주', '빨리 끝나면 좋겠는데... 아니, 천천히 끝나도 괜찮다.'),
  grad_talk_friend_juyong: say('주용', '3년이 순식간이었네.'),
  grad_talk_friend_chanhwan: say('찬환', '심장 뛴다.'),
  grad_talk_friend_taehun: say('태훈', '우리 졸업이다!'),
  grad_talk_friend_minji: say('희정', '모두 수고했어.'),
  grad_student_talk: say('학생', '졸업식은 언제 해도 울컥하네요.'),
};

// ===== 컷신 도우미 =====
const WALK_SPEED = 150; // 주인공
const FRIEND_SPEED = 300; // 친구들
const AISLE_COL = 1; // 왼쪽 통로
const BACK_ROW = 14; // 좌석 뒤쪽 길
const FRONT_ROW = 6; // 좌석 앞쪽 길
const STAGE_COL = 12; // 졸업장을 받는 자리
const STAGE_ROW = 3;
const EXIT_COL = 26; // 맵 밖(오른쪽): 걸어가면 화면에서 사라짐

// 지금 있는 열 -> 뒤쪽 길 -> 통로 -> 앞쪽 길 -> 연단 (컷신 중에는 충돌을 확인하지 않으므로 빈 길만 지남)
function walkToStage(move, fromCol) {
  return [
    move({ col: fromCol, row: BACK_ROW }),
    move({ col: AISLE_COL, row: BACK_ROW }),
    move({ col: AISLE_COL, row: FRONT_ROW }),
    move({ col: STAGE_COL, row: FRONT_ROW }),
    move({ col: STAGE_COL, row: STAGE_ROW }),
  ];
}

// 친구 한 명의 차례: 호명 -> 자리에서 일어남 -> 주인공 옆 -> 마지막 한마디 -> 단상 -> 졸업장 -> 퇴장
function graduateSteps({ id, words }) {
  const move = (to) => ({ type: 'moveNpc', npcId: id, to, speed: FRIEND_SPEED });
  const seatCol = classSeats[id];
  const besideCol = PLAYER_SEAT_COL + (seatCol < PLAYER_SEAT_COL ? -1 : 1); // 자기 자리와 가까운 쪽 옆

  return [
    { type: 'cameraFocus', target: { npcId: id } },
    { type: 'dialogue', dialogueId: `grad_call_${id}` },
    // 자리에서 일어남 (한 칸 뒤로 물러섬)
    move({ col: seatCol, row: SEAT_ROW + 1 }),
    { type: 'wait', duration: 0.3 },
    // 주인공 옆으로 이동해서 마지막 한마디
    move({ col: seatCol, row: BACK_ROW }),
    move({ col: besideCol, row: BACK_ROW }),
    move({ col: besideCol, row: SEAT_ROW }),
    words
      ? { type: 'branch', cases: [{ cutscene: `grad_last_${words}` }] } // 플레이어의 선택에 따라 달라짐
      : { type: 'dialogue', dialogueId: `grad_line_${id}` },
    // 단상에서 졸업장을 받고 퇴장
    ...walkToStage(move, besideCol),
    // 졸업장을 받는 소리와 짧은 박수
    { type: 'se', id: 'diploma' },
    { type: 'se', id: 'applause', volume: 0.6, duration: 2.5 },
    { type: 'dialogue', dialogueId: 'grad_receive' },
    move({ col: EXIT_COL, row: STAGE_ROW }),
  ];
}

// 자기 동아리 친구의 한마디: 도와줬으면 helped, 거절했으면 refused, 그 외에는 default
function clubFriendWords(key, club, helpedKey) {
  const when = (value) => ({ club, record: { key: helpedKey, value } });
  return {
    [`grad_last_${key}`]: [
      {
        type: 'branch',
        cases: [
          { when: when(true), cutscene: `grad_${key}_helped` },
          { when: when(false), cutscene: `grad_${key}_refused` },
          { cutscene: `grad_${key}_default` },
        ],
      },
    ],
    ...lineCutscenes(key, ['helped', 'refused', 'default']),
  };
}

// grad_<key>_<variant> 컷신 = 같은 이름의 대사 한 개를 재생
function lineCutscenes(key, variants) {
  return Object.fromEntries(
    variants.map((variant) => [`grad_${key}_${variant}`, [{ type: 'dialogue', dialogueId: `grad_line_${key}_${variant}` }]])
  );
}

const examWhen = (passed) => ({ record: { key: 'certificateExam', path: 'passed', value: passed } });
const dialogueStep = (dialogueId) => [{ type: 'dialogue', dialogueId }];

// ===== 주인공 차례: 걸어가서 졸업장을 받음 =====
const playerSteps = [
  { type: 'cameraFocus', target: 'player' },
  { type: 'dialogue', dialogueId: 'grad_call_player' },
  ...walkToStage((to) => ({ type: 'movePlayer', to, speed: WALK_SPEED }), PLAYER_SEAT_COL),
  { type: 'dialogue', dialogueId: 'grad_kim_diploma' },
  // 주인공이 졸업장을 받을 때는 박수를 끝까지 들려 줌
  { type: 'se', id: 'diploma' },
  { type: 'se', id: 'applause' },
  { type: 'giveItem', itemId: 'diploma' },
  { type: 'setRecord', key: 'graduated', value: true },
  // 구익쌤의 엔딩 대사: 요리대회 -> 축제 -> 면접 -> 자격증 순서 (해당하는 것만 나옴)
  { type: 'branch', cases: [
    { when: { record: { key: 'contest_final_cleared', value: true } }, cutscene: 'grad_kim_contest_cleared' },
    { when: { record: { key: 'contest_final_cleared', value: false } }, cutscene: 'grad_kim_contest_failed' },
  ] },
  { type: 'branch', cases: [
    ...['hanryuae:helped_chanhwan', 'escoffier:helped_boseong', 'neulpum:helped_seongju'].flatMap((pair) => {
      const [club, key] = pair.split(':');
      return [
        { when: { club, record: { key, value: true } }, cutscene: 'grad_kim_festival_helped' },
        { when: { club, record: { key, value: false } }, cutscene: 'grad_kim_festival_refused' },
      ];
    }),
  ] },
  { type: 'branch', cases: [{ when: { route: 'rejected' }, cutscene: 'grad_kim_rejected' }] },
  { type: 'branch', cases: [
    { when: examWhen(true), cutscene: 'grad_kim_exam_pass' },
    { when: examWhen(false), cutscene: 'grad_kim_exam_fail' },
    { cutscene: 'grad_kim_exam_none' },
  ] },
];

// ===== 마지막 장면: 친구들과 작별 -> END -> 크레딧 -> 타이틀 =====
const finaleSteps = [
  // 졸업장을 받고 나간 친구들이 연단 앞에 모여 있음
  { type: 'cameraFocus', target: { col: 12, row: 5 } },
  ...GRADUATES.map(({ id }, index) => ({ type: 'moveNpc', npcId: id, to: { col: 5 + index * 2, row: FRONT_ROW }, instant: true })),
  { type: 'dialogue', dialogueId: 'grad_final_friends' },
  { type: 'wait', duration: 2 }, // 잠시 정적
  { type: 'setRecord', key: 'ending_done', value: true },
  { type: 'questComplete', questId: 'graduation' },
  { type: 'fadeOut', duration: 4 },
  { type: 'wait', duration: 1 },
  // END: 자격증 결과에 따라 부제목이 달라짐
  { type: 'branch', cases: [
    { when: examWhen(true), cutscene: 'grad_end_title_pass' },
    { when: examWhen(false), cutscene: 'grad_end_title_fail' },
    { cutscene: 'grad_end_title_default' },
  ] },
  { type: 'wait', duration: 0.8 },
  { type: 'bgm', id: 'credits' }, // 졸업식과 같은 곡이면 이어서 재생됨
  { type: 'credits' },
  { type: 'bgm', stop: true, fade: 2 }, // 크레딧이 끝나면 서서히 꺼짐
  { type: 'wait', duration: 1 },
  { type: 'showTitle', text: '플레이해주셔서 감사합니다.', duration: 3.5 },
  { type: 'wait', duration: 1 },
  { type: 'returnToTitle' },
];

// 송도 바닷가 이벤트(songdoWalk.js)의 beach_end 끝(검은 화면)에서 이어 붙임
export const graduationOpening = [
  { type: 'sceneTransition', mapId: 'graduation_hall' },
  { type: 'wait', duration: 1 },
  { type: 'fadeIn', duration: 2 },
  { type: 'questStart', questId: 'graduation' },
  { type: 'cameraFocus', target: { col: 12, row: 4 } },
  { type: 'dialogue', dialogueId: 'grad_intro' },
  ...GRADUATES.flatMap(graduateSteps),
  ...playerSteps,
  ...finaleSteps,
];

export const cutscenes = {
  graduation_start: graduationOpening, // 졸업식만 따로 재생해 볼 때 사용

  // 친구들의 마지막 한마디 (조건에 맞는 것이 재생됨)
  ...clubFriendWords('chanhwan', 'hanryuae', 'helped_chanhwan'),
  ...clubFriendWords('boseong', 'escoffier', 'helped_boseong'),
  ...clubFriendWords('seongju', 'neulpum', 'helped_seongju'),
  grad_last_taehun: [
    { type: 'branch', cases: [
      { when: { route: 'rejected' }, cutscene: 'grad_taehun_rejected' },
      { cutscene: 'grad_taehun_default' },
    ] },
    { type: 'branch', cases: [
      { when: examWhen(true), cutscene: 'grad_taehun_exam_pass' },
      { when: examWhen(false), cutscene: 'grad_taehun_exam_fail' },
    ] },
  ],
  ...lineCutscenes('taehun', ['rejected', 'default', 'exam_pass', 'exam_fail']),

  // 구익쌤 대사 조각
  grad_kim_contest_cleared: dialogueStep('grad_line_kim_contest_cleared'),
  grad_kim_contest_failed: dialogueStep('grad_line_kim_contest_failed'),
  grad_kim_festival_helped: dialogueStep('grad_line_kim_festival_helped'),
  grad_kim_festival_refused: dialogueStep('grad_line_kim_festival_refused'),
  grad_kim_rejected: dialogueStep('grad_line_kim_rejected'),
  grad_kim_exam_pass: dialogueStep('grad_line_kim_exam_pass'),
  grad_kim_exam_fail: dialogueStep('grad_line_kim_exam_fail'),
  grad_kim_exam_none: dialogueStep('grad_line_kim_exam_none'),

  // END 화면 (부제목은 자격증 결과에 따라)
  grad_end_title_pass: [{ type: 'showTitle', text: 'END', subtitle: '자격증을 손에 쥔 채, 새로운 길로.', duration: 4 }],
  grad_end_title_fail: [{ type: 'showTitle', text: 'END', subtitle: '다시 도전할 날을 기다리며.', duration: 4 }],
  grad_end_title_default: [{ type: 'showTitle', text: 'END', duration: 4 }],
};

export const quests = {
  graduation: {
    title: '졸업식',
    objective: '졸업식에 참석하자.',
    type: 'main',
  },
};