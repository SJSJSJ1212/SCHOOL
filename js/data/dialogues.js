// 대화 데이터: dialogueId별 대사 배열
// choices: 최대 4개. text(표시), value(결과 값), next(다음 dialogueId, 생략 가능)
export const dialogues = {
  minji_intro: [
    { speaker: '민지', text: '안녕! 너 새로 온 학생이지?' },
    { speaker: '민지', text: '우리 학교는 요리 동아리가 유명해.' },
    { speaker: '민지', text: '한식, 양식, 일식 중에 골라 봐!' },
  ],

  // 김 선생님: 처음 대화 (끝나면 quest_intro 시작)
  kim_intro: [
    { speaker: '김 선생님', text: '어서 오렴. 학교는 좀 둘러봤니?' },
    { speaker: '김 선생님', text: '먼저 교실로 가보렴.' },
  ],
  // 퀘스트 진행 중에 다시 말을 걸었을 때
  kim_quest_active: [
    { speaker: '김 선생님', text: '교실은 이 방 오른쪽 끝에 있단다. 먼저 다녀오렴.' },
  ],
  // 퀘스트 완료 후 (동아리 선택지)
  kim_quest_done: [
    { speaker: '김 선생님', text: '교실은 잘 다녀왔니?' },
    {
      speaker: '김 선생님',
      text: '그럼 어느 동아리에 관심이 있니?',
      choices: [
        { text: '한식', value: 'korean', next: 'club_korean' },
        { text: '양식', value: 'western', next: 'club_western' },
        { text: '일식', value: 'japanese', next: 'club_japanese' },
      ],
    },
  ],

  club_korean: [
    { speaker: '김 선생님', text: '한식이구나. 따뜻한 국물 냄새가 나는 곳이지.' },
  ],
  club_western: [
    { speaker: '김 선생님', text: '양식이구나. 파스타 연습이 한창이란다.' },
  ],
  club_japanese: [
    { speaker: '김 선생님', text: '일식이구나. 차분하게 집중하는 동아리야.' },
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