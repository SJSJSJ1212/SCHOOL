// 타일맵 충돌 처리

// 사각형 영역이 막힌 타일과 겹치는지 확인
function isAreaSolid(x, y, width, height, map) {
  const size = map.tileSize;
  const left = Math.floor(x / size);
  const right = Math.ceil((x + width) / size) - 1;
  const top = Math.floor(y / size);
  const bottom = Math.ceil((y + height) / size) - 1;

  for (let row = top; row <= bottom; row++) {
    for (let col = left; col <= right; col++) {
      if (map.isSolid(col, row)) return true;
    }
  }
  return false;
}

// x축과 y축을 따로 이동 (벽을 따라 미끄러질 수 있음)
// entity: x, y, width, height를 가진 객체
export function moveWithCollision(entity, moveX, moveY, map) {
  const size = map.tileSize;

  entity.x += moveX;
  if (isAreaSolid(entity.x, entity.y, entity.width, entity.height, map)) {
    // 벽 바로 앞에 붙임
    if (moveX > 0) {
      entity.x = Math.floor((entity.x + entity.width) / size) * size - entity.width;
    } else if (moveX < 0) {
      entity.x = (Math.floor(entity.x / size) + 1) * size;
    }
  }

  entity.y += moveY;
  if (isAreaSolid(entity.x, entity.y, entity.width, entity.height, map)) {
    if (moveY > 0) {
      entity.y = Math.floor((entity.y + entity.height) / size) * size - entity.height;
    } else if (moveY < 0) {
      entity.y = (Math.floor(entity.y / size) + 1) * size;
    }
  }
}