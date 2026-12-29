// 충돌 처리: 타일맵과 장애물(NPC 등)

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

// 두 사각형이 겹치는지 확인 (딱 붙은 것은 겹침이 아님)
function isOverlapping(a, b) {
  return (
    a.x < b.x + b.width && a.x + a.width > b.x &&
    a.y < b.y + b.height && a.y + a.height > b.y
  );
}

// x축과 y축을 따로 이동 (벽을 따라 미끄러질 수 있음)
// entity, obstacles: x, y, width, height를 가진 객체
export function moveWithCollision(entity, moveX, moveY, map, obstacles = []) {
  const size = map.tileSize;

  // 1) 가로 이동
  entity.x += moveX;
  if (isAreaSolid(entity.x, entity.y, entity.width, entity.height, map)) {
    if (moveX > 0) {
      entity.x = Math.floor((entity.x + entity.width) / size) * size - entity.width;
    } else if (moveX < 0) {
      entity.x = (Math.floor(entity.x / size) + 1) * size;
    }
  }
  for (const obstacle of obstacles) {
    if (!isOverlapping(entity, obstacle)) continue;
    if (moveX > 0) entity.x = obstacle.x - entity.width;
    else if (moveX < 0) entity.x = obstacle.x + obstacle.width;
  }

  // 2) 세로 이동
  entity.y += moveY;
  if (isAreaSolid(entity.x, entity.y, entity.width, entity.height, map)) {
    if (moveY > 0) {
      entity.y = Math.floor((entity.y + entity.height) / size) * size - entity.height;
    } else if (moveY < 0) {
      entity.y = (Math.floor(entity.y / size) + 1) * size;
    }
  }
  for (const obstacle of obstacles) {
    if (!isOverlapping(entity, obstacle)) continue;
    if (moveY > 0) entity.y = obstacle.y - entity.height;
    else if (moveY < 0) entity.y = obstacle.y + obstacle.height;
  }
}