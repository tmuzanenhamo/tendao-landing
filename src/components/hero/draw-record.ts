// The pupil's record, as dots: they circle the pupil in the hero, settle as
// the floor the line-up stands on, then become the gold line down the school
// day. One set of dots throughout, moved by the scroll.
//
// The canvas lies in the page rather than being fixed to the screen, so dots
// that have settled scroll with what they settled on, with nothing to draw.

const GREEN = '#1E5641';
const GOLD = '#C8A456';
const INK = '#16241E';
const WHITE = '#FFFFFF';
const CARDS = ['Register', 'Marks', 'Fees', 'Homework', 'Report card'];

const TURN_MS = 46_000;
const THREAD_EVERY_MS = 2600;
const THREAD_MS = 1500;
const GATHER_MS = 1700;
/** How far down the school day's line the dots reach. */
const LINE_REACH = 420;
/** The photo's size, and where the pupil's shoulders are in it. */
const PHOTO = { width: 2400, height: 1340, x: 1330, y: 640, half: 330 };
/** `object-[78%_center]` on the photo in Hero.tsx. */
const PHOTO_AT = 0.78;

type Dot = {
  angle: number;
  spread: number;
  lift: number;
  along: number;
  jitter: number;
  late: number;
  size: number;
  gold: boolean;
  bend: number;
};

