// 퀘스트 화면 표시: 현재 목표, "퀘스트 완료!" 메시지
// QuestManager를 직접 쓰지 않고 이벤트만 듣는다
const TOAST_DURATION_MS = 2500;

export class QuestHud {
  constructor(container, events) {
    // 현재 목표 (좌측 상단)
    this.objectiveBox = document.createElement('div');
    this.objectiveBox.className = 'quest-objective';
    this.objectiveBox.hidden = true;

    const label = document.createElement('div');
    label.className = 'quest-label';
    label.textContent = '현재 목표';

    this.objectiveText = document.createElement('div');
    this.objectiveBox.append(label, this.objectiveText);

    // 퀘스트 완료 메시지 (화면 위쪽 가운데)
    this.toast = document.createElement('div');
    this.toast.className = 'quest-toast';
    this.toast.hidden = true;

    const toastTitle = document.createElement('div');
    toastTitle.className = 'quest-toast-title';
    toastTitle.textContent = '퀘스트 완료!';

    this.toastName = document.createElement('div');
    this.toast.append(toastTitle, this.toastName);

    container.append(this.objectiveBox, this.toast);
    this.toastTimer = null;

    events.on('questTracked', ({ quest }) => this.showObjective(quest));
    events.on('questCompleted', ({ quest }) => this.showToast(quest));
  }

  // quest가 null이면 목표를 숨김
  showObjective(quest) {
    if (!quest) {
      this.objectiveBox.hidden = true;
      return;
    }
    this.objectiveText.textContent = `▶ ${quest.objective}`;
    this.objectiveBox.hidden = false;
  }

  showToast(quest) {
    this.toastName.textContent = quest.title;
    this.toast.hidden = false;

    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toast.hidden = true;
    }, TOAST_DURATION_MS);
  }
}