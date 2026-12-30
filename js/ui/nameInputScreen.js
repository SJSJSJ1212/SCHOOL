// 이름 입력 화면: 안내 문구, 입력창, 확인 버튼
const MAX_NAME_LENGTH = 8;

export class NameInputScreen {
  constructor(container) {
    this.element = document.createElement('div');
    this.element.className = 'name-screen';
    this.element.hidden = true;

    const panel = document.createElement('div');
    panel.className = 'name-panel glass glass-strong';

    const message = document.createElement('p');
    message.className = 'name-message';
    message.textContent = '이름을 입력해주세요.';

    this.input = document.createElement('input');
    this.input.type = 'text';
    this.input.className = 'name-input';
    this.input.maxLength = MAX_NAME_LENGTH;
    this.input.autocomplete = 'off';

    this.button = document.createElement('button');
    this.button.type = 'button';
    this.button.className = 'button';
    this.button.textContent = '확인';

    panel.append(message, this.input, this.button);
    this.element.append(panel);
    container.append(this.element);
  }

  // 화면을 보여 주고, 이름이 확정되면 그 이름(앞뒤 공백 제거)을 돌려줌
  ask() {
    this.element.hidden = false;
    this.input.focus();

    return new Promise((resolve) => {
      const submit = () => {
        const name = this.input.value.trim();
        if (name === '') {
          this.input.focus(); // 빈 이름은 받지 않음
          return;
        }
        this.input.blur();
        this.element.hidden = true;
        resolve(name);
      };

      this.button.addEventListener('click', submit);
      this.input.addEventListener('keydown', (event) => {
        // 한글 조합 중의 Enter(글자 확정)는 무시
        if (event.key === 'Enter' && !event.isComposing) submit();
      });
    });
  }
}