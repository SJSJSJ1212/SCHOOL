// 캐릭터 스프라이트: 플레이어와 NPC가 함께 쓰는 그림 + 걷기 애니메이션
// 시트 형식(모두 같음): 가로 4칸(정지, 걷기1~3) x 세로 4줄(하, 상, 좌, 우)
// 한 칸의 크기는 이미지 크기에서 계산하므로, 모자처럼 키가 큰 캐릭터는 시트만 더 높게 만들면 됨

// 캐릭터를 원본 그림의 몇 배로 그릴지. 모든 캐릭터에 똑같이 적용됨
export const CHARACTER_SCALE = 2;

const SPRITE_FOLDER = new URL('../../assets/sprites/', import.meta.url);
const SHEET_WIDTH = 128; // 기본 시트의 가로 크기. 이보다 큰 시트는 같은 크기로 더 곱게 그린 고해상도 시트로 봄
const COLUMNS = 4;
const ROWS = 4;
const ROW_BY_FACING = { down: 0, up: 1, left: 2, right: 3 }; // 시트의 줄 순서
const WALK_SEQUENCE = [1, 2, 3, 2]; // Walk1 → Walk2 → Walk3 → Walk2
const WALK_FPS = 8;                 // 걷기 애니메이션 속도
const FOOT_OFFSET = 1;              // 그림 맨 아래 빈 줄만큼 내려 발 끝을 충돌 박스에 맞춤(원본 px)
const FRAME_HEIGHT = 48;            // 기본 한 칸 높이 (이미지를 불러오기 전에 사용)
const TELEPORT_DISTANCE = 48;       // 한 프레임에 이보다 멀리 옮겨지면 걸은 것이 아니라 순간이동으로 봄

// 같은 시트를 여러 캐릭터가 써도 이미지는 한 번만 불러옴
const images = new Map();

function loadImage(fileName) {
  if (!images.has(fileName)) {
    const image = new Image();
    image.onerror = () => console.error(`[스프라이트] 불러오지 못했습니다: ${image.src}`);
    image.src = new URL(fileName, SPRITE_FOLDER).href;
    images.set(fileName, image);
  }
  return images.get(fileName);
}

// 모든 캐릭터의 그림을 미리 불러옴 (새 맵에 들어갔을 때 잠깐 네모로 보이지 않게)
export function preloadSprites(characters) {
  for (const { sprite } of Object.values(characters)) {
    if (sprite) [sprite].flat().forEach(loadImage);
  }
}

export class CharacterSprite {
  // entity: x, y, width, height, facing을 가진 객체 (플레이어 또는 NPC)
  constructor(entity, fileName) {
    this.entity = entity;
    this.image = loadImage(fileName);
    this.lastX = entity.x;
    this.lastY = entity.y;
    this.lastTime = performance.now();
    this.walkTime = 0;
  }

  get isReady() {
    return this.image.complete && this.image.naturalWidth > 0;
  }

  // 시트가 기본보다 몇 배 곱게 그려졌는지 (보통 1, 고해상도 시트는 8)
  get density() {
    return this.image.naturalWidth / SHEET_WIDTH;
  }

  // 그림의 머리 끝 y좌표 (안내 문구를 머리 위에 띄우는 데 사용)
  get top() {
    const frameHeight = this.isReady ? this.image.naturalHeight / ROWS / this.density : FRAME_HEIGHT;
    return this.entity.y + this.entity.height - (frameHeight - FOOT_OFFSET) * CHARACTER_SCALE;
  }

  // 이전 프레임과 위치를 비교해 걷기 시간과 방향을 갱신 (컷신 이동, 배회, 따라오기에 모두 반영됨)
  updateAnimation() {
    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.1);
    this.lastTime = now;

    const dx = this.entity.x - this.lastX;
    const dy = this.entity.y - this.lastY;
    this.lastX = this.entity.x;
    this.lastY = this.entity.y;

    if ((dx === 0 && dy === 0) || Math.hypot(dx, dy) > TELEPORT_DISTANCE) {
      this.walkTime = 0; // 멈추면 Idle
      if (this.entity.restFacing) { // 컷신 이동이 끝난 NPC는 정해진 방향으로 돌아섬
        this.entity.facing = this.entity.restFacing;
        this.entity.restFacing = null;
      }
      return;
    }
    if (Math.abs(dx) > Math.abs(dy)) this.entity.facing = dx > 0 ? 'right' : 'left';
    else this.entity.facing = dy > 0 ? 'down' : 'up';
    this.walkTime += dt;
  }

  // 애니메이션을 한 프레임 진행하고 지금 보여 줄 칸을 돌려줌 (이미지가 아직 없으면 null). 크기는 화면에 그릴 크기
  nextFrame() {
    this.updateAnimation();
    if (!this.isReady) return null;

    return {
      column: this.walkTime > 0 ? WALK_SEQUENCE[Math.floor(this.walkTime * WALK_FPS) % WALK_SEQUENCE.length] : 0,
      row: ROW_BY_FACING[this.entity.facing] ?? 0,
      columns: COLUMNS,
      rows: ROWS,
      width: (SHEET_WIDTH / COLUMNS) * CHARACTER_SCALE,
      height: (this.image.naturalHeight / ROWS / this.density) * CHARACTER_SCALE,
      footOffset: FOOT_OFFSET * CHARACTER_SCALE,
    };
  }

  // 2D로 그림. 그렸으면 true, 이미지가 아직 없으면 false (부르는 쪽에서 네모로 대신 그림)
  render(ctx) {
    const frame = this.nextFrame();
    if (!frame) return false;

    const { column, row, width, height } = frame;
    const frameWidth = this.image.naturalWidth / COLUMNS;
    const frameHeight = this.image.naturalHeight / ROWS;

    ctx.imageSmoothingEnabled = this.density > 1; // 픽셀아트는 흐려지지 않게, 고해상도 시트는 매끄럽게
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      this.image,
      column * frameWidth, row * frameHeight, frameWidth, frameHeight,
      Math.round(this.entity.x + this.entity.width / 2 - width / 2), Math.round(this.top),
      width, height,
    );
    return true;
  }
}
