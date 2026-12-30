// 게임 전체를 관리: Canvas 초기화, 게임 루프, 업데이트, 그리기
import { InputManager } from './input.js';
import { EventBus } from './events.js';
import { Player } from '../world/player.js';
import { Camera } from '../world/camera.js';
import { MapLoader } from '../world/mapLoader.js';
import { SceneManager } from '../world/sceneManager.js';
import { PlayerInteractionManager } from '../world/interactionManager.js';
import { DialogueManager } from '../story/dialogue.js';
import { QuestManager } from '../story/quest.js';
import { Inventory } from '../story/inventory.js';
import { ProgressManager } from '../story/progress.js';
import { CutsceneManager } from '../story/cutscene.js';
import { DialogueBox } from '../ui/dialogueBox.js';
import { QuestHud } from '../ui/questHud.js';
import { PlayerNameHud } from '../ui/playerNameHud.js';
import { maps, startMapId } from '../data/maps.js';
import { characters } from '../data/characters.js';
import { dialogues } from '../data/dialogues.js';
import { quests } from '../data/quests.js';
import { cutscenes } from '../data/cutscenes.js';
import { ScreenOverlay } from '../ui/screenOverlay.js'; 

const SCREEN_WIDTH = 640;
const SCREEN_HEIGHT = 480;

// 한 프레임의 최대 시간(초). 탭을 바꿨다 돌아왔을 때 값이 튀지 않게 함
const MAX_DELTA_TIME = 0.05;

// 컷신을 건너뛰는 키 (나중에 메뉴 키와 겹치면 여기서 변경)
const CUTSCENE_SKIP_KEY = 'Escape';

// 이미 면접을 마친(합격/불합격) 저장으로 시작할 때 이어서 시작하는 맵 (위치 저장이 생기기 전까지의 임시 처리)
const RESUME_MAP_ID = 'auditorium';

export class Game {
  // playerData: 플레이어 이름, 동아리 등 (게임 전체에서 공통으로 사용)
  // saveManager: playerData가 바뀌었을 때 저장하는 데 사용
  constructor(canvas, playerData, saveManager) {
    this.canvas = canvas;
    this.playerData = playerData;
    this.saveManager = saveManager;
    this.canvas.width = SCREEN_WIDTH;
    this.canvas.height = SCREEN_HEIGHT;
    this.ctx = canvas.getContext('2d');

    this.input = new InputManager();
    this.camera = new Camera(SCREEN_WIDTH, SCREEN_HEIGHT);
    this.player = new Player(0, 0); // 위치는 맵을 불러올 때 정해짐

    // 이벤트 버스: 시스템끼리 이벤트로 소통 (퀘스트는 맵 로드보다 먼저 만들어야 함)
    this.events = new EventBus();
    this.quests = new QuestManager(quests, this.events);
    this.inventory = new Inventory(this.events);
    this.progress = new ProgressManager(this.events);
    new QuestHud(canvas.parentElement, this.events);
    this.nameHud = new PlayerNameHud(canvas.parentElement, () => this.playerData.name);
    this.overlay = new ScreenOverlay(canvas.parentElement, this.events);

    // 시작 맵의 playerStart 위치에서 시작 (이미 면접을 마친 저장이면 시작 컷신은 건너뛰고 강당에서 시작)
    const hasFinishedInterview = this.playerData.route !== null;
    this.scene = new SceneManager(new MapLoader(maps, characters), this.events);
    this.scene.load(hasFinishedInterview ? RESUME_MAP_ID : startMapId, null, this.player);
    this.camera.follow(this.player, this.scene.map);

    const dialogueBox = new DialogueBox(canvas.parentElement);
    // 대사 속 {playerName}을 플레이어 이름으로 바꾸기 위한 변수
    this.dialogue = new DialogueManager(dialogues, dialogueBox, this.events, () => ({
      playerName: this.playerData.name,
    }));

    // 오브젝트의 interact()와 컷신 Action이 함께 쓰는 시스템 모음
    this.systems = {
      player: this.player,
      scene: this.scene,
      dialogue: this.dialogue,
      quests: this.quests,
      inventory: this.inventory,
      progress: this.progress,
      playerData: this.playerData,
      saveManager: this.saveManager,
      events: this.events,
      overlay: this.overlay,
    };
    this.interaction = new PlayerInteractionManager(this.systems);
    this.cutscene = new CutsceneManager(this.systems, cutscenes);

    this.lastTime = null;
    this.deltaTime = 0;
    this.elapsedTime = 0; // 루프 동작 확인용

    // 게임 시작 후 바로 컷신 실행 (필요 없으면 이 줄을 지우면 됨)
    if (!hasFinishedInterview) this.cutscene.play('intro_test');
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
    this.nameHud.update(); // 화면 왼쪽 위 이름 표시를 현재 이름에 맞춤

    if (this.cutscene.isPlaying() && this.input.wasPressed(CUTSCENE_SKIP_KEY)) {
      this.cutscene.skip();
    }

    // 대화가 진행 중이면 (일반 대화든 컷신 대화든) 대화를 먼저 처리
    const dialogueWasActive = this.dialogue.isActive;
    if (dialogueWasActive) {
      const result = this.dialogue.update(this.input);
      if (result) this.handleChoice(result);
    }

    if (this.cutscene.isPlaying()) {
      this.updateCutscene(deltaTime);
    } else if (!dialogueWasActive) {
      this.updateExploration(deltaTime);
    }

    this.input.endFrame();
  }

  // 선택 결과 처리: 선택지에 cutscene이 지정되어 있으면 그 컷신을 재생
  handleChoice(result) {
    console.log('선택 결과:', result);
    if (result.choice.cutscene) this.cutscene.play(result.choice.cutscene);
  }

  // 컷신 상태: 이동 입력과 일반 상호작용은 처리하지 않음
  updateCutscene(deltaTime) {
    this.interaction.clear();
    this.cutscene.update(deltaTime);

    // 컷신이 카메라 대상을 정했으면 그 대상을, 아니면 플레이어를 따라감
    const target = this.cutscene.cameraTarget ?? this.player;
    this.camera.follow(target, this.scene.map);
  }

  // 탐험 상태: 이동, 맵 전환, 상호작용, 카메라
  updateExploration(deltaTime) {
    this.player.update(deltaTime, this.input, this.scene.map, this.scene.obstacles);
    const changedScene = this.scene.checkExits(this.player);

    if (changedScene) {
      this.interaction.clear();
    } else {
      this.interaction.update(this.player, this.scene.interactables, this.input);
    }

    // 문으로 맵이 바뀔 수 있으므로 카메라는 마지막에 갱신
    this.camera.follow(this.player, this.scene.map);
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
    for (const object of scene.interactables) object.render(ctx);
    this.player.render(ctx);
    this.interaction.renderHint(ctx);
    ctx.restore();

    // 화면 고정 정보(임시 디버그): 카메라의 영향을 받지 않음, 왼쪽 위는 이름/퀘스트 UI가 쓰므로 오른쪽 위에 표시
    const fps = this.deltaTime > 0 ? Math.round(1 / this.deltaTime) : 0;

    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`실행 시간: ${this.elapsedTime.toFixed(1)}초`, SCREEN_WIDTH - 16, 28);
    ctx.fillText(`FPS: ${fps}`, SCREEN_WIDTH - 16, 52);
    ctx.fillText(`현재 위치: ${scene.name}`, SCREEN_WIDTH - 16, 76);
    ctx.restore();
  }
}