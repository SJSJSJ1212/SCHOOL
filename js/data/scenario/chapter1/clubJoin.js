// 챕터 1 - 퀘스트 1: 동아리에 가입하자 (동아리실 방문 -> 지원 -> 면접 -> 합격/불합격)
// 이 파일에 있는 것: 대화, 컷신(interview_*, interview_pass_*, interview_fail_*), 퀘스트(choose_club)
// 다른 파일에서 가져오는 것: 동아리장 소개 연설(opening.js), 합격 후 이어지는 중간고사 공지(midterm.js)
import { speechHanryuae, speechEscoffier, speechNeulpum } from './opening.js';
import { midtermAnnounce } from './midterm.js';

export const dialogues = {
  // ===== 동아리 가입: 동아리장 (동아리실에서 말을 걸었을 때) =====
  // 기본: 소개 연설 + 지원 의사 확인. '지원한다'를 고르면 면접 컷신이 시작됨
  hanryuae_room_talk: [
    ...speechHanryuae,
    {
      speaker: '한류애 동아리장',
      text: '우리 동아리에 지원하시겠습니까?',
      choices: [
        { text: '지원한다.', value: 'apply', cutscene: 'interview_hanryuae' },
        { text: '나중에 다시 온다.', value: 'later' },
      ],
    },
  ],
  escoffier_room_talk: [
    ...speechEscoffier,
    {
      speaker: '에스코피에 동아리장',
      text: '우리 동아리에 지원하시겠습니까?',
      choices: [
        { text: '지원한다.', value: 'apply', cutscene: 'interview_escoffier' },
        { text: '나중에 다시 온다.', value: 'later' },
      ],
    },
  ],
  neulpum_room_talk: [
    ...speechNeulpum,
    {
      speaker: '늘픔 동아리장',
      text: '우리 동아리에 지원하시겠습니까?',
      choices: [
        { text: '지원한다.', value: 'apply', cutscene: 'interview_neulpum' },
        { text: '나중에 다시 온다.', value: 'later' },
      ],
    },
  ],
  // 이 동아리에 합격한 뒤 (임시 대사)
  hanryuae_leader_member: [
    { speaker: '한류애 동아리장', text: '우리 동아리의 부원이 된 걸 다시 한번 환영합니다.' },
  ],
  escoffier_leader_member: [
    { speaker: '에스코피에 동아리장', text: '우리 동아리의 부원이 된 걸 다시 한번 환영합니다.' },
  ],
  neulpum_leader_member: [
    { speaker: '늘픔 동아리장', text: '우리 동아리의 부원이 된 걸 다시 한번 환영합니다.' },
  ],
  // 지원할 수 없을 때: 이미 지원을 마쳤을 때 (다른 동아리에 합격했거나, 불합격한 뒤) (임시 대사)
  hanryuae_leader_closed: [
    { speaker: '한류애 동아리장', text: '지원은 한 번만 할 수 있어요. 이미 지원을 마치셨군요.' },
  ],
  escoffier_leader_closed: [
    { speaker: '에스코피에 동아리장', text: '지원은 한 번만 할 수 있어요. 이미 지원을 마치셨군요.' },
  ],
  neulpum_leader_closed: [
    { speaker: '늘픔 동아리장', text: '지원은 한 번만 할 수 있어요. 이미 지원을 마치셨군요.' },
  ],

  // ===== 동아리 가입: 면접 (질문 하나, 정답은 마지막 선택지) =====
  // 선택지의 cutscene: 정답이면 합격 컷신, 오답이면 불합격 컷신
  interview_question_hanryuae: [
    { speaker: '한류애 동아리장', text: '다음 지원자, 면접을 시작하겠습니다.' },
    {
      speaker: '한류애 동아리장',
      text: '만들 줄 아는 음식은?',
      choices: [
        { text: '라면', value: 'ramen', cutscene: 'interview_fail_hanryuae' },
        { text: '햇반', value: 'hatbahn', cutscene: 'interview_fail_hanryuae' },
        { text: '간장계란밥', value: 'soy_egg_rice', cutscene: 'interview_fail_hanryuae' },
        { text: '김치찌개', value: 'kimchi_stew', cutscene: 'interview_pass_hanryuae' },
      ],
    },
  ],
  interview_question_escoffier: [
    { speaker: '에스코피에 동아리장', text: '다음 지원자, 면접을 시작하겠습니다.' },
    {
      speaker: '에스코피에 동아리장',
      text: '만들 줄 아는 음식은?',
      choices: [
        { text: '라면', value: 'ramen', cutscene: 'interview_fail_escoffier' },
        { text: '햇반', value: 'hatbahn', cutscene: 'interview_fail_escoffier' },
        { text: '간장계란밥', value: 'soy_egg_rice', cutscene: 'interview_fail_escoffier' },
        { text: '알리오 올리오', value: 'aglio_olio', cutscene: 'interview_pass_escoffier' },
      ],
    },
  ],
  interview_question_neulpum: [
    { speaker: '늘픔 동아리장', text: '다음 지원자, 면접을 시작하겠습니다.' },
    {
      speaker: '늘픔 동아리장',
      text: '만들 줄 아는 음식은?',
      choices: [
        { text: '라면', value: 'ramen', cutscene: 'interview_fail_neulpum' },
        { text: '햇반', value: 'hatbahn', cutscene: 'interview_fail_neulpum' },
        { text: '간장계란밥', value: 'soy_egg_rice', cutscene: 'interview_fail_neulpum' },
        { text: '스시', value: 'sushi', cutscene: 'interview_pass_neulpum' },
      ],
    },
  ],

  // ===== 동아리 가입: 먼저 면접을 보는 메인 캐릭터들 (세부 질문은 임시 대사) =====
  // 한류애: 찬환은 합격, 태훈은 불합격
  interview_chanhwan_hanryuae: [
    { speaker: '한류애 동아리장', text: '간단히 자기소개와 지원 동기를 말씀해 주세요.' },
    { speaker: '찬환', text: '한식을 제대로 배워서 새로운 메뉴를 만들어 보고 싶습니다.' },
    { speaker: '한류애 동아리장', text: '좋은 동기네요. 합격입니다.' },
  ],
  interview_taehun_hanryuae: [
    { speaker: '한류애 동아리장', text: '자신의 단점이 무엇인가요?' },
    { speaker: '태훈', text: '저는 단점이 없는 게 단점인 것 같습니다.' },
    { speaker: '한류애 동아리장', text: '자신을 객관적으로 돌아볼 줄 아는 것도 중요한 능력입니다.' },
    { speaker: '한류애 동아리장', text: '아쉽지만 이번에는 불합격입니다.' },
    { speaker: '태훈', text: '네...? 아, 아니... 그게 그런 뜻이 아니라...' },
  ],
  // 에스코피에: 보성은 합격
  interview_boseong_escoffier: [
    { speaker: '에스코피에 동아리장', text: '장점이 무엇인가요?' },
    { speaker: '보성', text: '얼굴인 것 같습니다!' },
    { speaker: '에스코피에 동아리장', text: '엄... 자신감은 높네요.' },
    { speaker: '에스코피에 동아리장', text: '...그래도 합격입니다.' },
    { speaker: '보성', text: '앗싸! 감사합니다!' },
  ],
  // 늘픔: 성주는 합격
  interview_seongju_neulpum: [
    { speaker: '늘픔 동아리장', text: '잘하는 요리가 무엇인가요?' },
    { speaker: '성주', text: '음... 불닭...?' },
    { speaker: '늘픔 동아리장', text: '...' },
    { speaker: '늘픔 동아리장', text: '합격!!!' },
    { speaker: '성주', text: '어... 어? 제가요...? 감사합니다...?' },
  ],

  // ===== 동아리 가입: 플레이어 합격 (동아리장 -> 메인 캐릭터 환영, 임시 대사) =====
  interview_passed_hanryuae: [
    { speaker: '한류애 동아리장', text: '합격입니다.' },
  ],
  interview_welcome_hanryuae: [
    { speaker: '찬환', text: '앞으로 잘 부탁해.' },
  ],
  interview_passed_escoffier: [
    { speaker: '에스코피에 동아리장', text: '합격입니다.' },
  ],
  interview_welcome_escoffier: [
    { speaker: '보성', text: '앞으로 잘 부탁해.' },
  ],
  interview_passed_neulpum: [
    { speaker: '늘픔 동아리장', text: '합격입니다.' },
  ],
  interview_welcome_neulpum: [
    { speaker: '성주', text: '앞으로 잘 부탁해.' },
  ],

  // ===== 동아리 가입: 불합격 =====
  interview_failed_hanryuae: [
    { speaker: '한류애 동아리장', text: '아쉽지만 이번에는 불합격입니다.' },
  ],
  interview_failed_escoffier: [
    { speaker: '에스코피에 동아리장', text: '아쉽지만 이번에는 불합격입니다.' },
  ],
  interview_failed_neulpum: [
    { speaker: '늘픔 동아리장', text: '아쉽지만 이번에는 불합격입니다.' },
  ],

  // 동아리실 메인 캐릭터 (찬환, 보성은 TODO: 실제 대사로 교체)
  chanhwan_club_intro: [
    { speaker: '찬환', text: 'TODO' },
  ],
  boseong_club_intro: [
    { speaker: '보성', text: 'TODO' },
  ],
  seongju_club_intro: [
    { speaker: '성주', text: '돈까스 좋아해?' },
    { speaker: '성주', text: '난 좋아해!' },
  ],
};

