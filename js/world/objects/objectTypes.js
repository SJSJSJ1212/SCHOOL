// 맵 데이터의 type 이름 -> 오브젝트 클래스
// 새 시설(오븐, 냉장고 등)은 클래스를 만들고 여기에 한 줄만 추가
import { Door } from './door.js';
import { Sign } from './sign.js';
import { Chest } from './chest.js';
import { Workbench } from './workbench.js';

export const objectTypes = {
  door: Door,
  sign: Sign,
  chest: Chest,
  workbench: Workbench,
};