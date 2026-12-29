// NPC: 말을 걸 수 있는 캐릭터 (Interactable의 한 종류)
import { Interactable } from './interactable.js';
import { matchesCondition } from '../story/conditions.js';

export class NPC extends Interactable {
  constructor(data, tileSize) {
    super({ ...data, type: 'npc', label: data.name, prompt: '대화' }, tileSize);
    this.name = data.name;
    this.dialogueId = data.dialogueId; // 대사는 dialogues.js에 있음
    // 플레이어/퀘스트 상태에 따라 대화를 바꾸는 규칙 (맵 데이터에서 지정, 위에서부터 먼저 맞는 것)
    // 예) { when: { club: 'hanryuae' }, dialogueId: 'hanryuae_leader_member' }
    // when을 생략한 규칙은 항상 맞음 (맨 아래에 기본 대화로 쓸 수 있음)
    this.dialogueRules = data.dialogueRules ?? [];
  }

  // 맞는 규칙이 있으면 그 대화, 없으면 기본 대화(퀘스트 상태에 따른 대화 변경 포함)를 시작
  interact({ dialogue, quests, playerData }) {
    const rule = this.dialogueRules.find((r) => matchesCondition(r.when, playerData, quests));
    const dialogueId = rule ? rule.dialogueId : quests.getDialogueId(this.id, this.dialogueId);

    dialogue.start(dialogueId);
  }
}