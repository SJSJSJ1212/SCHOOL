// 플레이어 근처의 상호작용 대상을 찾고, E를 누르면 interact()를 호출
export class PlayerInteractionManager {
  // context: interact()에 전달할 시스템 모음
  constructor(context) {
    this.context = context;
    this.target = null; // 지금 상호작용할 수 있는 대상
  }

  update(player, interactables, input) {
    this.target = this.findNearest(player, interactables);

    if (this.target && input.wasPressed('KeyE')) {
      const target = this.target;
      this.target = null; // interact()가 맵을 바꿔도 안내가 남지 않게 먼저 비움
      target.interact(this.context);
    }
  }

  // 상호작용 반경 안에서 가장 가까운 대상 (없으면 null)
  findNearest(player, interactables) {
    const playerX = player.x + player.width / 2;
    const playerY = player.y + player.height / 2;

    let nearest = null;
    let nearestDistance = Infinity;

    for (const object of interactables) {
      if (!object.enabled) continue;

      const distance = Math.hypot(
        object.x + object.width / 2 - playerX,
        object.y + object.height / 2 - playerY
      );
      if (distance <= object.interactionRadius && distance < nearestDistance) {
        nearest = object;
        nearestDistance = distance;
      }
    }

    return nearest;
  }

  clear() {
    this.target = null;
  }

  // 대상 머리 위에 안내 문구 표시 (월드 좌표로 그림)
  renderHint(ctx) {
    const target = this.target;
    if (!target) return;

    const text = `E : ${target.prompt}`;
    const centerX = target.x + target.width / 2;

    ctx.save();
    ctx.font = '14px sans-serif';
    const boxWidth = ctx.measureText(text).width + 16;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.fillRect(centerX - boxWidth / 2, target.y - 28, boxWidth, 22);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(text, centerX, target.y - 12);
    ctx.restore();
  }
}