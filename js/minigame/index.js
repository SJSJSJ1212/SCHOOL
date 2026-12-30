// 미니게임 목록: 새 미니게임은 클래스를 만들고 여기에 한 줄만 추가 (컷신에서는 이 id로 부름)
import { YakgwaGame } from './yakgwaGame.js';
import { AglioGame } from './aglioGame.js';
import { FishingGame } from './fishingGame.js';
import { SkewerGame } from './skewerGame.js';
import { ContestEasyGame, ContestHardGame } from './contestGames.js';
import { HansikExamGame } from './hansikExamGame.js';

export const miniGames = {
  yakgwa: YakgwaGame, // 한류애: 약과 만들기
  aglio: AglioGame, // 에스코피에: 알리오 올리오 만들기
  fishing: FishingGame, // 늘픔: 붕어 잡기
  skewer: SkewerGame, // 탈락 루트: 태훈과 떡꼬치 만들기
  contestEasy: ContestEasyGame, // 요리대회 예선 (쉬움)
  contestHard: ContestHardGame, // 요리대회 결승 (매우 어려움)
  hansikExam: HansikExamGame, // 한식산업기사 필기시험
};