<<<<<<< HEAD
// 카메라: 대상을 화면 중앙에 두되, 맵 밖은 보여주지 않음
const HEAD_ROOM = 48; // 캐릭터의 키가 발 위치보다 위로 크므로 화면을 조금 올려 잡음(px)

export class Camera {
  constructor(width, height) {
    this.x = 0;
    this.y = 0;
    this.width = width;
    this.height = height;
  }

  follow(target, map) {
    const targetX = target.x + target.width / 2 - this.width / 2;
    const targetY = target.y + target.height / 2 - this.height / 2 - HEAD_ROOM;

    // 0 ~ (맵 크기 - 화면 크기) 사이로 제한. 위쪽은 덧그린 벽까지 보여 줌
    this.x = Math.max(0, Math.min(targetX, map.width - this.width));
    this.y = Math.max(-(map.wallHeight ?? 0), Math.min(targetY, map.height - this.height));
  }
}
=======
// 카메라: 대상을 화면 중앙에 두되, 맵 밖은 보여주지 않음
const HEAD_ROOM = 48; // 캐릭터의 키가 발 위치보다 위로 크므로 화면을 조금 올려 잡음(px)

export class Camera {
  constructor(width, height) {
    this.x = 0;
    this.y = 0;
    this.width = width;
    this.height = height;
  }

  follow(target, map) {
    const targetX = target.x + target.width / 2 - this.width / 2;
    const targetY = target.y + target.height / 2 - this.height / 2 - HEAD_ROOM;

    // 0 ~ (맵 크기 - 화면 크기) 사이로 제한. 위쪽은 덧그린 벽까지 보여 줌
    this.x = Math.max(0, Math.min(targetX, map.width - this.width));
    this.y = Math.max(-(map.wallHeight ?? 0), Math.min(targetY, map.height - this.height));
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
