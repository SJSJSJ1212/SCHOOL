// 캐릭터 정보. 맵에 놓는 위치는 각 맵 데이터의 npcs에서 지정
// id는 내부 식별용이라 이름이 바뀌어도 그대로 둠
export const characters = {
  // 희정: 이후 별도 스토리에서 사용 예정 (지금은 어느 맵에도 배치하지 않음)
  friend_minji: { id: 'friend_minji', name: '희정', dialogueId: 'minji_intro', color: '#f472b6' },
  friend_boseong: { id: 'friend_boseong', name: '보성', dialogueId: 'boseong_chat', color: '#fb923c' },
  // 한류애 메인 캐릭터
  friend_chanhwan: { id: 'friend_chanhwan', name: '찬환', dialogueId: 'chanhwan_chat', color: '#a3e635' },
  // 한류애 면접에서 탈락한 학생. 플레이어와 같은 '탈락 루트'의 핵심 캐릭터 (한류애 면접실에 등장, 탈락 루트의 이야기는 이후 작성)
  friend_taehun: { id: 'friend_taehun', name: '태훈', dialogueId: 'taehun_chat', color: '#fbbf24', route: 'rejected' },
  friend_seongju: { id: 'friend_seongju', name: '성주', dialogueId: 'seongju_club_intro', color: '#f0abfc' },
  teacher_kim: { id: 'teacher_kim', name: '구익쌤', dialogueId: 'kim_intro', color: '#34d399' },

  // 요리대회 심사위원 (챕터 3)
  judge_ahn: { id: 'judge_ahn', name: '안성재', dialogueId: 'contest_judge_talk', color: '#e5e7eb' },

  // 축제 준비 중인 학생들 (이름 없는 엑스트라)
  student_a: { id: 'student_a', name: '학생', dialogueId: 'festival_student_a', color: '#94a3b8' },
  student_b: { id: 'student_b', name: '학생', dialogueId: 'festival_student_b', color: '#7dd3fc' },
  student_c: { id: 'student_c', name: '학생', dialogueId: 'festival_student_c', color: '#fda4af' },
  student_d: { id: 'student_d', name: '학생', dialogueId: 'festival_student_d', color: '#bef264' },

  // 동아리장 (강당)
  club_hanryuae_leader: { id: 'club_hanryuae_leader', name: '한류애 동아리장', dialogueId: 'hanryuae_chat', color: '#dc2626' },
  club_escoffier_leader: { id: 'club_escoffier_leader', name: '에스코피에 동아리장', dialogueId: 'escoffier_chat', color: '#a78bfa' },
  club_neulpum_leader: { id: 'club_neulpum_leader', name: '늘픔 동아리장', dialogueId: 'neulpum_chat', color: '#38bdf8' },
};