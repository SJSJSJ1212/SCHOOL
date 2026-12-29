// 컷신 데이터: 컷신 id -> Action 목록 (위에서부터 순서대로 실행)
// 사용할 수 있는 type은 story/actions/actionTypes.js 참고
// 위치는 모두 타일 칸(col, row)

// 시작 컷신 (맵 B): 김 선생님의 환영, 보성 등장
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
  // 강당으로 이동: 플레이어는 객석, 태훈과 보성은 양옆
  { type: 'sceneTransition', mapId: 'auditorium', spawn: { col: 14, row: 13 } },
  { type: 'wait', duration: 1 },

  // 1. 한식동아리 '한류애'
  { type: 'cameraFocus', target: { npcId: 'club_hanryuae_leader' }, duration: 0.8 },
  { type: 'moveNpc', npcId: 'club_hanryuae_leader', to: { col: 15, row: 5 }, speed: 90 },
  { type: 'dialogue', dialogueId: 'speech_hanryuae' },
  { type: 'dialogue', dialogueId: 'reaction_taehun' },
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
  { type: 'dialogue', dialogueId: 'reaction_seongju' },
  { type: 'moveNpc', npcId: 'club_neulpum_leader', to: { col: 19, row: 2 }, speed: 90 },
  { type: 'wait', duration: 0.5 },

  // 마무리: 선생님의 말 후 퀘스트 시작
  { type: 'cameraFocus', target: { npcId: 'teacher_kim' }, duration: 0.6 },
  { type: 'dialogue', dialogueId: 'club_intro_end' },
  { type: 'questStart', questId: 'choose_club' },
];

export const cutscenes = {
  // 게임 시작 시 재생되는 컷신: 시작 컷신 + 동아리 소개 연설
  intro_test: [...prologue, ...clubIntro],
  // 동아리 소개 연설만 따로 재생할 때 사용
  club_intro: clubIntro,
};