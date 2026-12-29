// 게임 전체를 관리: Canvas 초기화, 게임 루프, 업데이트, 그리기
import { InputManager } from './input.js';
import { Player } from '../world/player.js';
import { TileMap } from '../world/map.js';
import { Camera } from '../world/camera.js';
import { testMap } from '../data/maps.js';

const SCREEN_WIDTH = 640;
const SCREEN_HEIGHT = 480;

// 한 프레임의 최대 시간(초). 탭을 바꿨다 돌아왔을 때 값이 튀지 않게 함
const MAX_DELTA_TIME = 0.05;

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.canvas.width = SCREEN_WIDTH;
    this.canvas.height = SCREEN_HEIGHT;
    this.ctx = canvas.getContext('2d');

    this.input = new InputManager();
    this.map = new TileMap(testMap);
    this.camera = new Camera(SCREEN_WIDTH, SCREEN_HEIGHT);

    // 맵 중앙에서 시작 (32는 플레이어 크기)
    this.player = new Player((this.map.width - 32) / 2, (this.map.height - 32) / 2);
    this.camera.follow(this.player, this.map);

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
    this.player.update(deltaTime, this.input, this.map);
    this.camera.follow(this.player, this.map);
  }

  // 화면을 그림
  render() {
    const { ctx, camera } = this;

    // 월드: 카메라 위치만큼 반대로 이동해서 그림
    ctx.save();
    ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
    this.map.render(ctx, camera);
    this.player.render(ctx);
    ctx.restore();

    // 화면 고정 정보: 카메라의 영향을 받지 않음
    const fps = this.deltaTime > 0 ? Math.round(1 / this.deltaTime) : 0;

    ctx.fillStyle = '#ffffff';
    ctx.font = '16px sans-serif';
    ctx.fillText(`실행 시간: ${this.elapsedTime.toFixed(1)}초`, 16, 28);
    ctx.fillText(`FPS: ${fps}`, 16, 52);
  }
}