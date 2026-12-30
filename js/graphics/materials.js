// PBR 재질 모음: 빛이 재질(나무, 금속, 유리, 천...)에 맞게 반사됨. 한 번 만든 재질은 모든 맵이 함께 씀
import { AdditiveBlending, CanvasTexture, DoubleSide, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, Vector2 } from '../vendor/three.bundle.js';
import { pbrTextures } from './textures.js';

const standard = (options) => new MeshStandardMaterial(options);
const varnished = (options) => new MeshPhysicalMaterial({ clearcoat: 0.5, clearcoatRoughness: 0.25, ...options }); // 광택 코팅

function canvasTexture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const skyTexture = () => canvasTexture(256, 256, (ctx, w, h) => {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#6fc3f2');
  sky.addColorStop(0.7, '#cdeefb');
  sky.addColorStop(1, '#e6f8ea');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (const [x, y, r] of [[60, 90, 22], [85, 80, 28], [115, 92, 20], [180, 140, 18], [200, 133, 22], [222, 142, 15]]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
});

const chalkboardTexture = () => canvasTexture(1024, 256, (ctx, w, h) => {
  ctx.fillStyle = '#2f7a5a';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { // 지우개 자국
    ctx.fillStyle = `rgba(210, 240, 225, ${0.012 + (i % 5) * 0.006})`;
    ctx.fillRect((i * 193) % w, (i * 71) % h, 160, 26);
  }
  ctx.fillStyle = 'rgba(250, 252, 245, 0.92)';
  ctx.font = "700 74px 'Malgun Gothic', 'Noto Sans KR', sans-serif";
  ctx.textAlign = 'center';
  ctx.fillText('School Life', w / 2, 128);
  ctx.fillStyle = 'rgba(255, 226, 130, 0.9)';
  ctx.fillRect(w / 2 - 210, 156, 420, 6);
  ctx.strokeStyle = 'rgba(255, 170, 185, 0.9)';
  ctx.lineWidth = 6;
  for (const x of [170, 854]) { // 꽃 낙서
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * 24, 118 + Math.sin(a) * 24, 17, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
});

const arrowTexture = () => canvasTexture(128, 128, (ctx) => {
  ctx.fillStyle = '#ffffff';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(30, 40);
  ctx.lineTo(98, 40);
  ctx.lineTo(64, 92);
  ctx.closePath();
  ctx.fill();
});

const lightTexture = () => canvasTexture(64, 128, (ctx, w, h) => {
  ctx.filter = 'blur(5px)';
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(10, 12, 19, h - 24);
  ctx.fillRect(35, 12, 19, h - 24);
});

const stripes = () => {
  const texture = canvasTexture(128, 8, (ctx) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 128, 8);
    ctx.fillStyle = '#e2463f';
    ctx.fillRect(0, 0, 64, 8);
  });
  texture.wrapS = RepeatWrapping;
  return texture;
};

const BUMP = new Vector2(0.8, 0.8);
const RECIPES = {
  // 바닥
  woodFloor: () => varnished({ ...pbrTextures('woodFloor'), normalScale: BUMP, clearcoat: 0.25 }),
  gymFloor: () => varnished({ ...pbrTextures('gymFloor'), normalScale: BUMP, clearcoat: 0.7, clearcoatRoughness: 0.12 }),
  stageFloor: () => varnished({ ...pbrTextures('stageFloor'), normalScale: BUMP }),
  kitchenTile: () => varnished({ ...pbrTextures('kitchenTile'), normalScale: BUMP, clearcoat: 0.6, clearcoatRoughness: 0.1 }),
  hallFloor: () => varnished({ ...pbrTextures('hallFloor'), normalScale: BUMP, clearcoat: 0.7, clearcoatRoughness: 0.1 }),
  soil: () => standard({ ...pbrTextures('soil') }),
  paving: () => standard({ ...pbrTextures('paving') }),
  // 벽
  plaster: () => standard({ ...pbrTextures('plaster') }),
  wallTile: () => varnished({ ...pbrTextures('wallTile') }),
  brick: () => standard({ ...pbrTextures('brick') }),
  concrete: () => standard({ ...pbrTextures('concrete') }),
  // 물건 (white 계열은 인스턴스마다 다른 색을 입힘)
  wood: () => varnished({ ...pbrTextures('wood'), clearcoat: 0.35 }),
  steel: () => standard({ ...pbrTextures('brushed'), metalness: 0.85 }),
  metal: () => standard({ color: '#c3ccd4', metalness: 0.9, roughness: 0.28 }),
  paint: () => varnished({ color: '#ffffff', roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
  matte: () => standard({ color: '#ffffff', roughness: 0.85 }),
  fabric: () => standard({ ...pbrTextures('fabric'), side: DoubleSide }),
  awning: () => standard({ map: stripes(), normalMap: pbrTextures('fabric').normalMap, roughness: 0.85, side: DoubleSide }),
  leaf: () => standard({ color: '#ffffff', roughness: 0.7 }),
  grass: () => standard({ color: '#ffffff', roughness: 0.8 }),
  glass: () => new MeshPhysicalMaterial({ map: skyTexture(), emissiveMap: skyTexture(), emissive: '#ffffff', emissiveIntensity: 0.3, color: '#b9c4cc', roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03 }),
  water: () => new MeshPhysicalMaterial({ color: '#3a9fd6', normalMap: pbrTextures('water').normalMap, normalScale: new Vector2(0.9, 0.9), roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08 }),
  chalkboard: () => standard({ map: chalkboardTexture(), roughness: 0.9 }),
  lamp: () => standard({ color: '#fff4cf', emissive: '#ffe9a8', emissiveIntensity: 0.9, roughness: 0.3 }),
  sky: () => new MeshBasicMaterial({ color: '#c8ecfb' }),
  arrow: () => new MeshBasicMaterial({ map: arrowTexture(), transparent: true, depthWrite: false }),
  sunlight: () => new MeshBasicMaterial({ map: lightTexture(), color: '#fff0c4', transparent: true, opacity: 0.16, depthWrite: false, blending: AdditiveBlending }),
};

const cache = new Map();

export function material(name) {
  if (!cache.has(name)) cache.set(name, RECIPES[name]());
  return cache.get(name);
}
