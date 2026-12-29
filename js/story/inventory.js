// 인벤토리: 아이템 id별 개수 관리
export class Inventory {
  constructor(events = null) {
    this.items = new Map(); // 아이템 id -> 개수
    this.events = events;
  }

  add(itemId, amount = 1) {
    this.items.set(itemId, this.count(itemId) + amount);
    // 아이템 획득을 알림 (UI, 퀘스트 등이 들을 수 있음)
    this.events?.emit('itemAdded', { itemId, amount });
  }

  count(itemId) {
    return this.items.get(itemId) ?? 0;
  }

  has(itemId) {
    return this.count(itemId) > 0;
  }
}