// 타이틀 화면: 게임 제목 + 메뉴(시작하기 / 이어하기 / 설정 / 제작진) + 확인 창 + 안내 메시지
// 조작: 위/아래(W, S)로 선택, Enter / E / Space로 결정, 마우스도 가능
import { Notice } from './notice.js';
import { openSettings } from './settingsPanel.js';
import { openCredits } from './creditsPanel.js';
import { audio } from '../audio/audioManager.js';

const MENU_ITEMS = [
  { id: 'new', label: '시작하기' },
  { id: 'continue', label: '이어하기' },
  { id: 'settings', label: '설정' },
  { id: 'credits', label: '제작진' },
];

const FADE_MS = 400; // 화면이 사라지는 시간 (css의 transition 시간과 맞춤)

const UP_KEYS = ['ArrowUp', 'ArrowLeft', 'w', 'W', 'a', 'A'];
const DOWN_KEYS = ['ArrowDown', 'ArrowRight', 's', 'S', 'd', 'D'];
const CONFIRM_KEYS = ['Enter', ' ', 'e', 'E'];

function create(tag, className, text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

export class TitleScreen {
  constructor(container, settings) {
    this.container = container;
    this.settings = settings;

    this.element = create('div', 'title-screen');
    this.element.hidden = true;

    const logo = create('h1', 'title-logo', 'SCHOOL LIFE');

    // 메인 메뉴
    this.menu = create('div', 'title-menu');
    this.menuButtons = MENU_ITEMS.map((item) => create('button', 'button', item.label));
    this.menu.append(...this.menuButtons);

    // 확인 창 (예 / 아니오)
    this.dialog = create('div', 'title-dialog glass glass-strong');
    this.dialog.hidden = true;
    this.dialogText = create('p', 'modal-title');
    this.dialogSub = create('p', 'modal-text');
    this.dialogButtons = ['예', '아니오'].map((label) => create('button', 'button', label));
    const dialogRow = create('div', 'modal-actions row');
    dialogRow.append(...this.dialogButtons);
    this.dialog.append(this.dialogText, this.dialogSub, dialogRow);

    // 안내 메시지 (예: 저장된 게임이 없습니다.)
    this.element.append(logo, this.menu, this.dialog);
    this.notice = new Notice(this.element);
    container.append(this.element);

    this.active = false; // 키 입력을 받는 중인지
    this.items = []; // 지금 선택할 수 있는 버튼들
    this.index = 0; // 선택 중인 버튼 번호
    this.menuIndex = 0; // 메인 메뉴에서 마지막으로 선택한 번호 (돌아왔을 때 유지)
    this.onActivate = null;

    document.addEventListener('keydown', (event) => this.handleKey(event));
    audio.bindSettings(settings); // 설정 창의 볼륨 슬라이더가 BGM/효과음에 바로 반영되도록 연결
  }

  // 타이틀 화면을 보여 주고, 메뉴에서 고른 것('new' 또는 'continue')을 돌려줌
  show() {
    this.element.hidden = false;
    this.element.classList.remove('fade-out');
    this.active = true;
    this.dialog.hidden = true;
    this.menu.hidden = false;

    return new Promise((resolve) => {
      this.setItems(
        this.menuButtons,
        (index) => {
          this.menuIndex = index;
          const { id } = MENU_ITEMS[index];
          // 설정과 제작진은 창만 열고 타이틀 화면에 그대로 머무름
          if (id === 'settings') openSettings(this.container, this.settings);
          else if (id === 'credits') openCredits(this.container);
          else resolve(id);
        },
        this.menuIndex
      );
    });
  }

  // 확인 창을 띄우고 예(true) / 아니오(false)를 돌려줌 (기본 선택은 아니오)
  confirm(message, subMessage = '') {
    this.dialogText.textContent = message;
    this.dialogSub.textContent = subMessage;
    this.menu.hidden = true;
    this.dialog.hidden = false;

    return new Promise((resolve) => {
      this.setItems(
        this.dialogButtons,
        (index) => {
          this.dialog.hidden = true;
          this.menu.hidden = false;
          resolve(index === 0);
        },
        1
      );
    });
  }

  // 안내 메시지를 잠깐 보여 줌
  notify(message) {
    this.notice.show(message, 'warning');
  }

  // 화면을 서서히 숨김 (다 사라지면 끝남)
  hide() {
    this.active = false;
    this.element.classList.add('fade-out');
    return new Promise((resolve) => {
      setTimeout(() => {
        this.element.hidden = true;
        resolve();
      }, FADE_MS);
    });
  }

  // 선택할 버튼 목록과 결정했을 때 할 일을 정함
  setItems(buttons, onActivate, startIndex = 0) {
    this.items = buttons;
    this.onActivate = onActivate;
    this.index = startIndex;

    buttons.forEach((button, index) => {
      button.onmouseenter = () => {
        this.index = index;
        this.refresh();
      };
      button.onclick = () => this.activate(index);
    });
    this.refresh();
  }

  // 선택 중인 버튼만 하이라이트
  refresh() {
    this.items.forEach((button, index) => button.classList.toggle('selected', index === this.index));
  }

  activate(index) {
    this.index = index;
    this.onActivate?.(index);
  }

  handleKey(event) {
    if (!this.active || event.isComposing) return;

    if (UP_KEYS.includes(event.key)) {
      this.index = (this.index - 1 + this.items.length) % this.items.length;
    } else if (DOWN_KEYS.includes(event.key)) {
      this.index = (this.index + 1) % this.items.length;
    } else if (CONFIRM_KEYS.includes(event.key)) {
      audio.playSe('click');
      this.activate(this.index);
    } else {
      return;
    }
    event.preventDefault();
    this.refresh();
  }
}