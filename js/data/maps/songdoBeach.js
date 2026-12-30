// 송도 바닷가 (챕터 4): 오른쪽으로 길게 이어지는 산책로
// ~ 바다, B 방파제, R 난간, H 벤치, L 가로등, . 산책로 (뜻은 data/tiles.js)
const COLUMNS = 80;
const repeat = (char) => char.repeat(COLUMNS);

// 산책로 위쪽 줄: 가로등은 12칸마다, 벤치는 그 사이에 두 칸씩
function promenadeTopRow() {
  const cells = Array(COLUMNS).fill('.');
  for (let col = 12; col < COLUMNS - 4; col += 12) cells[col] = 'L';
  for (let col = 18; col < COLUMNS - 8; col += 12) {
    cells[col] = 'H';
    cells[col + 1] = 'H';
  }
  return cells.join('');
}

export const songdoBeach = {
  name: '송도 바닷가',
  tileSize: 32,
  columns: COLUMNS,
  rows: 14,
  tiles: [
    repeat('~'),
    repeat('~'),
    repeat('~'),
    repeat('B'), // 방파제
    repeat('R'), // 난간
    promenadeTopRow(),
    repeat('.'),
    repeat('.'),
    repeat('.'),
    repeat('.'),
    repeat('R'),
    repeat('B'),
    repeat('B'),
    repeat('B'),
  ],
  playerStart: { col: 8, row: 7 },
  // 따라오는 친구들 (위치는 FollowerManager가 정함, data/followers.js)
  // [수정] wander: false -> 따라오는 친구는 제멋대로 배회하지 않음
  npcs: [
    { id: 'friend_chanhwan', col: 7, row: 7, dialogueId: 'beach_chanhwan_talk', wander: false },
    { id: 'friend_boseong', col: 6, row: 7, dialogueId: 'beach_boseong_talk', wander: false },
    { id: 'friend_seongju', col: 5, row: 7, dialogueId: 'beach_seongju_talk', wander: false },
    { id: 'friend_taehun', col: 4, row: 7, dialogueId: 'beach_taehun_talk', wander: false },
  ],
  exits: [],
};