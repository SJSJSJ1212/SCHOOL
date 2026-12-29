// 대화 데이터: dialogueId별 대사 배열
// choices: 최대 4개. text(표시), value(결과 값), next(다음 dialogueId, 생략 가능),
//          cutscene(고르면 재생할 컷신 id, 생략 가능)
// 대사(speaker, text, 선택지)에서 {변수}를 쓸 수 있음 (story/textFormat.js 참고)
//   {playerName}           플레이어 이름
//   {playerName:vocative}  이름 + 야/아 (받침에 따라 자동)  예) 철수야 / 민준아

// 동아리장의 소개 연설: 무대 컷신과 동아리실 대화에서 함께 사용
const speechHanryuae = [
  { speaker: '한류애 동아리장', text: "안녕하세요. 한식동아리 '한류애'입니다." },
  { speaker: '한류애 동아리장', text: '전통을 배우는 것에서 끝나지 않습니다.' },
  { speaker: '한류애 동아리장', text: '우리는 전통을 이해하고, 새로운 한식을 만들어 갑니다.' },
  { speaker: '한류애 동아리장', text: '관심 있다면 언제든 찾아오세요.' },
];
const speechEscoffier = [
  { speaker: '에스코피에 동아리장', text: '안녕하세요.' },
  { speaker: '에스코피에 동아리장', text: "양식동아리 '에스코피에'입니다." },
  { speaker: '에스코피에 동아리장', text: '창의적인 요리와 다양한 기술을 배우고 싶다면' },
  { speaker: '에스코피에 동아리장', text: '우리와 함께 최고의 셰프를 목표로 합시다.' },
];
const speechNeulpum = [
  { speaker: '늘픔 동아리장', text: '안녕하세요.' },
  { speaker: '늘픔 동아리장', text: "일식동아리 '늘픔'입니다." },
  { speaker: '늘픔 동아리장', text: '정교함과 기본기를 가장 중요하게 생각합니다.' },
  { speaker: '늘픔 동아리장', text: '한 칼, 한 접시까지 최고의 완성도를 추구합니다.' },
];

export const dialogues = {
  minji_intro: [
    { speaker: '희정', text: '안녕! 너 새로 온 학생이지?' },
    { speaker: '희정', text: '우리 학교는 요리 동아리가 유명해.' },
    { speaker: '희정', text: '한식, 양식, 일식 중에 골라 봐!' },
  ],

  // 보성: 컷신 뒤에 말을 걸었을 때
  boseong_chat: [
    { speaker: '보성', text: '{playerName:vocative}, 학교는 좀 둘러봤어?' },
    { speaker: '보성', text: '요리 동아리가 유명하대. 나중에 같이 가 보자!' },
  ],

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

  // 동아리실 메인 캐릭터 (TODO: 실제 대사로 교체)
  chanhwan_club_intro: [
    { speaker: '찬환', text: 'TODO' },
  ],
  boseong_club_intro: [
    { speaker: '보성', text: 'TODO' },
  ],
  seongju_club_intro: [
    { speaker: '성주', text: 'TODO' },
  ],

  // 컷신 뒤에 강당에서 말을 걸었을 때
  chanhwan_chat: [
    { speaker: '찬환', text: '아직 어디 들어갈지 모르겠노. 천천히 정해야겠다.' },
  ],
  // 태훈 (탈락 루트): TODO 실제 대사는 스토리 작성 때 교체
  taehun_chat: [
    { speaker: '태훈', text: 'TODO' },
  ],
  hanryuae_chat: [
    { speaker: '한류애 동아리장', text: '한식에 관심이 있다면 언제든 찾아오세요.' },
  ],
  escoffier_chat: [
    { speaker: '에스코피에 동아리장', text: '최고의 셰프에 도전하고 싶다면 환영입니다.' },
  ],
  neulpum_chat: [
    { speaker: '늘픔 동아리장', text: '기본기부터 차근차근 배울 사람을 기다립니다.' },
  ],

  // 구익쌤: 처음 대화 (끝나면 quest_intro 시작)
  kim_intro: [
    { speaker: '구익쌤', text: '어서 오렴. 학교는 좀 둘러봤니?' },
    { speaker: '구익쌤', text: '먼저 교실로 가보렴.' },
  ],
  // 퀘스트 진행 중에 다시 말을 걸었을 때
  kim_quest_active: [
    { speaker: '구익쌤', text: '교실은 이 방 오른쪽 끝에 있단다. 먼저 다녀오렴.' },
  ],
  // 퀘스트 완료 후 (동아리 선택지)
  kim_quest_done: [
    { speaker: '구익쌤', text: '교실은 잘 다녀왔니?' },
    {
      speaker: '구익쌤',
      text: '그럼 어느 동아리에 관심이 있니?',
      choices: [
        { text: '한식', value: 'korean', next: 'club_korean' },
        { text: '양식', value: 'western', next: 'club_western' },
        { text: '일식', value: 'japanese', next: 'club_japanese' },
      ],
    },
  ],

  club_korean: [
    { speaker: '구익쌤', text: '한식이구나. 따뜻한 국물 냄새가 나는 곳이지.' },
  ],
  club_western: [
    { speaker: '구익쌤', text: '양식이구나. 파스타 연습이 한창이란다.' },
  ],
  club_japanese: [
    { speaker: '구익쌤', text: '일식이구나. 차분하게 집중하는 동아리야.' },
  ],

  // 테스트 오브젝트
  sign_notice: [
    { speaker: '표지판', text: '※ 복도에서는 뛰지 마세요. - 학생회' },
    { speaker: '표지판', text: '요리 동아리 신입 부원을 모집합니다!' },
  ],
  chest_open: [
    { speaker: '상자', text: '상자를 열었다. 테스트 열쇠를 얻었다!' },
  ],
  chest_empty: [
    { speaker: '상자', text: '상자는 비어 있다.' },
  ],
};