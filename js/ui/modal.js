// 메뉴 창의 공통 부품: 어두운 배경 + 유리 패널 + 제목 + 버튼
// ESC 메뉴, 설정, 제작진, 확인 창이 모두 이 클래스를 사용함
// 열려 있는 동안의 키 입력은 이 창이 모두 받으므로 게임이나 타이틀 화면에 전달되지 않음
//   위/아래(W, S): 이동, Enter / Space: 결정, ESC: 닫기, 마우스도 가능
const openModals = []; // 열려 있는 창 (맨 뒤가 맨 위에 보이는 창)

const STEP_KEYS = { ArrowUp: -1, KeyW: -1, ArrowDown: 1, KeyS: 1 };

// 이벤트를 게임보다 먼저 받기 위해 capture 단계에서 처리
window.addEventListener('keydown', (event) => openModals.at(-1)?.handleKey(event), true);

export function createElement(tag, className, text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

export class Modal {
  constructor(container, title) {
    this.container = container;
    this.onClose = null;

    this.element = createElement('div', 'modal');
    this.panel = createElement('div', 'modal-panel glass glass-strong');
    this.element.setAttribute('role', 'dialog');
    this.element.setAttribute('aria-label', title);
    this.panel.append(createElement('h2', 'modal-title', title));
    this.element.append(this.panel);

    // 마우스를 움직여 버튼 위에 올리면 그 버튼을 선택 (가만히 있는 마우스는 키보드 선택을 방해하지 않음)
    this.panel.addEventListener('mousemove', (event) => {
      const button = event.target.closest('button');
      if (button && button !== document.activeElement) button.focus();
    });
  }

  get isOpen() {
    return openModals.includes(this);
  }

  addText(text) {
    this.panel.append(createElement('p', 'modal-text', text));
  }

  // 버튼 묶음: items = [{ label, onSelect }], row: true면 가로로 배치
  addButtons(items, { row = false } = {}) {
    const actions = createElement('div', row ? 'modal-actions row' : 'modal-actions');
    for (const { label, onSelect } of items) {
      const button = createElement('button', 'button', label);
      button.type = 'button';
      button.addEventListener('click', onSelect);
      actions.append(button);
    }
    this.panel.append(actions);
  }

  // 닫히면 끝나는 Promise를 돌려줌
  open() {
    openModals.at(-1)?.element.classList.add('is-behind');
    openModals.push(this);
    this.container.append(this.element);
    this.returnFocus = document.activeElement;
    this.focusables()[0]?.focus();

    return new Promise((resolve) => {
      this.onClose = resolve;
    });
  }

  close() {
    if (!this.isOpen) return;

    openModals.splice(openModals.indexOf(this), 1);
    this.element.remove();
    openModals.at(-1)?.element.classList.remove('is-behind');
    this.returnFocus?.focus?.();
    this.onClose?.();
  }

  focusables() {
    return [...this.panel.querySelectorAll('button, input')];
  }

  handleKey(event) {
    event.stopImmediatePropagation(); // 뒤의 게임에는 키를 전달하지 않음

    if (event.code === 'Escape') {
      event.preventDefault();
      if (!event.repeat) this.close();
      return;
    }

    const step = STEP_KEYS[event.code] ?? (event.code === 'Tab' ? (event.shiftKey ? -1 : 1) : 0);
    if (step === 0) return; // Enter / Space / 좌우는 버튼과 슬라이더의 기본 동작을 사용

    event.preventDefault();
    const items = this.focusables();
    const current = items.indexOf(document.activeElement);
    items[(current + step + items.length) % items.length]?.focus();
  }
}

// 확인 창: 예(true) / 아니오(false). 기본 선택은 아니오
export async function confirmModal(container, title, text) {
  let answer = false;
  const modal = new Modal(container, title);
  modal.addText(text);
  modal.addButtons(
    [
      { label: '아니오', onSelect: () => modal.close() },
      { label: '예', onSelect: () => { answer = true; modal.close(); } },
    ],
    { row: true }
  );
  await modal.open();
  return answer;
}