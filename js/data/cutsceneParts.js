// 여러 컷신에서 재사용하는 컷신 조각 (Action 목록을 만들어 주는 함수)

// 챕터 전환 연출 (학년/학기가 바뀔 때, 졸업식, 엔딩 등에 사용)
//   천천히 검게 -> 검은 화면 유지 -> (시간 경과 글자) -> 제목(+부제목) -> 천천히 밝아짐
//   timeText: 시간 경과 글자 (예: '5개월 후...', 생략하면 건너뜀)
//   title / subtitle: 큰 제목과 그 아래 작은 글자 (subtitle은 생략 가능)
//   chapter: 챕터 번호. 넣으면 'Chapter 1 / 입학 / 1학년 1학기'처럼 부제목이 크게, 제목이 그 아래에 작게 나옴
//   whileBlack: 화면이 검은 동안 실행할 Action 목록 (맵 이동 등, 플레이어에게는 보이지 않음)
//   시간(초): fadeOut(어두워짐) / blackHold(검은 화면 유지) / timeHold(시간 경과 글자) /
//            gap(글자 사이 간격) / titleHold(제목) / fadeIn(밝아짐)
// 사용 예)
//   ...showChapterTransition({ timeText: '5개월 후...', title: '1학년 - 2학기', subtitle: '<축제 시즌>' })
//   ...showChapterTransition({ title: '2학년' })
export function showChapterTransition({
  timeText = '',
  title,
  subtitle = '',
  chapter = null,
  whileBlack = [],
  fadeOut = 2,
  blackHold = 1,
  timeHold = 2,
  gap = 0.8,
  titleHold = 3,
  fadeIn = 2,
}) {
  const heading = chapter === null
    ? { text: title, subtitle }
    : { label: `Chapter ${chapter}`, text: subtitle.replace(/[<>]/g, ''), subtitle: title };

  return [
    { type: 'fadeOut', duration: fadeOut },
    ...whileBlack,
    { type: 'wait', duration: blackHold },
    ...(timeText
      ? [
          { type: 'showTitle', text: timeText, duration: timeHold },
          { type: 'wait', duration: gap }, // 글자가 사라질 시간
        ]
      : []),
    { type: 'showTitle', ...heading, duration: titleHold },
    { type: 'fadeIn', duration: fadeIn },
  ];
}

// 시간 경과 연출: 천천히 검게 -> (검은 동안 whileBlack 실행) -> 흰 글씨 -> 천천히 밝아짐
//   texts: 화면 가운데에 보일 글자. 문자열 하나 또는 여러 개의 배열(차례로 보임)
// 사용 예) ...timeSkip('시험 당일')
//         ...timeSkip(['5개월 후...', '1학년 - 2학기'], { whileBlack: [...] })
export function timeSkip(texts, { whileBlack = [], fadeOut = 1.5, hold = 2, fadeIn = 1.5 } = {}) {
  const list = Array.isArray(texts) ? texts : [texts];
  return [
    { type: 'fadeOut', duration: fadeOut },
    ...whileBlack,
    // 글자가 여러 개면 사이에 잠깐 비워서 따로 보이게 함
    ...list.flatMap((text, index) => [
      ...(index > 0 ? [{ type: 'wait', duration: 0.5 }] : []),
      { type: 'showTitle', text, duration: hold },
    ]),
    { type: 'fadeIn', duration: fadeIn },
  ];
}

// 학기 전환 연출 (timeSkip과 같음, 학기가 바뀔 때 읽기 쉽게 이름만 따로 둠)
export function showSemesterTransition(text, options = {}) {
  return timeSkip(text, { hold: 2.5, fadeOut: 2, fadeIn: 2, ...options });
}

// 플레이어가 선택한 동아리에 따라 `${prefix}_${동아리}` 컷신을 이어서 재생하는 항목
// 면접에서 떨어진 탈락 루트이면 `${prefix}_rejected`
// 예) clubBranch('festival_start') -> festival_start_hanryuae / _escoffier / _neulpum / _rejected 중 하나
export function clubBranch(prefix) {
  const clubs = ['hanryuae', 'escoffier', 'neulpum'];
  return {
    type: 'branch',
    cases: [
      ...clubs.map((club) => ({ when: { club }, cutscene: `${prefix}_${club}` })),
      { when: { route: 'rejected' }, cutscene: `${prefix}_rejected` },
    ],
  };
}

// "여러 명과 모두 대화하면 다음 장면으로" 진행에 쓰는 컷신 묶음
//   prefix: 컷신/기록 이름의 앞부분, keys: 모아야 하는 것들, doneCutscene: 다 모이면 이어서 재생할 컷신 id
//   만들어지는 컷신: `${prefix}_${key}` (같은 이름의 기록을 true로 저장한 뒤 모두 모였는지 확인)
//   대화가 끝났을 때 재생되도록 data/dialogueLinks.js에 연결해서 사용
export function collectCutscenes(prefix, keys, doneCutscene) {
  const result = {};
  keys.forEach((key, index) => {
    const recordKey = `${prefix}_${key}`;
    const isLast = index === keys.length - 1;

    result[recordKey] = [
      { type: 'setRecord', key: recordKey, value: true },
      { type: 'branch', cases: [{ cutscene: `${prefix}_check_1` }] },
    ];
    // 순서대로 확인: 하나라도 아직이면 여기서 멈춤
    result[`${prefix}_check_${index + 1}`] = [
      {
        type: 'branch',
        cases: [{
          when: { record: { key: recordKey, value: true } },
          cutscene: isLast ? doneCutscene : `${prefix}_check_${index + 2}`,
        }],
      },
    ];
  });
  return result;
}

// collectCutscenes의 기록을 처음 상태(false)로 되돌리는 Action 목록 (장면을 시작할 때 사용)
export function resetCollection(prefix, keys) {
  return keys.map((key) => ({ type: 'setRecord', key: `${prefix}_${key}`, value: false }));
}