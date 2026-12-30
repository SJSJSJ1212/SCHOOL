// 챕터 1 - 탈락 루트: 동아리 면접에서 떨어진 뒤 -> 강당에서 태훈과 대화 -> 중간고사 공지(midterm.js)로 이어짐
// 흐름: 불합격 컷신(clubJoin.js)의 마지막에 rejectedOpening을 이어 붙임
//       중간고사 뒤의 축제는 chapter2/festivalRejected.js
// 도중에 게임을 껐거나 예전에 불합격한 저장이면, 강당의 태훈에게 말을 걸어 이어 갈 수 있음 (auditorium.js, dialogueLinks.js)
import { midtermAnnounceWith } from './midterm.js';

const say = (speaker, ...texts) => texts.map((text) => ({ speaker, text }));

export const dialogues = {
  rejected_taehun_talk: [
    ...say('태훈', '{playerName:vocative}... 니도 떨어졌나?'),
    ...say('{playerName}', '...응. 너도?'),
    ...say('태훈', '내는 단점이 없는 게 단점이라 했다가 떨어졌다. 솔직하게 말한 건데!'),
    ...say('{playerName}', '(그건 떨어질 만한데...)'),
    ...say('태훈', '뭐 우짜겠노. 동아리가 학교생활의 전부는 아니다 아이가.'),
    ...say('태훈', '떨어진 사람끼리 함께 잘 지내보자!'),
    ...say('{playerName}', '...그래. 잘 지내보자!'),
  ],
};

// 태훈과 이야기한 뒤: 동아리 퀘스트를 마무리하고 중간고사 공지로 이어짐
const afterTaehunTalk = [
  { type: 'questComplete', questId: 'quest_explore' },
  { type: 'questComplete', questId: 'choose_club' },
  { type: 'wait', duration: 1 },
  ...midtermAnnounceWith('태훈과 붙어 다니며 학교에 조금씩 적응해 갈 무렵...'),
];

// 불합격 직후: 어두워졌다가 강당에서 태훈이 다가옴
export const rejectedOpening = [
  { type: 'fadeOut', duration: 1 },
  { type: 'sceneTransition', mapId: 'auditorium', spawn: { col: 14, row: 16 } },
  { type: 'fadeIn', duration: 1 },
  { type: 'wait', duration: 0.5 },
  { type: 'moveNpc', npcId: 'friend_taehun', to: { col: 12, row: 16 }, speed: 100 },
  { type: 'moveNpc', npcId: 'friend_taehun', to: { col: 13, row: 16 }, speed: 100 },
  { type: 'dialogue', dialogueId: 'rejected_taehun_talk' },
  ...afterTaehunTalk,
];

export const cutscenes = {
  rejected_start: rejectedOpening, // 이 장면만 따로 재생해 볼 때 사용
  rejected_continue: afterTaehunTalk, // 강당에서 태훈에게 직접 말을 걸었을 때
};