// 동아리 면접 컷신 세트 (면접 / 합격 / 불합격). 동아리마다 구조가 같아서 한 번에 만듦
//   club: 동아리 id, interviewMap: 면접실 맵 id, clubMap: 동아리실 맵 id
//   mainId: 동아리의 메인 캐릭터 id (플레이어가 합격하면 다가와서 환영)
//   candidates: 플레이어보다 먼저 면접을 보는 후보들 (순서대로)
//     { npcId, dialogueId(면접 대화), leaveTo(면접 후 가는 위치) }
const DESK_FRONT = { col: 9, row: 7 }; // 면접관 책상 앞

function clubInterview({ club, interviewMap, clubMap, mainId, candidates }) {
  // 후보 한 명: 책상 앞으로 나감 -> 면접 -> 대기석으로 돌아감
  const candidateSteps = candidates.flatMap((candidate) => [
    { type: 'moveNpc', npcId: candidate.npcId, to: DESK_FRONT, speed: 100 },
    { type: 'dialogue', dialogueId: candidate.dialogueId },
    { type: 'moveNpc', npcId: candidate.npcId, to: candidate.leaveTo, speed: 100, first: 'x' },
  ]);

  return {
    // 동아리실에서 '지원한다'를 고르면 재생: 면접실로 이동 -> 먼저 온 후보들의 면접 -> 플레이어 면접 질문
    // 질문의 선택지가 합격/불합격 컷신을 이어서 재생함 (dialogues.js의 cutscene 항목)
    [`interview_${club}`]: [
      { type: 'sceneTransition', mapId: interviewMap },
      { type: 'wait', duration: 0.5 },
      ...candidateSteps,
      { type: 'movePlayer', to: DESK_FRONT, speed: 120 },
      { type: 'wait', duration: 0.5 },
      { type: 'dialogue', dialogueId: `interview_question_${club}` },
    ],
    // 합격: 동아리장의 말 -> 메인 캐릭터가 다가옴 -> 가입(저장) -> 퀘스트 완료 -> 시간이 흐른 뒤 교실에서 중간고사 공지
    [`interview_pass_${club}`]: [
      { type: 'dialogue', dialogueId: `interview_passed_${club}` },
      { type: 'moveNpc', npcId: mainId, to: { col: 10, row: 7 }, speed: 100 },
      { type: 'dialogue', dialogueId: `interview_welcome_${club}` },
      { type: 'joinClub', clubId: club },
      { type: 'questComplete', questId: 'quest_explore' }, // 학교 둘러보기도 여기서 마무리
      { type: 'questComplete', questId: 'choose_club' },
      ...midtermAnnounce,
    ],
    // 불합격: 동아리장의 말 -> 탈락 루트 기록(저장) -> 동아리실로 복귀
    [`interview_fail_${club}`]: [
      { type: 'dialogue', dialogueId: `interview_failed_${club}` },
      { type: 'rejectClub', clubId: club },
      { type: 'sceneTransition', mapId: clubMap },
    ],
  };
}

