// 대화 데이터: dialogueId별 대사 배열
// choices: 최대 4개. text(표시), value(결과 값), next(다음 dialogueId, 생략 가능)
// 대사(speaker, text, 선택지)에서 {변수}를 쓸 수 있음 (story/textFormat.js 참고)
//   {playerName}           플레이어 이름
//   {playerName:vocative}  이름 + 야/아 (받침에 따라 자동)  예) 철수야 / 민준아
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
  speech_hanryuae: [
    { speaker: '한류애 동아리장', text: "안녕하세요. 한식동아리 '한류애'입니다." },
    { speaker: '한류애 동아리장', text: '전통을 배우는 것에서 끝나지 않습니다.' },
    { speaker: '한류애 동아리장', text: '우리는 전통을 이해하고, 새로운 한식을 만들어 갑니다.' },
    { speaker: '한류애 동아리장', text: '관심 있다면 언제든 찾아오세요.' },
  ],
  speech_escoffier: [
    { speaker: '에스코피에 동아리장', text: '안녕하세요.' },
    { speaker: '에스코피에 동아리장', text: "양식동아리 '에스코피에'입니다." },
    { speaker: '에스코피에 동아리장', text: '창의적인 요리와 다양한 기술을 배우고 싶다면' },
    { speaker: '에스코피에 동아리장', text: '우리와 함께 최고의 셰프를 목표로 합시다.' },
  ],
  speech_neulpum: [
    { speaker: '늘픔 동아리장', text: '안녕하세요.' },
    { speaker: '늘픔 동아리장', text: "일식동아리 '늘픔'입니다." },
    { speaker: '늘픔 동아리장', text: '정교함과 기본기를 가장 중요하게 생각합니다.' },
    { speaker: '늘픔 동아리장', text: '한 칼, 한 접시까지 최고의 완성도를 추구합니다.' },
  ],
  // 동아리 소개 컷신: 친구 반응
  reaction_chanhwan: [
    { speaker: '찬환', text: '제일 들어가기 쉬워보이노.' },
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