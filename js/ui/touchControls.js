// 모바일 조작: 왼쪽 조이스틱, 오른쪽 상호작용 버튼, 메뉴 버튼
// 누른 것을 InputManager에 키 입력으로 전달하므로 게임의 다른 부분은 키보드와 똑같이 처리함
// 게임 화면을 가리지 않게 화면 바깥(가로: 양옆, 세로: 아래)에 놓임. 배치는 css의 "모바일 조작" 부분
import { createElement } from './modal.js';

// 상호작용(E)과 대화 넘기기/미니게임(Space)을 버튼 하나로 처리
const ACTION_KEYS = ['KeyE', 'Space'];
const MENU_KEYS = ['Escape'];
const DIRECTION_KEYS = { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD' };

const DEAD_ZONE = 0.25; // 가운데에서 이만큼(반지름의 비율) 벗어나야 움직임
const AXIS_BIAS = 1.25; // 대각선에서 방향이 떨리지 않게, 지금 축을 조금 더 유지함

export class TouchControls {
  constructor(input) {
    this.input = input;
    this.direction = null;
    this.touchKeys = null; // 지금 보여 주는 미니게임 전용 버튼 목록
    this.view = '';

    this.element = createElement('div', 'touch-controls');
    this.left = createElement('div', 'touch-side touch-left');
    this.right = createElement('div', 'touch-side touch-right');

    this.stick = createElement('div', 'touch-stick');
    this.knob = createElement('div', 'touch-knob');
    this.stick.append(this.knob);

    this.action = this.createButton('touch-action', '상호작용', ACTION_KEYS);
    this.menu = this.createButton('touch-menu', '메뉴', MENU_KEYS);
    this.left.append(this.stick);
    this.right.append(this.action);
    this.element.append(this.menu, this.left, this.right);
    document.body.append(this.element);

    this.element.addEventListener('contextmenu', (event) => event.preventDefault()); // 길게 눌러도 메뉴가 뜨지 않게
    this.connectStick();
    window.addEventListener('blur', () => this.release());
  }

  // 누르고 있는 동안 keys가 눌린 것으로 처리되는 버튼
  createButton(className, label, keys) {
    const button = createElement('button', `touch-button ${className}`, label);
    button.type = 'button';
    button.tabIndex = -1;
    const up = () => {
      button.classList.remove('pressed');
      keys.forEach((code) => this.input.release(code));
    };
    button.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId); // 손가락이 버튼 밖으로 나가도 뗄 때를 알 수 있게
      button.classList.add('pressed');
      keys.forEach((code) => this.input.press(code));
    });
    button.addEventListener('pointerup', up);
    button.addEventListener('pointercancel', up);
    return button;
  }

  connectStick() {
    let pointerId = null;
    const move = (event) => {
      if (event.pointerId !== pointerId) return;
      const rect = this.stick.getBoundingClientRect();
      const radius = rect.width / 2;
      this.moveStick((event.clientX - rect.left - radius) / radius, (event.clientY - rect.top - radius) / radius);
    };
    const end = (event) => {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      this.moveStick(0, 0);
    };
    this.stick.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      if (pointerId !== null) return; // 두 번째 손가락은 무시
      pointerId = event.pointerId;
      this.stick.setPointerCapture(pointerId);
      move(event);
    });
    this.stick.addEventListener('pointermove', move);
    this.stick.addEventListener('pointerup', end);
    this.stick.addEventListener('pointercancel', end);
    this.releaseStick = () => {
      pointerId = null;
      this.moveStick(0, 0);
    };
  }

  // x, y: 가운데에서 얼마나 밀었는지 (1 = 조이스틱의 반지름)
  moveStick(x, y) {
    const length = Math.hypot(x, y);
    const scale = length > 1 ? 1 / length : 1;
    this.knob.style.transform = `translate(${x * scale * 100}%, ${y * scale * 100}%)`;
    this.setDirection(length < DEAD_ZONE ? null : this.pickDirection(x, y));
  }

  // 캐릭터는 4방향으로만 걸으므로 더 많이 민 쪽 하나를 고름
  pickDirection(x, y) {
    const wasHorizontal = this.direction === 'left' || this.direction === 'right';
    const wasVertical = this.direction === 'up' || this.direction === 'down';
    const horizontal = Math.abs(x) * (wasHorizontal ? AXIS_BIAS : 1) >= Math.abs(y) * (wasVertical ? AXIS_BIAS : 1);
    if (horizontal) return x > 0 ? 'right' : 'left';
    return y > 0 ? 'down' : 'up';
  }

  setDirection(direction) {
    if (direction === this.direction) return;
    if (this.direction) this.input.release(DIRECTION_KEYS[this.direction]);
    this.direction = direction;
    if (direction) this.input.press(DIRECTION_KEYS[direction]);
  }

  // 누르고 있던 것을 모두 뗌
  release() {
    this.releaseStick();
    for (const code of [...ACTION_KEYS, ...MENU_KEYS]) this.input.release(code);
    for (const button of this.element.querySelectorAll('.pressed')) button.classList.remove('pressed');
  }

  // 매 프레임 호출: 지금 상황에 맞게 버튼을 바꿈
  // actionLabel: 상호작용 버튼 글자, menuLabel: 메뉴 버튼 글자, touchKeys: 미니게임 전용 버튼, paused: 메뉴가 열려 있는지
  update({ actionLabel, menuLabel, touchKeys = null, paused = false }) {
    if (touchKeys !== this.touchKeys) this.showTouchKeys(touchKeys);

    const view = `${actionLabel}|${menuLabel}|${paused}`;
    if (view === this.view) return;
    if (paused) this.release();
    this.view = view;
    this.action.textContent = actionLabel;
    this.menu.textContent = menuLabel;
    this.element.classList.toggle('paused', paused);
  }

  // 재료 고르기처럼 버튼이 여러 개 필요한 미니게임: 조이스틱과 상호작용 버튼 대신 양쪽에 나누어 보여 줌
  showTouchKeys(touchKeys) {
    this.release();
    this.touchKeys = touchKeys;
    if (!touchKeys) {
      this.left.replaceChildren(this.stick);
      this.right.replaceChildren(this.action);
      return;
    }
    const buttons = touchKeys.map(({ label, code }) => this.createButton('touch-key', label, [code]));
    const half = Math.ceil(buttons.length / 2);
    this.left.replaceChildren(...buttons.slice(0, half));
    this.right.replaceChildren(...buttons.slice(half));
  }
}
