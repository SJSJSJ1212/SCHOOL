// 컷신에서 소리 내기
// BGM 바꾸기:  { type: 'bgm', id: 'contest_final', fade?: 초 }  (id는 data/audio.js의 bgm 이름, 다른 맵으로 이동하면 맵의 기본 BGM으로 돌아옴)
// BGM 끄기:    { type: 'bgm', stop: true, fade?: 초 }
// 효과음:      { type: 'se', id: 'diploma', volume?: 0~1, duration?: 초 }  (duration: 이 시간 뒤 서서히 끊음)
// 둘 다 바로 끝나고, 컷신을 건너뛸 때는 효과음을 내지 않음 (BGM은 건너뛰어도 마지막 상태가 적용됨)
import { Action } from './action.js';
import { audio } from '../../audio/audioManager.js';

export class BgmAction extends Action {
  start() {
    const { id, stop, fade } = this.params;
    const options = fade === undefined ? {} : { fadeOut: fade, fadeIn: fade };

    this.context.bgm.setOverride(stop ? '' : id, options);
    this.finished = true;
  }
}

export class SeAction extends Action {
  start() {
    if (!this.context.cutscene.skipping) {
      audio.playSe(this.params.id, { volume: this.params.volume, duration: this.params.duration });
    }
    this.finished = true;
  }
}