export const cutscenes = {
  ...clubInterview({
    club: 'hanryuae', interviewMap: 'interview_room_hanryuae', clubMap: 'club_hanryuae', mainId: 'friend_chanhwan',
    candidates: [
      { npcId: 'friend_chanhwan', dialogueId: 'interview_chanhwan_hanryuae', leaveTo: { col: 16, row: 11 } },
      { npcId: 'friend_taehun', dialogueId: 'interview_taehun_hanryuae', leaveTo: { col: 2, row: 11 } },
    ],
  }),
  ...clubInterview({
    club: 'escoffier', interviewMap: 'interview_room_escoffier', clubMap: 'club_escoffier', mainId: 'friend_boseong',
    candidates: [
      { npcId: 'friend_boseong', dialogueId: 'interview_boseong_escoffier', leaveTo: { col: 16, row: 11 } },
    ],
  }),
  ...clubInterview({
    club: 'neulpum', interviewMap: 'interview_room_neulpum', clubMap: 'club_neulpum', mainId: 'friend_seongju',
    candidates: [
      { npcId: 'friend_seongju', dialogueId: 'interview_seongju_neulpum', leaveTo: { col: 16, row: 11 } },
    ],
  }),
};

export const quests = {
  // 동아리 소개 컷신이 끝나면 시작되는 퀘스트 (합격하면 완료됨)
  choose_club: {
    title: '동아리에 가입하자',
    objective: '왼쪽 동아리실에서 동아리를 선택하세요.', // [수정] 동아리 설명회 후 안내 문구
    type: 'main',
  },
};