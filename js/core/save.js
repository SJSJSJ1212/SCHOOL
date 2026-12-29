// 저장/불러오기: 브라우저 localStorage에 저장 (같은 브라우저에서 유지됨)
// 저장 데이터 예: { playerName: '철수', club: 'hanryuae', rejectedClubs: [] }
// 예전 저장(이름만 있음)도 그대로 불러올 수 있음
import { PlayerData } from './playerData.js';

const SAVE_KEY = 'school-game-save';

export class SaveManager {
  // 저장된 플레이어 정보를 PlayerData로 반환 (저장이 없거나 손상되었으면 null)
  loadPlayer() {
    const saved = this.read();
    if (typeof saved?.playerName !== 'string' || saved.playerName.trim() === '') {
      return null;
    }

    const playerData = new PlayerData(saved.playerName);
    if (typeof saved.club === 'string') playerData.club = saved.club;
    if (Array.isArray(saved.rejectedClubs)) {
      playerData.rejectedClubs = saved.rejectedClubs.filter((id) => typeof id === 'string');
    }
    return playerData;
  }

  savePlayer(playerData) {
    this.write({
      playerName: playerData.name,
      club: playerData.club,
      rejectedClubs: playerData.rejectedClubs,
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