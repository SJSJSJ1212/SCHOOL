// 스토리 진행 관리: 활성화된 진행 단계(챕터, 마일스톤) 기록
// 변화는 이벤트로 알림: progressActivated (payload: { progressId })
export class ProgressManager {
  constructor(events = null) {
    this.activated = new Set();
    this.events = events;
  }

  // 진행 단계를 활성화 (이미 활성화되어 있으면 false)
  activate(progressId) {
    if (this.activated.has(progressId)) return false;

    this.activated.add(progressId);
    this.events?.emit('progressActivated', { progressId });
    return true;
  }

  isActive(progressId) {
    return this.activated.has(progressId);
  }
}