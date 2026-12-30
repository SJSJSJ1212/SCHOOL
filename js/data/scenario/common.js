// 평소 대화: 특정 퀘스트나 컷신에 묶이지 않은 캐릭터들의 일상 대화
// (희정은 이후 별도 스토리에서 사용 예정이라 지금은 어느 맵에도 배치되어 있지 않음)
// 이 파일에 있는 것: 대화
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

  // 컷신 뒤에 강당에서 말을 걸었을 때
  chanhwan_chat: [
    { speaker: '찬환', text: '아직 어디 들어갈지 모르겠노. 천천히 정해야겠다.' },
  ],
  taehun_chat: [
    { speaker: '태훈', text: '난 어딜 가든 합격이쥐~' },
  ],
  // 구익쌤 (강당, 맵 B)
  kim_club_chat: [
    { speaker: '구익쌤', text: '동아리는 양식동아리지~' },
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
  kim_classroom_chat: [
    { speaker: '구익쌤', text: '수업 시간에 졸지 말고, 알겠지?' },
  ],

  // 교실에서 친구들 평소 대화
  taehun_classroom_chat: [
    { speaker: '태훈', text: '수업은 길고 점심은 멀다 아이가...' },
  ],
  chanhwan_classroom_chat: [
    { speaker: '찬환', text: '점심 메뉴 뭘까... 비빔밥이면 좋겠노.' },
  ],
  boseong_classroom_chat: [
    { speaker: '보성', text: '오늘도 얼굴은 완벽한데 수업은 졸리네.' },
  ],
  seongju_classroom_chat: [
    { speaker: '성주', text: '어, 안녕... 수업 어렵지 않아?' },
  ],
};