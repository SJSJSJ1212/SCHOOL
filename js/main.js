// 게임의 시작점: 항상 타이틀 화면부터 시작하고, 고른 방식(처음부터 / 이어하기)으로 게임을 시작함
import { Game } from './core/game.js';
import { SaveManager } from './core/save.js';
import { PlayerData } from './core/playerData.js';
import { Settings } from './core/settings.js';
import { TitleScreen } from './ui/titleScreen.js';
import { ControlSelectScreen } from './ui/controlSelectScreen.js';
import { NameInputScreen } from './ui/nameInputScreen.js';

// 타이틀 화면에서 시작 방식을 고르고, 게임에 쓸 PlayerData를 돌려줌
async function chooseStart(title, saveManager, container) {
  while (true) {
    const choice = await title.show();

    if (choice === 'continue') {
      const playerData = saveManager.loadPlayer();
      if (!playerData) {
        title.notify('저장된 게임이 없습니다.');
        continue; // 타이틀 화면으로 돌아감
      }
      await title.hide();
      return playerData; // 이어하기: 이름 입력 없이 저장된 이름 그대로 사용
    }

    // 시작하기: 저장이 있으면 확인 후 삭제
    if (saveManager.hasSave()) {
      const ok = await title.confirm('정말 처음부터 시작하시겠습니까?', '기존 저장 데이터는 삭제됩니다.');
      if (!ok) continue;
    }
    saveManager.clear();
    await title.hide();

    const name = await new NameInputScreen(container).ask();
    const playerData = new PlayerData(name);
    saveManager.savePlayer(playerData);
    return playerData;
  }
}

async function main() {
  const canvas = document.getElementById('game-canvas');
  const container = canvas.parentElement;
  const saveManager = new SaveManager();
  const settings = new Settings(container); // 조작 방식, 볼륨, UI 크기 (타이틀과 게임에서 함께 사용)

  // 처음 켰을 때 모바일 / 컴퓨터를 고름
  if (settings.get('control') === null) settings.set('control', await new ControlSelectScreen(container).ask());

  const playerData = await chooseStart(new TitleScreen(container, settings), saveManager, container);

  // 게임 화면이 서서히 나타나도록 함
  canvas.style.opacity = '0';
  canvas.style.transition = 'opacity 0.5s';
  new Game(canvas, playerData, saveManager, settings).start();
  requestAnimationFrame(() => requestAnimationFrame(() => (canvas.style.opacity = '1')));
}

main();