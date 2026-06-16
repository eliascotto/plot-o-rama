export default class Dot {
  static DEFAULT_SIZE = 1; // 1px diameter, or larger for a bolder look
  static DEFAULT_INTENSITY = 1;
  static DEFAULT_COLOR = "black";

  constructor(ctx, x, y, options) {
    this.ctx = ctx;
    this.x = x;
    this.y = y;
    this.intensity = options.intensity ?? Dot.DEFAULT_INTENSITY;
    this.color = options.color ?? Dot.DEFAULT_COLOR;
    this.size = options.size ?? Dot.DEFAULT_SIZE;
  }

  draw() {
    const prev_alpha = this.ctx.globalAlpha;
    const prev_color = this.ctx.fillStyle;

    this.ctx.globalAlpha = this.intensity;
    this.ctx.fillStyle = this.color;
    this.ctx.fillRect(this.x, this.y, this.size, this.size);

    this.ctx.globalAlpha = prev_alpha;
    this.ctx.fillStyle = prev_color;
  }
}
