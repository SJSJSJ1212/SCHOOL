// 조건에 맞는 컷신을 지금 컷신 바로 뒤에 이어 붙임 (예: 플레이어가 고른 동아리에 따라 다른 장면 재생)
// 데이터: { type: 'branch', cases: [
//           { when: { club: 'hanryuae' }, cutscene: 'festival_start_hanryuae' },
//           { when: { club: 'escoffier' }, cutscene: 'festival_start_escoffier' },
//         ] }
// 위에서부터 먼저 맞는 항목 하나만 사용 (when을 생략한 항목은 항상 맞음 = 기본값)
// 맞는 항목이 없으면 아무것도 하지 않음. when에 쓸 수 있는 조건은 story/conditions.js 참고
import { Action } from './action.js';
import { matchesCondition } from '../conditions.js';

export class BranchAction extends Action {
  start() {
    const { cutscene, playerData, quests } = this.context;

    const matched = this.params.cases.find((item) => matchesCondition(item.when, playerData, quests));
    if (matched) {
      const steps = cutscene.cutscenes[matched.cutscene];
      if (steps) cutscene.insertAfter(this, steps);
      else console.warn(`컷신: branch가 가리키는 컷신을 찾을 수 없습니다: ${matched.cutscene}`);
    }
    this.finished = true;
  }
}