type Ring = { x: number; y: number; rx: number; ry: number; hide: number };
type Layout = {
  width: number;
  height: number;
  ring: Ring;
  floor: { left: number; right: number; y: number };
  line: { x: number; top: number; spread: number };
  /** Whether the ring lies over the photo, where green cannot be seen. */
  overPhoto: boolean;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => t * t * (3 - 2 * t);
const between = (value: number, from: number, to: number) =>
  clamp((value - from) / (to - from));

function makeDots(count: number): Dot[] {
  return Array.from({ length: count }, (_, index) => ({
    angle: (index / count) * Math.PI * 2 + Math.random() * 0.2,
    spread: 1 + (Math.random() - 0.5) * 0.24,
    lift: (Math.random() - 0.5) * 26,
    along: Math.random(),
    jitter: Math.random() ** 2,
    late: Math.random(),
    size: 1 + Math.random() * 1.5,
    gold: Math.random() < 0.38,
    bend: (Math.random() - 0.5) * 160,
  }));
}

function find(name: string): DOMRect | null {
  const element = document.querySelector(`[data-dots="${name}"]`);
  const box = element?.getBoundingClientRect();
  return box && box.width > 0 ? box : null;
}

/** Where everything is, measured from the canvas's own corner. */
function measure(canvas: HTMLCanvasElement): Layout | null {
  const parent = canvas.offsetParent?.getBoundingClientRect();
  const photo = find('photo');
  const figure = find('figure');
  const words = find('words');
  const floor = find('floor');
  const day = find('day');
  if (!parent || !floor || !day || !(photo ?? figure)) return null;

  const width = parent.width;
  let ring: Ring;
  if (photo) {
    const scale = Math.max(
      photo.width / PHOTO.width,
      photo.height / PHOTO.height
    );
    const x =
      photo.left -
      parent.left +
      (photo.width - PHOTO.width * scale) * PHOTO_AT +
      PHOTO.x * scale;
    const y =
      photo.top -
      parent.top +
      (photo.height - PHOTO.height * scale) / 2 +
      PHOTO.y * scale;
    // The ring keeps clear of the headline on one side and the edge of the
    // screen on the other.
    const wordsEnd = words ? words.right - parent.left : 0;
    const rx = Math.max(
      180,
      Math.min(x - wordsEnd - 70, width - x - 60, PHOTO.half * scale * 2)
    );
    ring = { x, y, rx, ry: rx * 0.3, hide: PHOTO.half * scale };
  } else {
    const box = figure!;
    const rx = Math.min(box.width / 2 - 48, 190);
    ring = {
      x: box.left - parent.left + box.width / 2,
      y: box.top - parent.top + box.height * 0.5,
      rx,
      ry: rx * 0.34,
      hide: 58,
    };
  }
  return {
    width,
    height: Math.min(day.top + LINE_REACH + 20, day.bottom) - parent.top,
    ring,
    floor: {
      left: floor.left - parent.left,
      right: floor.right - parent.left,
      y: floor.bottom - parent.top,
    },
    line: {
      x: day.left - parent.left + 1,
      top: day.top - parent.top,
      spread: width < 640 ? 7 : 18,
    },
    overPhoto: photo !== null,
  };
}

export function drawRecord(canvas: HTMLCanvasElement): () => void {
  const context = canvas.getContext('2d');
  if (!context) return () => {};

  const phone = window.matchMedia('(max-width: 1023px)').matches;
  const { deviceMemory } = navigator as Navigator & { deviceMemory?: number };
  const slow =
    (deviceMemory !== undefined && deviceMemory <= 1) ||
    navigator.hardwareConcurrency <= 2;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const font = getComputedStyle(document.body).getPropertyValue('font-family');

  let dots = makeDots(phone ? 170 : 420);
  let layout: Layout | null = null;
  let ratio = 1;
  let frame = 0;
  let visible = true;
  let started = 0;
  let last = 0;
  let slowFrames = 0;
  let still = slow || reduced.matches;
  // The scroll eases towards where the page really is, so a flick of the
  // wheel is a movement and not a jump.
  let eased = window.scrollY;
  let thread = { from: 0, to: 2, at: 0 };

  function fit() {
    layout = measure(canvas);
    if (!layout) return;
    ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.style.width = `${layout.width}px`;
    canvas.style.height = `${layout.height}px`;
    canvas.width = Math.round(layout.width * ratio);
    canvas.height = Math.round(layout.height * ratio);
  }

  function onRing(ring: Ring, angle: number, spread = 1, lift = 0) {
    const depth = Math.sin(angle);
    const x = Math.cos(angle) * ring.rx * spread;
    return {
      x: ring.x + x,
      y: ring.y + depth * ring.ry * spread + lift,
      depth,
      // Passing behind the pupil.
      hidden: depth < 0.15 && Math.abs(x) < ring.hide,
    };
  }

  function draw(now: number, view: Layout) {
    const pen = context!;
    const { ring, floor, line } = view;
    const screen = window.innerHeight;
    const top = Math.max(0, window.scrollY - 60);
    const bottom = window.scrollY + screen + 60;

    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, top - 200, view.width, bottom - top + 400);

    const gather = still ? 1 : ease(clamp((now - started) / GATHER_MS));
    const turn = still ? 0 : (now / TURN_MS) * Math.PI * 2;
    const settle = still
      ? 0
      : between(eased, ring.y - screen * 0.42, floor.y - screen * 0.72);
    const pour = still
      ? 0
      : between(eased, floor.y - screen * 0.45, line.top - screen * 0.45);

    // Grouped by colour and strength, so a frame is a handful of fills.
    const groups = new Map<string, Path2D>();
    for (const dot of dots) {
      const at = onRing(ring, dot.angle + turn, dot.spread, dot.lift);
      const scatter = (1 - gather) * 260;
      let x = at.x + Math.cos(dot.angle * 3) * scatter;
      let y = at.y + Math.sin(dot.angle * 5) * scatter;
      let strength = at.hidden ? 0 : 0.6 + (at.depth + 1) * 0.2;
      strength *= gather;
      let gold = dot.gold;

      const first = ease(clamp(settle * 1.5 - dot.late * 0.5));
      if (first > 0) {
        const floorX = floor.left + dot.along * (floor.right - floor.left);
        const floorY = floor.y + (dot.jitter - 0.35) * 14;
        const swing = Math.sin(first * Math.PI);
        x += (floorX - x) * first + swing * dot.bend;
        y += (floorY - y) * first;
        strength += (0.8 - dot.jitter * 0.4 - strength) * first;
        strength *= 1 - swing * 0.45;
      }
      const second = ease(clamp(pour * 1.5 - dot.late * 0.5));
      if (second > 0) {
        const lineX =
          line.x + (dot.jitter * line.spread + 0.5) * (dot.bend < 0 ? -1 : 1);
        const lineY = line.top + dot.along * LINE_REACH;
        const swing = Math.sin(second * Math.PI);
        x += (lineX - x) * second + swing * dot.bend;
        y += (lineY - y) * second;
        strength *= 1 - swing * 0.35;
        // Green cannot be seen on the school day's green.
        gold ||= second > 0.45;
      }
      if (strength < 0.06 || y < top - 20 || y > bottom) continue;

      const colour = gold
        ? GOLD
        : view.overPhoto && first < 0.35
          ? WHITE
          : GREEN;
      const key = `${colour}|${Math.ceil(strength * 5) / 5}`;
      let path = groups.get(key);
      if (!path) groups.set(key, (path = new Path2D()));
      const size =
        dot.size *
        (view.overPhoto && first < 0.35 ? 1.35 : 1) *
        (0.85 + (first > 0 ? 0.15 : at.depth * 0.25));
      path.moveTo(x + size, y);
      path.arc(x, y, size, 0, Math.PI * 2);
    }
    for (const [key, path] of groups) {
      const [colour, strength] = key.split('|');
      pen.fillStyle = colour;
      pen.globalAlpha = Number(strength);
      pen.fill(path);
    }

    const cards = gather * (1 - between(settle, 0, 0.35));
    if (cards > 0.02) drawCards(pen, ring, turn, cards, now);
    pen.globalAlpha = 1;
  }

  function drawCards(
    pen: CanvasRenderingContext2D,
    ring: Ring,
    turn: number,
    strength: number,
    now: number
  ) {
    const places = CARDS.map((label, index) => ({
      label,
      ...onRing(ring, (index / CARDS.length) * Math.PI * 2 + turn * 1.6 + 0.5),
    }));

    // Enter something once and it reaches everything: now and then a gold
    // thread runs from one card to another.
    const run = (now - thread.at) / THREAD_MS;
    if (!still && run > THREAD_EVERY_MS / THREAD_MS) {
      const from = Math.floor(Math.random() * CARDS.length);
      const step = 1 + Math.floor(Math.random() * (CARDS.length - 1));
      thread = { from, to: (from + step) % CARDS.length, at: now };
    } else if (run < 1) {
      const from = places[thread.from];
      const to = places[thread.to];
      const midX = (from.x + to.x) / 2;
      const midY = Math.min(from.y, to.y) - ring.rx * 0.35;
      pen.beginPath();
      const head = ease(clamp(run * 1.6));
      const tail = ease(clamp(run * 1.6 - 0.6));
      for (let step = 0; step <= 24; step++) {
        const t = tail + ((head - tail) * step) / 24;
        const a = (1 - t) ** 2;
        const b = 2 * (1 - t) * t;
        const x = a * from.x + b * midX + t * t * to.x;
        const y = a * from.y + b * midY + t * t * to.y;
        if (step === 0) pen.moveTo(x, y);
        else pen.lineTo(x, y);
      }
      pen.strokeStyle = GOLD;
      pen.lineWidth = 2.5;
      pen.lineCap = 'round';
      pen.globalAlpha = strength;
      pen.stroke();
    }

    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    for (const place of places.sort((one, two) => one.depth - two.depth)) {
      if (place.hidden) continue;
      const size = 13 + place.depth * 1.5;
      pen.font = `600 ${size}px ${font}`;
      const width = pen.measureText(place.label).width + 22;
      const height = size + 14;
      pen.globalAlpha = strength * (0.92 + place.depth * 0.08);
      pen.beginPath();
      pen.roundRect(
        place.x - width / 2,
        place.y - height / 2,
        width,
        height,
        height / 2
      );
      pen.fillStyle = WHITE;
      pen.fill();
      pen.strokeStyle = GOLD;
      pen.lineWidth = 1;
      pen.stroke();
      pen.fillStyle = INK;
      pen.fillText(place.label, place.x, place.y + 0.5);
    }
  }

  function tick(now: number) {
    frame = 0;
    if (!layout) return;
    if (!started) started = now;
    // A device that cannot keep up gets fewer dots, then a still picture.
    if (last && now - last < 200) {
      slowFrames =
        now - last > 34 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 45) {
        slowFrames = 0;
        if (dots.length > 100) dots = dots.slice(0, dots.length >> 1);
        else still = true;
      }
    }
    last = now;
    eased += (window.scrollY - eased) * 0.16;
    draw(now, layout);
    if (!still) next();
  }
  function next() {
    if (!frame && visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }
  function wake() {
    last = 0;
    next();
  }

  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  const resized = new ResizeObserver(() => {
    fit();
    wake();
  });
  const onReduced = () => {
    still = slow || reduced.matches;
    wake();
  };

  fit();
  seen.observe(canvas);
  if (canvas.offsetParent) resized.observe(canvas.offsetParent);
  document.addEventListener('visibilitychange', wake);
  reduced.addEventListener('change', onReduced);
  next();

  return () => {
    cancelAnimationFrame(frame);
    seen.disconnect();
    resized.disconnect();
    document.removeEventListener('visibilitychange', wake);
    reduced.removeEventListener('change', onReduced);
  };
}
