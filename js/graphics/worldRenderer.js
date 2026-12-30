// 월드 3D 화면 (WebGL, three.js): 맵 모형 + 캐릭터를 게임 캔버스 뒤의 캔버스에 그림
// 이름표, 안내 문구, 미니게임은 앞쪽의 2D 캔버스(core/game.js)가 그대로 그림
import {
  Color, DirectionalLight, DoubleSide, HemisphereLight, Mesh, MeshStandardMaterial, NearestFilter, NeutralToneMapping, OrthographicCamera, PCFShadowMap, PMREMGenerator,
  PlaneGeometry, RoomEnvironment, SRGBColorSpace, Scene, Texture, Vector3, WebGLRenderer,
} from '../vendor/three.bundle.js';
import { buildMap } from './mapBuilder.js';
import { material } from './materials.js';
import { pbrTextures, textureNames } from './textures.js';
import { CAMERA_ANGLE, DEPTH, LIFT, STAGE_HEIGHT } from './space.js';

const CAMERA_DISTANCE = 900;
const SUN_OFFSET = new Vector3(-190, 420, 300); // 앞쪽 왼편 위에서 비추는 햇빛
const LOOK = new Vector3(0, -Math.sin(CAMERA_ANGLE), -Math.cos(CAMERA_ANGLE));

export class WorldRenderer {
  // frontCanvas: 2D 게임 캔버스. 이 캔버스의 바로 뒤에 3D 캔버스를 끼워 넣음
  constructor(frontCanvas, width, height, pixelRatio) {
    this.width = width;
    this.height = height;
    this.renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(width, height, false);
    this.renderer.toneMapping = NeutralToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;

    this.canvas = this.renderer.domElement;
    this.canvas.className = 'world-canvas';
    frontCanvas.before(this.canvas);

    this.scene = new Scene();
    this.scene.background = new Color('#2a2622'); // 맵 바깥
    const generator = new PMREMGenerator(this.renderer);
    this.scene.environment = generator.fromScene(new RoomEnvironment(), 0.04).texture; // 금속과 유리에 비치는 주변 빛
    this.scene.environmentIntensity = 0.42;
    generator.dispose();

    this.scene.add(new HemisphereLight('#f4f8ff', '#e6cfae', 1.05));
    this.sun = new DirectionalLight('#fff1d6', 2.3);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.6;
    this.sun.shadow.radius = 3;
    Object.assign(this.sun.shadow.camera, { left: -480, right: 480, top: 480, bottom: -480, near: 50, far: 1300 });
    this.scene.add(this.sun, this.sun.target);

    this.camera = new OrthographicCamera(-width / 2, width / 2, height / 2, -height / 2, 1, 2400);
    this.map = null;
    this.mapGroup = null;
    this.characters = new Map(); // 캐릭터(플레이어/NPC) -> 3D 판
    this.time = 0;
    this.prepareTextures([...textureNames]);
  }

  // 텍스처를 한가할 때 하나씩 미리 만들어 둠 (맵을 옮길 때 멈칫하지 않게)
  prepareTextures(names) {
    const idle = window.requestIdleCallback ?? ((run) => setTimeout(run, 100));
    if (names.length > 0) idle(() => {
      pbrTextures(names.pop());
      this.prepareTextures(names);
    });
  }

  // view: 게임 카메라(왼쪽 위 좌표), scene: SceneManager, exitActive: (출입구) => 지금 쓸 수 있는지
  render(deltaTime, view, scene, player, exitActive) {
    this.time += deltaTime;
    if (this.map !== scene.map) this.loadMap(scene);

    for (const [exit, mat] of this.mapGroup.userData.exits) mat.visible = exitActive(exit);
    this.updateCharacters([...scene.interactables.filter((object) => object.sprite), player]);
    this.updateSea();
    this.updateCamera(view);
    this.renderer.render(this.scene, this.camera);
  }

  loadMap(scene) {
    if (this.mapGroup) {
      this.scene.remove(this.mapGroup);
      this.mapGroup.traverse((node) => {
        if (node.userData.disposeGeometry) node.geometry.dispose();
        if (node.isInstancedMesh) node.dispose(); // 모양과 재질은 다른 맵에서 다시 쓰므로 인스턴스 정보만 지움
      });
    }
    this.map = scene.map;
    this.mapGroup = buildMap(scene.map, scene.interactables.filter((object) => !object.sprite), scene.exits);
    this.scene.add(this.mapGroup);
  }

