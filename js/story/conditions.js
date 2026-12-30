// 플레이어 상태 조건 확인: 대화/스토리 분기에서 공통으로 사용
// 조건(when)에 쓸 수 있는 항목 (여러 개를 쓰면 모두 만족해야 함, when을 생략하면 항상 만족)
//   club: 'hanryuae'       해당 동아리의 부원이면
//   hasClub: true / false  어느 동아리든 가입했으면 / 아직 가입하지 않았으면
//   applied: true / false  이미 동아리에 지원했으면(합격이든 불합격이든) / 아직 지원하지 않았으면
//   route: 'rejected'      해당 스토리 루트이면 ('club' 동아리 루트 / 'rejected' 탈락 루트)
//   quest: { id: 'midterm', state: 'active' }  퀘스트가 그 상태이면 (locked / active / completed)
//   record: { key: 'festival', exists: false }  저장된 스토리 기록(records)이 있으면(true) / 없으면(false)
//   record: { key: 'helped_chanhwan', value: false }  저장된 기록의 값이 그 값과 같으면 (exists와 value 중 하나만 써도 됨)
//   record: { key: 'certificateExam', path: 'passed', value: true }  기록이 객체이면 그 안의 항목(path)을 확인
export function matchesCondition(when, playerData, quests = null) {
  if (!when) return true;

  if (when.club !== undefined && playerData.club !== when.club) return false;
  if (when.hasClub !== undefined && (playerData.club !== null) !== when.hasClub) return false;
  if (when.applied !== undefined && (playerData.appliedClub !== null) !== when.applied) return false;
  if (when.route !== undefined && playerData.route !== when.route) return false;
  if (when.quest !== undefined && quests?.getState(when.quest.id) !== when.quest.state) return false;
  if (when.record !== undefined) {
    let recorded = playerData.records[when.record.key];
    if (when.record.path !== undefined) recorded = recorded?.[when.record.path];
    if (when.record.exists !== undefined && (recorded !== undefined) !== when.record.exists) return false;
    if (when.record.value !== undefined && recorded !== when.record.value) return false;
  }
  return true;
}