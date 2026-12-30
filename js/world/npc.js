<<<<<<< HEAD
// NPC: 말을 걸 수 있는 캐릭터 (Interactable의 한 종류)
import { Interactable } from './interactable.js';
import { CharacterSprite } from './characterSprite.js';
import { matchesCondition } from '../story/conditions.js';

const WANDER_SPEED = 80; // 서성일 때 움직이는 속도(픽셀/초)
const DIRECTIONS = [[1, 0], [-1, 0], [0, 1], [0, -1]]; // 우 / 좌 / 하 / 상
const DEFAULT_WANDER = { range: 2, interval: 2.5 }; // 모든 NPC의 기본 배회 설정

export class NPC extends Interactable {
  constructor(data, tileSize) {
    super({ ...data, type: 'npc', label: data.name, prompt: '대화' }, tileSize);
    this.name = data.name;
    this.dialogueId = data.dialogueId; // 대사는 dialogues.js에 있음
    this.facing = data.facing ?? 'down'; // 처음 바라보는 방향 (맵 데이터에서 지정 가능)
    this.sprite = this.createSprite(data);
    // 플레이어/퀘스트 상태에 따라 대화를 바꾸는 규칙 (맵 데이터에서 지정, 위에서부터 먼저 맞는 것)
    // 예) { when: { club: 'hanryuae' }, dialogueId: 'hanryuae_leader_member' }
    // when을 생략한 규칙은 항상 맞음 (맨 아래에 기본 대화로 쓸 수 있음)
    this.dialogueRules = data.dialogueRules ?? [];

    // 배회: 기본으로 모든 NPC가 상/하/좌/우 중 랜덤으로 한 칸씩 움직임 (맵 데이터에서 조절)
    // 예) wander: { range: 3, interval: 1.5 } -> 처음 자리에서 3칸 안에서 약 1.5초마다 한 칸씩
    //     wander: false -> 가만히 서 있음 (따라오는 친구 등)
    this.wander = data.wander === undefined ? DEFAULT_WANDER : data.wander || null;
    this.tileSize = tileSize;
    this.homeX = this.x; // 배회의 기준점
    this.homeY = this.y;
    this.lastX = this.x; // 직전 프레임의 위치 (컷신 등 밖에서 옮겨졌는지 알아채는 데 사용)
    this.lastY = this.y;
    this.wanderTimer = this.wander?.interval ?? 0;
    this.moveTarget = null; // 지금 향하는 칸의 위치(픽셀)
  }

  // data.sprite: 시트 파일 이름. 여러 개면 자리에 따라 하나를 골라 엑스트라가 서로 다르게 보임
  createSprite({ sprite, col, row }) {
    if (!sprite) return null;
    const files = [sprite].flat();
    return new CharacterSprite(this, files[(Math.floor(col / 2) + Math.floor(row)) % files.length]);
  }

  // 안내 문구를 띄울 높이: 머리 위
  get hintTop() {
    return this.sprite ? this.sprite.top : this.y;
  }

  renderBody(ctx) {
    if (!this.sprite?.render(ctx)) super.renderBody(ctx); // 그림이 없으면 색 네모
  }

  // 맞는 규칙이 있으면 그 대화, 없으면 기본 대화(퀘스트 상태에 따른 대화 변경 포함)를 시작
  interact({ dialogue, quests, playerData, player }) {
    this.lookAt(player);
    const rule = this.dialogueRules.find((r) => matchesCondition(r.when, playerData, quests));
    const dialogueId = rule ? rule.dialogueId : quests.getDialogueId(this.id, this.dialogueId);

    dialogue.start(dialogueId);
  }

  // 말을 건 플레이어 쪽을 바라봄
  lookAt(target) {
    const dx = target.x - this.x;
    const dy = target.y - this.y;
    if (Math.abs(dx) > Math.abs(dy)) this.facing = dx > 0 ? 'right' : 'left';
    else this.facing = dy > 0 ? 'down' : 'up';
  }

  // 매 프레임 호출 (자유롭게 돌아다니는 중에만)
  update(deltaTime, map, obstacles, player) {
    if (!this.wander) return;

    if (this.x !== this.lastX || this.y !== this.lastY) {
      // 컷신 등으로 위치가 바뀌었으면 그 자리를 새 기준점으로 삼고 진행 중이던 이동은 취소
      this.homeX = this.x;
      this.homeY = this.y;
      this.moveTarget = null;
    } else {
      this.wanderStep(deltaTime, map, obstacles, player);
    }

    this.lastX = this.x;
    this.lastY = this.y;
  }

