import Line from './line.js';

export default class Cartesian {
  constructor(ctx, width, height) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
    this.posX = 0;
    this.posY = 0;
  }

  draw() {
    this.#drawAxes();
  }

  move(dx, dy) {
    this.posX += dx;
    this.posY += dy;
  }

  #drawAxes() {
    const axisOptions = { thickness: 2 };

    const axisY = new Line(
      this.ctx,
      { x: this.width / 2 + this.posX, y: 0 },
      { x: this.width / 2 + this.posX, y: this.height },
      axisOptions,
    );
    const axisX = new Line(
      this.ctx,
      { x: 0, y: this.height / 2 + this.posY },
      { x: this.width, y: this.height / 2 + this.posY },
      axisOptions,
    );

    axisY.draw();
    axisX.draw();
  }
}
