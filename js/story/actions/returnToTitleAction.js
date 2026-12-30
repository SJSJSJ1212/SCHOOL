// 타이틀 화면으로 돌아감 (페이지를 새로 불러오면 main.js가 타이틀 화면부터 시작함)
// 데이터: { type: 'returnToTitle' }
// 위치 저장을 비우고 이동하며, 건너뛰기로 중간에 끝나지 않음
import { Action } from './action.js';

export class ReturnToTitleAction extends Action {
  start() {
    const { playerData, saveManager } = this.context;

    playerData.location = null;
    saveManager.savePlayer(playerData);
    window.location.reload();
  }

  skip() {}
}