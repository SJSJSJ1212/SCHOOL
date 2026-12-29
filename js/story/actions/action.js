// 컷신 Action의 공통 규칙. 새 Action은 이 클래스를 상속해서 만든다.
//  start()          시작될 때 한 번 호출
//  update(dt)       매 프레임 호출 (dt: 지난 시간, 초)
//  isFinished()     true가 되면 다음 Action으로 넘어감
//  skip()           컷신을 건너뛸 때 호출. 최종 결과를 즉시 적용하고 끝냄
//  stop()           컷신을 중단할 때 호출. 정리만 하고 결과는 적용하지 않음
// 바로 끝나는 Action은 start()에서 this.finished = true 로 만들면 됨
export class Action {
  // params: 컷신 데이터의 설정값(type 제외), context: 게임 시스템 모음
  constructor(params, context) {
    this.params = params;
    this.context = context;
    this.finished = false;
  }

  start() {}

  update(deltaTime) {}

  isFinished() {
    return this.finished;
  }

  skip() {
    this.finished = true;
  }

  stop() {}
}