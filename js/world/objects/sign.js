// 표지판: 대화창 출력
import { Interactable } from '../interactable.js';

export class Sign extends Interactable {
  // data: dialogueId(보여줄 대화)
  constructor(data, tileSize) {
    super({ color: '#d4a373', label: '표지판', ...data, type: 'sign' }, tileSize);
    this.dialogueId = data.dialogueId;
  }

  interact({ dialogue }) {
    dialogue.start(this.dialogueId);
  }
}