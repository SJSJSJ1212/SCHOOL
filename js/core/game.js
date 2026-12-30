<<<<<<< HEAD
// 게임 전체를 관리: Canvas 초기화, 게임 루프, 업데이트, 그리기
import { InputManager } from './input.js';
import { EventBus } from './events.js';
import { Player } from '../world/player.js';
import { preloadSprites } from '../world/characterSprite.js';
import { Camera } from '../world/camera.js';
import { MapLoader } from '../world/mapLoader.js';
import { SceneManager } from '../world/sceneManager.js';
import { PlayerInteractionManager } from '../world/interactionManager.js';
import { FollowerManager } from '../world/followerManager.js';
import { TriggerManager } from '../world/triggerManager.js';
import { DialogueManager } from '../story/dialogue.js';
import { QuestManager } from '../story/quest.js';
import { Inventory } from '../story/inventory.js';
import { ProgressManager } from '../story/progress.js';
import { CutsceneManager } from '../story/cutscene.js';
import { DialogueBox } from '../ui/dialogueBox.js';
import { QuestHud } from '../ui/questHud.js';
import { PlayerNameHud } from '../ui/playerNameHud.js';
import { PauseMenu } from '../ui/pauseMenu.js';
import { Notice } from '../ui/notice.js';
import { ScreenOverlay } from '../ui/screenOverlay.js';
import { audio } from '../audio/audioManager.js';
import { BgmDirector } from '../audio/bgmDirector.js';
import { connectSeEvents } from '../audio/seEvents.js';
import { MiniGameManager } from '../minigame/miniGameManager.js';
import { miniGames } from '../minigame/index.js';
import { maps, startMapId } from '../data/maps.js';
import { characters } from '../data/characters.js';
import { dialogues } from '../data/dialogues.js';
import { quests } from '../data/quests.js';
import { cutscenes } from '../data/cutscenes.js';
import { followers as followerData } from '../data/followers.js';
import { triggers as triggerData } from '../data/triggers.js';
import { dialogueCutscenes } from '../data/dialogueLinks.js';

const SCREEN_WIDTH = 640;
const SCREEN_HEIGHT = 480;

// 캔버스를 몇 배 해상도로 그릴지 (글자가 흐려지지 않게 함. 게임 안의 좌표와 크기는 그대로)
const RENDER_SCALE = 2;

// 한 프레임의 최대 시간(초). 탭을 바꿨다 돌아왔을 때 값이 튀지 않게 함
const MAX_DELTA_TIME = 0.05;

// 컷신 중에는 컷신 건너뛰기, 그 외에는 메뉴 열기
const CUTSCENE_SKIP_KEY = 'Escape';
const MENU_KEY = 'Escape';

// 이미 면접을 마친(합격/불합격) 저장인데 저장된 위치가 없을 때 시작하는 맵
const RESUME_MAP_ID = 'auditorium';

// 자유롭게 움직이는 동안 위치를 저장하는 간격(초)
const LOCATION_SAVE_INTERVAL = 2;

const SAVED_MESSAGE = '💾 저장되었습니다.';

