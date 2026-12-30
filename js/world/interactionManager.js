<<<<<<< HEAD
// 플레이어 근처의 상호작용 대상을 찾고, E를 누르면 interact()를 호출
import { COLORS, font, drawGlass, fillRound } from '../ui/theme.js';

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

    ctx.save();
    ctx.font = font(13, 600);

    // [E] 대화  처럼 키를 파란색 칸으로 구분
    const keySize = 16;
    const boxWidth = keySize + 6 + ctx.measureText(target.prompt).width + 16;
    const boxHeight = 24;
    const x = target.x + target.width / 2 - boxWidth / 2;
    const y = Math.max(4, target.hintTop - boxHeight - 8); // 맵 위로 벗어나지 않게

    drawGlass(ctx, x, y, boxWidth, boxHeight, { radius: 8, alpha: 0.85 });
    fillRound(ctx, x + 6, y + 4, keySize, keySize, 5, COLORS.blue);

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = font(11, 700);
    ctx.fillText('E', x + 6 + keySize / 2, y + boxHeight / 2 + 0.5);

    ctx.textAlign = 'left';
    ctx.fillStyle = COLORS.ink;
    ctx.font = font(13, 600);
    ctx.fillText(target.prompt, x + 6 + keySize + 6, y + boxHeight / 2 + 0.5);
    ctx.restore();
  }
}
=======
// 플레이어 근처의 상호작용 대상을 찾고, E를 누르면 interact()를 호출
import { controlText } from '../core/controlMode.js';
import { COLORS, font, drawGlass, fillRound } from '../ui/theme.js';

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

    ctx.save();
    ctx.font = font(13, 600);

    // [E] 대화  처럼 키를 파란색 칸으로 구분
    const keySize = 16;
    const boxWidth = keySize + 6 + ctx.measureText(target.prompt).width + 16;
    const boxHeight = 24;
    const x = target.x + target.width / 2 - boxWidth / 2;
    const y = Math.max(4, target.hintTop - boxHeight - 8); // 맵 위로 벗어나지 않게

    drawGlass(ctx, x, y, boxWidth, boxHeight, { radius: 8, alpha: 0.85 });
    fillRound(ctx, x + 6, y + 4, keySize, keySize, 5, COLORS.blue);

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = font(11, 700);
    ctx.fillText(controlText('E', '!'), x + 6 + keySize / 2, y + boxHeight / 2 + 0.5);

    ctx.textAlign = 'left';
    ctx.fillStyle = COLORS.ink;
    ctx.font = font(13, 600);
    ctx.fillText(target.prompt, x + 6 + keySize + 6, y + boxHeight / 2 + 0.5);
    ctx.restore();
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
