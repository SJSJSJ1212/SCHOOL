// 게임 전체의 소리를 맡는 하나뿐인 관리자: BGM(반복, 페이드)과 효과음(여러 개 동시 재생), 볼륨
// 사용법 (어디서든):
//   import { audio } from '../audio/audioManager.js';
//   audio.playBgm('school');   // BGM 바꾸기 (같은 곡이면 다시 시작하지 않음)
//   audio.stopBgm();           // BGM 서서히 끄기
//   audio.playSe('click');     // 효과음 (여러 개가 겹쳐도 됨)
// 이름(키)과 파일은 data/audio.js에서 정함. 파일이 없으면 그 소리만 조용히 건너뜀
// 브라우저는 사용자가 한 번 클릭하거나 키를 누르기 전에는 소리를 막으므로, 그 전에 요청한 BGM은 기억해 두었다가 그때 재생함
import { audioConfig } from '../data/audio.js';

const BGM_FADE_OUT = 0.5; // 곡이 바뀔 때 이전 곡이 사라지는 시간(초)
const BGM_FADE_IN = 0.8; // 새 곡이 나타나는 시간(초)
const MAX_VOICES = 24; // 동시에 울릴 수 있는 효과음 수 (넘으면 새 소리는 건너뜀)
const PREVIEW_INTERVAL_MS = 180; // 효과음 볼륨 슬라이더를 움직일 때 미리듣기 간격
const UNLOCK_EVENTS = ['pointerdown', 'keydown', 'touchstart'];

// 설정의 볼륨(0~100)을 실제 소리 크기로 바꿈 (제곱 곡선: 슬라이더가 귀에 자연스럽게 느껴짐)
const toGain = (volume) => (Math.max(0, Math.min(100, Number(volume) || 0)) / 100) ** 2;

export class AudioManager {
  constructor(config) {
    this.config = config;
    this.context = null; // AudioContext (첫 입력 뒤에 만듦)
    this.unlocked = false; // 소리를 낼 수 있는 상태인지
    this.bgmBus = null; // 모든 BGM이 지나는 볼륨 조절기
    this.seBus = null; // 모든 효과음이 지나는 볼륨 조절기
    this.volume = { bgm: 70, sfx: 70 }; // 설정 값 (0~100)
    this.settings = null; // 연결된 설정 (Settings)

    this.rawSounds = new Map(); // 효과음 id -> 내려받는 중인 파일
    this.buffers = new Map(); // 효과음 id -> 재생할 수 있게 풀어 둔 소리
    this.lastPlayed = new Map(); // 효과음 id -> 마지막으로 울린 시각
    this.voices = new Set(); // 지금 울리고 있는 효과음
    this.lastPreview = 0;

    this.track = null; // 지금 재생 중인 BGM { file, element, gain }
    this.wantedFile = null; // 재생해야 하는 BGM 파일
    this.wantedKey = null;
    this.switchId = 0; // 곡을 바꿀 때마다 올라가는 번호 (끼어든 요청을 가려냄)
    this.warned = new Set();

    this.listenForUnlock();
    this.fetchSounds();
    document.addEventListener('visibilitychange', () => this.handleVisibility());
  }

  // 지금 재생하려는 BGM의 키 (확인용)
  get currentBgm() {
    return this.wantedKey;
  }

  // ===== BGM =====

  // BGM 바꾸기: key는 data/audio.js의 bgm 이름. 이미 같은 곡이면 아무것도 하지 않음
  // options: { fadeOut, fadeIn } (초)
  playBgm(key, options = {}) {
    const file = this.config.bgm[key];
    if (!file) {
      this.warnOnce(`BGM 이름을 찾을 수 없습니다: ${key}`);
      return;
    }
    if (file === this.wantedFile) return; // 같은 곡: 다시 시작하지 않음

    this.wantedFile = file;
    this.wantedKey = key;
    if (this.unlocked) this.switchTo(file, options);
  }