  wanderStep(deltaTime, map, obstacles, player) {
    // 한 칸 이동 중이면 목표 칸까지 계속 이동
    if (this.moveTarget) {
      this.stepToward(deltaTime);
      return;
    }

    this.wanderTimer -= deltaTime;
    if (this.wanderTimer > 0) return;
    this.wanderTimer = this.wander.interval * (0.7 + Math.random() * 0.6);

    // 4방향 중 랜덤으로 하나를 골라, 갈 수 있으면 이동 (막혀 있으면 다음 기회에)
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
=======
// NPC: 말을 걸 수 있는 캐릭터 (Interactable의 한 종류)
import { Interactable } from './interactable.js';
import { CharacterSprite } from './characterSprite.js';
import { matchesCondition } from '../story/conditions.js';

const WANDER_SPEED = 80; // 서성일 때 움직이는 속도(픽셀/초)
const DIRECTIONS = [[1, 0], [-1, 0], [0, 1], [0, -1]]; // 우 / 좌 / 하 / 상
const DEFAULT_WANDER = { range: 2, interval: 2.5 }; // 모든 NPC의 기본 배회 설정

export class NPC extends Interactable {
  constructor(data, tileSize) {
    super({ ...data, type: 'npc', label: data.name, prompt: '대화' }, tileSize);
    this.name = data.name;
    this.dialogueId = data.dialogueId; // 대사는 dialogues.js에 있음
    this.facing = data.facing ?? 'down'; // 처음 바라보는 방향 (맵 데이터에서 지정 가능)
    this.sprite = this.createSprite(data);
    // 플레이어/퀘스트 상태에 따라 대화를 바꾸는 규칙 (맵 데이터에서 지정, 위에서부터 먼저 맞는 것)
    // 예) { when: { club: 'hanryuae' }, dialogueId: 'hanryuae_leader_member' }
    // when을 생략한 규칙은 항상 맞음 (맨 아래에 기본 대화로 쓸 수 있음)
    this.dialogueRules = data.dialogueRules ?? [];

    // 배회: 기본으로 모든 NPC가 상/하/좌/우 중 랜덤으로 한 칸씩 움직임 (맵 데이터에서 조절)
    // 예) wander: { range: 3, interval: 1.5 } -> 처음 자리에서 3칸 안에서 약 1.5초마다 한 칸씩
    //     wander: false -> 가만히 서 있음 (따라오는 친구 등)
    this.wander = data.wander === undefined ? DEFAULT_WANDER : data.wander || null;
    this.tileSize = tileSize;
    this.homeX = this.x; // 배회의 기준점
    this.homeY = this.y;
    this.lastX = this.x; // 직전 프레임의 위치 (컷신 등 밖에서 옮겨졌는지 알아채는 데 사용)
    this.lastY = this.y;
    this.wanderTimer = this.wander?.interval ?? 0;
    this.moveTarget = null; // 지금 향하는 칸의 위치(픽셀)
  }

  // data.sprite: 시트 파일 이름. 여러 개면 자리에 따라 하나를 골라 엑스트라가 서로 다르게 보임
  createSprite({ sprite, col, row }) {
    if (!sprite) return null;
    const files = [sprite].flat();
    return new CharacterSprite(this, files[(Math.floor(col / 2) + Math.floor(row)) % files.length]);
  }

  // 안내 문구를 띄울 높이: 머리 위
  get hintTop() {
    return this.sprite ? this.sprite.top : this.y;
  }

  renderBody(ctx) {
    if (!this.sprite?.render(ctx)) super.renderBody(ctx); // 그림이 없으면 색 네모
  }

  // 맞는 규칙이 있으면 그 대화, 없으면 기본 대화(퀘스트 상태에 따른 대화 변경 포함)를 시작
  interact({ dialogue, quests, playerData, player }) {
    this.lookAt(player);
    const rule = this.dialogueRules.find((r) => matchesCondition(r.when, playerData, quests));
    const dialogueId = rule ? rule.dialogueId : quests.getDialogueId(this.id, this.dialogueId);

    dialogue.start(dialogueId);
  }

  // 말을 건 플레이어 쪽을 바라봄
  lookAt(target) {
    const dx = target.x - this.x;
    const dy = target.y - this.y;
    if (Math.abs(dx) > Math.abs(dy)) this.facing = dx > 0 ? 'right' : 'left';
    else this.facing = dy > 0 ? 'down' : 'up';
  }

  // 매 프레임 호출 (자유롭게 돌아다니는 중에만)
  update(deltaTime, map, obstacles, player) {
    if (!this.wander) return;

    if (this.x !== this.lastX || this.y !== this.lastY) {
      // 컷신 등으로 위치가 바뀌었으면 그 자리를 새 기준점으로 삼고 진행 중이던 이동은 취소
      this.homeX = this.x;
      this.homeY = this.y;
      this.moveTarget = null;
    } else {
      this.wanderStep(deltaTime, map, obstacles, player);
    }

    this.lastX = this.x;
    this.lastY = this.y;
  }

  wanderStep(deltaTime, map, obstacles, player) {
    // 한 칸 이동 중이면 목표 칸까지 계속 이동
    if (this.moveTarget) {
      this.stepToward(deltaTime);
      return;
    }

    this.wanderTimer -= deltaTime;
    if (this.wanderTimer > 0) return;
    this.wanderTimer = this.wander.interval * (0.7 + Math.random() * 0.6);

    // 4방향 중 랜덤으로 하나를 골라, 갈 수 있으면 이동 (막혀 있으면 다음 기회에)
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
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
