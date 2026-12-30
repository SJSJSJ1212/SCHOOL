<<<<<<< HEAD
import { font } from '../ui/theme.js';
import { objectPainters } from './tilePainter.js';

// 상호작용 가능한 모든 오브젝트의 부모 클래스
// 새 오브젝트는 이 클래스를 상속하고 interact()만 구현하면 동작함
const DEFAULT_INTERACTION_RADIUS = 56; // 중심 사이 거리(픽셀)

export class Interactable {
  // data: 맵 데이터의 항목 (col, row는 타일 칸, width, height는 타일 칸 수)
  constructor(data, tileSize) {
    this.id = data.id;
    this.type = data.type;
    this.x = data.col * tileSize; // 위치(픽셀)
    this.y = data.row * tileSize;
    this.width = (data.width ?? 1) * tileSize; // 크기(픽셀)
    this.height = (data.height ?? 1) * tileSize;
    this.interactionRadius = data.interactionRadius ?? DEFAULT_INTERACTION_RADIUS;
    this.enabled = data.enabled ?? true; // false면 상호작용 대상에서 제외
    this.solid = data.solid ?? true; // true면 플레이어가 통과할 수 없음
    this.prompt = data.prompt ?? '상호작용'; // "E : ..." 안내 문구
    this.color = data.color ?? '#9ca3af';
    this.label = data.label ?? ''; // 오브젝트 아래에 표시되는 이름
  }

  // context: { player, scene, dialogue, quests, inventory, events }
  // 대화, 퀘스트, 맵 이동, 아이템 등 필요한 시스템을 꺼내 사용
  interact(context) {
    console.warn(`[${this.type}:${this.id}] interact()가 구현되지 않았습니다.`);
  }

  // 안내 문구를 띄울 높이 (그림이 큰 NPC는 다르게 구함)
  get hintTop() {
    return this.y;
  }

  renderBody(ctx) {
    const paint = objectPainters[this.type];
    if (paint) return paint(ctx, this.x, this.y);

    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  render(ctx) {
    this.renderBody(ctx);
    this.renderLabel(ctx);
  }

  renderLabel(ctx) {
    if (this.label) {
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.font = font(12, 700);
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round'; // 밝은 바닥에서도 읽히도록 어두운 테두리를 두름
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(43, 36, 48, 0.85)';
      ctx.strokeText(this.label, this.x + this.width / 2, this.y + this.height + 14);
      ctx.fillText(this.label, this.x + this.width / 2, this.y + this.height + 14);
      ctx.restore();
    }
  }
}
=======
import { font } from '../ui/theme.js';
import { objectPainters } from './tilePainter.js';

// 상호작용 가능한 모든 오브젝트의 부모 클래스
// 새 오브젝트는 이 클래스를 상속하고 interact()만 구현하면 동작함
const DEFAULT_INTERACTION_RADIUS = 56; // 중심 사이 거리(픽셀)

export class Interactable {
  // data: 맵 데이터의 항목 (col, row는 타일 칸, width, height는 타일 칸 수)
  constructor(data, tileSize) {
    this.id = data.id;
    this.type = data.type;
    this.x = data.col * tileSize; // 위치(픽셀)
    this.y = data.row * tileSize;
    this.width = (data.width ?? 1) * tileSize; // 크기(픽셀)
    this.height = (data.height ?? 1) * tileSize;
    this.interactionRadius = data.interactionRadius ?? DEFAULT_INTERACTION_RADIUS;
    this.enabled = data.enabled ?? true; // false면 상호작용 대상에서 제외
    this.solid = data.solid ?? true; // true면 플레이어가 통과할 수 없음
    this.prompt = data.prompt ?? '상호작용'; // "E : ..." 안내 문구
    this.color = data.color ?? '#9ca3af';
    this.label = data.label ?? ''; // 오브젝트 아래에 표시되는 이름
  }

  // context: { player, scene, dialogue, quests, inventory, events }
  // 대화, 퀘스트, 맵 이동, 아이템 등 필요한 시스템을 꺼내 사용
  interact(context) {
    console.warn(`[${this.type}:${this.id}] interact()가 구현되지 않았습니다.`);
  }

  // 안내 문구를 띄울 높이 (그림이 큰 NPC는 다르게 구함)
  get hintTop() {
    return this.y;
  }

  renderBody(ctx) {
    const paint = objectPainters[this.type];
    if (paint) return paint(ctx, this.x, this.y);

    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  render(ctx) {
    this.renderBody(ctx);
    this.renderLabel(ctx);
  }

  renderLabel(ctx) {
    if (this.label) {
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.font = font(12, 700);
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round'; // 밝은 바닥에서도 읽히도록 어두운 테두리를 두름
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(43, 36, 48, 0.85)';
      ctx.strokeText(this.label, this.x + this.width / 2, this.y + this.height + 14);
      ctx.fillText(this.label, this.x + this.width / 2, this.y + this.height + 14);
      ctx.restore();
    }
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
