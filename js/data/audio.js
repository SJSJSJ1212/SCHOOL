// 오디오 설정: 어떤 장면에서 어떤 소리가 나는지는 이 파일에서만 정함
// 소리를 바꾸려면 assets/audio/ 안의 파일을 같은 이름으로 덮어쓰거나, 아래 파일 이름만 고치면 됨
// 코드(AudioManager)와 장면(맵, 컷신 데이터)은 파일 이름이 아니라 아래의 "이름(키)"만 사용함

const BGM_DIR = 'assets/audio/bgm/';
const SE_DIR = 'assets/audio/se/';

// ===== BGM: 장면 이름(키) -> 파일 =====
// 여러 장면이 같은 파일을 쓸 수 있고, 같은 파일이 이어지는 장면에서는 음악이 다시 시작되지 않음
// 장면별로 다른 곡을 쓰려면 파일을 assets/audio/bgm/ 에 넣고 해당 줄의 파일 이름만 바꾸면 됨
const MAIN = `${BGM_DIR}bgm_main.mp3`; // 내 영상 002
const PEACE = `${BGM_DIR}bgm_peace.mp3`; // 평화
const ENDING = `${BGM_DIR}bgm_ending.mp3`; // 엔딩

const bgm = {
  title: MAIN, // 타이틀
  school: PEACE, // 학교 (평소)
  club_intro: PEACE, // 동아리 설명회
  midterm: MAIN, // 중간고사
  festival_prep: PEACE, // 축제 준비
  festival_day: PEACE, // 축제 당일
  contest_prelim: MAIN, // 요리대회 예선
  contest_final: MAIN, // 요리대회 결승
  exam: MAIN, // 자격증 시험
  beach: PEACE, // 송도 바닷가
  graduation: ENDING, // 졸업식
  credits: ENDING, // 엔딩 크레딧
};

// ===== 맵/퀘스트에 따른 BGM 규칙 =====
// 위에서부터 차례로 확인해서 처음 맞는 규칙의 BGM을 사용함
//   map: 맵 id (문자열 또는 배열), when: 퀘스트/기록 조건 (story/conditions.js와 같은 형식), bgm: 위 bgm의 키
// 컷신에서 직접 바꾸려면 { type: 'bgm', id: '키' } (다른 맵으로 가면 이 규칙으로 돌아옴)
export const bgmRules = [
  { map: 'auditorium', bgm: 'club_intro' },
  { map: 'mapA_festival', bgm: 'festival_prep' },
  { map: 'mapA_festival_day', bgm: 'festival_day' },
  { map: 'contest_hall', bgm: 'contest_prelim' }, // 결승은 컷신에서 contest_final로 바꿈
  { map: 'songdo_beach', bgm: 'beach' },
  { map: 'graduation_hall', bgm: 'graduation' },
  { when: { quest: { id: 'midterm', state: 'active' } }, bgm: 'midterm' },
  { when: { quest: { id: 'certificate_exam', state: 'active' } }, bgm: 'exam' },
  { bgm: 'school' }, // 그 외 모든 곳
];

// ===== 효과음: 이름(키) -> 파일 =====
//   volume: 이 소리의 기본 크기 (0~1, 파일마다 크기가 달라서 맞추는 용도. 전체 크기는 설정 메뉴의 효과음 볼륨)
//   cooldown: 같은 소리가 이 시간(ms) 안에 다시 울리지 않게 함 (생략 가능)
const se = {
  click: { file: 'se_click.wav', volume: 0.7, cooldown: 40 }, // 버튼 클릭
  choice: { file: 'se_choice.wav', volume: 0.85 }, // 선택지 선택
  dialogue_next: { file: 'se_dialogue_next.wav', volume: 0.45, cooldown: 60 }, // 대사 넘기기
  quest_start: { file: 'se_quest_start.wav', volume: 0.85 }, // 퀘스트 시작
  quest_complete: { file: 'se_quest_complete.wav', volume: 0.8 }, // 퀘스트 완료
  save: { file: 'se_save.wav', volume: 0.85 }, // 저장 완료
  door: { file: 'se_door.wav', volume: 0.9, cooldown: 300 }, // 문 이동
  item: { file: 'se_item.wav', volume: 0.9 }, // 아이템 획득
  minigame_success: { file: 'se_minigame_success.wav', volume: 0.65 }, // 미니게임 성공
  minigame_fail: { file: 'se_minigame_fail.wav', volume: 0.55 }, // 미니게임 실패
  diploma: { file: 'se_diploma.wav', volume: 0.75 }, // 졸업장 수여
  applause: { file: 'se_applause.wav', volume: 0.85 }, // 박수 (졸업식)
};

// 아이템을 얻어도 효과음을 내지 않을 아이템 (다른 소리가 이미 나는 경우)
export const quietItems = ['diploma'];

export const audioConfig = {
  bgm,
  se: Object.fromEntries(Object.entries(se).map(([id, value]) => [id, { ...value, file: SE_DIR + value.file }])),
};