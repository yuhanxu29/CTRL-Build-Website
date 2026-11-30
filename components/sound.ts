// @ts-nocheck
/* Sound effects, synthesised with the Web Audio API, so there are no audio files to load.
   Everything is quiet, short and low-pitched on purpose: the reference is a lubed keyboard
   switch bottoming out in a heavy case, not a click.

   Each voice is a pure function of (context, destination, start time), so the same code runs
   in a live AudioContext and in an OfflineAudioContext for testing. */

type Ctx = BaseAudioContext;

var noiseCache: WeakMap<object, AudioBuffer> = new WeakMap();

function noise(c: Ctx) {
  var b = noiseCache.get(c);
  if (b) return b;
  b = c.createBuffer(1, Math.floor(c.sampleRate * 0.6), c.sampleRate);
  var d = b.getChannelData(0);
  for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  noiseCache.set(c, b);
  return b;
}

/* A short burst of filtered noise. */
function burst(c: Ctx, out: AudioNode, t: number, o: any) {
  var src = c.createBufferSource();
  src.buffer = noise(c);
  var f = c.createBiquadFilter();
  f.type = o.type || 'lowpass';
  f.frequency.setValueAtTime(o.f, t);
  if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + o.d);
  f.Q.value = o.q || 0.7;
  var g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(o.g, t + (o.a || 0.002));
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.d);
  src.connect(f);
  var last: AudioNode = f;
  if (o.hp) {
    var h = c.createBiquadFilter();
    h.type = 'highpass';
    h.frequency.value = o.hp;
    f.connect(h);
    last = h;
  }
  last.connect(g);
  g.connect(out);
  src.start(t, Math.random() * 0.3);
  src.stop(t + o.d + 0.02);
}

/* A sine that drops in pitch as it dies away: the "body" of a knock. */
function knock(c: Ctx, out: AudioNode, t: number, o: any) {
  var osc = c.createOscillator();
  osc.type = o.wave || 'sine';
  osc.frequency.setValueAtTime(o.f, t);
  osc.frequency.exponentialRampToValueAtTime(o.f2, t + o.d * 0.7);
  var g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(o.g, t + (o.a || 0.003));
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.d);
  osc.connect(g);
  g.connect(out);
  osc.start(t);
  osc.stop(t + o.d + 0.02);
}

/* A struck resonance: a few milliseconds of noise ring a narrow filter, the way a keyboard case
   or a keycap rings when it is hit. `tau` is how long it rings, in seconds. */
function ping(c: Ctx, out: AudioNode, t: number, o: any) {
  var src = c.createBufferSource();
  src.buffer = noise(c);
  var hit = c.createGain();
  hit.gain.setValueAtTime(0.0001, t);
  hit.gain.linearRampToValueAtTime(1, t + 0.0006);
  hit.gain.exponentialRampToValueAtTime(0.0001, t + (o.hit || 0.004));
  var f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = o.f;
  f.Q.value = Math.max(0.7, Math.PI * o.f * o.tau);
  var g = c.createGain();
  g.gain.value = o.g;
  src.connect(hit);
  hit.connect(f);
  f.connect(g);
  g.connect(out);
  src.start(t, Math.random() * 0.3);
  src.stop(t + 0.03);
}

function jitter(n: number) {
  return 1 + (Math.random() * 2 - 1) * n;
}

/* The reference for these is a lubed linear switch in a heavy, foam-filled case: the press is a
   deep, rounded "thock" (most of it under 500 Hz, with only a soft click on top), the release is
   lighter and higher, and loose keycaps are a brighter plastic tick. */
