// 상자: 아이템 획득 (이미 가지고 있으면 빈 상자)
import { Interactable } from '../interactable.js';

export class Chest extends Interactable {
  // data: itemId(들어 있는 아이템), openDialogueId(획득 대화), emptyDialogueId(빈 상자 대화)
  constructor(data, tileSize) {
    super({ color: '#eab308', label: '상자', ...data, type: 'chest' }, tileSize);
    this.itemId = data.itemId;
    this.openDialogueId = data.openDialogueId;
    this.emptyDialogueId = data.emptyDialogueId;
  }

  interact({ inventory, dialogue }) {
    if (inventory.has(this.itemId)) {
      dialogue.start(this.emptyDialogueId);
      return;
    }

    inventory.add(this.itemId);
    dialogue.start(this.openDialogueId);
  }
}