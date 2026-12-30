// ESC 메뉴: 계속하기 / 저장하기 / 설정 / 타이틀로 / 게임 종료
// 열려 있는 동안 Game은 멈춤. 실제 저장 방법은 Game이 정하고(save), 여기서는 화면만 담당
import { Modal, confirmModal } from './modal.js';
import { openSettings } from './settingsPanel.js';
import { audio } from '../audio/audioManager.js';

export class PauseMenu {
  // save: 저장하고 { ok, message }를 돌려주는 함수 (실패하면 warning도), notice: 저장 알림(Notice)
  constructor(container, { settings, save, notice }) {
    this.container = container;
    this.save = save;
    this.notice = notice;

    this.modal = new Modal(container, '메뉴');
    this.modal.addButtons([
      { label: '계속하기', onSelect: () => this.modal.close() },
      { label: '저장하기', onSelect: () => this.saveAndNotify() },
      { label: '설정', onSelect: () => openSettings(container, settings) },
      { label: '타이틀로', onSelect: () => this.leave('타이틀로 돌아갈까요?', () => window.location.reload()) },
      { label: '게임 종료', onSelect: () => this.leave('게임을 종료할까요?', () => this.quit()) },
    ]);
  }

  get isOpen() {
    return this.modal.isOpen;
  }

  open() {
    if (!this.isOpen) this.modal.open();
  }

  saveAndNotify() {
    const { ok, message } = this.save();
    this.notice.show(message, ok ? '' : 'warning');
    if (ok) audio.playSe('save');
  }

  // 나가기 전에 저장을 시도하고, 저장되지 않는 상황이면 확인 창에서 알려 줌
  async leave(title, action) {
    const { ok, message, warning } = this.save();
    const text = ok ? '지금까지의 진행은 저장되었습니다.' : `${message} ${warning}`;
    if (await confirmModal(this.container, title, text)) action();
  }

  // 브라우저는 직접 연 탭을 코드로 닫지 못하게 막는 경우가 많아서, 닫히지 않으면 안내를 보여 줌
  quit() {
    window.close();
    setTimeout(() => {
      const modal = new Modal(this.container, '게임 종료');
      modal.addText('브라우저 탭을 닫으면 게임이 종료됩니다.');
      modal.addButtons([{ label: '게임으로 돌아가기', onSelect: () => modal.close() }]);
      modal.open();
    }, 200);
  }
}