// Bound GPU submissions on touch displays. Simulation and input keep their own clock.
export class RenderCadence {
  reset() {
    this.lastDraw = undefined;
    this.nextDraw = undefined;
  }

  sample(now, limited) {
    if (limited && this.nextDraw !== undefined && now + 0.5 < this.nextDraw) return null;
    const interval = 1000 / 30;
    const elapsed = this.lastDraw === undefined ? 1 / 60 : (now - this.lastDraw) / 1000;
    this.lastDraw = now;
    if (limited) {
      const deadline = this.nextDraw ?? now;
      this.nextDraw = now - deadline >= interval ? now + interval : deadline + interval;
    } else {
      this.nextDraw = undefined;
    }
    return Math.min(0.05, elapsed);
  }
}
