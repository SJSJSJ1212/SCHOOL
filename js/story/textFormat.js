// 대사 텍스트의 {변수}를 실제 값으로 바꾸는 공통 기능 (모든 대화에서 사용)
//   {playerName}           -> 값 그대로            예) 철수
//   {playerName:vocative}  -> 값 + 부르는 말(야/아)  예) 철수야, 민준아
//   {playerName:topic}     -> 값 + 은/는,  :subject -> 이/가,  :object -> 을/를
// 받침 유무에 따라 조사가 자동으로 정해지므로 이름이 바뀌어도 자연스러움
const PARTICLES = {
  vocative: ['야', '아'], // [받침 없음, 받침 있음]
  topic: ['는', '은'],
  subject: ['가', '이'],
  object: ['를', '을'],
};

// 마지막 글자에 받침이 있는지 (한글이 아니면 없는 것으로 봄)
function hasFinalConsonant(text) {
  const code = text.charCodeAt(text.length - 1);
  const isHangul = code >= 0xac00 && code <= 0xd7a3;
  return isHangul && (code - 0xac00) % 28 !== 0;
}

// variables: { playerName: '철수' } 처럼 변수 이름 -> 값. 모르는 변수는 그대로 둠
export function formatText(text, variables) {
  if (typeof text !== 'string') return text;

  return text.replace(/\{(\w+)(?::(\w+))?\}/g, (match, name, particle) => {
    const value = variables[name];
    if (value === undefined) return match;
    if (!particle) return value;

    const pair = PARTICLES[particle];
    if (!pair) return match;
    return value + pair[hasFinalConsonant(value) ? 1 : 0];
  });
}