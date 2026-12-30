// 게임 안의 사건(이벤트)에 효과음을 연결: 퀘스트 시작/완료, 아이템 획득
// (버튼 클릭, 대사, 문, 미니게임, 저장 소리는 각각 일어나는 자리에서 audio.playSe()로 직접 냄)
import { audio } from './audioManager.js';
import { quietItems } from '../data/audio.js';

// isMuted: true를 돌려주는 동안에는 소리를 내지 않음 (컷신을 건너뛰는 중에 소리가 한꺼번에 울리지 않게 함)
export function connectSeEvents(events, isMuted = () => false) {
  const play = (id) => {
    if (!isMuted()) audio.playSe(id);
  };

  events.on('questStarted', () => play('quest_start'));
  events.on('questCompleted', () => play('quest_complete'));
  events.on('itemAdded', ({ itemId }) => {
    if (!quietItems.includes(itemId)) play('item');
  });
}