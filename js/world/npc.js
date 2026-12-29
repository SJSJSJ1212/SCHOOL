// NPC: 말을 걸 수 있는 캐릭터 (Interactable의 한 종류)
import { Interactable } from './interactable.js';
import { matchesCondition } from '../story/conditions.js';

export class NPC extends Interactable {
  constructor(data, tileSize) {
    super({ ...data, type: 'npc', label: data.name, prompt: '대화' }, tileSize);
    this.name = data.name;
    this.dialogueId = data.dialogueId; // 대사는 dialogues.js에 있음
    // 플레이어 상태에 따라 대화를 바꾸는 규칙 (맵 데이터에서 지정, 위에서부터 먼저 맞는 것)
    // 예) { when: { club: 'hanryuae' }, dialogueId: 'hanryuae_leader_member' }
    this.dialogueRules = data.dialogueRules ?? [];
  }

  // 플레이어 상태 -> 퀘스트 상태 순서로 알맞은 대화를 골라 시작
  interact({ dialogue, quests, playerData }) {
    const rule = this.dialogueRules.find((r) => matchesCondition(r.when, playerData));
    const dialogueId = rule ? rule.dialogueId : this.dialogueId;

    dialogue.start(quests.getDialogueId(this.id, dialogueId));
  }
}