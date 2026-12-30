// 제작진 창: 엔딩 크레딧과 같은 내용(data/credits.js)을 보여 줌
import { Modal, createElement } from '/js/ui/modal.js';
import { credits } from '../data/credits.js';

export function openCredits(container) {
  const modal = new Modal(container, '제작진');

  // 제목(big)과 이름이 없는 항목은 엔딩 전용이라 제외
  for (const { heading, lines, big, endingOnly } of credits) {
    if (big || endingOnly) continue;
    const block = createElement('div', 'credit');
    block.append(createElement('div', 'credit-heading', heading), createElement('div', '', lines.join(', ')));
    modal.panel.append(block);
  }
  modal.addButtons([{ label: '닫기', onSelect: () => modal.close() }]);
  return modal.open();
}