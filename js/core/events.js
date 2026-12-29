// 이벤트 버스: 시스템끼리 직접 연결하지 않고 "무슨 일이 일어났다"만 알려 줌
// 예) 맵에 들어가면 emit('mapEntered', { mapId }), 듣고 싶은 쪽은 on('mapEntered', ...)
export class EventBus {
  constructor() {
    this.handlers = new Map();
  }

  on(eventName, handler) {
    if (!this.handlers.has(eventName)) this.handlers.set(eventName, []);
    this.handlers.get(eventName).push(handler);
  }

  emit(eventName, payload = {}) {
    for (const handler of this.handlers.get(eventName) ?? []) {
      handler(payload);
    }
  }
}