import Dot from "./dot";

export default class Line {
  constructor(ctx, start, end, options) {
    this.ctx = ctx;
    this.startX = start.x;
    this.startY = start.y;
    this.endX = end.x;
    this.endY = end.y;
    this.color = options.color ?? "black";
    this.thickness = options.thickness ?? 1;
  }

  draw() {
    for (const { x, y, intensity } of this.#wu()) {
      new Dot(
        this.ctx, x, y, { intensity, color: this.color, size: this.thickness }
      ).draw();
    }
  }

  // Xiaolin Wu's anti-aliased line algorithm.
  // Returns integer pixels, each with an intensity in [0, 1].
  #wu() {
    const points = [];

    const ipart = (n) => Math.floor(n);
    const fpart = (n) => n - Math.floor(n);
    const rfpart = (n) => 1 - fpart(n);
    const round = (n) => ipart(n + 0.5);
    const plot = (x, y, intensity) => points.push({ x, y, intensity });

    // Plot the two pixels straddling `minor` along the major axis at `major`,
    // splitting `scale` between them by coverage. Handles the steep swap.
    const blend = (major, minor, scale) => {
      const lo = ipart(minor);
      if (steep) {
        plot(lo, major, rfpart(minor) * scale);
        plot(lo + 1, major, fpart(minor) * scale);
      } else {
        plot(major, lo, rfpart(minor) * scale);
        plot(major, lo + 1, fpart(minor) * scale);
      }
    };

    let x1 = this.startX;
    let y1 = this.startY;
    let x2 = this.endX;
    let y2 = this.endY;

    // 1. Normalize orientation so we always step along the longer axis.
    const steep = Math.abs(y2 - y1) > Math.abs(x2 - x1);
    if (steep) {
      [x1, y1] = [y1, x1];
      [x2, y2] = [y2, x2];
    }
    if (x1 > x2) {
      [x1, x2] = [x2, x1];
      [y1, y2] = [y2, y1];
    }

    const dx = x2 - x1;
    const dy = y2 - y1;
    const gradient = dx === 0 ? 1 : dy / dx;

    // 2. Endpoints get an extra "gap" weight so the tips don't look clipped.
    const endpoint = (x, y, gap) => {
      const xend = round(x);
      const yend = y + gradient * (xend - x);
      blend(xend, yend, gap);
      return { px: xend, intery: yend + gradient };
    };

    const start = endpoint(x1, y1, rfpart(x1 + 0.5));
    const end = endpoint(x2, y2, fpart(x2 + 0.5));

    // 3. Main loop: two pixels per step, complementary intensities.
    let intery = start.intery;
    for (let x = start.px + 1; x < end.px; x++) {
      blend(x, intery, 1);
      intery += gradient;
    }

    return points;
  }
}
