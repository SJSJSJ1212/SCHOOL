// 컷신 데이터의 type 이름 -> Action 클래스
// 새 Action(페이드, 사운드 등)은 클래스를 만들고 여기에 한 줄만 추가
import { DialogueAction } from './dialogueAction.js';
import { MovePlayerAction, MoveNPCAction } from './moveActions.js';
import { WaitAction } from './waitAction.js';
import { CameraFocusAction } from './cameraFocusAction.js';
import { QuestStartAction, QuestCompleteAction } from './questActions.js';
import { ProgressAction } from './progressAction.js';
import { SceneTransitionAction } from './sceneTransitionAction.js';
import { JoinClubAction, RejectClubAction } from './clubActions.js';
import { SetRecordAction } from './recordAction.js';
import { FadeOutAction, FadeInAction, ShowTitleAction } from './screenActions.js';
import { BranchAction } from './branchAction.js';
import { MiniGameAction } from './miniGameAction.js';
import { GiveItemAction } from './itemAction.js';
import { CreditsAction } from './creditsAction.js';
import { ReturnToTitleAction } from './returnToTitleAction.js';
import { BgmAction, SeAction } from './soundActions.js';

export const actionTypes = {
  dialogue: DialogueAction,
  movePlayer: MovePlayerAction,
  moveNpc: MoveNPCAction,
  wait: WaitAction,
  cameraFocus: CameraFocusAction,
  questStart: QuestStartAction,
  questComplete: QuestCompleteAction,
  progress: ProgressAction,
  sceneTransition: SceneTransitionAction,
  joinClub: JoinClubAction,
  rejectClub: RejectClubAction,
  setRecord: SetRecordAction,
  fadeOut: FadeOutAction,
  fadeIn: FadeInAction,
  showTitle: ShowTitleAction,
  branch: BranchAction,
  miniGame: MiniGameAction,
  giveItem: GiveItemAction,
  credits: CreditsAction,
  returnToTitle: ReturnToTitleAction,
  bgm: BgmAction,
  se: SeAction,
};