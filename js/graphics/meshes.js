// 3D 모양(메시)과 GPU 인스턴싱
// 모서리를 둥글린 상자, 회전체 등 곡면이 많은 고해상도 메시를 만들고,
// 같은 모양은 InstancedMesh 하나로 묶어 수천 개도 그리기 명령 한 번에 그림
import {
  BufferAttribute, BufferGeometry, Color, CylinderGeometry, Euler, IcosahedronGeometry, InstancedMesh, LatheGeometry, Matrix4,
  PlaneGeometry, Quaternion, RoundedBoxGeometry, SphereGeometry, TorusGeometry, Vector2, Vector3, mergeGeometries,
} from '../vendor/three.bundle.js';
import { material } from './materials.js';

const TEXTURE_SIZE = 128; // 텍스처 한 장이 덮는 길이(3D 단위)

// 텍스처가 물건 크기와 상관없이 같은 크기로 보이도록, 면이 향한 방향에서 본 실제 위치로 UV를 다시 정함
export function worldUv(geometry, size = TEXTURE_SIZE) {
  const { position, normal, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const [nx, ny, nz] = [Math.abs(normal.getX(i)), Math.abs(normal.getY(i)), Math.abs(normal.getZ(i))];
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)];
    if (ny >= nx && ny >= nz) uv.setXY(i, x / size, -z / size);
    else if (nx >= nz) uv.setXY(i, z / size, y / size);
    else uv.setXY(i, x / size, y / size);
  }
  return geometry;
}

const cache = new Map();
const cached = (key, make) => {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
};

export const box = (w, h, d, radius = 1.5) =>
  cached(`box ${w} ${h} ${d} ${radius}`, () => worldUv(new RoundedBoxGeometry(w, h, d, 5, Math.min(radius, w / 2.01, h / 2.01, d / 2.01))));
export const cylinder = (radius, height, bottom = radius) =>
  cached(`cylinder ${radius} ${height} ${bottom}`, () => new CylinderGeometry(radius, bottom, height, 32, 1));
export const sphere = (radius) => cached(`sphere ${radius}`, () => new SphereGeometry(radius, 32, 20));
export const torus = (radius, tube, arc = Math.PI * 2) => cached(`torus ${radius} ${tube} ${arc}`, () => new TorusGeometry(radius, tube, 16, 40, arc));
export const plane = (w, h) => cached(`plane ${w} ${h}`, () => new PlaneGeometry(w, h));

// 회전체: [반지름, 높이] 점들을 세로축으로 돌림
const lathe = (key, points) => cached(key, () => new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), 48));
export const potGeometry = () => lathe('pot', [[0, 0], [8.5, 0], [10, 1.5], [10.3, 12], [11, 12.6], [11, 13.6], [9.6, 13.6], [9.4, 12.6], [9, 2.5], [0, 2]]);
export const lidGeometry = () => lathe('lid', [[10.4, 0], [10.6, 0.8], [8, 3], [3, 4.6], [1.8, 4.8], [1.6, 6.4], [2.6, 7.6], [1.8, 8.8], [0, 9]]);
export const plateGeometry = () => lathe('plate', [[0, 0.4], [4.4, 0], [5, 0.4], [9, 2.2], [9.3, 2.8], [8.8, 2.9], [5, 1.2], [0, 1.1]]);
export const pillarGeometry = () => lathe('pillar', [[15, 0], [15, 8], [13, 11], [11.5, 14], [11, 80], [11, 150], [12.5, 155], [15, 159], [15, 166], [0, 166]]);
export const planterFlower = () => cached('flower', () => {
  const petals = [];
  for (let i = 0; i < 6; i++) {
    const petal = new SphereGeometry(1.7, 14, 10);
    petal.scale(1, 0.45, 0.7);
    petal.translate(1.9, 0, 0);
    petal.rotateY((i / 6) * Math.PI * 2);
    petals.push(petal);
  }
  return mergeGeometries(petals);
});

// 잎 덩어리: 잘게 나눈 구의 표면을 울퉁불퉁하게 밀어냄
export const bushGeometry = () => cached('bush', () => {
  const geometry = new IcosahedronGeometry(1, 6);
  const { position } = geometry.attributes;
  const p = new Vector3();
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    const bump = Math.sin(p.x * 9 + p.y * 4) * Math.sin(p.y * 10 - p.z * 3) * Math.sin(p.z * 9 + p.x * 5);
    p.multiplyScalar(1 + bump * 0.16);
    position.setXYZ(i, p.x, p.y, p.z);
  }
  geometry.computeVertexNormals();
  return geometry;
});

