// 퀘스트 데이터 (코드와 분리). 새 퀘스트는 여기에 항목만 추가
// type: 'main'(메인) / 'sub'(서브) - 메인이 우선 추적됨
// start, complete: 퀘스트를 시작/완료시키는 이벤트 조건 (생략하면 컷신 등에서 직접 시작/완료)
//   event 이름이 같고, 나머지 항목(dialogueId, mapId 등)이 모두 같으면 발동
// npcDialogues: 퀘스트 상태에 따라 NPC가 하는 대화를 바꿈 (캐릭터 id: 대화 id)
export const quests = {
  // 시작 컷신에서 시작되는 퀘스트
  quest_explore: {
    title: '학교 둘러보기',
    objective: '학교를 둘러보자',
    type: 'main',
  },
  // 동아리 소개 컷신이 끝나면 시작되는 퀘스트
  choose_club: {
    title: '동아리에 가입하자',
    objective: '각 동아리를 둘러본 뒤 원하는 동아리에 가입하자.',
    type: 'main',
  },
  quest_intro: {
    title: '교실 찾아가기',
    objective: '교실로 이동하기',
    type: 'main',
    start: { event: 'dialogueEnded', dialogueId: 'kim_intro' },
    complete: { event: 'mapEntered', mapId: 'classroom' },
    npcDialogues: {
      active: { teacher_kim: 'kim_quest_active' },
      completed: { teacher_kim: 'kim_quest_done' },
    },
  },
};