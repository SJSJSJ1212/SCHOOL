// NPC: 말을 걸 수 있는 캐릭터 (Interactable의 한 종류)
import { Interactable } from './interactable.js';

export class NPC extends Interactable {
  constructor(data, tileSize) {
    super({ ...data, type: 'npc', label: data.name, prompt: '대화' }, tileSize);
    this.name = data.name;
    this.dialogueId = data.dialogueId; // 대사는 dialogues.js에 있음
  }

  // 퀘스트 상태에 맞는 대화를 시작
  interact({ dialogue, quests }) {
    dialogue.start(quests.getDialogueId(this.id, this.dialogueId));
  }
}