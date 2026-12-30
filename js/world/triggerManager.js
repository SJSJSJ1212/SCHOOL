// 보이지 않는 이벤트 구역(Trigger): 플레이어가 지나가면 컷신을 자동으로 재생
// 구역 목록은 data/triggers.js (맵 id -> 구역들, 칸 단위)
// 한 번 재생한 구역은 저장 기록(records)에 남겨 다시 재생하지 않음
import { matchesCondition } from '../story/conditions.js';

export class TriggerManager {
  constructor(triggerData, playerData, saveManager, cutscene) {
    this.data = triggerData;
    this.playerData = playerData;
    this.saveManager = saveManager;
    this.cutscene = cutscene;
  }

  // 구역에 들어가 컷신을 시작했으면 true
  update(player, scene, quests) {
    const zones = this.data[scene.mapId];
    if (!zones) return false;

    const size = scene.map.tileSize;
    const col = (player.x + player.width / 2) / size;
    const row = (player.y + player.height / 2) / size;

    for (const zone of zones) {
      const recordKey = `trigger_${zone.id}`;
      if (this.playerData.records[recordKey]) continue;

      const inside =
        col >= zone.x && col < zone.x + zone.width &&
        row >= zone.y && row < zone.y + zone.height;
      if (!inside || !matchesCondition(zone.when, this.playerData, quests)) continue;

      this.playerData.records[recordKey] = true;
      this.saveManager.savePlayer(this.playerData);
      return this.cutscene.play(zone.cutscene);
    }
    return false;
  }
}