export var voices = {
  /* Key bottoming out. `vol` 0..1, `pitch` below 1 is a bigger key. */
  keyDown: function (c: Ctx, out: AudioNode, t: number, vol?: number, pitch?: number) {
    var v = (vol === undefined ? 1 : vol) * 2.7,
      p = (pitch || 1) * jitter(0.06);
    ping(c, out, t, { f: 172 * p, tau: 0.03, g: 11 * v });
    ping(c, out, t, { f: 398 * p, tau: 0.02, g: 6 * v });
    ping(c, out, t, { f: 760 * p, tau: 0.011, g: 2.2 * v });
    ping(c, out, t, { f: 2300 * p * jitter(0.1), tau: 0.003, g: 0.5 * v, hit: 0.002 });
    knock(c, out, t, { f: 150 * p, f2: 92 * p, d: 0.06, g: 0.07 * v });
  },
  /* Key coming back up and topping out: thinner, higher and quieter than the press. */
  keyUp: function (c: Ctx, out: AudioNode, t: number, vol?: number, pitch?: number) {
    var v = (vol === undefined ? 1 : vol) * 3,
      p = (pitch || 1) * jitter(0.06);
    ping(c, out, t, { f: 510 * p, tau: 0.012, g: 2.2 * v });
    ping(c, out, t, { f: 1180 * p, tau: 0.007, g: 1.2 * v });
    ping(c, out, t, { f: 2900 * p, tau: 0.0025, g: 0.3 * v, hit: 0.002 });
  },
  /* The smallest sound on the site: a soft tick for a row toggling. */
  tick: function (c: Ctx, out: AudioNode, t: number, vol?: number) {
    var v = (vol === undefined ? 1 : vol) * 3.6,
      p = jitter(0.06);
    ping(c, out, t, { f: 1350 * p, tau: 0.006, g: 1.3 * v, hit: 0.002 });
    ping(c, out, t, { f: 620 * p, tau: 0.01, g: 1 * v });
  },
  /* Two keycaps touching: hollow plastic on plastic. `s` 0..1 is how hard. */
  clack: function (c: Ctx, out: AudioNode, t: number, s?: number) {
    var k = Math.max(0, Math.min(1, s === undefined ? 0.5 : s)),
      p = jitter(0.18),
      a = 0.9 + 2.8 * k;
    ping(c, out, t, { f: 1180 * p, tau: 0.009, g: 2.4 * a });
    ping(c, out, t, { f: 2350 * p, tau: 0.005, g: 1.2 * a, hit: 0.002 });
    ping(c, out, t, { f: 3900 * p, tau: 0.002, g: 0.4 * a, hit: 0.0015 });
    ping(c, out, t, { f: 540 * p, tau: 0.012, g: 1.4 * a });
  },
  /* A keycap landing on the desk or bumping a wall: the same cap, with the desk's lower knock under it. */
  thud: function (c: Ctx, out: AudioNode, t: number, s?: number) {
    var k = Math.max(0, Math.min(1, s === undefined ? 0.5 : s)),
      p = jitter(0.14),
      a = 0.75 + 2.25 * k;
    ping(c, out, t, { f: 235 * p, tau: 0.028, g: 7 * a });
    ping(c, out, t, { f: 640 * p, tau: 0.013, g: 2.6 * a });
    ping(c, out, t, { f: 1700 * p, tau: 0.004, g: 0.7 * a, hit: 0.002 });
    knock(c, out, t, { f: 128 * p, f2: 80 * p, d: 0.07, g: 0.06 * a });
  },
  /* A card moving through the air. */
  whoosh: function (c: Ctx, out: AudioNode, t: number) {
    var src = c.createBufferSource();
    src.buffer = noise(c);
    var f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 0.9;
    f.frequency.setValueAtTime(320, t);
    f.frequency.exponentialRampToValueAtTime(1300, t + 0.26);
    f.frequency.exponentialRampToValueAtTime(520, t + 0.5);
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.2, t + 0.24);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    src.connect(f);
    f.connect(g);
    g.connect(out);
    src.start(t);
    src.stop(t + 0.55);
  },
  /* A card landing on the desk. */
  thunk: function (c: Ctx, out: AudioNode, t: number) {
    knock(c, out, t, { f: 160, f2: 72, d: 0.17, g: 0.26 });
    burst(c, out, t, { type: 'bandpass', f: 330, q: 1.2, d: 0.08, g: 0.9 });
    burst(c, out, t, { type: 'lowpass', f: 1100, hp: 300, d: 0.022, g: 0.16, a: 0.001 });
  },
  /* A card being dealt. */
  flick: function (c: Ctx, out: AudioNode, t: number) {
    var p = jitter(0.12);
    burst(c, out, t, { type: 'bandpass', f: 1500 * p, q: 0.9, d: 0.05, g: 0.22, a: 0.004 });
    burst(c, out, t + 0.03, { type: 'bandpass', f: 520 * p, q: 1.2, d: 0.04, g: 0.3 });
  },
};

var KEY = 'cb-sound';

export class Sfx {
  ctx: any = null;
  out: any = null;
  on = true;
  last: Record<string, number> = {};

  constructor() {
    try {
      this.on = window.localStorage.getItem(KEY) !== '0';
    } catch (e) {}
  }

  setOn(on: boolean) {
    this.on = on;
    try {
      window.localStorage.setItem(KEY, on ? '1' : '0');
    } catch (e) {}
    if (on) this.unlock();
  }

  /* Browsers only start audio inside a click or key press, so this is called from those. */
  unlock() {
    if (!this.on) return;
    try {
      if (!this.ctx) {
        var AC = window.AudioContext || (window as any).webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        var lim = this.ctx.createDynamicsCompressor();
        lim.threshold.value = -16;
        lim.knee.value = 10;
        lim.ratio.value = 6;
        lim.attack.value = 0.002;
        lim.release.value = 0.12;
        var g = this.ctx.createGain();
        g.gain.value = 0.5;
        g.connect(lim);
        lim.connect(this.ctx.destination);
        this.out = g;
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) {}
  }

  /* Plays a voice, unless sound is off, audio has not been unlocked yet, the tab is hidden,
     or the same voice played less than `gap` ms ago. */
  play(name: string, a?: number, b?: number, gap?: number) {
    if (!this.on || !this.ctx || !this.out || this.ctx.state !== 'running') return;
    if (typeof document !== 'undefined' && document.hidden) return;
    var now = performance.now(),
      min = gap === undefined ? 24 : gap;
    if (this.last[name] && now - this.last[name] < min) return;
    this.last[name] = now;
    try {
      voices[name](this.ctx, this.out, this.ctx.currentTime + 0.001, a, b);
    } catch (e) {}
  }

  close() {
    try {
      if (this.ctx) this.ctx.close();
    } catch (e) {}
    this.ctx = null;
    this.out = null;
  }
}
