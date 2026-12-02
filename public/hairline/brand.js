/* Hairline kernel — © 2026 Lucas Marques, MIT License — github.com/lucasmarkes/hairline */
(function () {
/**
 * Brand: a brand kit laid out on a desk mat, the way an identity is handed
 * over: a fanned stack of business cards, a round badge, a notebook with an
 * elastic band, and a rubber stamp. The piece under the pointer lifts off the
 * mat; its neighbours rise a little after it, staggered outwards. The slider
 * is the stagger, in ms.
 *
 * The pattern: one of many, in a single row. The hit test takes the piece
 * whose RESTING centre is nearest the pointer on screen, so a lifted piece
 * cannot slide out from under it.
 */
const {
  Cam, circ, facing, fit, prism, proj, rings, seg, unproj,
  tdone, tset, tval, tween, disposer, mk, place, pointer, put, register, solid,
} = HL;

const MAT = [-8, -10, 176, 70], LIFT = 18, NEAR = 5;
const NAMES = ["cards", "badge", "notebook", "stamp"];

/** Each piece: its parts as [ring, inner, z0, z1], its marks as world segments, and its centre. */
function pieces() {
  const r = (x0, y0, x1, y1, rad, b, z0, z1) => [...rings(x0, y0, x1, y1, rad, b), z0, z1];
  const disc = (cx, cy, R, b, z0, z1) => [circ(R, 40).map((q) => ({ ...q, u: q.u + cx, v: q.v + cy })), circ(R - b, 40).map((q) => ({ ...q, u: q.u + cx, v: q.v + cy })), z0, z1];
  return [
    { c: [26, 26], parts: [r(6, 14, 46, 38, 2.4, 0.8, 0, 1.6), r(8, 11, 48, 35, 2.4, 0.8, 1.8, 3.4), r(10, 8, 50, 32, 2.4, 0.8, 3.6, 5.2)],
      marks: [[[15, 14, 5.2], [33, 14, 5.2]], [[15, 18, 5.2], [26, 18, 5.2]], [[40, 23, 5.2], [44, 23, 5.2]]] },
    { c: [72, 26], parts: [disc(72, 26, 14, 1.2, 0, 3)],
      marks: [] },
    { c: [110, 30], parts: [r(92, 6, 128, 54, 3, 1, 0, 9)],
      marks: [[[97, 6, 9], [97, 54, 9]], [[120, 6, 9], [120, 54, 9]]] },
    { c: [154, 26], parts: [r(144, 16, 164, 36, 3, 0.9, 0, 7), disc(154, 26, 5, 1, 7, 22), disc(154, 26, 7.5, 1.2, 22, 26)],
      marks: [] },
  ];
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;
  const C = Cam(45, 0.5, 1.75);
  fit(C, [[MAT[0], MAT[1], -4], [MAT[2], MAT[3], -4], [MAT[2], MAT[1], -4], [MAT[0], MAT[3], -4], [154, 26, 26 + LIFT], [26, 26, 5 + LIFT]], 200, 170);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // the mat: a thin plate, one crease
  const [mr, mi] = rings(MAT[0], MAT[1], MAT[2], MAT[3], 8, 2);
  put(solid(g), prism(P, front, mr, mi, -4, 0));

  const items = pieces().map((pc, i) => {
    const grp = mk("g", {}, g);
    const sol = pc.parts.map(() => solid(grp));
    const marks = mk("path", { class: "nf lo" }, grp);
    return { ...pc, i, grp, sol, marks, z: tween(0), drawn: NaN };
  });
  // the rest mark: a dot on the badge's face; it gives way to the piece the pointer picks
  const dot = mk("circle", { r: 2, class: "dot" }, items[1].grp);

  items.forEach((it, i) => {
    const ms = pieces()[i].marks;
    it.marks_d = (lift) => ms.map(([a, b]) => seg(P(a[0], a[1], a[2] + lift), P(b[0], b[1], b[2] + lift))).join("");
    it.markEl = it.marks;
  });
  function drawAll(now) {
    let moving = false;
    for (const it of items) {
      const lift = tval(it.z, now);
      if (lift !== it.drawn) {
        it.drawn = lift;
        it.parts.forEach(([ring, inner, z0, z1], k) => put(it.sol[k], prism(P, front, ring, inner, z0 + lift, z1 + lift)));
        it.markEl.setAttribute("d", it.marks_d(lift));
        if (it.i === 1) place(dot, P(72, 26, 3 + lift));
      }
      if (!tdone(it.z, now)) moving = true;
    }
    return moving;
  }

  const B = register(stage, (_dt, now) => drawAll(now));
  bag.add(B.unregister);

  // rest centres on screen: they never move
  const cx = items.map((it) => P(it.c[0], it.c[1], 0)[0]);
  function hit(p) {
    const [x, y] = unproj(C, p[0], p[1], 0);
    if (x < MAT[0] - 6 || x > MAT[2] + 6 || y < MAT[1] - 40 || y > MAT[3] + 10) return -1;
    let best = 0;
    cx.forEach((v, i) => { if (Math.abs(v - p[0]) < Math.abs(cx[best] - p[0])) best = i; });
    return best;
  }

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    items.forEach((it, i) => {
      const d = Math.abs(i - from);
      tset(it.z, a < 0 ? 0 : i === a ? LIFT : d === 1 ? NEAR : 0, now, d * stag);
      it.sol.forEach((s) => s.sil.classList.toggle("hi", i === a));
    });
    dot.setAttribute("class", a < 0 ? "dot" : "dot off");
    read.textContent = a < 0 ? "rest" : NAMES[a];
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "brand",
  means: "A brand kit on a desk mat: the piece under the pointer lifts off, and its neighbours rise after it.",
  rules: [1, 2, 5, 9],
  range: [0, 45, 90],
  tour: [[150, 150], [215, 175], [265, 195], null],
  mount,
});

})();
