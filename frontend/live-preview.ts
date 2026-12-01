import type { Target } from './types';

type Targets = Record<string, Target>;

/** Coalesce slider edits and keep device requests ordered within an editor session. */
export class LivePreview {
  private active = false;
  private generation = 0;
  private failed = false;
  private current: Targets = {};
  private pending: Targets = {};
  private timer?: ReturnType<typeof setTimeout>;
  private inFlight?: Promise<void>;
  private send: (targets: Targets) => Promise<unknown>;
  private onError: (error: unknown) => void;

  constructor(send: (targets: Targets) => Promise<unknown>, onError: (error: unknown) => void) {
    this.send = send;
    this.onError = onError;
  }

  start(targets: Targets) {
    this.stop();
    this.active = true;
    this.failed = false;
    this.update(targets);
  }

  stop() {
    this.active = false;
    this.generation++;
    clearTimeout(this.timer);
    this.timer = undefined;
    this.current = {};
    this.pending = {};
  }

  update(targets: Targets) {
    if (!this.active) return;
    // Removing a light also removes any preview not yet sent for it.
    for (const id of Object.keys(this.pending)) if (!targets[id]) delete this.pending[id];
    for (const [id, target] of Object.entries(targets)) {
      if (JSON.stringify(target) !== JSON.stringify(this.current[id])) {
        this.pending[id] = structuredClone(target);
      }
    }
    this.current = structuredClone(targets);
    // Throttle instead of trailing debounce: long slider drags still preview live.
    if (!this.timer && Object.keys(this.pending).length) {
      this.timer = setTimeout(() => { this.timer = undefined; void this.drain(); }, 150);
    }
  }

  async flush(): Promise<boolean> {
    const generation = this.generation;
    clearTimeout(this.timer);
    this.timer = undefined;
    while (this.active && generation === this.generation && (this.inFlight || Object.keys(this.pending).length)) {
      await this.drain();
    }
    return !this.failed;
  }

  private async drain(): Promise<void> {
    if (this.inFlight) { await this.inFlight; return; }
    if (!this.active || !Object.keys(this.pending).length) return;
    const generation = this.generation;
    const targets = this.pending;
    this.pending = {};
    this.inFlight = Promise.resolve().then(() => this.send(targets)).then(() => {}, error => {
      if (generation !== this.generation) return;
      this.stop();
      this.failed = true;
      this.onError(error);
    });
    await this.inFlight;
    this.inFlight = undefined;
    if (this.active && Object.keys(this.pending).length && !this.timer) {
      this.timer = setTimeout(() => { this.timer = undefined; void this.drain(); }, 150);
    }
  }
}
