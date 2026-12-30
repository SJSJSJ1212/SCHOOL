// 퀘스트 화면 표시: 현재 목표(오른쪽 위, 진행도 포함), 퀘스트 완료 메시지(가운데)
// QuestManager를 직접 쓰지 않고 이벤트만 듣는다
import { questProgress } from '../data/questProgress.js';
import { createElement } from '/js/ui/modal.js';

export class QuestHud {
  // getRecords: 진행도를 세는 데 쓰는 스토리 기록(records)을 돌려주는 함수
  constructor(container, events, getRecords) {
    this.container = container;
    this.getRecords = getRecords;
    this.progressKeys = null; // 지금 퀘스트의 진행도에 쓰는 기록 이름들

    // 현재 목표
    this.objectiveBox = createElement('div', 'quest-objective hud glass');
    this.objectiveBox.hidden = true;

    const label = createElement('div', 'quest-label');
    this.countText = createElement('span', 'quest-count');
    label.append(createElement('span', '', '📖 현재 목표'), this.countText);

    this.titleText = createElement('div', 'quest-title');
    this.objectiveText = createElement('div', 'quest-text');
    this.objectiveBox.append(label, this.titleText, this.objectiveText);
    container.append(this.objectiveBox);

    events.on('questTracked', ({ quest }) => this.showObjective(quest));
    events.on('questCompleted', ({ quest }) => this.showClear(quest));
  }

  // quest가 null이면 목표를 숨김
  showObjective(quest) {
    this.objectiveBox.hidden = !quest;
    if (!quest) return;

    this.titleText.textContent = quest.title;
    this.objectiveText.textContent = quest.objective;
    this.progressKeys = questProgress[quest.id] ?? null;
    this.update();
  }

  // 매 프레임 호출해도 괜찮음 (글자가 바뀔 때만 화면을 갱신)
  update() {
    const records = this.getRecords();
    const text = this.progressKeys
      ? `${this.progressKeys.filter((key) => records[key] === true).length} / ${this.progressKeys.length}`
      : '';
    if (this.countText.textContent !== text) this.countText.textContent = text;
  }

  // 완료 메시지: 애니메이션이 끝나면 사라짐
  showClear(quest) {
    this.clear?.remove();
    this.clear = createElement('div', 'quest-clear glass');
    this.clear.append(createElement('div', 'quest-clear-title', '✓ QUEST CLEAR'), createElement('div', 'quest-clear-name', quest.title));
    this.clear.addEventListener('animationend', (event) => event.currentTarget.remove());
    this.container.append(this.clear);
  }
}