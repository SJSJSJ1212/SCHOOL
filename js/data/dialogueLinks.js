// 대화가 끝나면 자동으로 재생할 컷신: 대화 id -> 컷신 id
// (컷신 안에서 재생된 대화에는 적용되지 않고, 플레이어가 직접 말을 건 대화에만 적용됨)
export const dialogueCutscenes = {
  // 입학 첫날: 교실 친구들과 자기소개 (classroomOpening.js)
  intro_taehun: 'meet_taehun',
  intro_chanhwan: 'meet_chanhwan',
  intro_boseong: 'meet_boseong',
  intro_seongju: 'meet_seongju',

  // 탈락 루트: 강당에서 태훈에게 말을 걸어 이야기를 이어 감 (rejectedRoute.js, festivalRejected.js)
  rejected_taehun_talk: 'rejected_continue',
  festival_return_rejected: 'festival_return_rejected',

  // 축제 당일: 부스 시식 (festivalDay.js)
  festival_day_chanhwan_taste: 'taste_hanryuae',
  festival_day_boseong_taste: 'taste_escoffier',
  festival_day_seongju_taste: 'taste_neulpum',

  // 축제가 끝난 뒤의 교실 (afterFestival.js)
  class_event_argue: 'class_event_argue',
  class_event_sleep: 'class_event_sleep',
  class_event_late: 'class_event_late',

  // 자격증 시험 공부: 친구들의 힌트 (certificateExam.js)
  exam_hint_seongju: 'exam_hint_seongju',
  exam_hint_boseong: 'exam_hint_boseong',
  exam_hint_chanhwan: 'exam_hint_chanhwan',
  exam_hint_minseo: 'exam_hint_minseo',
  exam_hint_minji: 'exam_hint_minji',
  exam_hint_gwangbin: 'exam_hint_gwangbin',
  exam_hint_taehun: 'exam_hint_taehun',
};