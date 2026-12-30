// 저장/불러오기: 브라우저 localStorage에 저장 (같은 브라우저에서 유지됨)
// 저장 데이터 예: { playerName: '철수', club: 'hanryuae', appliedClub: 'hanryuae', route: 'club',
//                   records: { midterm: { tutor: 'seongju', score: 100 } }, questStates: { midterm: 'active' },
//                   location: { mapId: 'classroom', x: 120, y: 200 } }
// 예전 저장(이름만 있거나, club / rejectedClubs / location 없는 형식)도 그대로 불러올 수 있음
import { PlayerData } from './playerData.js';

const SAVE_KEY = 'school-game-save';

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export class SaveManager {
  // 저장 데이터가 있는지 (이어하기로 불러올 수 있는지)
  hasSave() {
    return this.loadPlayer() !== null;
  }

  // 저장된 플레이어 정보를 PlayerData로 반환 (저장이 없거나 손상되었으면 null)
  loadPlayer() {
    const saved = this.read();
    if (typeof saved?.playerName !== 'string' || saved.playerName.trim() === '') {
      return null;
    }

    const playerData = new PlayerData(saved.playerName);
    if (typeof saved.club === 'string') playerData.club = saved.club;
    if (typeof saved.appliedClub === 'string') playerData.appliedClub = saved.appliedClub;
    if (saved.route === 'club' || saved.route === 'rejected') playerData.route = saved.route;
    if (isPlainObject(saved.records)) playerData.records = saved.records;
    if (isPlainObject(saved.questStates)) playerData.questStates = saved.questStates;

    const location = saved.location;
    if (
      isPlainObject(location) &&
      typeof location.mapId === 'string' &&
      Number.isFinite(location.x) &&
      Number.isFinite(location.y)
    ) {
      playerData.location = { mapId: location.mapId, x: location.x, y: location.y };
    }

    // 이전 단계 저장 호환: 지원/루트 정보가 없으면 가입(club)과 불합격(rejectedClubs) 기록으로 채움
    if (playerData.appliedClub === null) {
      if (playerData.club !== null) {
        playerData.appliedClub = playerData.club;
        playerData.route = 'club';
      } else if (Array.isArray(saved.rejectedClubs) && typeof saved.rejectedClubs[0] === 'string') {
        playerData.appliedClub = saved.rejectedClubs[0];
        playerData.route = 'rejected';
      }
    }
    return playerData;
  }

  savePlayer(playerData) {
    this.write({
      playerName: playerData.name,
      club: playerData.club,
      appliedClub: playerData.appliedClub,
      route: playerData.route,
      records: playerData.records,
      questStates: playerData.questStates,
      location: playerData.location,
    });
  }

  // 저장 삭제 (새 게임으로 시작하고 싶을 때)
  clear() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (error) {
      console.warn('저장 데이터를 지우지 못했습니다.', error);
    }
  }

  read() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.warn('저장 데이터를 읽지 못했습니다.', error);
      return null;
    }
  }

  write(data) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn('저장하지 못했습니다.', error);
    }
  }
}