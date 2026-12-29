// 모든 대화를 한곳에 모으는 파일. 대사는 data/scenario/ 아래 파일에 있음 (어디에 있는지는 scenario/index.js 참고)
// choices: 최대 4개. text(표시), value(결과 값), next(다음 dialogueId, 생략 가능),
//          cutscene(고르면 재생할 컷신 id, 생략 가능)
// 대사(speaker, text, 선택지)에서 {변수}를 쓸 수 있음 (story/textFormat.js 참고)
//   {playerName}           플레이어 이름
//   {playerName:vocative}  이름 + 야/아 (받침에 따라 자동)  예) 철수야 / 민준아
import { storyModules } from './scenario/index.js';
import { mergeData } from './mergeData.js';

export const dialogues = mergeData('대화', storyModules.map((module) => module.dialogues));