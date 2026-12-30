// 퀘스트 UI의 진행도(예: 2 / 3): 퀘스트 id -> 세어야 할 기록(records) 이름 목록
// 값이 true인 기록의 개수를 셈. 여기에 없는 퀘스트는 진행도를 표시하지 않음
const named = (prefix, keys) => keys.map((key) => `${prefix}_${key}`);

export const questProgress = {
  meet_classmates: named('met', ['chanhwan', 'boseong', 'seongju', 'taehun']),
  festival_day: named('tasted', ['hanryuae', 'escoffier', 'neulpum']),
  after_festival: named('class_event', ['argue', 'sleep', 'late']),
  exam_study: named('exam_hint', ['seongju', 'boseong', 'chanhwan', 'minseo', 'minji', 'gwangbin', 'taehun']),
};