<<<<<<< HEAD
// 게임 설정(볼륨, UI 크기): 저장 데이터와 별도로 브라우저에 보관하므로 "시작하기"로 저장을 지워도 유지됨
// 소리를 추가할 때는 settings.get('bgm') / settings.get('sfx') (0~100)를 읽고, onChange로 바뀐 값을 받으면 됨
const SETTINGS_KEY = 'school-game-settings';

const DEFAULTS = {
  bgm: 70, // BGM 볼륨 (0 ~ 100)
  sfx: 70, // 효과음 볼륨 (0 ~ 100)
  uiSize: 'normal', // 'small' / 'normal' / 'large'
  graphics: 'high', // 'high'(3D) / 'basic'(2D, 느린 컴퓨터용)
};

export class Settings {
  // container: UI 크기를 적용할 게임 화면 요소
  constructor(container) {
    this.container = container;
    this.values = { ...DEFAULTS, ...this.read() };
    this.listeners = [];
    this.apply();
  }

  get(key) {
    return this.values[key];
  }

  set(key, value) {
    this.values[key] = value;
    this.write();
    this.apply();
    for (const listener of this.listeners) listener(key, value);
  }

  // 설정이 바뀔 때 알림을 받음: (key, value) => {}
  onChange(listener) {
    this.listeners.push(listener);
  }

  // 크기는 css의 [data-ui-size]가 처리
  apply() {
    this.container.dataset.uiSize = this.values.uiSize;
  }

  read() {
    try {
      return JSON.parse(localStorage.getItem(SETTINGS_KEY)) ?? {};
    } catch {
      return {};
    }
  }

  write() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.values));
    } catch (error) {
      console.warn('설정을 저장하지 못했습니다.', error);
    }
  }
}
=======
// 게임 설정(조작 방식, 볼륨, UI 크기): 저장 데이터와 별도로 브라우저에 보관하므로 "시작하기"로 저장을 지워도 유지됨
// 소리를 추가할 때는 settings.get('bgm') / settings.get('sfx') (0~100)를 읽고, onChange로 바뀐 값을 받으면 됨
import { looksLikeMobile, setControlMode } from './controlMode.js';

const SETTINGS_KEY = 'school-game-settings';

const DEFAULTS = {
  control: null, // 조작 방식: 'pc' / 'mobile' (null: 아직 고르지 않음)
  bgm: 70, // BGM 볼륨 (0 ~ 100)
  sfx: 70, // 효과음 볼륨 (0 ~ 100)
  uiSize: 'normal', // 'small' / 'normal' / 'large'
  graphics: 'high', // 'high'(3D) / 'basic'(2D, 느린 컴퓨터용)
};

export class Settings {
  // container: UI 크기를 적용할 게임 화면 요소
  constructor(container) {
    this.container = container;
    this.values = { ...DEFAULTS, ...this.read() };
    this.listeners = [];
    this.apply();
  }

  get(key) {
    return this.values[key];
  }

  set(key, value) {
    this.values[key] = value;
    this.write();
    this.apply();
    for (const listener of this.listeners) listener(key, value);
  }

  // 설정이 바뀔 때 알림을 받음: (key, value) => {}
  onChange(listener) {
    this.listeners.push(listener);
  }

  // 크기는 css의 [data-ui-size]가 처리
  apply() {
    setControlMode(this.values.control ?? (looksLikeMobile() ? 'mobile' : 'pc'));
    this.container.dataset.uiSize = this.values.uiSize;
  }

  read() {
    try {
      return JSON.parse(localStorage.getItem(SETTINGS_KEY)) ?? {};
    } catch {
      return {};
    }
  }

  write() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.values));
    } catch (error) {
      console.warn('설정을 저장하지 못했습니다.', error);
    }
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
