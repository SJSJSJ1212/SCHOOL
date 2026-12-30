// 장면에 맞는 BGM을 고름: 맵에 들어갈 때, 퀘스트가 시작/완료될 때 data/audio.js의 bgmRules로 정함
// 컷신이 setOverride()로 직접 바꾼 곡은 다른 맵으로 이동할 때까지 유지됨
import { audio } from './audioManager.js';
import { bgmRules } from '../data/audio.js';
import { matchesCondition } from '../story/conditions.js';

export class BgmDirector {
  // events: 이벤트 버스, getState: () => ({ playerData, quests }) (규칙의 when 조건 확인에 사용)
  constructor(events, getState, rules = bgmRules) {
    this.getState = getState;
    this.rules = rules;
    this.mapId = null;
    this.override = null; // 컷신이 정한 곡 (null: 없음, '': BGM 없음)

    events.on('mapEntered', ({ mapId }) => {
      this.mapId = mapId;
      this.override = null; // 맵이 바뀌면 컷신이 정한 곡은 끝남
      this.update();
    });
    events.on('questStarted', () => this.update());
    events.on('questCompleted', () => this.update());
  }

  // 지금 상황에 맞는 BGM 키 (규칙에 맞는 것이 없으면 null)
  resolve() {
    const { playerData, quests } = this.getState();
    const rule = this.rules.find(
      (rule) => (rule.map === undefined || [].concat(rule.map).includes(this.mapId)) && matchesCondition(rule.when, playerData, quests)
    );
    return rule?.bgm ?? null;
  }

  update() {
    if (this.override === null) this.play(this.resolve());
  }

  // 컷신이 곡을 직접 정함 (key가 ''이면 BGM을 끔). options: { fadeOut, fadeIn }
  setOverride(key, options = {}) {
    this.override = key;
    this.play(key, options);
  }

  play(key, options) {
    if (key) audio.playBgm(key, options);
    else audio.stopBgm(options);
  }
}