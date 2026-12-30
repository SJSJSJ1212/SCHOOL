// 축제가 끝난 뒤의 교실 (챕터 2): 교실(classroom.js)의 지형을 그대로 쓰고 인물만 바꿈
// 대사와 이벤트: scenario/chapter2/afterFestival.js
import { classroom } from './classroom.js';

// 이벤트를 본 뒤(기록 class_event_*)에는 짧은 뒷이야기를 함
const eventRules = (event, key) => [
  { when: { record: { key: `class_event_${event}`, value: true } }, dialogueId: `class_after_${key}` },
  { dialogueId: `class_event_${event}` },
];
const NEARBY = { range: 1, interval: 2 }; // 이야기하는 친구들끼리 멀어지지 않게 좁게 돌아다님

export const classroomAfterFestival = {
  ...classroom,
  name: '교실 (축제가 끝난 뒤)',
  playerStart: { col: 2, row: 7 },
  npcs: [
    // 구익쌤: 교실 밖(왼쪽)에서 기다리다가 이벤트가 끝나면 들어옴
    { id: 'teacher_kim', col: -3, row: 6, wander: false },

    // 이벤트 1: 말다툼 중인 보성과 성주
    { id: 'friend_boseong', col: 12, row: 8, wander: NEARBY, dialogueRules: eventRules('argue', 'boseong') },
    { id: 'friend_seongju', col: 14, row: 8, wander: NEARBY, dialogueRules: eventRules('argue', 'seongju') },

    // 이벤트 2: 자리에서 자는 광빈
    { id: 'friend_gwangbin', col: 17, row: 5, wander: false, dialogueId: 'class_event_sleep' },

    // 이벤트 3: 지각한 찬환을 혼내는 민서와 희정
    { id: 'friend_chanhwan', col: 6, row: 12, wander: NEARBY, dialogueRules: eventRules('late', 'chanhwan') },
    { id: 'friend_minseo', col: 4, row: 12, wander: NEARBY, dialogueRules: eventRules('late', 'minseo') },
    { id: 'friend_minji', col: 8, row: 12, wander: NEARBY, dialogueRules: eventRules('late', 'minji') },
  ],
  exits: [], // 요리대회로 이어질 때까지 교실에 머무름
};