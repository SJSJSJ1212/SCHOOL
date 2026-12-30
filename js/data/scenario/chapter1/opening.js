// 챕터 1 - 오프닝: 시작 컷신(구익쌤의 환영, 보성 등장) + 강당 동아리 소개 연설
// 이 파일에 있는 것: 대화, 컷신(intro_test, club_intro), 퀘스트(quest_explore)

// 동아리장의 소개 연설: 무대 컷신과 동아리실 대화에서 함께 사용
export const speechHanryuae = [
  { speaker: '한류애 동아리장', text: "안녕하세요. 한식동아리 '한류애'입니다." },
  { speaker: '한류애 동아리장', text: '전통을 배우는 것에서 끝나지 않습니다.' },
  { speaker: '한류애 동아리장', text: '우리는 전통을 이해하고, 새로운 한식을 만들어 갑니다.' },
  { speaker: '한류애 동아리장', text: '관심 있다면 언제든 찾아오세요.' },
];
export const speechEscoffier = [
  { speaker: '에스코피에 동아리장', text: '안녕하세요.' },
  { speaker: '에스코피에 동아리장', text: "양식동아리 '에스코피에'입니다." },
  { speaker: '에스코피에 동아리장', text: '창의적인 요리와 다양한 기술을 배우고 싶다면' },
  { speaker: '에스코피에 동아리장', text: '우리와 함께 최고의 셰프를 목표로 합시다.' },
];
export const speechNeulpum = [
  { speaker: '늘픔 동아리장', text: '안녕하세요.' },
  { speaker: '늘픔 동아리장', text: "일식동아리 '늘픔'입니다." },
  { speaker: '늘픔 동아리장', text: '정교함과 기본기를 가장 중요하게 생각합니다.' },
  { speaker: '늘픔 동아리장', text: '한 칼, 한 접시까지 최고의 완성도를 추구합니다.' },
];

export const dialogues = {
  // 시작 컷신
  cutscene_kim_welcome: [
    { speaker: '구익쌤', text: '{playerName:vocative}, 학교에 온 걸 환영한다.' },
  ],
  cutscene_boseong_hello: [
    { speaker: '보성', text: '안녕! 난 보성이야.' },
  ],

  // 동아리 소개 컷신: 동아리장 연설
  speech_hanryuae: speechHanryuae,
  speech_escoffier: speechEscoffier,
  speech_neulpum: speechNeulpum,
  // 동아리 소개 컷신: 친구 반응
  // 한류애 소개 후: 태훈 -> 찬환 순서로 반응
  reaction_hanryuae: [
    { speaker: '태훈', text: '젤 들어가기 쉬워보이노 ㅋㅋ' },
    { speaker: '찬환', text: '비빔밥이 야르긴해~' },
  ],
  reaction_boseong: [
    { speaker: '보성', text: '가오는 양식이지 ㅋㅋ' },
  ],
  reaction_player: [
    { speaker: '{playerName}', text: '가면 스시 줄려나?' },
  ],
  // 동아리 소개 컷신: 마무리
  club_intro_end: [
    { speaker: '구익쌤', text: '이제 자유롭게 학교를 둘러보고 원하는 동아리를 선택하세요.' },
  ],
};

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
  { type: 'moveNpc', npcId: 'club_hanryuae_leader', to: { col: 11, row: 2 }, speed: 90, first: 'x' },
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
  { type: 'moveNpc', npcId: 'club_neulpum_leader', to: { col: 19, row: 2 }, speed: 90, first: 'x' },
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

export const quests = {
  // 시작 컷신에서 시작되는 퀘스트 (동아리 합격 컷신에서 완료됨)
  quest_explore: {
    title: '학교 둘러보기',
    objective: '학교를 둘러보자',
    type: 'main',
  },
};