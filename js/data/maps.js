// 맵 목록: 새 맵은 data/maps/ 에 파일을 만들고 여기에 두 줄만 추가
import { mapA } from './maps/mapA.js';
import { mapAFestival } from './maps/mapAFestival.js';
import { mapAFestivalDay } from './maps/mapAFestivalDay.js';
import { mapB } from './maps/mapB.js';
import { classroom } from './maps/classroom.js';
import { classroomAfterFestival } from './maps/classroomAfterFestival.js';
import { classroom3 } from './maps/classroom3.js';
import { auditorium } from './maps/auditorium.js';
import { clubHanryuae } from './maps/clubHanryuae.js';
import { clubEscoffier } from './maps/clubEscoffier.js';
import { clubNeulpum } from './maps/clubNeulpum.js';
import { interviewHanryuae } from './maps/interviewHanryuae.js';
import { interviewEscoffier } from './maps/interviewEscoffier.js';
import { interviewNeulpum } from './maps/interviewNeulpum.js';
import { contestHall } from './maps/contestHall.js';
import { songdoBeach } from './maps/songdoBeach.js';
import { graduationHall } from './maps/graduationHall.js';

export const startMapId = 'classroom'; // 게임을 시작하는 맵 (1학년 6반 교실)

export const maps = {
  mapA,
  mapA_festival: mapAFestival, // 챕터 2: 축제 준비 중인 맵 A
  mapA_festival_day: mapAFestivalDay, // 챕터 2: 축제 당일의 맵 A
  mapB,
  classroom,
  classroom_after_festival: classroomAfterFestival, // 챕터 2: 축제가 끝난 뒤의 교실
  classroom_3: classroom3, // 챕터 4: 3학년 6반 교실
  auditorium,
  club_hanryuae: clubHanryuae,
  club_escoffier: clubEscoffier,
  club_neulpum: clubNeulpum,
  interview_room_hanryuae: interviewHanryuae,
  interview_room_escoffier: interviewEscoffier,
  interview_room_neulpum: interviewNeulpum,
  contest_hall: contestHall, // 챕터 3: 요리대회장
  songdo_beach: songdoBeach, // 챕터 4: 송도 바닷가
  graduation_hall: graduationHall, // 챕터 4: 졸업식장
};