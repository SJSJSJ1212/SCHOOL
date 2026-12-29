// 동아리 가입 / 불합격 기록 (저장까지 함께 처리)
// 데이터: { type: 'joinClub', clubId: 'hanryuae' }, { type: 'rejectClub', clubId: 'hanryuae' }
import { Action } from './action.js';

export class JoinClubAction extends Action {
  start() {
    const { playerData, saveManager } = this.context;

    // 동아리는 한 번 정하면 바꿀 수 없으므로 이미 가입했으면 아무것도 바꾸지 않음
    if (playerData.joinClub(this.params.clubId)) saveManager.savePlayer(playerData);
    this.finished = true;
  }
}

export class RejectClubAction extends Action {
  start() {
    const { playerData, saveManager } = this.context;

    playerData.rejectClub(this.params.clubId);
    saveManager.savePlayer(playerData);
    this.finished = true;
  }
}