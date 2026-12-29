// 게임 전체를 관리: Canvas 초기화, 게임 루프, 업데이트, 그리기
import { InputManager } from './input.js';
import { EventBus } from './events.js';
import { Player } from '../world/player.js';
import { Camera } from '../world/camera.js';
import { MapLoader } from '../world/mapLoader.js';
import { SceneManager } from '../world/sceneManager.js';
import { DialogueManager } from '../story/dialogue.js';
import { QuestManager } from '../story/quest.js';
import { DialogueBox } from '../ui/dialogueBox.js';
import { QuestHud } from '../ui/questHud.js';
import { maps, startMapId } from '../data/maps.js';
import { characters } from '../data/characters.js';
import { dialogues } from '../data/dialogues.js';
import { quests } from '../data/quests.js';

const SCREEN_WIDTH = 640;
const SCREEN_HEIGHT = 480;

// 한 프레임의 최대 시간(초). 탭을 바꿨다 돌아왔을 때 값이 튀지 않게 함
const MAX_DELTA_TIME = 0.05;

// 대화할 수 있는 거리 (중심 사이의 픽셀 거리)
const INTERACT_DISTANCE = 56;

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.canvas.width = SCREEN_WIDTH;
    this.canvas.height = SCREEN_HEIGHT;
    this.ctx = canvas.getContext('2d');

    this.input = new InputManager();
    this.camera = new Camera(SCREEN_WIDTH, SCREEN_HEIGHT);
    this.player = new Player(0, 0); // 위치는 맵을 불러올 때 정해짐

    // 이벤트 버스: 시스템끼리 이벤트로 소통 (퀘스트는 맵 로드보다 먼저 만들어야 함)
    this.events = new EventBus();
    this.quests = new QuestManager(quests, this.events);
    new QuestHud(canvas.parentElement, this.events);

    // 시작 맵의 playerStart 위치에서 시작
    this.scene = new SceneManager(new MapLoader(maps, characters), this.events);
    this.scene.load(startMapId, null, this.player);
    this.camera.follow(this.player, this.scene.map);
    this.nearbyNpc = null; // 지금 대화할 수 있는 NPC

    const dialogueBox = new DialogueBox(canvas.parentElement);
    this.dialogue = new DialogueManager(dialogues, dialogueBox, this.events);

    this.lastTime = null;
    this.deltaTime = 0;
    this.elapsedTime = 0; // 루프 동작 확인용
  }

  start() {
    requestAnimationFrame((time) => this.loop(time));
  }

  loop(time) {
    // Delta Time: 이전 프레임부터 지난 시간(초)
    if (this.lastTime === null) this.lastTime = time;
    this.deltaTime = Math.min((time - this.lastTime) / 1000, MAX_DELTA_TIME);
    this.lastTime = time;

    this.update(this.deltaTime);
    this.render();

    requestAnimationFrame((nextTime) => this.loop(nextTime));
  }

  // 게임 상태를 갱신
  update(deltaTime) {
    this.elapsedTime += deltaTime;

    // 대화 중에는 대화만 진행 (이동 불가)
    if (this.dialogue.isActive) {
      const result = this.dialogue.update(this.input);
      if (result) this.handleChoice(result);
    } else {
      this.updateExploration(deltaTime);
    }

    this.input.endFrame();
  }

  // 선택 결과 처리: 나중에 이벤트, 엔딩 시스템을 여기에 연결
  handleChoice(result) {
    console.log('선택 결과:', result);
  }

  // 탐험 상태: 이동, 맵 전환, 카메라, NPC 상호작용
  updateExploration(deltaTime) {
    this.player.update(deltaTime, this.input, this.scene.map, this.scene.npcs);
    const changedScene = this.scene.checkExits(this.player);
    this.camera.follow(this.player, this.scene.map);

    this.nearbyNpc = this.findNearbyNpc();
    if (!changedScene && this.nearbyNpc && this.input.wasPressed('KeyE')) {
      this.interact(this.nearbyNpc);
    }
  }

  // 대화 거리 안에서 가장 가까운 NPC를 찾음 (없으면 null)
  findNearbyNpc() {
    let nearest = null;
    let nearestDistance = INTERACT_DISTANCE;

    for (const npc of this.scene.npcs) {
      const distance = Math.hypot(
        npc.x + npc.width / 2 - (this.player.x + this.player.width / 2),
        npc.y + npc.height / 2 - (this.player.y + this.player.height / 2)
      );
      if (distance <= nearestDistance) {
        nearest = npc;
        nearestDistance = distance;
      }
    }

    return nearest;
  }

  // 퀘스트 상태에 맞는 대화를 시작
  interact(npc) {
    const dialogueId = this.quests.getDialogueId(npc.id, npc.dialogueId);
    this.dialogue.start(dialogueId);
  }

  // 화면을 그림
  render() {
    const { ctx, camera, scene } = this;

    // 이전 맵의 잔상이 남지 않게 지움
    ctx.fillStyle = '#1b1b24';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // 월드: 카메라 위치만큼 반대로 이동해서 그림
    ctx.save();
    ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
    scene.map.render(ctx, camera);
    scene.renderExits(ctx);
    for (const npc of scene.npcs) npc.render(ctx);
    this.player.render(ctx);
    if (this.nearbyNpc && !this.dialogue.isActive) {
      this.renderInteractHint(this.nearbyNpc);
    }
    ctx.restore();

    // 화면 고정 정보: 카메라의 영향을 받지 않음
    const fps = this.deltaTime > 0 ? Math.round(1 / this.deltaTime) : 0;

    ctx.fillStyle = '#ffffff';
    ctx.font = '16px sans-serif';
    ctx.fillText(`실행 시간: ${this.elapsedTime.toFixed(1)}초`, 16, 28);
    ctx.fillText(`FPS: ${fps}`, 16, 52);
    ctx.fillText(`현재 위치: ${scene.name}`, 16, 76);
  }

  // NPC 머리 위에 안내 문구 표시
  renderInteractHint(npc) {
    const { ctx } = this;
    const centerX = npc.x + npc.width / 2;

    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.fillRect(centerX - 36, npc.y - 28, 72, 22);
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('E : 대화', centerX, npc.y - 12);
    ctx.restore();
  }
}