<<<<<<< HEAD
// 캐릭터 정보. 맵에 놓는 위치는 각 맵 데이터의 npcs에서 지정
// sprite: assets/sprites의 그림 파일 (만드는 방법은 tools/make_sprites.py). color는 그림이 없을 때만 쓰임
// id는 내부 식별용이라 이름이 바뀌어도 그대로 둠
export const characters = {
  // 희정: 졸업식에서 3학년 6반 친구로 등장
  friend_minji: { id: 'friend_minji', name: '희정', dialogueId: 'minji_intro', color: '#f472b6', sprite: 'char_friend_minji.png' },
  friend_boseong: { id: 'friend_boseong', name: '보성', dialogueId: 'boseong_chat', color: '#fb923c', sprite: 'char_friend_boseong.png' },
  // 한류애 메인 캐릭터
  friend_chanhwan: { id: 'friend_chanhwan', name: '찬환', dialogueId: 'chanhwan_chat', color: '#a3e635', sprite: 'char_friend_chanhwan.png' },
  // 한류애 면접에서 탈락한 학생. 플레이어와 같은 '탈락 루트'의 핵심 캐릭터 (한류애 면접실에 등장, 탈락 루트의 이야기는 이후 작성)
  friend_taehun: { id: 'friend_taehun', name: '태훈', dialogueId: 'taehun_chat', color: '#fbbf24', route: 'rejected', sprite: 'char_friend_taehun.png' },
  friend_seongju: { id: 'friend_seongju', name: '성주', dialogueId: 'seongju_club_intro', color: '#f0abfc', sprite: 'char_friend_seongju.png' },
  teacher_kim: { id: 'teacher_kim', name: '구익쌤', dialogueId: 'kim_club_chat', color: '#34d399', sprite: 'char_teacher_kim.png' },

  // 3학년 6반 친구들 (졸업식)
  friend_minseo: { id: 'friend_minseo', name: '민서', dialogueId: 'grad_talk_friend_minseo', color: '#67e8f9', sprite: 'char_friend_minseo.png' },
  friend_juyong: { id: 'friend_juyong', name: '주용', dialogueId: 'grad_talk_friend_juyong', color: '#c4b5fd', sprite: 'char_friend_juyong.png' },
  friend_gwangbin: { id: 'friend_gwangbin', name: '광빈', dialogueId: 'grad_talk_friend_gwangbin', color: '#fdba74', sprite: 'char_friend_gwangbin.png' },

  // 요리대회 심사위원 (챕터 3)
  judge_ahn: { id: 'judge_ahn', name: '안성재', dialogueId: 'contest_judge_talk', color: '#e5e7eb', sprite: 'char_judge_ahn.png' },

  // 졸업식에 앉아 있는 엑스트라 학생 (여러 명이 같은 id를 사용)
  student_seat: { id: 'student_seat', name: '학생', dialogueId: 'grad_student_talk', color: '#94a3b8', sprite: ['char_student_a.png', 'char_student_b.png', 'char_student_c.png', 'char_student_d.png'] },

  // 축제 준비 중인 학생들 (이름 없는 엑스트라)
  student_a: { id: 'student_a', name: '학생', dialogueId: 'festival_student_a', color: '#94a3b8', sprite: 'char_student_a.png' },
  student_b: { id: 'student_b', name: '학생', dialogueId: 'festival_student_b', color: '#7dd3fc', sprite: 'char_student_b.png' },
  student_c: { id: 'student_c', name: '학생', dialogueId: 'festival_student_c', color: '#fda4af', sprite: 'char_student_c.png' },
  student_d: { id: 'student_d', name: '학생', dialogueId: 'festival_student_d', color: '#bef264', sprite: 'char_student_d.png' },

  // 동아리장 (강당)
  club_hanryuae_leader: { id: 'club_hanryuae_leader', name: '한류애 동아리장', dialogueId: 'hanryuae_chat', color: '#dc2626', sprite: 'char_club_hanryuae_leader.png' },
  club_escoffier_leader: { id: 'club_escoffier_leader', name: '에스코피에 동아리장', dialogueId: 'escoffier_chat', color: '#a78bfa', sprite: 'char_club_escoffier_leader.png' },
  club_neulpum_leader: { id: 'club_neulpum_leader', name: '늘픔 동아리장', dialogueId: 'neulpum_chat', color: '#38bdf8', sprite: 'char_club_neulpum_leader.png' },
};
=======
// 캐릭터 정보. 맵에 놓는 위치는 각 맵 데이터의 npcs에서 지정
// sprite: assets/sprites의 그림 파일 (만드는 방법은 tools/make_sprites.py). color는 그림이 없을 때만 쓰임
// id는 내부 식별용이라 이름이 바뀌어도 그대로 둠
export const characters = {
  // 희정: 졸업식에서 3학년 6반 친구로 등장
  friend_minji: { id: 'friend_minji', name: '희정', dialogueId: 'minji_intro', color: '#f472b6', sprite: 'char_friend_minji.png' },
  friend_boseong: { id: 'friend_boseong', name: '보성', dialogueId: 'boseong_chat', color: '#fb923c', sprite: 'char_friend_boseong.png' },
  // 한류애 메인 캐릭터
  friend_chanhwan: { id: 'friend_chanhwan', name: '찬환', dialogueId: 'chanhwan_chat', color: '#a3e635', sprite: 'char_friend_chanhwan.png' },
  // 한류애 면접에서 탈락한 학생. 플레이어와 같은 '탈락 루트'의 핵심 캐릭터 (한류애 면접실에 등장, 탈락 루트의 이야기는 이후 작성)
  friend_taehun: { id: 'friend_taehun', name: '태훈', dialogueId: 'taehun_chat', color: '#fbbf24', route: 'rejected', sprite: 'char_friend_taehun.png' },
  friend_seongju: { id: 'friend_seongju', name: '성주', dialogueId: 'seongju_club_intro', color: '#f0abfc', sprite: 'char_friend_seongju.png' },
  teacher_kim: { id: 'teacher_kim', name: '구익쌤', dialogueId: 'kim_club_chat', color: '#34d399', sprite: 'char_teacher_kim.png' },

  // 3학년 6반 친구들 (졸업식)
  friend_minseo: { id: 'friend_minseo', name: '민서', dialogueId: 'grad_talk_friend_minseo', color: '#67e8f9', sprite: 'char_friend_minseo.png' },
  friend_juyong: { id: 'friend_juyong', name: '주용', dialogueId: 'grad_talk_friend_juyong', color: '#c4b5fd', sprite: 'char_friend_juyong.png' },
  friend_gwangbin: { id: 'friend_gwangbin', name: '광빈', dialogueId: 'grad_talk_friend_gwangbin', color: '#fdba74', sprite: 'char_friend_gwangbin.png' },

  // 요리대회 심사위원 (챕터 3)
  judge_ahn: { id: 'judge_ahn', name: '안성재', dialogueId: 'contest_judge_talk', color: '#e5e7eb', sprite: 'char_judge_ahn.png' },

  // 졸업식에 앉아 있는 엑스트라 학생 (여러 명이 같은 id를 사용)
  student_seat: { id: 'student_seat', name: '학생', dialogueId: 'grad_student_talk', color: '#94a3b8', sprite: ['char_student_a.png', 'char_student_b.png', 'char_student_c.png', 'char_student_d.png'] },

  // 축제 준비 중인 학생들 (이름 없는 엑스트라)
  student_a: { id: 'student_a', name: '학생', dialogueId: 'festival_student_a', color: '#94a3b8', sprite: 'char_student_a.png' },
  student_b: { id: 'student_b', name: '학생', dialogueId: 'festival_student_b', color: '#7dd3fc', sprite: 'char_student_b.png' },
  student_c: { id: 'student_c', name: '학생', dialogueId: 'festival_student_c', color: '#fda4af', sprite: 'char_student_c.png' },
  student_d: { id: 'student_d', name: '학생', dialogueId: 'festival_student_d', color: '#bef264', sprite: 'char_student_d.png' },

  // 동아리장 (강당)
  club_hanryuae_leader: { id: 'club_hanryuae_leader', name: '한류애 동아리장', dialogueId: 'hanryuae_chat', color: '#dc2626', sprite: 'char_club_hanryuae_leader.png' },
  club_escoffier_leader: { id: 'club_escoffier_leader', name: '에스코피에 동아리장', dialogueId: 'escoffier_chat', color: '#a78bfa', sprite: 'char_club_escoffier_leader.png' },
  club_neulpum_leader: { id: 'club_neulpum_leader', name: '늘픔 동아리장', dialogueId: 'neulpum_chat', color: '#38bdf8', sprite: 'char_club_neulpum_leader.png' },
};
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
