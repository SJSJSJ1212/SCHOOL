// 맵 목록: 새 맵은 data/maps/ 에 파일을 만들고 여기에 두 줄만 추가
import { mapA } from './maps/mapA.js';
import { mapB } from './maps/mapB.js';
import { classroom } from './maps/classroom.js';
import { auditorium } from './maps/auditorium.js';

export const startMapId = 'mapA'; // 게임을 시작하는 맵

export const maps = {
  mapA,
  mapB,
  classroom,
  auditorium,
};