export class Game {
  // playerData: 플레이어 이름, 동아리 등 (게임 전체에서 공통으로 사용)
  // saveManager: playerData가 바뀌었을 때 저장하는 데 사용
  // settings: 볼륨, UI 크기 등의 설정
  constructor(canvas, playerData, saveManager, settings) {
    this.canvas = canvas;
    this.playerData = playerData;
    this.saveManager = saveManager;
    this.canvas.width = SCREEN_WIDTH * RENDER_SCALE;
    this.canvas.height = SCREEN_HEIGHT * RENDER_SCALE;
    this.ctx = canvas.getContext('2d');

    audio.bindSettings(settings); // 설정 창의 볼륨 슬라이더가 BGM/효과음에 바로 반영되도록 연결 (이미 연결돼 있으면 무시)
    preloadSprites(characters);
    this.input = new InputManager();
    this.settings = settings;
    this.world3d = null; // 3D 화면. 준비되기 전이나 WebGL을 쓸 수 없는 컴퓨터에서는 2D로 그림
    this.loadWorld3d();
    this.camera = new Camera(SCREEN_WIDTH, SCREEN_HEIGHT);
    this.player = new Player(0, 0); // 위치는 맵을 불러올 때 정해짐

    // 이미 면접을 마친(합격/불합격) 저장이면 시작 컷신은 건너뛰고 이어서 시작
    const hasFinishedInterview = this.playerData.route !== null;

    // 저장된 위치로 이어서 시작할 수 있으면 그 위치 (맵이 없어졌으면 무시)
    const savedLocation =
      hasFinishedInterview && this.playerData.location && maps[this.playerData.location.mapId]
        ? this.playerData.location
        : null;
    const firstMapId = hasFinishedInterview ? (savedLocation?.mapId ?? RESUME_MAP_ID) : startMapId;
    this.currentMapId = firstMapId; // 지금 있는 맵 id (위치 저장에 사용)
    this.locationSaveTimer = 0;

    // 이벤트 버스: 시스템끼리 이벤트로 소통 (퀘스트는 맵 로드보다 먼저 만들어야 함)
    this.events = new EventBus();
    this.events.on('mapEntered', (data) => {
      if (data?.mapId) this.currentMapId = data.mapId;
    });
    this.quests = new QuestManager(quests, this.events);
    // 소리: 맵과 퀘스트에 맞는 BGM을 고르고(맵 로드보다 먼저 만들어야 첫 맵의 BGM이 정해짐), 사건마다 효과음을 연결
    this.bgm = new BgmDirector(this.events, () => ({ playerData: this.playerData, quests: this.quests }));
    connectSeEvents(this.events, () => this.cutscene?.skipping === true);
    this.inventory = new Inventory(this.events);
    this.progress = new ProgressManager(this.events);
    this.questHud = new QuestHud(canvas.parentElement, this.events, () => this.playerData.records);
    this.nameHud = new PlayerNameHud(canvas.parentElement, () => this.playerData.name, () => this.scene?.name ?? '');
    this.notice = new Notice(canvas.parentElement); // 오른쪽 아래의 짧은 알림
    this.pauseMenu = new PauseMenu(canvas.parentElement, {
      settings,
      save: () => this.saveNow(),
      notice: this.notice,
    });
    this.overlay = new ScreenOverlay(canvas.parentElement, this.events); // 페이드/시간 경과 글자용 화면 막

    // 퀘스트 진행 상황은 바뀔 때마다 저장하고, 이어서 시작할 때는 저장된 상황을 되살림 (화면 표시 UI를 만든 뒤에 해야 함)
    if (hasFinishedInterview) this.quests.restore(this.playerData.questStates);
    this.events.on('questStarted', () => this.saveQuestStates());
    this.events.on('questCompleted', () => this.saveQuestStates());

    // 시작 맵으로 불러옴 (이어하기면 저장된 맵, 없으면 강당 / 새 게임이면 시작 맵)
    this.scene = new SceneManager(new MapLoader(maps, characters), this.events);
    this.scene.load(firstMapId, null, this.player);
    // 저장된 위치가 있으면 플레이어를 그 자리로 옮김
    if (savedLocation) {
      this.player.x = savedLocation.x;
      this.player.y = savedLocation.y;
    }
    this.camera.follow(this.player, this.scene.map);

    const dialogueBox = new DialogueBox(canvas.parentElement);
    // 대사 속 {playerName}을 플레이어 이름으로 바꾸기 위한 변수
    this.dialogue = new DialogueManager(dialogues, dialogueBox, this.events, () => ({
      playerName: this.playerData.name,
    }));

    // 미니게임: 컷신의 miniGame 동작이 시작하고, 실행 중에는 Game이 이 매니저만 갱신함
    this.minigames = new MiniGameManager(miniGames);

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
      overlay: this.overlay,
      minigames: this.minigames,
      events: this.events,
      bgm: this.bgm,
    };
    this.interaction = new PlayerInteractionManager(this.systems);
    this.cutscene = new CutsceneManager(this.systems, cutscenes);

    // 대화가 끝나면 연결된 컷신 재생 (data/dialogueLinks.js): 컷신 안의 대화에는 적용하지 않음
    this.events.on('dialogueEnded', ({ dialogueId }) => {
      const cutsceneId = dialogueCutscenes[dialogueId];
      if (cutsceneId && !this.cutscene.isPlaying()) this.cutscene.play(cutsceneId);
    });

    // 따라오는 친구들(data/followers.js)과 지나가면 컷신이 재생되는 이벤트 구역(data/triggers.js)
    this.followers = new FollowerManager(followerData);
    this.triggers = new TriggerManager(triggerData, this.playerData, this.saveManager, this.cutscene);

    // 컷신이 끝나면 그 자리를 저장하고, 창을 닫거나 새로고침할 때도 저장
    this.events.on('cutsceneEnded', () => {
      if (this.saveLocation()) {
        this.notice.show(SAVED_MESSAGE);
        audio.playSe('save');
      }
    });
    window.addEventListener('pagehide', () => {
      if (!this.cutscene.isPlaying() && !this.dialogue.isActive) this.saveLocation();
    });

