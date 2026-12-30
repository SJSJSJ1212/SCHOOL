// 한식산업기사 필기시험: 시험 데이터를 넣은 ExamGame (미니게임 id: hansikExam)
import { ExamGame } from './examGame.js';
import { hansikExam } from '../data/exams/hansikExam.js';

export class HansikExamGame extends ExamGame {
  constructor() {
    super(hansikExam);
  }
}