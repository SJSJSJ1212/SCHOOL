// 키보드 입력 관리
export class InputManager {
  constructor() {
    this.pressedKeys = new Set(); // 누르고 있는 키
    this.justPressedKeys = new Set(); // 이번 프레임에 새로 누른 키

    // event.code는 한글 입력 상태에서도 'KeyW'처럼 동일하게 동작
    window.addEventListener('keydown', (event) => {
      // event.repeat: 키를 꾹 눌러 생기는 반복 입력
      if (!event.repeat) this.justPressedKeys.add(event.code);
      this.pressedKeys.add(event.code);
    });

    window.addEventListener('keyup', (event) => {
      this.pressedKeys.delete(event.code);
    });

    // 창을 벗어나면 키가 눌린 채 남지 않도록 초기화
    window.addEventListener('blur', () => {
      this.pressedKeys.clear();
      this.justPressedKeys.clear();
    });
  }

  // 화면의 버튼(터치 조작)이 키를 누르고 떼는 것과 같은 효과를 냄
  press(code) {
    this.justPressedKeys.add(code);
    this.pressedKeys.add(code);
  }

  release(code) {
    this.pressedKeys.delete(code);
  }

  isDown(code) {
    return this.pressedKeys.has(code);
  }

  // 누른 순간 한 번만 true
  wasPressed(code) {
    return this.justPressedKeys.has(code);
  }

  // 매 프레임의 업데이트가 끝나면 호출
  endFrame() {
    this.justPressedKeys.clear();
  }
}