  // BGM을 서서히 끔 (options: { fadeOut })
  stopBgm(options = {}) {
    if (this.wantedFile === null) return;

    this.wantedFile = null;
    this.wantedKey = null;
    if (this.unlocked) this.switchTo(null, options);
  }

  // 이전 곡을 서서히 줄이고(fade out), 끝나면 새 곡을 서서히 키움(fade in)
  switchTo(file, { fadeOut = BGM_FADE_OUT, fadeIn = BGM_FADE_IN } = {}) {
    const switchId = ++this.switchId;
    const old = this.track;
    this.track = null;
    if (old) this.release(old, fadeOut);
    if (!file) return;

    const track = this.createTrack(file);
    this.track = track;
    setTimeout(() => {
      if (this.switchId === switchId) this.startTrack(track, fadeIn); // 그 사이 다른 요청이 오면 시작하지 않음
    }, old ? fadeOut * 1000 : 0);
  }

  createTrack(file) {
    const element = new Audio(file);
    element.loop = true; // 반복 재생
    element.preload = 'auto';
    element.addEventListener('error', () => this.warnOnce(`BGM 파일을 불러오지 못했습니다: ${file}`));

    const gain = this.context.createGain();
    gain.gain.value = 0;
    this.context.createMediaElementSource(element).connect(gain);
    gain.connect(this.bgmBus);
    return { file, element, gain };
  }

  startTrack({ element, gain }, fadeIn) {
    this.syncVolume(); // 곡이 시작될 때마다 설정의 현재 볼륨을 다시 확인
    element.play().catch(() => {}); // 파일이 없으면 error 이벤트에서 알림
    const now = this.context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(1, now + fadeIn);
  }

  // 곡을 서서히 줄인 뒤 정리
  release({ element, gain }, fadeOut) {
    const now = this.context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + fadeOut);

