// 캔버스에 직접 그리는 UI(말풍선, 이름표, 미니게임)의 디자인 값. css/style.css의 디자인 시스템과 같은 색을 사용
export const FONT = "'Pretendard Variable', Pretendard, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Noto Sans CJK KR', 'Malgun Gothic', sans-serif";

export const COLORS = {
  ink: '#2b303b', // 기본 글씨
  inkSoft: '#596170', // 보조 글씨
  blue: '#1f57c3', // 강조
  blueSoft: '#dbe6fb', // 강조 배경
  green: '#1c7a45', // 성공
  greenSoft: '#8fd0a8', // 성공 구간
  orange: '#e0822f', // 경고
  red: '#c02f2f', // 실패
  track: '#d5dae3', // 게이지 바탕
  item: '#ffffff', // 패널 안의 칸
};

// 글꼴 지정: font(18), font(18, 700)
export const font = (size, weight = 500) => `${weight} ${size}px ${FONT}`;

// 둥근 사각형 채우기
export function fillRound(ctx, x, y, width, height, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, Math.max(0, width), Math.max(0, height), radius);
  ctx.fill();
}

// 반투명한 흰색 유리 패널 (테두리 + 은은한 그림자)
export function drawGlass(ctx, x, y, width, height, { radius = 12, alpha = 0.8 } = {}) {
  ctx.save();
  ctx.shadowColor = 'rgba(20, 26, 44, 0.18)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 4;
  fillRound(ctx, x, y, width, height, radius, `rgba(255, 255, 255, ${alpha})`);
  ctx.restore();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 1;
  ctx.stroke(); // fillRound가 만든 모양을 그대로 사용
}