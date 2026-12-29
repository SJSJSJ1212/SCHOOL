// 게임의 시작점: 저장된 이름이 있으면 바로 시작하고, 없으면(새 게임) 이름을 입력받음
import { Game } from './core/game.js';
import { SaveManager } from './core/save.js';
import { PlayerData } from './core/playerData.js';
import { NameInputScreen } from './ui/nameInputScreen.js';

async function main() {
  const canvas = document.getElementById('game-canvas');
  const saveManager = new SaveManager();

  let playerData = saveManager.loadPlayer();
  if (!playerData) {
    const name = await new NameInputScreen(canvas.parentElement).ask();
    playerData = new PlayerData(name);
    saveManager.savePlayer(playerData);
  }

  new Game(canvas, playerData, saveManager).start();
}

main();