    this.lastTime = null;
    this.deltaTime = 0;
    this.elapsedTime = 0; // 루프 동작 확인용

    // 면접 전(새 게임)이면 게임 시작 후 바로 입학 첫날 컷신 실행 (chapter1/classroomOpening.js)
    if (!hasFinishedInterview) this.cutscene.play('intro_classroom');
  }

  // 퀘스트 진행 상황을 저장
  saveQuestStates() {
    this.playerData.questStates = this.quests.getStates();
    this.saveManager.savePlayer(this.playerData);
  }

  // 지금 맵과 플레이어 위치를 저장 (면접을 마친 뒤부터, 이어하기에서 사용). 저장했으면 true
  saveLocation() {
    // 면접 전이거나 엔딩을 본 뒤에는 위치를 저장하지 않음 (엔딩 후에는 이어하기를 해도 졸업식장으로 돌아가지 않게)
    if (this.playerData.route === null || this.playerData.records.ending_done) return false;

    this.playerData.location = {
      mapId: this.currentMapId,
      x: Math.round(this.player.x),
      y: Math.round(this.player.y),
    };
    this.saveManager.savePlayer(this.playerData);
    return true;
  }

  // 메뉴의 저장하기: 결과, 화면에 보여 줄 문구, 저장하지 않고 나갈 때의 경고를 돌려줌
  saveNow() {
    if (this.cutscene.isPlaying()) {
      // 메뉴는 컷신 중 미니게임에서만 열리므로 여기는 항상 미니게임 중
      return { ok: false, message: '미니게임 중에는 저장할 수 없습니다.', warning: '지금 나가면 이 장면으로 이어서 돌아올 수 없습니다.' };
    }
    if (!this.saveLocation()) {
      return { ok: false, message: '동아리 면접을 본 뒤부터 저장할 수 있습니다.', warning: '지금 나가면 처음부터 다시 시작합니다.' };
    }
    return { ok: true, message: SAVED_MESSAGE };
  }

  // 컷신 중에는 저장된 위치를 지움: 컷신 도중에 종료했을 때 중간 상태로 이어지지 않게 함
  // (위치가 없으면 이어하기 때 강당에서 시작)
  clearSavedLocation() {
    if (this.playerData.location === null) return;

    this.playerData.location = null;
    this.saveManager.savePlayer(this.playerData);
  }

  // 위치 저장 관리: 컷신 중에는 지우고, 대화 중이 아닌 자유 이동 중에만 주기적으로 저장
  updateLocationSave(deltaTime, dialogueActive) {
    if (this.cutscene.isPlaying()) {
      this.clearSavedLocation();
      return;
    }
    if (dialogueActive) return;

    this.locationSaveTimer += deltaTime;
    if (this.locationSaveTimer >= LOCATION_SAVE_INTERVAL) {
      this.locationSaveTimer = 0;
      this.saveLocation();
    }
  }

  // 3D 화면을 불러옴. 실패해도 게임은 2D로 계속됨
  async loadWorld3d() {
    try {
      const { WorldRenderer } = await import('../graphics/worldRenderer.js');
      this.world3d = new WorldRenderer(this.canvas, SCREEN_WIDTH, SCREEN_HEIGHT, RENDER_SCALE);
      this.world3d.canvas.addEventListener('webglcontextlost', () => {
        this.world3d?.setVisible(false);
        this.world3d = null;
      });
    } catch (error) {
      console.warn('3D 그래픽을 쓸 수 없어 2D로 표시합니다.', error);
    }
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
    this.updateHud();

    // 메뉴가 열려 있으면 게임은 멈춤
    if (this.pauseMenu.isOpen) {
      this.input.endFrame();
      return;
    }

    const canSkipCutscene = this.cutscene.isPlaying() && !this.minigames.isActive;
    if (!canSkipCutscene && this.input.wasPressed(MENU_KEY)) {
      this.pauseMenu.open();
      this.input.endFrame();
      return;
    }

    // 미니게임 중에는 월드/대화/컷신 대신 미니게임만 진행 (컷신은 미니게임이 끝날 때까지 기다림)
    if (this.minigames.isActive) {
      this.minigames.update(deltaTime, this.input);
      this.input.endFrame();
      return;
    }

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

    this.updateLocationSave(deltaTime, dialogueWasActive);

    this.input.endFrame();
  }

  // 화면 고정 UI를 현재 상태에 맞춤 (컷신과 미니게임 중에는 css가 이름/퀘스트를 숨김)
  updateHud() {
    this.nameHud.update();
    this.questHud.update();
    this.canvas.parentElement.dataset.mode = this.cutscene.isPlaying() ? 'cutscene' : 'explore';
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

  // 탐험 상태: 이동, 맵 전환, 이벤트 구역, 상호작용, 카메라
  updateExploration(deltaTime) {
    this.player.update(deltaTime, this.input, this.scene.map, this.scene.obstacles);

    // 서성이는 NPC처럼 스스로 움직이는 오브젝트 갱신
    for (const object of this.scene.interactables) {
      object.update?.(deltaTime, this.scene.map, this.scene.obstacles, this.player);
    }

    // 따라오는 친구들이 플레이어가 지나온 길을 따라 걸음
    this.followers.update(this.player, this.scene);

    // 출입구에 조건(when)이 있을 수 있어서 플레이어 상태와 퀘스트를 함께 넘김
    const changedScene = this.scene.checkExits(this.player, this.exitState());

    if (changedScene) {
      this.interaction.clear();
    } else if (this.triggers.update(this.player, this.scene, this.quests)) {
      this.interaction.clear(); // 이벤트 구역에 들어가 컷신이 시작됨
    } else {
      this.interaction.update(this.player, this.scene.interactables, this.input);
    }

    // 문으로 맵이 바뀔 수 있으므로 카메라는 마지막에 갱신
    this.camera.follow(this.player, this.scene.map);
  }

  // 출입구 조건(when) 확인에 쓰는 상태 (이동과 화면 표시에 공통으로 사용)
  exitState() {
    return { playerData: this.playerData, quests: this.quests };
  }

  // 3D 화면 위의 이름표: 앞에 선 캐릭터의 몸에 가려지는 자리면 그리지 않음
  renderLabels(ctx) {
    const bodies = [...this.scene.interactables.filter((object) => object.sprite), this.player];
    for (const object of this.scene.interactables) {
      const x = object.x + object.width / 2;
      const y = object.y + object.height + 10;
      const covered = bodies.some((body) =>
        body !== object && body.y > object.y && Math.abs(body.x + body.width / 2 - x) < 24 && body.sprite.top < y);
      if (!covered) object.renderLabel(ctx);
    }
  }

  // 캐릭터와 오브젝트: 아래쪽(앞)에 있는 것이 위쪽(뒤)에 있는 것을 가리도록 발 위치 순서로 그림
  renderBodies(ctx) {
    const footY = (object) => object.y + object.height;
    const bodies = [
      ...this.scene.interactables.map((object) => ({ y: footY(object), draw: () => object.render(ctx) })),
      { y: footY(this.player), draw: () => this.player.render(ctx) },
    ];
    bodies.sort((a, b) => a.y - b.y).forEach((body) => body.draw());
  }

  // 화면을 그림
  render() {
    const { ctx, camera, scene } = this;

    ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);

    const use3d = this.world3d !== null && this.settings.get('graphics') === 'high';
    this.world3d?.setVisible(use3d);
    if (use3d) {
      const state = this.exitState();
      this.world3d.render(this.deltaTime, camera, scene, this.player, (exit) => scene.isExitActive(exit, state));
      ctx.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT); // 뒤쪽 3D 캔버스가 비치도록 비움
    } else {
      ctx.fillStyle = '#1b1b24'; // 이전 맵의 잔상이 남지 않게 지움
      ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    }

    // 월드: 카메라 위치만큼 반대로 이동해서 그림
    ctx.save();
    ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
    if (use3d) {
      this.renderLabels(ctx);
    } else {
      scene.map.render(ctx, camera);
      scene.renderExits(ctx, this.exitState()); // 조건에 맞지 않아 막힌 출입구는 그리지 않음
      this.renderBodies(ctx);
    }
    this.interaction.renderHint(ctx);
    ctx.restore();

    this.minigames.render(ctx, SCREEN_WIDTH, SCREEN_HEIGHT); // 미니게임 중이면 화면 위에 그림
  }
}
=======
// 게임 전체를 관리: Canvas 초기화, 게임 루프, 업데이트, 그리기
import { InputManager } from './input.js';
import { isMobile } from './controlMode.js';
import { EventBus } from './events.js';
import { Player } from '../world/player.js';
import { preloadSprites } from '../world/characterSprite.js';
import { Camera } from '../world/camera.js';
import { MapLoader } from '../world/mapLoader.js';
import { SceneManager } from '../world/sceneManager.js';
import { PlayerInteractionManager } from '../world/interactionManager.js';
import { FollowerManager } from '../world/followerManager.js';
import { TriggerManager } from '../world/triggerManager.js';
import { DialogueManager } from '../story/dialogue.js';
import { QuestManager } from '../story/quest.js';
import { Inventory } from '../story/inventory.js';
import { ProgressManager } from '../story/progress.js';
import { CutsceneManager } from '../story/cutscene.js';
import { DialogueBox } from '../ui/dialogueBox.js';
import { QuestHud } from '../ui/questHud.js';
import { PlayerNameHud } from '../ui/playerNameHud.js';
import { PauseMenu } from '../ui/pauseMenu.js';
import { Notice } from '../ui/notice.js';
import { TouchControls } from '../ui/touchControls.js';
import { ScreenOverlay } from '../ui/screenOverlay.js';
import { audio } from '../audio/audioManager.js';
import { BgmDirector } from '../audio/bgmDirector.js';
import { connectSeEvents } from '../audio/seEvents.js';
import { MiniGameManager } from '../minigame/miniGameManager.js';
import { miniGames } from '../minigame/index.js';
import { maps, startMapId } from '../data/maps.js';
import { characters } from '../data/characters.js';
import { dialogues } from '../data/dialogues.js';
import { quests } from '../data/quests.js';
import { cutscenes } from '../data/cutscenes.js';
import { followers as followerData } from '../data/followers.js';
import { triggers as triggerData } from '../data/triggers.js';
import { dialogueCutscenes } from '../data/dialogueLinks.js';

