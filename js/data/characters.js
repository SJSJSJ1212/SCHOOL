// 캐릭터 정보. 맵에 놓는 위치는 각 맵 데이터의 npcs에서 지정
// id는 내부 식별용이라 이름이 바뀌어도 그대로 둠
export const characters = {
  friend_minji: { id: 'friend_minji', name: '희정', dialogueId: 'minji_intro', color: '#f472b6' },
  friend_boseong: { id: 'friend_boseong', name: '보성', dialogueId: 'boseong_chat', color: '#fb923c' },
  friend_taehun: { id: 'friend_taehun', name: '태훈', dialogueId: 'taehun_chat', color: '#a3e635' },
  friend_seongju: { id: 'friend_seongju', name: '성주', dialogueId: 'seongju_club_intro', color: '#f0abfc' },
  teacher_kim: { id: 'teacher_kim', name: '구익쌤', dialogueId: 'kim_intro', color: '#34d399' },

  // 동아리장 (강당)
  club_hanryuae_leader: { id: 'club_hanryuae_leader', name: '한류애 동아리장', dialogueId: 'hanryuae_chat', color: '#dc2626' },
  club_escoffier_leader: { id: 'club_escoffier_leader', name: '에스코피에 동아리장', dialogueId: 'escoffier_chat', color: '#a78bfa' },
  club_neulpum_leader: { id: 'club_neulpum_leader', name: '늘픔 동아리장', dialogueId: 'neulpum_chat', color: '#38bdf8' },
};