// 풀 한 포기: 끝이 휘어진 잎 다섯 장
export const grassGeometry = () => cached('grass', () => {
  const vertices = [];
  const normals = [];
  const index = [];
  for (let blade = 0; blade < 5; blade++) {
    const angle = (blade / 5) * Math.PI * 2 + blade;
    const [cx, cz] = [Math.cos(angle), Math.sin(angle)];
    const height = 6 + (blade % 3) * 1.8;
    const start = vertices.length / 3;
    for (let i = 0; i <= 4; i++) {
      const t = i / 4;
      const width = 0.75 * (1 - t * 0.95);
      const lean = 1 + t * t * 3.4;
      for (const side of [-1, 1]) {
        vertices.push(cx * lean - cz * width * side, height * t, cz * lean + cx * width * side);
        normals.push(0, 1, 0.25); // 땅과 비슷하게 빛을 받도록 위를 향하게 함
      }
      if (i < 4) {
        const a = start + i * 2;
        index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); // 뒷면도 앞면과 같은 밝기로 보이게 따로 만듦
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(vertices), 3));
  geometry.setAttribute('normal', new BufferAttribute(new Float32Array(normals), 3));
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array((vertices.length / 3) * 2), 2));
  geometry.setIndex(index);
  return geometry;
});

export const pennantGeometry = () => cached('pennant', () => {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array([-5.5, 0, 0, 5.5, 0, 0, 0, -15, 0.8]), 3));
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array([0, 1, 1, 1, 0.5, 0]), 2));
  geometry.setIndex([0, 2, 1]);
  geometry.computeVertexNormals();
  return geometry;
});

// 주름진 천 (커튼): 가로로 물결치는 촘촘한 면
export const curtainGeometry = (w, h) => cached(`curtain ${w} ${h}`, () => {
  const geometry = new PlaneGeometry(w, h, Math.round(w / 1.5), 12);
  const { position } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i) / h + 0.5;
    position.setZ(i, Math.sin(x * 0.42) * (4.2 - y * 1.6) + Math.sin(x * 0.11) * 1.5);
  }
  geometry.computeVertexNormals();
  return worldUv(geometry);
});

// 부스 지붕: 앞으로 볼록하게 내려오고 끝이 물결 모양인 천
export const awningGeometry = (w, d) => cached(`awning ${w} ${d}`, () => {
  const geometry = new PlaneGeometry(w, 1, Math.round(w / 2), 24);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const t = 0.5 - position.getY(i); // 0: 뒤, 1: 앞쪽 끝
    const slope = Math.min(t / 0.8, 1);
    const drop = Math.max(0, t - 0.8) / 0.2; // 앞에 늘어진 부분
    const scallop = Math.abs(Math.sin((x / 32) * Math.PI)) * 3;
    position.setXYZ(i, x, -slope * slope * 20 - drop * (9 + scallop), slope * d);
    uv.setXY(i, x / 64 + 0.25, t);
  }
  geometry.computeVertexNormals();
  return geometry;
});

// 같은 모양과 재질을 모아 두었다가 InstancedMesh로 한꺼번에 만듦
export class InstanceBatch {
  constructor() {
    this.groups = new Map();
    this.position = new Vector3();
    this.quaternion = new Quaternion();
    this.scale = new Vector3();
    this.euler = new Euler();
  }

  // place: x, y, z(중심 위치), rx/ry/rz(회전), s 또는 sx/sy/sz(크기), color
  // shadow: 'both'(기본) / 'receive'(그림자를 받기만 함) / 'none'
  add(geometry, materialName, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sx = s, sy = s, sz = s, color = '#ffffff', shadow = 'both' } = {}) {
    const key = `${geometry.uuid} ${materialName} ${shadow}`;
    if (!this.groups.has(key)) this.groups.set(key, { geometry, materialName, shadow, matrices: [], colors: [] });
    const group = this.groups.get(key);
    group.matrices.push(new Matrix4().compose(
      this.position.set(x, y, z),
      this.quaternion.setFromEuler(this.euler.set(rx, ry, rz)),
      this.scale.set(sx, sy, sz),
    ));
    group.colors.push(new Color(color));
  }

  build(parent) {
    for (const { geometry, materialName, shadow, matrices, colors } of this.groups.values()) {
      const mesh = new InstancedMesh(geometry, material(materialName), matrices.length);
      matrices.forEach((matrix, i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, colors[i]);
      });
      mesh.castShadow = shadow === 'both';
      mesh.receiveShadow = shadow !== 'none';
      mesh.computeBoundingSphere();
      parent.add(mesh);
    }
  }
}
