// 컷신 데이터: 컷신 id -> Action 목록 (위에서부터 순서대로 실행)
// 사용할 수 있는 type은 story/actions/actionTypes.js 참고
// 위치는 모두 타일 칸(col, row)

// 시작 컷신 (맵 B): 구익쌤의 환영, 보성 등장
const prologue = [
  // 맵 B로 이동해서 시작
  { type: 'sceneTransition', mapId: 'mapB', spawn: { col: 20, row: 9 } },
  // 보성을 화면 밖(맵 왼쪽 끝)에 미리 세워 둠 (instant: 바로 이동)
  { type: 'moveNpc', npcId: 'friend_boseong', to: { col: 1, row: 9 }, instant: true },

  { type: 'dialogue', dialogueId: 'cutscene_kim_welcome' },
  { type: 'movePlayer', to: { col: 16, row: 9 }, speed: 90 },

  // 카메라가 보성을 비추고, 보성이 걸어옴 (카메라는 계속 보성을 따라감)
  { type: 'cameraFocus', target: { npcId: 'friend_boseong' }, duration: 1.5 },
  { type: 'moveNpc', npcId: 'friend_boseong', to: { col: 12, row: 9 }, speed: 80 },
  { type: 'dialogue', dialogueId: 'cutscene_boseong_hello' },

  { type: 'questStart', questId: 'quest_explore' },
  { type: 'progress', progressId: 'prologue_done' },
  // 컷신이 끝나면 카메라는 자동으로 플레이어를 다시 따라감
];

// 동아리 소개 연설 (강당): 동아리장 세 명이 차례로 앞으로 나와 소개
// 동아리장은 무대 뒤쪽(맵 데이터의 위치)에서 앞쪽(15, 5)으로 나왔다가 돌아감
const clubIntro = [
  // 강당으로 이동: 플레이어는 객석 가운데, 태훈, 찬환, 보성, 성주는 양옆에 앉아 있음
  { type: 'sceneTransition', mapId: 'auditorium', spawn: { col: 14, row: 13 } },
  { type: 'wait', duration: 1 },

  // 1. 한식동아리 '한류애'
  { type: 'cameraFocus', target: { npcId: 'club_hanryuae_leader' }, duration: 0.8 },
  { type: 'moveNpc', npcId: 'club_hanryuae_leader', to: { col: 15, row: 5 }, speed: 90 },
  { type: 'dialogue', dialogueId: 'speech_hanryuae' },
  { type: 'dialogue', dialogueId: 'reaction_hanryuae' },
  { type: 'moveNpc', npcId: 'club_hanryuae_leader', to: { col: 11, row: 2 }, speed: 90 },
  { type: 'wait', duration: 0.5 },

  // 2. 양식동아리 '에스코피에'
  { type: 'cameraFocus', target: { npcId: 'club_escoffier_leader' }, duration: 0.8 },
  { type: 'moveNpc', npcId: 'club_escoffier_leader', to: { col: 15, row: 5 }, speed: 90 },
  { type: 'dialogue', dialogueId: 'speech_escoffier' },
  { type: 'dialogue', dialogueId: 'reaction_boseong' },
  { type: 'moveNpc', npcId: 'club_escoffier_leader', to: { col: 15, row: 2 }, speed: 90 },
  { type: 'wait', duration: 0.5 },

  // 3. 일식동아리 '늘픔'
  { type: 'cameraFocus', target: { npcId: 'club_neulpum_leader' }, duration: 0.8 },
  { type: 'moveNpc', npcId: 'club_neulpum_leader', to: { col: 15, row: 5 }, speed: 90 },
  { type: 'dialogue', dialogueId: 'speech_neulpum' },
  { type: 'dialogue', dialogueId: 'reaction_player' },
  { type: 'moveNpc', npcId: 'club_neulpum_leader', to: { col: 19, row: 2 }, speed: 90 },
  { type: 'wait', duration: 0.5 },

  // 마무리: 선생님의 말 후 퀘스트 시작
  { type: 'cameraFocus', target: { npcId: 'teacher_kim' }, duration: 0.6 },
  { type: 'dialogue', dialogueId: 'club_intro_end' },
  { type: 'questStart', questId: 'choose_club' },
];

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
    { type: 'moveNpc', npcId: candidate.npcId, to: candidate.leaveTo, speed: 100 },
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
    // 합격: 동아리장의 말 -> 메인 캐릭터가 다가옴 -> 가입(저장) -> 퀘스트 완료 -> 동아리실로 복귀
    [`interview_pass_${club}`]: [
      { type: 'dialogue', dialogueId: `interview_passed_${club}` },
      { type: 'moveNpc', npcId: mainId, to: { col: 10, row: 7 }, speed: 100 },
      { type: 'dialogue', dialogueId: `interview_welcome_${club}` },
      { type: 'joinClub', clubId: club },
      { type: 'questComplete', questId: 'choose_club' },
      { type: 'sceneTransition', mapId: clubMap },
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
  // 게임 시작 시 재생되는 컷신: 시작 컷신 + 동아리 소개 연설
  intro_test: [...prologue, ...clubIntro],
  // 동아리 소개 연설만 따로 재생할 때 사용
  club_intro: clubIntro,

  // 동아리 가입 면접 (한식 / 양식 / 일식)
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