    setTimeout(() => {
      element.pause();
      element.removeAttribute('src');
      element.load();
      gain.disconnect();
    }, fadeOut * 1000 + 100);
  }

  // ===== 효과음 =====

  // 효과음 재생: 여러 개가 동시에 울려도 됨. options: { volume(0~1, 이 소리만 조절), duration(초, 이 시간 뒤 서서히 끊음) }
  playSe(id, { volume = 1, duration = null } = {}) {
    if (!this.unlocked) return;

    const definition = this.config.se[id];
    if (!definition) {
      this.warnOnce(`효과음 이름을 찾을 수 없습니다: ${id}`);
      return;
    }
    const buffer = this.buffers.get(id);
    if (!buffer) return; // 파일이 없거나 아직 준비 중

    const now = performance.now();
    if (definition.cooldown && now - (this.lastPlayed.get(id) ?? -Infinity) < definition.cooldown) return;
    this.lastPlayed.set(id, now);
    if (this.voices.size >= MAX_VOICES) return;

    const source = this.context.createBufferSource();
    source.buffer = buffer;
    const gain = this.context.createGain();
    gain.gain.value = (definition.volume ?? 1) * volume;
    source.connect(gain);
    gain.connect(this.seBus);

    const start = this.context.currentTime;
    source.start(start);
    if (duration) {
      const fade = Math.min(0.3, duration);
      gain.gain.setValueAtTime(gain.gain.value, start + duration - fade);
      gain.gain.linearRampToValueAtTime(0, start + duration);
      source.stop(start + duration);
    }

    this.voices.add(source);
    source.onended = () => {
      this.voices.delete(source);
      gain.disconnect();
    };
  }

  // 화면의 모든 버튼을 누를 때 클릭 소리를 냄 (한 번만 연결)
  listenUiClicks(root = document) {
    root.addEventListener(
      'click',
      (event) => {
        if (event.target.closest?.('button')) this.playSe('click');
      },
      true
    );
  }

  // ===== 볼륨 / 설정 =====

  // kind: 'bgm' 또는 'sfx', value: 0~100
  setVolume(kind, value) {
    this.volume[kind] = value;
    this.applyVolume();
  }

  applyVolume() {
    if (!this.context) return;
    const now = this.context.currentTime;
    this.fadeParam(this.bgmBus.gain, toGain(this.volume.bgm), now);
    this.fadeParam(this.seBus.gain, toGain(this.volume.sfx), now);
  }

  // 볼륨을 짧게(약 0.1초) 부드럽게 바꿈. 같은 순간에 여러 번 바꿔도 마지막 값이 정확히 적용되도록 이전 예약을 먼저 지움
  fadeParam(param, target, now) {
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(target, now + 0.08);
  }

  // 설정(Settings)과 연결: 시작할 때 저장된 볼륨을 읽고, 바뀔 때마다 따라감
  // 여러 곳(main, 타이틀, 게임)에서 불러도 한 번만 연결됨
  bindSettings(settings) {
    if (this.settings === settings) return;
    this.settings = settings;
    this.syncVolume();

    settings.onChange((key, value) => {
      if (key !== 'bgm' && key !== 'sfx') return;
      this.setVolume(key, value);
      if (key === 'sfx') this.previewSe();
    });
  }

  // 설정에 저장된 볼륨을 그대로 가져와 적용
  syncVolume() {
    if (!this.settings) return;
    this.volume.bgm = this.settings.get('bgm');
    this.volume.sfx = this.settings.get('sfx');
    this.applyVolume();
  }

  // 효과음 볼륨을 조절하는 동안 크기를 들어 볼 수 있게 짧은 소리를 냄
  previewSe() {
    const now = performance.now();
    if (now - this.lastPreview < PREVIEW_INTERVAL_MS) return;
    this.lastPreview = now;
    this.playSe('click');
  }

  // ===== 준비 =====

  // 효과음 파일은 미리 내려받아 둠 (풀어서 재생 준비를 하는 것은 소리가 열린 뒤)
  fetchSounds() {
    for (const [id, { file }] of Object.entries(this.config.se)) {
      this.rawSounds.set(
        id,
        fetch(file)
          .then((response) => (response.ok ? response.arrayBuffer() : null))
          .catch(() => null)
      );
    }
  }

  async decodeSounds() {
    for (const [id, promise] of this.rawSounds) {
      const raw = await promise;
      if (!raw) {
        this.warnOnce(`효과음 파일을 불러오지 못했습니다: ${this.config.se[id].file}`);
        continue;
      }
      try {
        this.buffers.set(id, await this.context.decodeAudioData(raw));
      } catch {
        this.warnOnce(`효과음 파일을 읽지 못했습니다: ${this.config.se[id].file}`);
      }
    }
  }

  // 브라우저가 소리를 막고 있으므로, 첫 클릭/키 입력 때 열어 줌
  listenForUnlock() {
    const unlock = () => {
      if (this.unlocked) return;
      if (!this.context && !this.createContext()) return;

      this.context.resume().then(() => {
        if (this.context.state !== 'running' || this.unlocked) return;
        this.unlocked = true;
        UNLOCK_EVENTS.forEach((name) => window.removeEventListener(name, unlock, true));
        this.decodeSounds();
        if (this.wantedFile) this.switchTo(this.wantedFile); // 기다리던 BGM 시작
      });
    };
    UNLOCK_EVENTS.forEach((name) => window.addEventListener(name, unlock, true));
  }

  createContext() {
    const Context = window.AudioContext ?? window.webkitAudioContext;
    if (!Context) return false;

    this.context = new Context();
    this.bgmBus = this.context.createGain();
    this.seBus = this.context.createGain();
    this.bgmBus.connect(this.context.destination);
    this.seBus.connect(this.context.destination);
    this.applyVolume();
    return true;
  }

  // 다른 탭을 보는 동안에는 소리를 멈춤
  handleVisibility() {
    if (!this.unlocked) return;
    if (document.hidden) this.context.suspend();
    else this.context.resume();
  }

  warnOnce(message) {
    if (this.warned.has(message)) return;
    this.warned.add(message);
    console.warn(message);
  }
}

// 게임 전체에서 공유하는 하나뿐인 오디오 관리자
export const audio = new AudioManager(audioConfig);