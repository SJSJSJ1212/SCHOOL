// NPC: 말을 걸 수 있는 캐릭터 (Interactable의 한 종류)
import { Interactable } from './interactable.js';
import { matchesCondition } from '../story/conditions.js';

const WANDER_SPEED = 80; // 서성일 때 움직이는 속도(픽셀/초)
const DIRECTIONS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export class NPC extends Interactable {
  constructor(data, tileSize) {
    super({ ...data, type: 'npc', label: data.name, prompt: '대화' }, tileSize);
    this.name = data.name;
    this.dialogueId = data.dialogueId; // 대사는 dialogues.js에 있음
    // 플레이어/퀘스트 상태에 따라 대화를 바꾸는 규칙 (맵 데이터에서 지정, 위에서부터 먼저 맞는 것)
    // 예) { when: { club: 'hanryuae' }, dialogueId: 'hanryuae_leader_member' }
    // when을 생략한 규칙은 항상 맞음 (맨 아래에 기본 대화로 쓸 수 있음)
    this.dialogueRules = data.dialogueRules ?? [];

    // 서성이기 (맵 데이터에서 지정, 생략하면 가만히 서 있음)
    // 예) wander: { range: 3, interval: 1.5 } -> 처음 자리에서 3칸 안에서 약 1.5초마다 한 칸씩 움직임
    this.wander = data.wander ?? null;
    this.tileSize = tileSize;
    this.homeX = this.x;
    this.homeY = this.y;
    this.wanderTimer = this.wander?.interval ?? 0;
    this.moveTarget = null; // 지금 향하는 칸의 위치(픽셀)
  }

  // 맞는 규칙이 있으면 그 대화, 없으면 기본 대화(퀘스트 상태에 따른 대화 변경 포함)를 시작
  interact({ dialogue, quests, playerData }) {
    const rule = this.dialogueRules.find((r) => matchesCondition(r.when, playerData, quests));
    const dialogueId = rule ? rule.dialogueId : quests.getDialogueId(this.id, this.dialogueId);

    dialogue.start(dialogueId);
  }

  // 매 프레임 호출 (자유롭게 돌아다니는 중에만): 서성이는 NPC는 한 칸씩 움직임
  update(deltaTime, map, obstacles, player) {
    if (!this.wander) return;

    // 한 칸 이동 중이면 목표 칸까지 계속 이동
    if (this.moveTarget) {
      this.stepToward(deltaTime);
      return;
    }

    this.wanderTimer -= deltaTime;
    if (this.wanderTimer > 0) return;
    this.wanderTimer = this.wander.interval * (0.7 + Math.random() * 0.6);

    const [dx, dy] = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
    const target = { x: this.x + dx * this.tileSize, y: this.y + dy * this.tileSize };
    if (this.canMoveTo(target, map, obstacles, player)) this.moveTarget = target;
  }

  stepToward(deltaTime) {
    const distance = WANDER_SPEED * deltaTime;
    const dx = this.moveTarget.x - this.x;
    const dy = this.moveTarget.y - this.y;
    const remaining = Math.hypot(dx, dy);

    if (remaining <= distance) {
      this.x = this.moveTarget.x;
      this.y = this.moveTarget.y;
      this.moveTarget = null;
    } else {
      this.x += (dx / remaining) * distance;
      this.y += (dy / remaining) * distance;
    }
  }

  // 목표 칸이 범위 안이고, 벽/다른 오브젝트/플레이어가 없는지 확인
  canMoveTo(target, map, obstacles, player) {
    const limit = this.wander.range * this.tileSize;
    if (Math.abs(target.x - this.homeX) > limit || Math.abs(target.y - this.homeY) > limit) return false;

    const col = Math.round(target.x / this.tileSize);
    const row = Math.round(target.y / this.tileSize);
    if (map.isSolid(col, row)) return false;

    const area = { x: target.x, y: target.y, width: this.width, height: this.height };
    const overlaps = (other) =>
      area.x < other.x + other.width && area.x + area.width > other.x &&
      area.y < other.y + other.height && area.y + area.height > other.y;

    if (overlaps(player)) return false;
    return !obstacles.some((other) => other !== this && overlaps(other));
  }
}