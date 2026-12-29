// 저장/불러오기: 브라우저 localStorage에 저장 (같은 브라우저에서 유지됨)
// 저장 데이터 예: { playerName: '철수' }
import { PlayerData } from './playerData.js';

const SAVE_KEY = 'school-game-save';

export class SaveManager {
  // 저장된 플레이어 정보를 PlayerData로 반환 (저장이 없거나 손상되었으면 null)
  loadPlayer() {
    const saved = this.read();
    if (typeof saved?.playerName !== 'string' || saved.playerName.trim() === '') {
      return null;
    }
    return new PlayerData(saved.playerName);
  }

  savePlayer(playerData) {
    this.write({ playerName: playerData.name });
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