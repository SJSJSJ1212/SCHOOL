// 플레이어 정보: 게임 전체에서 공통으로 사용 (이름, 동아리 등)
export class PlayerData {
  constructor(name = '') {
    this.name = name;
    this.club = null; // 가입한 동아리 id (가입 전에는 null)
    this.rejectedClubs = []; // 면접에서 불합격한 동아리 id 목록
  }

  // 동아리 가입. 동아리는 한 번 정하면 바꿀 수 없으므로 이미 가입했으면 false
  joinClub(clubId) {
    if (this.club !== null) return false;

    this.club = clubId;
    return true;
  }

  rejectClub(clubId) {
    if (!this.rejectedClubs.includes(clubId)) this.rejectedClubs.push(clubId);
  }
}