const SCREEN_WIDTH = 640;
const SCREEN_HEIGHT = 480;

// 캔버스를 몇 배 해상도로 그릴지 (글자가 흐려지지 않게 함. 게임 안의 좌표와 크기는 그대로)
const RENDER_SCALE = 2;

// 한 프레임의 최대 시간(초). 탭을 바꿨다 돌아왔을 때 값이 튀지 않게 함
const MAX_DELTA_TIME = 0.05;

// 컷신 중에는 컷신 건너뛰기, 그 외에는 메뉴 열기
const CUTSCENE_SKIP_KEY = 'Escape';
const MENU_KEY = 'Escape';

// 이미 면접을 마친(합격/불합격) 저장인데 저장된 위치가 없을 때 시작하는 맵
const RESUME_MAP_ID = 'auditorium';

// 자유롭게 움직이는 동안 위치를 저장하는 간격(초)
const LOCATION_SAVE_INTERVAL = 2;

const SAVED_MESSAGE = '💾 저장되었습니다.';

export class Game {
  // playerData: 플레이어 이름, 동아리 등 (게임 전체에서 공통으로 사용)
  // saveManager: playerData가 바뀌었을 때 저장하는 데 사용
  // settings: 볼륨, UI 크기 등의 설정
  constructor(canvas, playerData, saveManager, settings) {
    this.canvas = canvas;
    this.playerData = playerData;
    this.saveManager = saveManager;
    this.canvas.width = SCREEN_WIDTH * RENDER_SCALE;
    this.canvas.height = SCREEN_HEIGHT * RENDER_SCALE;
    this.ctx = canvas.getContext('2d');

    audio.bindSettings(settings); // 설정 창의 볼륨 슬라이더가 BGM/효과음에 바로 반영되도록 연결 (이미 연결돼 있으면 무시)
    preloadSprites(characters);
    this.input = new InputManager();
    this.settings = settings;
    this.world3d = null; // 3D 화면. 준비되기 전이나 WebGL을 쓸 수 없는 컴퓨터에서는 2D로 그림
    this.loadWorld3d();
    this.camera = new Camera(SCREEN_WIDTH, SCREEN_HEIGHT);
    this.player = new Player(0, 0); // 위치는 맵을 불러올 때 정해짐

    // 이미 면접을 마친(합격/불합격) 저장이면 시작 컷신은 건너뛰고 이어서 시작
    const hasFinishedInterview = this.playerData.route !== null;

    // 저장된 위치로 이어서 시작할 수 있으면 그 위치 (맵이 없어졌으면 무시)
    const savedLocation =
      hasFinishedInterview && this.playerData.location && maps[this.playerData.location.mapId]
        ? this.playerData.location
        : null;
    const firstMapId = hasFinishedInterview ? (savedLocation?.mapId ?? RESUME_MAP_ID) : startMapId;
    this.currentMapId = firstMapId; // 지금 있는 맵 id (위치 저장에 사용)
    this.locationSaveTimer = 0;

    // 이벤트 버스: 시스템끼리 이벤트로 소통 (퀘스트는 맵 로드보다 먼저 만들어야 함)
    this.events = new EventBus();
    this.events.on('mapEntered', (data) => {
      if (data?.mapId) this.currentMapId = data.mapId;
    });
    this.quests = new QuestManager(quests, this.events);
    // 소리: 맵과 퀘스트에 맞는 BGM을 고르고(맵 로드보다 먼저 만들어야 첫 맵의 BGM이 정해짐), 사건마다 효과음을 연결
    this.bgm = new BgmDirector(this.events, () => ({ playerData: this.playerData, quests: this.quests }));
    connectSeEvents(this.events, () => this.cutscene?.skipping === true);
    this.inventory = new Inventory(this.events);
    this.progress = new ProgressManager(this.events);
    this.questHud = new QuestHud(canvas.parentElement, this.events, () => this.playerData.records);
    this.nameHud = new PlayerNameHud(canvas.parentElement, () => this.playerData.name, () => this.scene?.name ?? '');
    this.notice = new Notice(canvas.parentElement); // 오른쪽 아래의 짧은 알림
    this.pauseMenu = new PauseMenu(canvas.parentElement, {
      settings,
      save: () => this.saveNow(),
      notice: this.notice,
    });
    this.overlay = new ScreenOverlay(canvas.parentElement, this.events); // 페이드/시간 경과 글자용 화면 막

    // 퀘스트 진행 상황은 바뀔 때마다 저장하고, 이어서 시작할 때는 저장된 상황을 되살림 (화면 표시 UI를 만든 뒤에 해야 함)
    if (hasFinishedInterview) this.quests.restore(this.playerData.questStates);
    this.events.on('questStarted', () => this.saveQuestStates());
    this.events.on('questCompleted', () => this.saveQuestStates());

    // 시작 맵으로 불러옴 (이어하기면 저장된 맵, 없으면 강당 / 새 게임이면 시작 맵)
    this.scene = new SceneManager(new MapLoader(maps, characters), this.events);
    this.scene.load(firstMapId, null, this.player);
    // 저장된 위치가 있으면 플레이어를 그 자리로 옮김
    if (savedLocation) {
      this.player.x = savedLocation.x;
      this.player.y = savedLocation.y;
    }
    this.camera.follow(this.player, this.scene.map);

    const dialogueBox = new DialogueBox(canvas.parentElement);
    // 대사 속 {playerName}을 플레이어 이름으로 바꾸기 위한 변수
    this.dialogue = new DialogueManager(dialogues, dialogueBox, this.events, () => ({
      playerName: this.playerData.name,
    }));

    // 미니게임: 컷신의 miniGame 동작이 시작하고, 실행 중에는 Game이 이 매니저만 갱신함
    this.minigames = new MiniGameManager(miniGames);
    // 모바일 조작 버튼 (컴퓨터 모드에서는 css가 숨김)
    this.touch = new TouchControls(this.input);
    canvas.addEventListener('pointerdown', (event) => {
      if (!isMobile() || !this.minigames.isActive || this.pauseMenu.isOpen) return;
      const rect = canvas.getBoundingClientRect();
      this.minigames.tap(
        ((event.clientX - rect.left) / rect.width) * SCREEN_WIDTH,
        ((event.clientY - rect.top) / rect.height) * SCREEN_HEIGHT
      );
    });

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
      overlay: this.overlay,
      minigames: this.minigames,
      events: this.events,
      bgm: this.bgm,
    };
    this.interaction = new PlayerInteractionManager(this.systems);
    this.cutscene = new CutsceneManager(this.systems, cutscenes);

