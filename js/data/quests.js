// 모든 퀘스트를 한곳에 모으는 파일. 퀘스트는 data/scenario/ 아래 파일에 있음 (어디에 있는지는 scenario/index.js 참고)
// type: 'main'(메인) / 'sub'(서브) - 메인이 우선 추적됨
// start, complete: 퀘스트를 시작/완료시키는 이벤트 조건 (생략하면 컷신 등에서 직접 시작/완료)
//   event 이름이 같고, 나머지 항목(dialogueId, mapId 등)이 모두 같으면 발동
// npcDialogues: 퀘스트 상태에 따라 NPC가 하는 대화를 바꿈 (캐릭터 id: 대화 id)
import { storyModules } from './scenario/index.js';
import { mergeData } from './mergeData.js';

export const quests = mergeData('퀘스트', storyModules.map((module) => module.quests));