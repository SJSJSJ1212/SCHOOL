// 플레이어 정보: 게임 전체에서 공통으로 사용 (이름, 동아리, 스토리 루트 등)
export class PlayerData {
  constructor(name = '') {
    this.name = name;
    this.club = null; // 가입한 동아리 id (합격하면 설정)
    this.appliedClub = null; // 지원한 동아리 id (지원은 한 번만 가능)
    this.route = null; // 스토리 루트: 'club'(합격, 동아리 루트) / 'rejected'(탈락 루트) / null(면접 전)
    this.records = {}; // 스토리 결과 기록 (예: midterm: { tutor, score })
    this.questStates = {}; // 퀘스트 진행 상황 (퀘스트 id -> 상태), 다시 시작해도 이어지도록 저장
    this.location = null; // 마지막 위치 { mapId, x, y } (이어하기에서 사용, 컷신 중에는 null)
  }

  // 합격: 동아리 가입 + 동아리 루트 시작. 이미 지원한 적이 있으면 아무것도 바꾸지 않고 false
  joinClub(clubId) {
    if (this.appliedClub !== null) return false;

    this.appliedClub = clubId;
    this.club = clubId;
    this.route = 'club';
    return true;
  }

  // 불합격: 탈락 루트 시작 (지원은 끝나므로 다른 동아리에는 지원할 수 없음)
  rejectClub(clubId) {
    if (this.appliedClub !== null) return false;

    this.appliedClub = clubId;
    this.route = 'rejected';
    return true;
  }
}