  updateCamera(view) {
    const x = Math.round(view.x) + this.width / 2;
    const z = (Math.round(view.y) + this.height / 2) * DEPTH;
    this.camera.position.set(x, 0, z).addScaledVector(LOOK, -CAMERA_DISTANCE);
    this.camera.lookAt(x, 0, z);
    this.sun.target.position.set(x, 0, z);
    this.sun.position.set(x, 0, z).add(SUN_OFFSET);
  }

  updateCharacters(entities) {
    const present = new Set(entities);
    for (const [entity, board] of this.characters) {
      if (present.has(entity)) continue;
      this.scene.remove(board);
      board.geometry.dispose();
      board.material.map?.dispose();
      board.material.dispose();
      this.characters.delete(entity);
    }

    for (const entity of entities) {
      const frame = entity.sprite.nextFrame();
      if (!frame) continue; // 그림을 불러오는 중
      if (!this.characters.has(entity)) {
        const created = this.createBoard(entity.sprite, frame);
        this.characters.set(entity, created);
        this.scene.add(created);
      }

      const board = this.characters.get(entity);
      board.material.map.offset.set(frame.column / frame.columns, 1 - (frame.row + 1) / frame.rows);
      const foot = entity.y + entity.height;
      board.position.set(
        Math.round(entity.x + entity.width / 2),
        this.groundHeight(entity) + (board.userData.height / 2 - frame.footOffset * LIFT),
        foot * DEPTH - 3,
      );
    }
  }

  // 캐릭터: 걷기 시트를 텍스처로 입힌, 세워 둔 판. 투명한 곳은 그림자도 생기지 않음
  createBoard({ image, density }, frame) {
    const map = new Texture(image);
    map.colorSpace = SRGBColorSpace;
    if (density === 1) { // 픽셀아트가 흐려지지 않게. 고해상도 시트는 기본값(부드럽게 줄이기)을 씀
      map.magFilter = NearestFilter;
      map.minFilter = NearestFilter;
      map.generateMipmaps = false;
    }
    map.repeat.set(1 / frame.columns, 1 / frame.rows);
    map.needsUpdate = true;

    const height = frame.height * LIFT; // 비스듬히 봐도 원래 비율로 보이도록 늘림
    const material = new MeshStandardMaterial({ map, color: '#c3c8d0', alphaTest: 0.5, roughness: 0.85, emissiveMap: map, emissive: '#ffffff', emissiveIntensity: 0.16, envMapIntensity: 0.6, shadowSide: DoubleSide });
    const board = new Mesh(new PlaneGeometry(frame.width, height), material);
    board.castShadow = true;
    board.userData.height = height;
    return board;
  }

  groundHeight(entity) {
    const col = Math.floor((entity.x + entity.width / 2) / this.map.tileSize);
    const row = Math.floor((entity.y + entity.height - 4) / this.map.tileSize);
    return this.map.data.tiles[row]?.[col] === '=' ? STAGE_HEIGHT : 0;
  }

  updateSea() {
    const { sea } = this.mapGroup.userData;
    if (!sea) return;
    const { position, normal } = sea.geometry.attributes;
    const t = this.time;
    material('water').normalMap.offset.set(t * 0.012, t * 0.02);
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const z = position.getZ(i);
      const [a, b, c] = [x * 0.045 + t * 1.3, z * 0.09 - t * 1.1 + x * 0.012, (x + z) * 0.11 + t * 2];
      position.setY(i, Math.sin(a) * 1.6 + Math.sin(b) * 2 + Math.sin(c) * 0.6);
      const nx = -(Math.cos(a) * 0.072 + Math.cos(b) * 0.024 + Math.cos(c) * 0.066);
      const nz = -(Math.cos(b) * 0.18 + Math.cos(c) * 0.066);
      normal.setXYZ(i, nx, 1, nz);
    }
    position.needsUpdate = true;
    normal.needsUpdate = true;
  }

  setVisible(visible) {
    this.canvas.hidden = !visible;
  }
}
