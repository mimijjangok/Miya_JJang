/* Hairline kernel — © 2026 Lucas Marques, MIT License — github.com/lucasmarkes/hairline */
(function () {
/**
 * Mobile: five phones standing in a dock, each showing a different screen. The
 * phone under the pointer stands up and lifts out; the ones in front lean
 * forward and the ones behind lean back, staggered outwards from it on the
 * 700ms lift curve. The slider is the stagger, in ms. Built on Riffle's pattern.
 */
const {
  Cam, clamp, facing, fillet, fit, hull, open, poly, proj, rad, ringAt, rrect, run, seg,
  tdone, tset, tval, tween, disposer, mk, place, pointer, register,
} = HL;

const N = 5, W = 46, H = 88, G = 17, TK = 2;
const REST = -14, BACK = -26, FWD = 22, LIFT = 18;
const X0 = -6, X1 = W + 6, Y0 = -10, Y1 = (N - 1) * G + 10, WH = 16, WR = 6, WT = 2.4;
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

const BODY = fillet([[0, 0], [W, 0], [W, H], [0, H]], [7, 7, 7, 7], 5);
const SCREEN = fillet([[3.5, 7], [W - 3.5, 7], [W - 3.5, H - 9], [3.5, H - 9]], [4, 4, 4, 4], 4);

/** What phone i shows, as lines on its screen in (u, v): a list, a grid, a card, a chart, a chat. */
function screen(i) {
  const L = [], h = (v, a, b) => L.push([[a, v], [b, v]]);
  const box = (a, b, c, d) => L.push([[a, b], [c, b]], [[c, b], [c, d]], [[c, d], [a, d]], [[a, d], [a, b]]);
  if (i === 0) for (let k = 0; k < 6; k++) h(H - 20 - k * 10, 8, k % 2 ? 30 : 38);
  if (i === 1) for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) box(8 + c * 16, H - 30 - r * 18, 22 + c * 16, H - 18 - r * 18);
  if (i === 2) { box(8, H - 52, W - 8, H - 18); h(H - 60, 8, 34); h(H - 66, 8, 26); }
  if (i === 3) for (let k = 0; k < 5; k++) L.push([[10 + k * 6.5, 18], [10 + k * 6.5, 18 + [14, 26, 18, 34, 22][k]]]);
  if (i === 4) { box(8, H - 30, 30, H - 20); box(16, H - 46, W - 8, H - 36); box(8, H - 62, 26, H - 52); }
  return L;
}

function pose(P, i, th, lift) {
  const yb = i * G, s = Math.sin(rad(th)), c = Math.cos(rad(th));
  const w = (u, v) => P(u, yb + v * s, v * c + lift);
  const wb = (u, v) => P(u, yb + v * s - TK * c, v * c + TK * s + lift);
  return {
    back: poly(BODY.map((p) => wb(p[0], p[1]))),
    face: poly(BODY.map((p) => w(p[0], p[1]))),
    scr: poly(SCREEN.map((p) => w(p[0], p[1]))),
    ui: screen(i).map(([a, b]) => seg(w(a[0], a[1]), w(b[0], b[1]))).join(""),
    bar: seg(w(W / 2 - 7, 4), w(W / 2 + 7, 4)),
    cam: w(W / 2, H - 3.6),
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;
  const C = Cam(45, 0.5, 1.7);
  fit(C, [[X0, Y0, 0], [X1, Y1, -8], [X1, Y0, 0], [X0, Y1, 0], [X0, Y0, H], [X1, Y0, H + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);
  const outer = rrect(X0, Y0, X1, Y1, WR, 6), inner = rrect(X0 + WT, Y0 + WT, X1 - WT, Y1 - WT, WR - WT, 6);
  const paths = dock(P, front, outer, inner);
  const g = mk("g", {}, svg);
  for (const [d, cls] of paths.far) mk("path", { d, class: cls }, g);

  const REST_MARK = 2, phones = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g);
    const back = mk("path", { class: "lo" }, grp), face = mk("path", { class: "sil" }, grp);
    const scr = mk("path", { class: "nf lo" }, grp), ui = mk("path", { class: "nf lo" }, grp);
    const bar = mk("path", { class: "nf" }, grp);
    const cam = mk("circle", { r: 1.2, class: i === REST_MARK ? "dot" : "dot off" }, grp);
    phones.push({ back, face, scr, ui, bar, cam, a: tween(REST), z: tween(0) });
  }
  for (const [d, cls] of paths.near) mk("path", { d, class: cls }, g);

  // hit bands along the RESTING top edges: they never move
  const top = (i) => P(W / 2, i * G + H * Math.sin(rad(REST)), H * Math.cos(rad(REST)));
  const c0 = top(0), c1 = top(1), d = [c1[0] - c0[0], c1[1] - c0[1]];
  const px0 = P(0, 0, 0), px1 = P(1, 0, 0), ex = [px1[0] - px0[0], px1[1] - px0[1]];
  const HALF = W / 2 + 8, det = d[0] * ex[1] - d[1] * ex[0];
  function hit([x, y]) {
    const qx = x - c0[0], qy = y - c0[1];
    const s = (qx * ex[1] - qy * ex[0]) / det, r = (d[0] * qy - d[1] * qx) / det;
    if (Math.abs(r) > HALF || s < -0.5 || s > N + 1.5) return -1;
    return clamp(Math.round(s), 0, N - 1);
  }

  function draw(i, th, lift) {
    const ph = phones[i], q = pose(P, i, th, lift);
    ph.back.setAttribute("d", q.back); ph.face.setAttribute("d", q.face);
    ph.scr.setAttribute("d", q.scr); ph.ui.setAttribute("d", q.ui); ph.bar.setAttribute("d", q.bar);
    place(ph.cam, q.cam);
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
      ph.face.classList.toggle("hi", i === a);
      ph.cam.setAttribute("class", (a < 0 ? i === REST_MARK : i === a) ? "dot" : "dot off");
    });
    read.textContent = a < 0 ? "rest" : "screen " + String(a + 1).padStart(2, "0");
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "mobile",
  means: "Five phones in a dock: the one under the pointer stands up, and its neighbours lean away in turn.",
  rules: [1, 2, 8, 10],
  range: [0, 45, 90],
  tour: [[170, 150], [215, 120], [250, 110], null],
  mount,
});

})();
