// 플레이어 상태 조건 확인: 대화/스토리 분기에서 공통으로 사용
// 조건(when)에 쓸 수 있는 항목 (여러 개를 쓰면 모두 만족해야 함)
//   club: 'hanryuae'       해당 동아리의 부원이면
//   hasClub: true / false  어느 동아리든 가입했으면 / 아직 가입하지 않았으면
//   rejectedBy: 'hanryuae' 해당 동아리 면접에서 불합격했으면
export function matchesCondition(when, playerData) {
  if (!when) return true;

  if (when.club !== undefined && playerData.club !== when.club) return false;
  if (when.hasClub !== undefined && (playerData.club !== null) !== when.hasClub) return false;
  if (when.rejectedBy !== undefined && !playerData.rejectedClubs.includes(when.rejectedBy)) {
    return false;
  }
  return true;
}