/* Hairline kernel — © 2026 Lucas Marques, MIT License — github.com/lucasmarkes/hairline */
(function () {
/**
 * Character: four acrylic character standees on a shelf, the studio's cast: a
 * star, a round bear, a little sprout with an antenna, and the designer. The
 * standee under the pointer stands straight and hops up off its foot; the
 * others lean away, staggered outwards. The slider is the stagger, in ms.
 * Built on Riffle's pattern.
 */
const {
  Cam, clamp, facing, fillet, fit, hull, open, poly, proj, rad, ringAt, rrect, run, seg,
  tdone, tset, tval, tween, disposer, mk, place, pointer, register,
} = HL;

const N = 4, W = 52, H = 64, G = 30, TK = 2.4;
const REST = -6, BACK = -16, FWD = 14, LIFT = 16;
const X0 = -8, X1 = W + 8, Y0 = -12, Y1 = (N - 1) * G + 12, WH = 6, WR = 6, WT = 2.4;
const LR = (pts) => (pts[0][0] <= pts[pts.length - 1][0] ? pts : pts.slice().reverse());

/** The dock, which never moves: `far` is painted before the phones, `near` after them. */
function dock(P, front, outer, inner) {
  const far = [
    [poly(hull(ringAt(P, outer, 0).concat(ringAt(P, outer, WH)))), "sil"],
    [poly(ringAt(P, inner, WH)), "nf"],
  ];
  const iF = LR(ringAt(P, run(inner, front), WH)), oT = LR(ringAt(P, run(outer, front), WH)), oB = LR(ringAt(P, run(outer, front), 0));
  const near = [
    [poly([...iF, oT[oT.length - 1], ...oB.slice().reverse(), oT[0]]), "fo"],
    [open(oT), "nf lo"],
    [open(iF), "nf"],
    [open([oT[0], ...oB, oT[oT.length - 1]]), "nf sil"],
  ];
  return { far, near };
}

const NAMES = ["star", "bear", "sprout", "miya"];
const ring = (cx, cy, r, n = 28, a0 = 0) => Array.from({ length: n }, (_, k) => [cx + r * Math.cos(a0 + k * 2 * Math.PI / n), cy + r * Math.sin(a0 + k * 2 * Math.PI / n)]);
const star = () => fillet(Array.from({ length: 10 }, (_, k) => {
  const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 11 : 26;
  return [W / 2 + r * Math.cos(a), 30 + r * Math.sin(a)];
}), Array(10).fill(2.2), 3);
/** Each standee: outline pieces painted back to front (the last is the face), and marks (eyes) as [u, v]. */
function cast(i) {
  if (i === 0) return { parts: [star()], eyes: [[W / 2 - 5, 32], [W / 2 + 5, 32]] };
  if (i === 1) return { parts: [ring(W / 2 - 15, 50, 8), ring(W / 2 + 15, 50, 8), ring(W / 2, 32, 22, 40)], eyes: [[W / 2 - 7, 35], [W / 2 + 7, 35]] };
  if (i === 2) return { parts: [ring(W / 2, 60, 3.2, 14), fillet([[W / 2 - 1, 44], [W / 2 + 1, 44], [W / 2 + 1, 58], [W / 2 - 1, 58]], [0.5, 0.5, 0.5, 0.5], 2),
    fillet([[W / 2 - 18, 4], [W / 2 + 18, 4], [W / 2 + 14, 44], [W / 2 - 14, 44]], [6, 6, 12, 12], 5)], eyes: [[W / 2 - 6, 30], [W / 2 + 6, 30]] };
  return { parts: [fillet([[W / 2 - 18, 4], [W / 2 + 18, 4], [W / 2 + 12, 34], [W / 2 - 12, 34]], [4, 4, 6, 6], 4), ring(W / 2, 46, 14, 36)], eyes: [[W / 2 - 5, 47], [W / 2 + 5, 47]] };
}

function pose(P, i, th, lift) {
  const yb = i * G, s = Math.sin(rad(th)), c = Math.cos(rad(th)), z = WH + 3 + lift;
  const w = (u, v) => P(u, yb + v * s, v * c + z);
  const wb = (u, v) => P(u, yb + v * s - TK * c, v * c + TK * s + z);
  const cs = cast(i);
  return {
    back: cs.parts.map((pt) => poly(pt.map((p) => wb(p[0], p[1])))).join(""),
    face: cs.parts.map((pt) => poly(pt.map((p) => w(p[0], p[1])))),
    eyes: cs.eyes.map(([u, v]) => w(u, v)),
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;
  const C = Cam(45, 0.5, 1.75);
  fit(C, [[X0, Y0, 0], [X1, Y1, -8], [X1, Y0, 0], [X0, Y1, 0], [X0, Y0, WH + H + 6], [X1, Y0, WH + H + 6 + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);
  const outer = rrect(X0, Y0, X1, Y1, WR, 6), inner = rrect(X0 + WT, Y0 + WT, X1 - WT, Y1 - WT, WR - WT, 6);
  const paths = dock(P, front, outer, inner);
  const g = mk("g", {}, svg);
  for (const [d, cls] of paths.far) mk("path", { d, class: cls }, g);

  const REST_MARK = 0, phones = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g);
    // the foot: a small acrylic block the standee slots into; it never moves
    const fy = i * G, foot = rrect(W / 2 - 16, fy - 5, W / 2 + 16, fy + 5, 3, 4), fin = rrect(W / 2 - 14.6, fy - 3.6, W / 2 + 14.6, fy + 3.6, 1.6, 4);
    mk("path", { class: "sil", d: poly(hull(ringAt(P, foot, WH).concat(ringAt(P, foot, WH + 4)))) }, grp);
    mk("path", { class: "nf lo", d: open(ringAt(P, run(fin, front), WH + 4)) }, grp);
    const back = mk("path", { class: "lo" }, grp);
    const faces = cast(i).parts.map(() => mk("path", { class: "sil" }, grp));
    const eyes = [0, 1].map(() => mk("circle", { r: 1.5, class: i === REST_MARK ? "dot" : "dot m" }, grp));
    phones.push({ back, faces, eyes, a: tween(REST), z: tween(0) });
  }
  for (const [d, cls] of paths.near) mk("path", { d, class: cls }, g);

  // hit areas: each standee's RESTING outline, widened a little; they never move. The nearest standee wins where they overlap.
  const restHull = Array.from({ length: N }, (_, i) => {
    const yb = i * G, sn = Math.sin(rad(REST)), cs = Math.cos(rad(REST));
    const pts = [];
    cast(i).parts.forEach((pt) => pt.forEach(([u, v]) => pts.push(P(u, yb + v * sn, v * cs + WH + 3))));
    pts.push(P(W / 2 - 16, yb, WH), P(W / 2 + 16, yb, WH));
    return hull(pts);
  });
  const inside = (poly, [x, y]) => {
    let c = false;
    for (let k = 0, j = poly.length - 1; k < poly.length; j = k++) {
      const [xi, yi] = poly[k], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  function hit(p) {
    for (let i = N - 1; i >= 0; i--) if (inside(restHull[i], p)) return i;
    return -1;
  }

  function draw(i, th, lift) {
    const ph = phones[i], q = pose(P, i, th, lift);
    ph.back.setAttribute("d", q.back);
    ph.faces.forEach((el, k) => el.setAttribute("d", q.face[k]));
    ph.eyes.forEach((el, k) => place(el, q.eyes[k]));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    phones.forEach((ph, i) => { draw(i, tval(ph.a, now), tval(ph.z, now)); if (!tdone(ph.a, now) || !tdone(ph.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    phones.forEach((ph, i) => {
      const delay = Math.abs(i - from) * stag;
      tset(ph.a, a < 0 ? REST : i < a ? BACK : i > a ? FWD : 0, now, delay);
      tset(ph.z, a === i ? LIFT : 0, now, delay);
      ph.faces.forEach((el) => el.classList.toggle("hi", i === a));
      ph.eyes.forEach((el) => el.setAttribute("class", (a < 0 ? i === REST_MARK : i === a) ? "dot" : "dot m"));
    });
    read.textContent = a < 0 ? "rest" : NAMES[a];
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "character",
  means: "Four character standees on a shelf: the one under the pointer hops up, and the others lean away in turn.",
  rules: [1, 2, 8, 10],
  range: [0, 45, 90],
  tour: [[150, 170], [200, 140], [250, 110], null],
  mount,
});

})();
