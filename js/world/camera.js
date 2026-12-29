// 카메라: 대상을 화면 중앙에 두되, 맵 밖은 보여주지 않음
export class Camera {
  constructor(width, height) {
    this.x = 0;
    this.y = 0;
    this.width = width;
    this.height = height;
  }

  follow(target, map) {
    const targetX = target.x + target.width / 2 - this.width / 2;
    const targetY = target.y + target.height / 2 - this.height / 2;

    // 0 ~ (맵 크기 - 화면 크기) 사이로 제한
    this.x = Math.max(0, Math.min(targetX, map.width - this.width));
    this.y = Math.max(0, Math.min(targetY, map.height - this.height));
  }
}