    // 대화가 끝나면 연결된 컷신 재생 (data/dialogueLinks.js): 컷신 안의 대화에는 적용하지 않음
    this.events.on('dialogueEnded', ({ dialogueId }) => {
      const cutsceneId = dialogueCutscenes[dialogueId];
      if (cutsceneId && !this.cutscene.isPlaying()) this.cutscene.play(cutsceneId);
    });

    // 따라오는 친구들(data/followers.js)과 지나가면 컷신이 재생되는 이벤트 구역(data/triggers.js)
    this.followers = new FollowerManager(followerData);
    this.triggers = new TriggerManager(triggerData, this.playerData, this.saveManager, this.cutscene);

    // 컷신이 끝나면 그 자리를 저장하고, 창을 닫거나 새로고침할 때도 저장
    this.events.on('cutsceneEnded', () => {
      if (this.saveLocation()) {
        this.notice.show(SAVED_MESSAGE);
        audio.playSe('save');
      }
    });
    window.addEventListener('pagehide', () => {
      if (!this.cutscene.isPlaying() && !this.dialogue.isActive) this.saveLocation();
    });

    this.lastTime = null;
    this.deltaTime = 0;
    this.elapsedTime = 0; // 루프 동작 확인용

    // 면접 전(새 게임)이면 게임 시작 후 바로 입학 첫날 컷신 실행 (chapter1/classroomOpening.js)
    if (!hasFinishedInterview) this.cutscene.play('intro_classroom');
  }

  // 퀘스트 진행 상황을 저장
  saveQuestStates() {
    this.playerData.questStates = this.quests.getStates();
    this.saveManager.savePlayer(this.playerData);
  }

  // 지금 맵과 플레이어 위치를 저장 (면접을 마친 뒤부터, 이어하기에서 사용). 저장했으면 true
  saveLocation() {
    // 면접 전이거나 엔딩을 본 뒤에는 위치를 저장하지 않음 (엔딩 후에는 이어하기를 해도 졸업식장으로 돌아가지 않게)
    if (this.playerData.route === null || this.playerData.records.ending_done) return false;

    this.playerData.location = {
      mapId: this.currentMapId,
      x: Math.round(this.player.x),
      y: Math.round(this.player.y),
    };
    this.saveManager.savePlayer(this.playerData);
    return true;
  }

  // 메뉴의 저장하기: 결과, 화면에 보여 줄 문구, 저장하지 않고 나갈 때의 경고를 돌려줌
  saveNow() {
    if (this.cutscene.isPlaying()) {
      // 메뉴는 컷신 중 미니게임에서만 열리므로 여기는 항상 미니게임 중
      return { ok: false, message: '미니게임 중에는 저장할 수 없습니다.', warning: '지금 나가면 이 장면으로 이어서 돌아올 수 없습니다.' };
    }
    if (!this.saveLocation()) {
      return { ok: false, message: '동아리 면접을 본 뒤부터 저장할 수 있습니다.', warning: '지금 나가면 처음부터 다시 시작합니다.' };
    }
    return { ok: true, message: SAVED_MESSAGE };
  }

  // 컷신 중에는 저장된 위치를 지움: 컷신 도중에 종료했을 때 중간 상태로 이어지지 않게 함
  // (위치가 없으면 이어하기 때 강당에서 시작)
  clearSavedLocation() {
    if (this.playerData.location === null) return;

    this.playerData.location = null;
    this.saveManager.savePlayer(this.playerData);
  }

  // 위치 저장 관리: 컷신 중에는 지우고, 대화 중이 아닌 자유 이동 중에만 주기적으로 저장
  updateLocationSave(deltaTime, dialogueActive) {
    if (this.cutscene.isPlaying()) {
      this.clearSavedLocation();
      return;
    }
    if (dialogueActive) return;

    this.locationSaveTimer += deltaTime;
    if (this.locationSaveTimer >= LOCATION_SAVE_INTERVAL) {
      this.locationSaveTimer = 0;
      this.saveLocation();
    }
  }

  // 3D 화면을 불러옴. 실패해도 게임은 2D로 계속됨
  async loadWorld3d() {
    try {
      const { WorldRenderer } = await import('../graphics/worldRenderer.js');
      this.world3d = new WorldRenderer(this.canvas, SCREEN_WIDTH, SCREEN_HEIGHT, RENDER_SCALE);
      this.world3d.canvas.addEventListener('webglcontextlost', () => {
        this.world3d?.setVisible(false);
        this.world3d = null;
      });
    } catch (error) {
      console.warn('3D 그래픽을 쓸 수 없어 2D로 표시합니다.', error);
    }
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
    this.updateHud();

    // 메뉴가 열려 있으면 게임은 멈춤
    if (this.pauseMenu.isOpen) {
      this.input.endFrame();
      return;
    }

    const canSkipCutscene = this.cutscene.isPlaying() && !this.minigames.isActive;
    if (!canSkipCutscene && this.input.wasPressed(MENU_KEY)) {
      this.pauseMenu.open();
      this.input.endFrame();
      return;
    }

    // 미니게임 중에는 월드/대화/컷신 대신 미니게임만 진행 (컷신은 미니게임이 끝날 때까지 기다림)
    if (this.minigames.isActive) {
      this.minigames.update(deltaTime, this.input);
      this.input.endFrame();
      return;
    }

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

    this.updateLocationSave(deltaTime, dialogueWasActive);

    this.input.endFrame();
  }

  // 화면 고정 UI를 현재 상태에 맞춤 (컷신과 미니게임 중에는 css가 이름/퀘스트를 숨김)
  updateHud() {
    this.nameHud.update();
    this.questHud.update();
    this.canvas.parentElement.dataset.mode = this.cutscene.isPlaying() ? 'cutscene' : 'explore';
    if (isMobile()) this.updateTouchControls();
  }

  // 모바일 버튼의 글자를 지금 할 수 있는 일에 맞춤
  updateTouchControls() {
    const playing = this.minigames.isActive;
    const actionLabel = playing
      ? this.minigames.active.touchActionLabel
      : this.dialogue.isActive
        ? (this.dialogue.choices.length > 0 ? '선택' : '다음')
        : (this.interaction.target?.prompt ?? '상호작용');
    this.touch.update({
      actionLabel,
      menuLabel: this.cutscene.isPlaying() && !playing ? '건너뛰기' : '메뉴',
      touchKeys: playing ? this.minigames.active.touchKeys : null,
      paused: this.pauseMenu.isOpen,
    });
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

  // 탐험 상태: 이동, 맵 전환, 이벤트 구역, 상호작용, 카메라
  updateExploration(deltaTime) {
    this.player.update(deltaTime, this.input, this.scene.map, this.scene.obstacles);

    // 서성이는 NPC처럼 스스로 움직이는 오브젝트 갱신
    for (const object of this.scene.interactables) {
      object.update?.(deltaTime, this.scene.map, this.scene.obstacles, this.player);
    }

    // 따라오는 친구들이 플레이어가 지나온 길을 따라 걸음
    this.followers.update(this.player, this.scene);

    // 출입구에 조건(when)이 있을 수 있어서 플레이어 상태와 퀘스트를 함께 넘김
    const changedScene = this.scene.checkExits(this.player, this.exitState());

    if (changedScene) {
      this.interaction.clear();
    } else if (this.triggers.update(this.player, this.scene, this.quests)) {
      this.interaction.clear(); // 이벤트 구역에 들어가 컷신이 시작됨
    } else {
      this.interaction.update(this.player, this.scene.interactables, this.input);
    }

    // 문으로 맵이 바뀔 수 있으므로 카메라는 마지막에 갱신
    this.camera.follow(this.player, this.scene.map);
  }

  // 출입구 조건(when) 확인에 쓰는 상태 (이동과 화면 표시에 공통으로 사용)
  exitState() {
    return { playerData: this.playerData, quests: this.quests };
  }

  // 3D 화면 위의 이름표: 앞에 선 캐릭터의 몸에 가려지는 자리면 그리지 않음
  renderLabels(ctx) {
    const bodies = [...this.scene.interactables.filter((object) => object.sprite), this.player];
    for (const object of this.scene.interactables) {
      const x = object.x + object.width / 2;
      const y = object.y + object.height + 10;
      const covered = bodies.some((body) =>
        body !== object && body.y > object.y && Math.abs(body.x + body.width / 2 - x) < 24 && body.sprite.top < y);
      if (!covered) object.renderLabel(ctx);
    }
  }

  // 캐릭터와 오브젝트: 아래쪽(앞)에 있는 것이 위쪽(뒤)에 있는 것을 가리도록 발 위치 순서로 그림
  renderBodies(ctx) {
    const footY = (object) => object.y + object.height;
    const bodies = [
      ...this.scene.interactables.map((object) => ({ y: footY(object), draw: () => object.render(ctx) })),
      { y: footY(this.player), draw: () => this.player.render(ctx) },
    ];
    bodies.sort((a, b) => a.y - b.y).forEach((body) => body.draw());
  }

  // 화면을 그림
  render() {
    const { ctx, camera, scene } = this;

    ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);

    const use3d = this.world3d !== null && this.settings.get('graphics') === 'high';
    this.world3d?.setVisible(use3d);
    if (use3d) {
      const state = this.exitState();
      this.world3d.render(this.deltaTime, camera, scene, this.player, (exit) => scene.isExitActive(exit, state));
      ctx.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT); // 뒤쪽 3D 캔버스가 비치도록 비움
    } else {
      ctx.fillStyle = '#1b1b24'; // 이전 맵의 잔상이 남지 않게 지움
      ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    }

    // 월드: 카메라 위치만큼 반대로 이동해서 그림
    ctx.save();
    ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
    if (use3d) {
      this.renderLabels(ctx);
    } else {
      scene.map.render(ctx, camera);
      scene.renderExits(ctx, this.exitState()); // 조건에 맞지 않아 막힌 출입구는 그리지 않음
      this.renderBodies(ctx);
    }
    this.interaction.renderHint(ctx);
    ctx.restore();

    this.minigames.render(ctx, SCREEN_WIDTH, SCREEN_HEIGHT); // 미니게임 중이면 화면 위에 그림
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
