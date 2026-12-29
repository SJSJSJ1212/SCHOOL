// 퀘스트 데이터 (코드와 분리). 새 퀘스트는 여기에 항목만 추가
// type: 'main'(메인) / 'sub'(서브) - 메인이 우선 추적됨
// start, complete: 퀘스트를 시작/완료시키는 이벤트 조건
//   event 이름이 같고, 나머지 항목(dialogueId, mapId 등)이 모두 같으면 발동
// npcDialogues: 퀘스트 상태에 따라 NPC가 하는 대화를 바꿈 (캐릭터 id: 대화 id)
export const quests = {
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