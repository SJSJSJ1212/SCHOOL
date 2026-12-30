// 퀘스트 관리: 상태 저장, 시작/완료, 이벤트에 따른 자동 갱신
// UI를 직접 알지 못하고, 변화는 이벤트로만 알림
//   questStarted / questCompleted / questTracked (payload: { questId, quest })
export const QuestState = {
  LOCKED: 'locked',
  ACTIVE: 'active',
  COMPLETED: 'completed',
};

// 이벤트 이름이 같고, 트리거의 나머지 조건이 payload와 모두 같으면 true
function matchesTrigger(trigger, eventName, payload) {
  if (!trigger || trigger.event !== eventName) return false;
  const { event, ...conditions } = trigger;
  return Object.entries(conditions).every(([key, value]) => payload[key] === value);
}

export class QuestManager {
  constructor(questData, events) {
    this.quests = questData;
    this.events = events;
    this.states = {}; // 퀘스트 id -> 상태
    this.trackedId = null; // 화면에 표시되는(추적 중인) 퀘스트 하나

    for (const id of Object.keys(questData)) {
      this.states[id] = QuestState.LOCKED;
    }

    // 퀘스트 데이터에서 쓰는 이벤트만 골라서 듣기
    const eventNames = new Set();
    for (const quest of Object.values(questData)) {
      for (const trigger of [quest.start, quest.complete]) {
        if (trigger) eventNames.add(trigger.event);
      }
    }
    for (const eventName of eventNames) {
      this.events.on(eventName, (payload) => this.handleEvent(eventName, payload));
    }
  }

  getState(id) {
    return this.states[id];
  }

  getQuest(id) {
    return id === null ? null : { id, ...this.quests[id] };
  }

  getTrackedQuest() {
    return this.getQuest(this.trackedId);
  }

  // 저장용: 퀘스트 id -> 상태
  getStates() {
    return { ...this.states };
  }

  // 저장된 상태를 되살림 (데이터에 없는 퀘스트 id나 알 수 없는 상태는 무시)
  // 시작/완료 이벤트는 내보내지 않고, 화면에 표시할 퀘스트만 다시 알림
  restore(saved) {
    for (const [id, state] of Object.entries(saved ?? {})) {
      if (id in this.quests && Object.values(QuestState).includes(state)) this.states[id] = state;
    }

    const activeIds = Object.keys(this.quests).filter((id) => this.states[id] === QuestState.ACTIVE);
    const mainIds = activeIds.filter((id) => this.quests[id].type === 'main');
    this.setTracked(mainIds.at(-1) ?? activeIds.at(-1) ?? null);
  }

  // 퀘스트 시작 (잠김 상태일 때만)
  start(id) {
    if (!(id in this.quests)) {
      console.warn(`퀘스트를 찾을 수 없습니다: ${id}`);
      return false;
    }
    if (this.states[id] !== QuestState.LOCKED) return false;

    this.states[id] = QuestState.ACTIVE;
    this.events.emit('questStarted', { questId: id, quest: this.getQuest(id) });

    // 추적 중인 퀘스트가 없거나, 새 퀘스트가 메인이면 새 퀘스트를 추적
    if (this.trackedId === null || this.quests[id].type === 'main') {
      this.setTracked(id);
    }
    return true;
  }

  // 퀘스트 완료 (진행 중일 때만)
  complete(id) {
    if (this.states[id] !== QuestState.ACTIVE) return false;

    this.states[id] = QuestState.COMPLETED;
    this.events.emit('questCompleted', { questId: id, quest: this.getQuest(id) });

    if (this.trackedId === id) this.setTracked(this.findNextTracked());
    return true;
  }

  // 퀘스트 상태에 따라 NPC가 해야 할 대화 id를 반환 (해당 없으면 기본 대화)
  getDialogueId(npcId, defaultDialogueId) {
    let dialogueId = defaultDialogueId;
    for (const [id, quest] of Object.entries(this.quests)) {
      const override = quest.npcDialogues?.[this.states[id]]?.[npcId];
      if (override) dialogueId = override; // 겹치면 데이터에서 아래쪽 퀘스트가 우선
    }
    return dialogueId;
  }

  handleEvent(eventName, payload) {
    for (const [id, quest] of Object.entries(this.quests)) {
      if (this.states[id] === QuestState.LOCKED && matchesTrigger(quest.start, eventName, payload)) {
        this.start(id);
      } else if (this.states[id] === QuestState.ACTIVE && matchesTrigger(quest.complete, eventName, payload)) {
        this.complete(id);
      }
    }
  }

  setTracked(id) {
    this.trackedId = id;
    this.events.emit('questTracked', { questId: id, quest: this.getTrackedQuest() });
  }

  // 진행 중인 퀘스트 중 메인을 먼저, 없으면 아무거나, 없으면 null
  findNextTracked() {
    const activeIds = Object.keys(this.quests).filter(
      (id) => this.states[id] === QuestState.ACTIVE
    );
    return activeIds.find((id) => this.quests[id].type === 'main') ?? activeIds[0] ?? null;
  }
}