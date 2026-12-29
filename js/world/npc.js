// NPC: 맵에 서 있는 캐릭터
export class NPC {
  constructor(data, tileSize) {
    this.id = data.id;
    this.name = data.name;
    this.dialogueId = data.dialogueId; // 대사는 dialogues.js에 있음
    this.color = data.color;
    this.x = data.col * tileSize;
    this.y = data.row * tileSize;
    this.width = tileSize;
    this.height = tileSize;
  }

  render(ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);

    // 이름표
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(this.name, this.x + this.width / 2, this.y + this.height + 14);
    ctx.restore();
  }
}