// 이벤트 구역(Trigger): 맵 id -> 구역 목록 (칸 단위)
//   id: 구역 이름 (재생 여부가 records.trigger_<id>로 저장됨)
//   x, y, width, height: 구역 위치와 크기
//   cutscene: 지나갈 때 재생할 컷신 id
//   when: 조건 (생략 가능, data/story 조건과 같은 형식)
// 송도 바닷가: 오른쪽으로 걸으며 차례로 지나가는 세로 띠 모양 구역
const FULL_HEIGHT = 14;

export const triggers = {
  songdo_beach: [
    { id: 'beach_memory_1', x: 18, y: 0, width: 2, height: FULL_HEIGHT, cutscene: 'beach_memory_1' },
    { id: 'beach_memory_2', x: 31, y: 0, width: 2, height: FULL_HEIGHT, cutscene: 'beach_memory_2' },
    { id: 'beach_memory_3', x: 44, y: 0, width: 2, height: FULL_HEIGHT, cutscene: 'beach_memory_3' },
    { id: 'beach_memory_4', x: 57, y: 0, width: 2, height: FULL_HEIGHT, cutscene: 'beach_memory_4' },
    { id: 'beach_memory_5', x: 67, y: 0, width: 2, height: FULL_HEIGHT, cutscene: 'beach_memory_5' },
    // 길 끝: 졸업식으로 넘어가는 연출
    { id: 'beach_end', x: 77, y: 0, width: 3, height: FULL_HEIGHT, cutscene: 'beach_end' },
  ],
};