// 플레이어 이름 표시: 화면 왼쪽 위에 항상 표시
export class PlayerNameHud {
  // getName: 현재 플레이어 이름을 돌려주는 함수 (이름이 바뀌면 update()에서 따라감)
  constructor(container, getName) {
    this.getName = getName;

    this.element = document.createElement('div');
    this.element.className = 'player-name';
    container.append(this.element);

    this.update();
  }

  // 매 프레임 호출해도 괜찮음 (글자가 바뀔 때만 화면을 갱신)
  update() {
    const text = `이름 : ${this.getName()}`;
    if (this.element.textContent !== text) this.element.textContent = text;
  }
}