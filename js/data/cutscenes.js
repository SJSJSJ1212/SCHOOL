// 모든 컷신을 한곳에 모으는 파일. 컷신은 data/scenario/ 아래 파일에 있음 (어디에 있는지는 scenario/index.js 참고)
// 컷신 id -> Action 목록 (위에서부터 순서대로 실행)
// 사용할 수 있는 type은 story/actions/actionTypes.js 참고, 위치는 모두 타일 칸(col, row)
import { storyModules } from './scenario/index.js';
import { mergeData } from './mergeData.js';

export const cutscenes = mergeData('컷신', storyModules.map((module) => module.cutscenes));