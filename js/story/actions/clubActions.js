// 면접 결과 기록: 합격(가입) / 불합격(탈락 루트). 저장까지 함께 처리
// 데이터: { type: 'joinClub', clubId: 'hanryuae' }, { type: 'rejectClub', clubId: 'hanryuae' }
import { Action } from './action.js';

export class JoinClubAction extends Action {
  start() {
    const { playerData, saveManager } = this.context;

    // 지원은 한 번뿐이므로 이미 결과가 있으면 아무것도 바꾸지 않음
    if (playerData.joinClub(this.params.clubId)) saveManager.savePlayer(playerData);
    this.finished = true;
  }
}

export class RejectClubAction extends Action {
  start() {
    const { playerData, saveManager } = this.context;

    if (playerData.rejectClub(this.params.clubId)) saveManager.savePlayer(playerData);
    this.finished = true;
  }
}