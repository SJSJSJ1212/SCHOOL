// 플레이어 이름과 현재 장소 표시: 화면 왼쪽 위
export class PlayerNameHud {
  // getName / getPlace: 현재 이름과 장소를 돌려주는 함수 (바뀌면 update()에서 따라감)
  constructor(container, getName, getPlace = () => '') {
    this.getName = getName;
    this.getPlace = getPlace;

    this.element = document.createElement('div');
    this.element.className = 'player-name hud glass';
    this.nameText = document.createElement('span');
    this.placeText = document.createElement('span');
    this.placeText.className = 'player-place';
    this.element.append(this.nameText, this.placeText);
    container.append(this.element);

    this.update();
  }

  // 매 프레임 호출해도 괜찮음 (글자가 바뀔 때만 화면을 갱신)
  update() {
    const name = this.getName();
    const place = this.getPlace();
    if (this.nameText.textContent !== name) this.nameText.textContent = name;
    if (this.placeText.textContent !== place) this.placeText.textContent = place;
  }
}