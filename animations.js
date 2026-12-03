// Stick-figure animations. Each exercise has two poses (a, b); the figure
// eases between them. Joints: hd head, sh shoulder, hp hip, el/ha elbow/hand,
// kn/ft knee/foot. Second arm and leg (el2 ha2 kn2 ft2) default to the first.
(function () {
  const ST = { hd: [100, 26], sh: [100, 38], hp: [100, 74], el: [101, 58], ha: [102, 78], kn: [100, 107], ft: [100, 140] };
  const SE = { hd: [80, 57], sh: [80, 68], hp: [80, 106], kn: [112, 106], ft: [112, 138] };
  const m = (b, o) => Object.assign({}, b, o);

  const seat = '<rect class="eq" x="60" y="108" width="46" height="6"/><line class="eq" x1="71" y1="108" x2="71" y2="54"/><line class="eq" x1="82" y1="114" x2="82" y2="140"/>';
  const bench = '<rect class="eq" x="100" y="120" width="40" height="6"/><line class="eq" x1="108" y1="126" x2="108" y2="140"/><line class="eq" x1="132" y1="126" x2="132" y2="140"/>';
  const pole = x => `<line class="eq" x1="${x}" y1="-8" x2="${x}" y2="140"/>`;

  const walkA = m(ST, { kn: [110, 106], ft: [120, 138], kn2: [92, 108], ft2: [78, 134], el: [110, 58], ha: [118, 76], el2: [90, 58], ha2: [82, 76] });
  const walkB = m(ST, { kn: [92, 108], ft: [78, 134], kn2: [110, 106], ft2: [120, 138], el: [90, 58], ha: [82, 76], el2: [110, 58], ha2: [118, 76] });
  const rdlB = { hd: [118, 64], sh: [106, 66], hp: [70, 78], kn: [86, 108], ft: [100, 140], el: [107, 88], ha: [108, 110] };
  const DB = { hd: [38, 130], sh: [54, 133], hp: [100, 133] };
  const dbUp = { el: [54, 111], ha: [54, 89], kn: [100, 108], ft: [130, 108] };

  window.ANIMS = {
    'chest-press': { a: m(SE, { el: [68, 82], ha: [92, 72] }), b: m(SE, { el: [102, 71], ha: [124, 71] }), scene: seat, wt: 1, ph: ['Hands at chest', 'Press forward'] },
    'incline-press': {
      a: { hd: [56, 60], sh: [62, 72], hp: [80, 106], kn: [112, 106], ft: [112, 138], el: [66, 90], ha: [80, 74] },
      b: { hd: [56, 60], sh: [62, 72], hp: [80, 106], kn: [112, 106], ft: [112, 138], el: [82, 60], ha: [100, 50] },
      scene: '<rect class="eq" x="60" y="108" width="46" height="6"/><line class="eq" x1="84" y1="108" x2="52" y2="58"/><line class="eq" x1="82" y1="114" x2="82" y2="140"/>',
      wt: 1, ph: ['Bar at upper chest', 'Press up and forward'] },
    'shoulder-press': { a: m(SE, { el: [76, 88], ha: [84, 68] }), b: m(SE, { el: [84, 46], ha: [86, 26] }), scene: seat, wt: 1, ph: ['Hands at shoulders', 'Press overhead'] },
    'pushdown': { a: m(ST, { el: [104, 60], ha: [126, 54] }), b: m(ST, { el: [104, 60], ha: [106, 82] }), cable: [140, -8], scene: pole(140), ph: ['Hands at chest', 'Push down'] },
    'dead-bug': {
      a: m(DB, { el: dbUp.el, ha: dbUp.ha, kn: dbUp.kn, ft: dbUp.ft, el2: dbUp.el, ha2: dbUp.ha, kn2: dbUp.kn, ft2: dbUp.ft }),
      b: m(DB, { el: [34, 130], ha: [14, 131], kn: dbUp.kn, ft: dbUp.ft, el2: dbUp.el, ha2: dbUp.ha, kn2: [126, 130], ft2: [160, 132] }),
      ph: ['Arms and knees up', 'Opposite arm and leg out'], period: 3 },
    'leg-press': {
      a: { hd: [35, 68], sh: [42, 78], hp: [60, 110], el: [48, 98], ha: [60, 104], kn: [88, 88], ft: [118, 108] },
      b: { hd: [35, 68], sh: [42, 78], hp: [60, 110], el: [48, 98], ha: [60, 104], kn: [93, 97], ft: [128, 84] },
      scene: '<line class="eq" x1="28" y1="88" x2="56" y2="114"/><line class="eq" x1="108" y1="130" x2="136" y2="72"/>',
      ph: ['Knees bent', 'Push the plate away'] },
    'goblet-squat': {
      a: m(ST, { el: [104, 56], ha: [112, 46] }),
      b: { hd: [92, 53], sh: [88, 64], hp: [78, 100], kn: [112, 108], ft: [100, 140], el: [98, 82], ha: [110, 70] },
      wt: 1, ph: ['Stand tall', 'Sit down between the knees'], period: 3 },
    'split-squat': {
      a: { hd: [98, 24], sh: [98, 36], hp: [98, 72], el: [100, 54], ha: [100, 72], kn: [116, 104], ft: [124, 140], kn2: [84, 106], ft2: [66, 136] },
      b: { hd: [98, 52], sh: [98, 64], hp: [98, 100], el: [100, 82], ha: [100, 100], kn: [126, 104], ft: [124, 140], kn2: [80, 128], ft2: [56, 138] },
      ph: ['Stand tall', 'Lower the back knee'], period: 3 },
    'leg-extension': {
      a: m(SE, { el: [88, 92], ha: [98, 106], ft: [113, 139] }),
      b: m(SE, { el: [88, 92], ha: [98, 106], ft: [146, 102] }),
      scene: seat, ph: ['Shins down', 'Straighten the knees'] },
    'pulldown': { a: m(SE, { el: [88, 46], ha: [92, 26] }), b: m(SE, { el: [70, 88], ha: [90, 74] }), cable: [92, -8], scene: seat + '<line class="eq" x1="70" y1="-8" x2="125" y2="-8"/>', ph: ['Arms up', 'Pull the bar to your chest'] },
    'seated-row': {
      a: { hd: [80, 60], sh: [78, 72], hp: [70, 110], kn: [104, 100], ft: [138, 110], el: [98, 76], ha: [118, 80] },
      b: { hd: [72, 59], sh: [72, 71], hp: [70, 110], kn: [104, 100], ft: [138, 110], el: [54, 86], ha: [80, 82] },
      cable: [150, 84], scene: '<rect class="eq" x="55" y="112" width="30" height="6"/><line class="eq" x1="145" y1="90" x2="145" y2="132"/>' + pole(150),
      ph: ['Arms forward', 'Pull to your ribs'] },
    'one-arm-row': {
      a: { hd: [114, 76], sh: [100, 80], hp: [60, 86], kn: [64, 114], ft: [66, 140], el: [102, 100], ha: [104, 120], el2: [114, 100], ha2: [118, 118] },
      b: { hd: [114, 76], sh: [100, 80], hp: [60, 86], kn: [64, 114], ft: [66, 140], el: [78, 88], ha: [84, 108], el2: [114, 100], ha2: [118, 118] },
      scene: bench, wt: 1, ph: ['Arm hanging', 'Row to your hip'] },
    'face-pull': { a: m(ST, { el: [122, 38], ha: [144, 34] }), b: m(ST, { el: [118, 46], ha: [106, 30] }), cable: [165, 28], scene: pole(165), ph: ['Arms forward', 'Pull to your face, elbows high'] },
    'curl': { a: m(ST, { el: [102, 60], ha: [104, 82] }), b: m(ST, { el: [104, 60], ha: [121, 46] }), wt: 1, ph: ['Arm down', 'Curl up'] },
    'rdl': { a: m(ST, { el: [102, 58], ha: [104, 80] }), b: m(ST, rdlB), wt: 1, ph: ['Stand tall', 'Hips back, back flat'], period: 3 },
    'hip-thrust': {
      a: { hd: [34, 92], sh: [46, 98], hp: [78, 125], kn: [104, 104], ft: [110, 140], el: [62, 112], ha: [78, 120] },
      b: { hd: [34, 92], sh: [46, 98], hp: [82, 100], kn: [110, 102], ft: [112, 138], el: [62, 100], ha: [82, 94] },
      scene: '<rect class="eq" x="14" y="104" width="40" height="6"/><line class="eq" x1="20" y1="110" x2="20" y2="140"/><line class="eq" x1="48" y1="110" x2="48" y2="140"/>',
      ph: ['Hips low', 'Drive hips up'] },
    'leg-curl': {
      a: { hd: [30, 102], sh: [48, 108], hp: [90, 112], el: [40, 120], ha: [28, 122], kn: [122, 112], ft: [156, 110] },
      b: { hd: [30, 102], sh: [48, 108], hp: [90, 112], el: [40, 120], ha: [28, 122], kn: [122, 112], ft: [124, 80] },
      scene: '<rect class="eq" x="24" y="116" width="106" height="6"/><line class="eq" x1="40" y1="122" x2="40" y2="140"/><line class="eq" x1="115" y1="122" x2="115" y2="140"/>',
      ph: ['Legs straight', 'Curl heels to glutes'] },
    'step-up': {
      a: { hd: [90, 26], sh: [90, 38], hp: [90, 74], el: [92, 56], ha: [94, 74], kn: [112, 90], ft: [120, 110], kn2: [88, 106], ft2: [86, 140] },
      b: { hd: [120, 12], sh: [120, 24], hp: [120, 58], el: [122, 42], ha: [124, 60], kn: [120, 84], ft: [120, 110], kn2: [136, 78], ft2: [130, 98] },
      scene: '<rect class="eq" x="100" y="112" width="44" height="28"/>', ph: ['One foot on the box', 'Stand up tall'], period: 3 },
    'pallof': { a: m(ST, { el: [106, 54], ha: [114, 46] }), b: m(ST, { el: [120, 40], ha: [142, 40] }), ph: ['Hands at chest', 'Press out, resist the twist'], period: 3 },
    'carries': { a: m(walkA, { el: [101, 62], ha: [101, 88], el2: [101, 62], ha2: [101, 88] }), b: m(walkB, { el: [101, 62], ha: [101, 88], el2: [101, 62], ha2: [101, 88] }), wt: 2, ph: ['Step', 'Step'], period: 1.3 },
    'zone2': { a: walkA, b: walkB, ph: ['Steady pace', 'Steady pace'], period: 0.8 },
    'walk': { a: walkA, b: walkB, ph: ['Easy stride', 'Easy stride'], period: 1.1 },
    'mobility': { a: m(ST, { el: [102, 18], ha: [102, -2] }), b: m(ST, m(rdlB, { el: [107, 92], ha: [108, 126] })), ph: ['Reach up tall', 'Fold down, soft knees'], period: 4 }
  };

  const NS = 'http://www.w3.org/2000/svg';
  const KEYS = ['hd', 'sh', 'hp', 'el', 'ha', 'kn', 'ft', 'el2', 'ha2', 'kn2', 'ft2'];
  const full = p => { const o = Object.assign({}, p); o.el2 = o.el2 || o.el; o.ha2 = o.ha2 || o.ha; o.kn2 = o.kn2 || o.kn; o.ft2 = o.ft2 || o.ft; return o; };
  const el = (name, attrs, parent) => { const e = document.createElementNS(NS, name); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
  const pts = (...p) => p.map(q => q.join(',')).join(' ');

  // Creates the animation inside `box`. Returns { play, pause, destroy }.
  window.createAnimation = function (box, id, opts) {
    const spec = window.ANIMS[id];
    const reps = (opts && opts.reps) || 0;
    const onFrame = (opts && opts.onFrame) || function () {};
    const A = full(spec.a), B = full(spec.b);
    const period = (spec.period || 2) * 1000;

    box.innerHTML = '';
    const svg = el('svg', { viewBox: '0 -10 200 160', role: 'img', 'aria-label': 'Animation of the exercise' }, box);
    el('line', { class: 'floor', x1: 0, y1: 141, x2: 200, y2: 141 }, svg);
    const scene = el('g', {}, svg); scene.innerHTML = spec.scene || '';
    const cable = spec.cable ? el('line', { class: 'cable' }, svg) : null;
    const seg = cls => el('line', { class: cls }, svg);
    const dot = (cls, r) => el('circle', { class: cls, r }, svg);
    // Back limbs first (darker), then torso, then front limbs, then head.
    const B_au = seg('sleeve back'), B_al = seg('skin back'), B_lu = seg('shorts back'), B_ll = seg('skin back'), B_sh = seg('shoe back');
    const B_hand = dot('skin back', 4);
    const torso = seg('shirt');
    const F_lu = seg('shorts'), F_ll = seg('skin'), F_sh = seg('shoe');
    const F_au = seg('sleeve'), F_al = seg('skin');
    const F_hand = dot('skin', 4);
    const hair = dot('hair', 10), neck = seg('skin neck');
    const head = dot('skin', 8.5);
    const w1 = spec.wt ? dot('wt', 5) : null;
    const w2 = spec.wt === 2 ? dot('wt', 5) : null;
    const put = (e, a, b) => { e.setAttribute('x1', a[0]); e.setAttribute('y1', a[1]); e.setAttribute('x2', b[0]); e.setAttribute('y2', b[1]); };
    const toe = f => [f[0] + 9, f[1] + 1];

    let raf = 0, playing = false, t0 = 0, offset = 0, lastKey = '';

    function draw(s) {
      const J = {};
      KEYS.forEach(k => { J[k] = [A[k][0] + (B[k][0] - A[k][0]) * s, A[k][1] + (B[k][1] - A[k][1]) * s]; });
      const at = (e, p, dx, dy) => { e.setAttribute('cx', p[0] + dx); e.setAttribute('cy', p[1] + dy); };
      at(hair, J.hd, -1.5, -1); at(head, J.hd, 1, 0.5);
      put(neck, J.sh, [J.hd[0], J.hd[1] + 6]);
      put(torso, J.sh, J.hp);
      put(F_au, J.sh, J.el); put(F_al, J.el, J.ha); at(F_hand, J.ha, 0, 0);
      put(B_au, J.sh, J.el2); put(B_al, J.el2, J.ha2); at(B_hand, J.ha2, 0, 0);
      put(F_lu, J.hp, J.kn); put(F_ll, J.kn, J.ft); put(F_sh, J.ft, toe(J.ft));
      put(B_lu, J.hp, J.kn2); put(B_ll, J.kn2, J.ft2); put(B_sh, J.ft2, toe(J.ft2));
      if (w1) { w1.setAttribute('cx', J.ha[0]); w1.setAttribute('cy', J.ha[1]); }
      if (w2) { w2.setAttribute('cx', J.ha2[0]); w2.setAttribute('cy', J.ha2[1]); }
      if (cable) {
        cable.setAttribute('x1', spec.cable[0]); cable.setAttribute('y1', spec.cable[1]);
        cable.setAttribute('x2', J.ha[0]); cable.setAttribute('y2', J.ha[1]);
      }
    }

    function frame(now) {
      const elapsed = now - t0 + offset;
      const cycle = Math.floor(elapsed / period);
      const f = (elapsed % period) / period;            // 0..1 through one rep
      const s = 0.5 - 0.5 * Math.cos(2 * Math.PI * f);  // 0 -> 1 -> 0
      draw(s);
      const label = f < 0.5 ? spec.ph[1] : spec.ph[0];
      const rep = reps ? (cycle % reps) + 1 : cycle + 1;
      const key = label + '|' + rep;
      if (key !== lastKey) { lastKey = key; onFrame({ label, rep, reps }); }
      raf = requestAnimationFrame(frame);
    }

    return {
      play() { if (playing) return; playing = true; t0 = performance.now(); raf = requestAnimationFrame(frame); },
      pause() {
        if (!playing) return; playing = false; cancelAnimationFrame(raf);
        offset += performance.now() - t0;
      },
      isPlaying: () => playing,
      destroy() { playing = false; cancelAnimationFrame(raf); box.innerHTML = ''; }
    };
  };
})();
