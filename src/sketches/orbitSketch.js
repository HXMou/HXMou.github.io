// p5 instance-mode sketch for the hero "three lenses" board.
// It reads live values through getState() so React can change the active
// lens without recreating the canvas.

const PAPER = '#f5f4ef';
const ORBIT = '#a99ac6';
const ACTIVE = '#7252db';
const NODE = '#7354b9';
const LABEL = '#796e8c';

// Orbit geometry as fractions of the canvas, matching the original CSS layout.
const ORBITS = [
  // lens: the hero tab that highlights this orbit; tilt in degrees; speed in radians per second;
  // labelAt: the angle (degrees) on the orbit where the label sits.
  { lens: 'data', label: 'CONTEXT', w: 0.95, h: 0.6, tilt: -28, speed: 0.45, labelAt: 200 },
  { lens: 'business', label: 'EVIDENCE', w: 0.95, h: 0.6, tilt: 28, speed: -0.35, labelAt: 340 },
  { lens: 'operations', label: 'IMPACT', w: 0.52, h: 0.94, tilt: 20, speed: 0.6, labelAt: 70 },
];

export function createOrbitSketch(getState) {
  return (p) => {
    let tiltX = 0;
    let tiltY = 0;
    const emphasis = ORBITS.map(() => 0);

    const size = () => {
      const el = p.canvas?.parentElement;
      return el ? [el.clientWidth, el.clientHeight] : [400, 360];
    };

    p.setup = () => {
      const [w, h] = size();
      p.createCanvas(w, h);
      p.textFont('monospace');
      p.textAlign(p.CENTER, p.CENTER);
      if (getState().reducedMotion) p.noLoop();
    };

    p.resize = () => {
      const [w, h] = size();
      if (w && h && (w !== p.width || h !== p.height)) {
        p.resizeCanvas(w, h);
        p.redraw();
      }
    };

    const pointOn = (o, a, b, theta, squeeze) => {
      const x = a * Math.cos(theta) * squeeze;
      const y = b * Math.sin(theta);
      const r = p.radians(o.tilt);
      return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
    };

    p.draw = () => {
      const { lens, reducedMotion } = getState();
      const t = reducedMotion ? 0 : p.millis() / 1000;
      p.clear();

      // Gentle pointer parallax, eased so it never jumps.
      const inside = p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height;
      const tx = inside && !reducedMotion ? (p.mouseX / p.width - 0.5) * 14 : 0;
      const ty = inside && !reducedMotion ? (p.mouseY / p.height - 0.5) * 10 : 0;
      tiltX = p.lerp(tiltX, tx, 0.08);
      tiltY = p.lerp(tiltY, ty, 0.08);

      p.push();
      p.translate(p.width / 2 + tiltX, p.height / 2 + tiltY);

      ORBITS.forEach((o, i) => {
        const target = o.lens === lens ? 1 : 0;
        emphasis[i] = reducedMotion ? target : p.lerp(emphasis[i], target, 0.1);
        const e = emphasis[i];
        const a = (o.w * p.width) / 2;
        const b = (o.h * p.height) / 2;
        // Horizontal "breathing" gives the rotate-in-depth feel of the old CSS spin.
        const squeeze = 0.84 + 0.16 * Math.cos(t * 0.5 + i * 2.1);

        // Orbit path.
        p.noFill();
        p.stroke(p.lerpColor(p.color(ORBIT), p.color(ACTIVE), e));
        p.strokeWeight(1 + e * 1.2);
        p.beginShape();
        for (let k = 0; k <= 96; k++) {
          const [x, y] = pointOn(o, a, b, (k / 96) * p.TWO_PI, squeeze);
          p.vertex(x, y);
        }
        p.endShape();

        // Travelling node with a short fading trail.
        const theta = p.radians(o.labelAt + 40) + t * o.speed;
        p.noStroke();
        for (let k = 8; k >= 1; k--) {
          const [x, y] = pointOn(o, a, b, theta - Math.sign(o.speed) * k * 0.06, squeeze);
          p.fill(115, 84, 185, 90 * (1 - k / 9) * (0.4 + e));
          p.circle(x, y, 6 - k * 0.4);
        }
        const [nx, ny] = pointOn(o, a, b, theta, squeeze);
        p.stroke(PAPER);
        p.strokeWeight(3);
        p.fill(e > 0.5 ? ACTIVE : NODE);
        p.circle(nx, ny, 10 + e * 4);

        // Label pinned to a fixed point of the orbit.
        const [rawX, ly] = pointOn(o, a, b, p.radians(o.labelAt), squeeze);
        const fs = p.width < 420 ? 10 : 12;
        p.textSize(fs);
        p.textStyle(e > 0.5 ? p.BOLD : p.NORMAL);
        const tw = p.textWidth(o.label) + 12;
        // Keep the label fully inside the canvas on narrow screens.
        const edge = p.width / 2 - tw / 2 - 4;
        const lx = p.constrain(rawX, -edge - tiltX, edge - tiltX);
        p.noStroke();
        p.fill(PAPER);
        p.rect(lx - tw / 2, ly - fs * 0.85, tw, fs * 1.7);
        p.fill(p.lerpColor(p.color(LABEL), p.color(ACTIVE), e));
        p.text(o.label, lx, ly);
      });

      p.pop();
    };
  };
}

