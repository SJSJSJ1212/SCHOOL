// 문: 다른 맵으로 이동
import { Interactable } from '../interactable.js';

export class Door extends Interactable {
  // data: to(이동할 맵 id), spawn(도착 위치, 생략하면 그 맵의 playerStart)
  constructor(data, tileSize) {
    super({ color: '#a16207', label: '문', solid: false, ...data, type: 'door' }, tileSize);
    this.to = data.to;
    this.spawn = data.spawn;
  }

  interact({ scene, player }) {
    scene.load(this.to, this.spawn, player);
  }
}