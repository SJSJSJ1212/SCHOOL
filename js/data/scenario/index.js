// 스토리 모듈 목록: 새 퀘스트/이벤트는 이 폴더에 파일을 만들고 여기에 두 줄만 추가
//
// 폴더 규칙
//   scenario/chapter1/  챕터 1의 이벤트 (파일 하나 = 이벤트 하나: 대화 + 컷신 + 퀘스트)
//   scenario/chapter2/  챕터 2의 이벤트
//   scenario/chapter3/  챕터 3의 이벤트
//   scenario/chapter4/  챕터 4의 이벤트 (졸업 시즌, 졸업식과 엔딩 포함)
//   scenario/common.js  평소 대화
//   scenario/legacy.js  옛 테스트 내용 (정리 예정)
//
// 각 파일이 내보내는 것 (필요한 것만): dialogues, cutscenes, quests
// 합쳐지는 곳: data/dialogues.js, data/cutscenes.js, data/quests.js
// 순서 주의: 퀘스트는 이 순서대로 합쳐지며, 같은 NPC의 대화를 여러 퀘스트가 바꿀 때 아래쪽이 우선함
import * as opening from './chapter1/opening.js';
import * as classroomOpening from './chapter1/classroomOpening.js';
import * as clubJoin from './chapter1/clubJoin.js';
import * as rejectedRoute from './chapter1/rejectedRoute.js';
import * as midterm from './chapter1/midterm.js';
import * as festivalStart from './chapter2/festivalStart.js';
import * as festivalPrep from './chapter2/festivalPrep.js';
import * as festivalRejected from './chapter2/festivalRejected.js';
import * as festivalDay from './chapter2/festivalDay.js';
import * as afterFestival from './chapter2/afterFestival.js';
import * as contest from './chapter3/contest.js';
import * as certificateExam from './chapter4/certificateExam.js';
import * as songdoWalk from './chapter4/songdoWalk.js';
import * as graduation from './chapter4/graduation.js';
import * as common from './common.js';
import * as legacy from './legacy.js';

export const storyModules = [opening, classroomOpening, clubJoin, rejectedRoute, midterm, festivalStart, festivalPrep, festivalRejected, festivalDay, afterFestival, contest, certificateExam, songdoWalk, graduation, common, legacy];