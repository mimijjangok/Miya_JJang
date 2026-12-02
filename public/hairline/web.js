/* Hairline kernel — © 2026 Lucas Marques, MIT License — github.com/lucasmarkes/hairline */
(function () {
/**
 * Web: an open laptop whose page comes apart in front of the screen, the way a
 * web layout is built: the page, a card on it, a button on that. At rest the
 * layers sit just off the glass. When the pointer arrives they float out
 * toward it on a spring, and the layer nearest the pointer takes the bright
 * edge. The slider is how far they float, in world units.
 *
 * The pattern: scrub and pick. A spring for the gap; the pick reads the
 * layers' TARGET pose, never the one on screen.
 */
const {
  Cam, clamp, facing, fillet, fit, poly, proj, rad, rings, rrect, seg, spring, stepS,
  disposer, mk, place, pointer, prism, put, register, solid,
} = HL;

const BW = 112, BD = 76, LH = 70, LEAN = 14, GAP0 = 5;
const LAYERS = [
  { name: "page", u: [8, 104], v: [8, 62] },
  { name: "card", u: [16, 58], v: [30, 54] },
  { name: "button", u: [64, 96], v: [14, 24] },
];

/** A point on a plane parallel to the lid, `off` in front of it. */
const onLid = (P, off, u, v) => {
  const s = Math.sin(rad(LEAN)), c = Math.cos(rad(LEAN));
  return P(u, off - v * s + 1.5, v * c);
};
const shape = (u0, v0, u1, v1, r) => fillet([[u0, v0], [u1, v0], [u1, v1], [u0, v1]], [r, r, r, r], 4);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let far = value;
  const C = Cam(45, 0.5, 1.72);
  fit(C, [[0, -20, -5], [BW, BD, -5], [BW, -20, -5], [0, BD, -5], [0, -18, LH], [BW, 3 * 30, 62]], 200, 168);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // the lid: a back for its thickness, the face, and the glass inset
  const lid = shape(0, 0, BW, LH, 6), glass = shape(5, 5, BW - 5, LH - 5, 3);
  mk("path", { class: "lo", d: poly(lid.map(([u, v]) => onLid(P, -2.2, u, v))) }, g);
  mk("path", { class: "sil", d: poly(lid.map(([u, v]) => onLid(P, 0, u, v))) }, g);
  mk("path", { class: "nf lo", d: poly(glass.map(([u, v]) => onLid(P, 0, u, v))) }, g);

  // the base: one solid, a keyboard well and a trackpad set into its top
  const [br, bi] = rings(0, 0, BW, BD, 6, 1.6);
  put(solid(g), prism(P, front, br, bi, -5, 0));
  const flat = (ring) => poly(ring.map((q) => P(q.u, q.v, 0)));
  mk("path", { class: "nf lo", d: flat(rrect(8, 8, BW - 8, 40, 3, 4)) }, g);
  mk("path", { class: "nf lo", d: [16, 24, 32].map((y) => seg(P(10, y, 0), P(BW - 10, y, 0))).join("") }, g);
  mk("path", { class: "nf lo", d: flat(rrect(BW / 2 - 17, 47, BW / 2 + 17, 68, 3, 4)) }, g);

  // the layers, back to front
  const ly = LAYERS.map((L, k) => {
    const grp = mk("g", {}, g);
    const back = mk("path", { class: "lo" }, grp), face = mk("path", { class: "sil" }, grp);
    const lines = mk("path", { class: "nf lo" }, grp);
    return { ...L, k, back, face, lines, outline: shape(L.u[0], L.v[0], L.u[1], L.v[1], k === 2 ? 4.5 : 3) };
  });
  const dot = mk("circle", { r: 1.8, class: "dot" }, ly[2].face.parentNode);
  const gap = spring(GAP0, { eps: 0.02 });
  let drawn = NaN;

  function draw() {
    const gp = gap.x;
    if (gp === drawn) return;
    drawn = gp;
    ly.forEach((L) => {
      const off = (L.k + 1) * gp;
      L.back.setAttribute("d", poly(L.outline.map(([u, v]) => onLid(P, off - 1.2, u, v))));
      L.face.setAttribute("d", poly(L.outline.map(([u, v]) => onLid(P, off, u, v))));
      const w = (u, v) => onLid(P, off, u, v);
      const [u0, u1] = L.u, [v0, v1] = L.v;
      L.lines.setAttribute("d", L.k === 0
        ? seg(w(u0, v1 - 8), w(u1, v1 - 8)) + [18, 13].map((v) => seg(w(u0 + 6, v), w(u0 + 46, v))).join("")
        : L.k === 1 ? seg(w(u0 + 4, v0 + 8), w(u1 - 10, v0 + 8)) + seg(w(u0 + 4, v0 + 4), w(u1 - 18, v0 + 4))
        : "");
      if (L.k === 2) place(dot, w((u0 + u1) / 2, (v0 + v1) / 2));
    });
  }

  const B = register(stage, (dt) => { const m = stepS(gap, dt); draw(); return m; });
  bag.add(B.unregister);

  /** The layer nearest the pointer, measured on the TARGET pose. */
  function pick(p) {
    let best = -1, bd = 1e9;
    ly.forEach((L) => {
      const c = onLid(P, (L.k + 1) * gap.t, (L.u[0] + L.u[1]) / 2, (L.v[0] + L.v[1]) / 2);
      const d = Math.hypot(c[0] - p[0], c[1] - p[1]) * (L.k === 0 ? 1.6 : 1);
      if (d < bd) { bd = d; best = L.k; }
    });
    return bd < 120 ? best : -1;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    act = a;
    ly.forEach((L) => L.face.classList.toggle("hi", L.k === a));
    dot.setAttribute("class", a < 0 || a === 2 ? "dot" : "dot off");
    read.textContent = a < 0 ? "rest" : LAYERS[a].name;
  }
  setActive(-1);

  bag.add(pointer(stage, {
    move: (p) => { gap.t = far; setActive(pick(p)); B.wake(); },
    leave: () => { gap.t = GAP0; setActive(-1); B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { far = v; if (act >= 0) { gap.t = far; B.wake(); } }, destroy: bag.dispose };
}

hairline({
  name: "web",
  means: "An open laptop whose page comes apart in layers: page, card, button float out toward the pointer.",
  rules: [3, 4, 6, 8],
  range: [12, 20, 28],
  tour: [[170, 120], [250, 150], [150, 200], null],
  mount,
});

})();
