// 조작 방식: 'pc'(키보드, 마우스) / 'mobile'(조이스틱, 버튼). 설정(settings.js)이 정하고, 화면과 게임은 여기서 읽음
let mode = 'pc';

// 터치가 기본인 기기인지 (처음 고르기 전의 화면 배치와 추천에 사용)
export const looksLikeMobile = () => window.matchMedia('(pointer: coarse)').matches;

export function setControlMode(value) {
  mode = value;
  document.body.dataset.control = value; // 화면 배치는 css의 [data-control]이 처리
}

export const isMobile = () => mode === 'mobile';

// 조작 안내 문구를 조작 방식에 맞게 고름
export const controlText = (pc, mobile) => (isMobile() ? mobile : pc);
