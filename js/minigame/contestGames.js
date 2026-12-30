// 요리대회용 미니게임: 알리오 올리오 게임(AglioGame)의 설정만 바꿔 난이도를 조절
import { AglioGame } from './aglioGame.js';

// 예선: 쉬움 (초록 구간이 넓고 느리며 실수 3번까지 허용)
export class ContestEasyGame extends AglioGame {
  constructor() {
    super({
      title: '요리대회 예선',
      hint: '초록 구간에서 Space를 누르세요',
      stages: ['재료 손질', '굽기', '담기'],
      maxMistakes: 3,
      zoneHalfWidth: 0.18,
      baseSpeed: 0.7,
      speedUp: 0.1,
      timeLimit: 40,
    });
  }
}

// 결승: 매우 어려움 (구간이 좁고 빠르며 실수 1번까지, 시간 안에 8단계)
export class ContestHardGame extends AglioGame {
  constructor() {
    super({
      title: '요리대회 결승',
      hint: '초록 구간에서 Space! 시간 안에 모든 단계를 끝내세요',
      touchHint: '초록 구간에서 누르기! 시간 안에 모두 끝내세요',
      stages: ['재료 손질', '면 삶기', '마늘 볶기', '소스 만들기', '면 볶기', '간 맞추기', '접시에 담기', '마무리'],
      maxMistakes: 1,
      zoneHalfWidth: 0.055,
      baseSpeed: 1.3,
      speedUp: 0.12,
      timeLimit: 25,
    });
  }
}