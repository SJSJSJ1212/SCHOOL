// 여러 컷신에서 재사용하는 컷신 조각 (Action 목록을 만들어 주는 함수)

// 학기 전환 연출: 천천히 검게 -> (화면이 검은 동안 whileBlack 실행) -> 가운데에 큰 글자 -> 천천히 밝아짐
//   text: 화면 가운데에 보일 글자 (예: '1학년 - 2학기')
//   whileBlack: 화면이 검은 동안 실행할 Action 목록 (맵 이동 등, 플레이어에게는 보이지 않음)
//   fadeOut / hold / fadeIn: 각 단계의 시간(초)
export function showSemesterTransition(text, { whileBlack = [], fadeOut = 2, hold = 2.5, fadeIn = 2 } = {}) {
  return [
    { type: 'fadeOut', duration: fadeOut },
    ...whileBlack,
    { type: 'showTitle', text, duration: hold },
    { type: 'fadeIn', duration: fadeIn },
  ];
}

// 플레이어가 선택한 동아리에 따라 `${prefix}_${동아리}` 컷신을 이어서 재생하는 항목
// 예) clubBranch('festival_start') -> festival_start_hanryuae / _escoffier / _neulpum 중 하나
export function clubBranch(prefix) {
  const clubs = ['hanryuae', 'escoffier', 'neulpum'];
  return {
    type: 'branch',
    cases: clubs.map((club) => ({ when: { club }, cutscene: `${prefix}_${club}` })),
  };
}