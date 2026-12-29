// 작업대: 지금은 Console에 출력만 (나중에 요리 미니게임 연결)
import { Interactable } from '../interactable.js';

export class Workbench extends Interactable {
  constructor(data, tileSize) {
    super({ color: '#94a3b8', label: '작업대', ...data, type: 'workbench' }, tileSize);
  }

  interact() {
    console.log('작업대 사용');
  }
}