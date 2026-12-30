// 2D 맵 좌표(픽셀)와 3D 공간을 잇는 규칙
// 카메라가 55도로 내려다보지만, 깊이(z)를 그만큼 늘려 두어 바닥은 2D 맵과 화면 위치가 정확히 같음
// 덕분에 이동, 충돌, 컷신 좌표는 2D 그대로 쓰고 그림만 3D로 바뀜
export const CAMERA_ANGLE = (55 * Math.PI) / 180;
export const DEPTH = 1 / Math.sin(CAMERA_ANGLE); // 맵의 세로 1px = 3D의 z 길이
export const LIFT = 1 / Math.cos(CAMERA_ANGLE); // 화면에서 1px 높아 보이는 데 필요한 3D 높이
export const TILE = 32;
export const TILE_DEPTH = TILE * DEPTH;
export const STAGE_HEIGHT = 12; // 무대(=)의 높이
