<<<<<<< HEAD
// 설정 창: BGM / 효과음 볼륨, 전체화면, UI 크기 (타이틀 화면과 ESC 메뉴에서 함께 사용)
import { Modal, createElement } from './modal.js';

const UI_SIZES = [
  { value: 'small', label: '작게' },
  { value: 'normal', label: '보통' },
  { value: 'large', label: '크게' },
];

function addRow(panel, label, ...controls) {
  const row = createElement('div', 'setting');
  row.append(createElement('span', '', label), ...controls);
  panel.append(row);
}

function createSlider(settings, key, label) {
  const slider = createElement('input', 'slider');
  const value = createElement('span', 'setting-value');
  Object.assign(slider, { type: 'range', min: 0, max: 100, step: 5, value: settings.get(key) });
  slider.setAttribute('aria-label', label);

  const refresh = () => {
    slider.style.setProperty('--value', `${slider.value}%`);
    value.textContent = slider.value;
  };
  slider.addEventListener('input', () => {
    settings.set(key, Number(slider.value));
    refresh();
  });
  refresh();
  return [slider, value];
}

// 여러 개 중 하나를 고르는 버튼 묶음. refresh()를 부르면 지금 값에 맞게 표시를 고침
function createSegment(options, getValue, onSelect) {
  const segment = createElement('div', 'segment');
  const buttons = options.map(({ value, label }) => {
    const button = createElement('button', 'button', label);
    button.type = 'button';
    button.addEventListener('click', () => {
      onSelect(value);
      refresh();
    });
    return button;
  });
  const refresh = () => {
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(options[index].value === getValue())));
  };

  segment.append(...buttons);
  refresh();
  return { segment, refresh };
}

async function setFullscreen(on) {
  try {
    if (!on) {
      if (document.fullscreenElement) await document.exitFullscreen();
      return;
    }
    await document.documentElement.requestFullscreen();
    // 전체화면에서도 ESC로 메뉴를 열 수 있게 함 (지원하는 브라우저만. ESC를 길게 누르면 전체화면이 풀림)
    await navigator.keyboard?.lock?.(['Escape']);
  } catch (error) {
    console.warn('전체화면을 바꾸지 못했습니다.', error);
  }
}

export async function openSettings(container, settings) {
  const modal = new Modal(container, '설정');

  addRow(modal.panel, 'BGM 볼륨', ...createSlider(settings, 'bgm', 'BGM 볼륨'));
  addRow(modal.panel, '효과음 볼륨', ...createSlider(settings, 'sfx', '효과음 볼륨'));

  const fullscreen = createSegment(
    [{ value: false, label: '창 모드' }, { value: true, label: '전체화면' }],
    () => document.fullscreenElement !== null,
    setFullscreen
  );
  addRow(modal.panel, '화면', fullscreen.segment);

  const uiSize = createSegment(UI_SIZES, () => settings.get('uiSize'), (value) => settings.set('uiSize', value));
  addRow(modal.panel, 'UI 크기', uiSize.segment);

  const graphics = createSegment(
    [{ value: 'high', label: '고급 (3D)' }, { value: 'basic', label: '기본 (2D)' }],
    () => settings.get('graphics'),
    (value) => settings.set('graphics', value)
  );
  addRow(modal.panel, '그래픽', graphics.segment);

  modal.addButtons([{ label: '닫기', onSelect: () => modal.close() }]);

  // 전체화면은 브라우저가 직접 바꿀 수도 있으므로 바뀔 때마다 표시를 맞춤
  document.addEventListener('fullscreenchange', fullscreen.refresh);
  await modal.open();
  document.removeEventListener('fullscreenchange', fullscreen.refresh);
}
=======
// 설정 창: BGM / 효과음 볼륨, 전체화면, UI 크기 (타이틀 화면과 ESC 메뉴에서 함께 사용)
import { Modal, createElement } from './modal.js';

const UI_SIZES = [
  { value: 'small', label: '작게' },
  { value: 'normal', label: '보통' },
  { value: 'large', label: '크게' },
];

function addRow(panel, label, ...controls) {
  const row = createElement('div', 'setting');
  row.append(createElement('span', '', label), ...controls);
  panel.append(row);
}

function createSlider(settings, key, label) {
  const slider = createElement('input', 'slider');
  const value = createElement('span', 'setting-value');
  Object.assign(slider, { type: 'range', min: 0, max: 100, step: 5, value: settings.get(key) });
  slider.setAttribute('aria-label', label);

  const refresh = () => {
    slider.style.setProperty('--value', `${slider.value}%`);
    value.textContent = slider.value;
  };
  slider.addEventListener('input', () => {
    settings.set(key, Number(slider.value));
    refresh();
  });
  refresh();
  return [slider, value];
}

// 여러 개 중 하나를 고르는 버튼 묶음. refresh()를 부르면 지금 값에 맞게 표시를 고침
function createSegment(options, getValue, onSelect) {
  const segment = createElement('div', 'segment');
  const buttons = options.map(({ value, label }) => {
    const button = createElement('button', 'button', label);
    button.type = 'button';
    button.addEventListener('click', () => {
      onSelect(value);
      refresh();
    });
    return button;
  });
  const refresh = () => {
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(options[index].value === getValue())));
  };

  segment.append(...buttons);
  refresh();
  return { segment, refresh };
}

async function setFullscreen(on) {
  try {
    if (!on) {
      if (document.fullscreenElement) await document.exitFullscreen();
      return;
    }
    await document.documentElement.requestFullscreen();
    // 전체화면에서도 ESC로 메뉴를 열 수 있게 함 (지원하는 브라우저만. ESC를 길게 누르면 전체화면이 풀림)
    await navigator.keyboard?.lock?.(['Escape']);
  } catch (error) {
    console.warn('전체화면을 바꾸지 못했습니다.', error);
  }
}

export async function openSettings(container, settings) {
  const modal = new Modal(container, '설정');

  const control = createSegment(
    [{ value: 'mobile', label: '모바일' }, { value: 'pc', label: '컴퓨터' }],
    () => settings.get('control'),
    (value) => settings.set('control', value)
  );
  addRow(modal.panel, '조작', control.segment);

  addRow(modal.panel, 'BGM 볼륨', ...createSlider(settings, 'bgm', 'BGM 볼륨'));
  addRow(modal.panel, '효과음 볼륨', ...createSlider(settings, 'sfx', '효과음 볼륨'));

  const fullscreen = createSegment(
    [{ value: false, label: '창 모드' }, { value: true, label: '전체화면' }],
    () => document.fullscreenElement !== null,
    setFullscreen
  );
  // 아이폰처럼 전체화면을 지원하지 않는 브라우저에서는 보여 주지 않음
  if (document.fullscreenEnabled) addRow(modal.panel, '화면', fullscreen.segment);

  const uiSize = createSegment(UI_SIZES, () => settings.get('uiSize'), (value) => settings.set('uiSize', value));
  addRow(modal.panel, 'UI 크기', uiSize.segment);

  const graphics = createSegment(
    [{ value: 'high', label: '고급 (3D)' }, { value: 'basic', label: '기본 (2D)' }],
    () => settings.get('graphics'),
    (value) => settings.set('graphics', value)
  );
  addRow(modal.panel, '그래픽', graphics.segment);

  modal.addButtons([{ label: '닫기', onSelect: () => modal.close() }]);

  // 전체화면은 브라우저가 직접 바꿀 수도 있으므로 바뀔 때마다 표시를 맞춤
  document.addEventListener('fullscreenchange', fullscreen.refresh);
  await modal.open();
  document.removeEventListener('fullscreenchange', fullscreen.refresh);
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
