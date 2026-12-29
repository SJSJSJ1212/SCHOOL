// 키보드 입력 관리
export class InputManager {
  constructor() {
    this.pressedKeys = new Set();

    // event.code는 한글 입력 상태에서도 'KeyW'처럼 동일하게 동작
    window.addEventListener('keydown', (event) => {
      this.pressedKeys.add(event.code);
    });

    window.addEventListener('keyup', (event) => {
      this.pressedKeys.delete(event.code);
    });

    // 창을 벗어나면 키가 눌린 채 남지 않도록 초기화
    window.addEventListener('blur', () => {
      this.pressedKeys.clear();
    });
  }

  isDown(code) {
    return this.pressedKeys.has(code);
  }
}