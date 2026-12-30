// 아이템 지급
// 데이터: { type: 'giveItem', itemId: 'reward_yakgwa', amount: 1 }  (amount를 생략하면 1개)
import { Action } from './action.js';

export class GiveItemAction extends Action {
  start() {
    this.context.inventory.add(this.params.itemId, this.params.amount ?? 1);
    this.finished = true;
  }
}