(function () {
  const $ = id => document.getElementById(id);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const todayIdx = () => (new Date().getDay() + 6) % 7;   // Monday = 0
  const dateKey = () => new Date().toISOString().slice(0, 10);

  const state = { day: todayIdx(), week: Math.min(3, Math.max(0, store.get('week', 0))) };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---- header ----
  $('targets').innerHTML = TARGETS.map(t => `<span>${esc(t)}</span>`).join('');
  function renderWeeks() {
    $('weeks').innerHTML = WEEKS.map((w, i) =>
      `<button type="button" data-w="${i}" aria-pressed="${i === state.week}">${esc(w.label)}</button>`).join('');
  }
  function renderDays() {
    $('days').innerHTML = DAYS.map((d, i) =>
      `<button type="button" data-d="${i}" class="${i === todayIdx() ? 'today' : ''}" aria-current="${i === state.day}">${d}</button>`).join('');
  }
  $('weeks').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.week = +b.dataset.w; store.set('week', state.week); renderWeeks(); renderTraining();
  });
  $('days').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.day = +b.dataset.d; renderDays(); render();
  });

  // ---- training helpers ----
  function entryInfo(entry) {
    const id = typeof entry === 'string' ? entry : entry.id;
    const ex = EXERCISES[id];
    const w = WEEKS[state.week];
    let badge, detail;
    if (ex.kind === 'timed') { badge = entry.dur; detail = 'Duration'; }
    else if (ex.kind === 'carry') { badge = `${w.carrySets} × 30 m`; detail = 'Rest 90 s between carries'; }
    else { badge = `${w.sets} × ${w.reps}`; detail = `${w.rir} reps in reserve` + (ex.side ? ' · reps each side' : ''); }
    return { id, ex, badge, detail, dur: entry.dur };
  }

  // ---- diet ----
  function lunchItems(d) {
    const [prot, dal] = MENU[d].lunch;
    return [`180 g cooked protein: ${prot}`, `220 g cooked dal: ${dal}`, '130 g salad', '70 g roti dough', '220 g cooled-reheated rice'];
  }
  function dinnerItems(d) {
    const [prot, veg] = MENU[d].dinner;
    return [prot, `180 g cooked vegetables: ${veg}`, 'No rice or roti'];
  }
  function renderDiet() {
    const d = state.day, done = store.get('done-' + dateKey(), {});
    const isToday = d === todayIdx();
    $('timeline').innerHTML = SCHEDULE.map((s, i) => {
      let items = s.items, tag = '';
      if (s.key === 'lunch') items = lunchItems(d);
      if (s.key === 'dinner') items = dinnerItems(d);
      if (s.key === 'breakfast' && MENU[d].breakfastExtra) tag = `<span class="tag">${esc(MENU[d].breakfastExtra)}</span>`;
      if (s.key === 'training') {
        const t = TRAINING[d];
        items = [t.list.length ? t.name : 'Rest day'];
      }
      const isDone = isToday && done[i];
      return `<li data-i="${i}" class="${isDone ? 'done' : ''}"><div class="time">${s.t}</div>
        <div><div class="title">${esc(s.title)}${tag}</div><ul>${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></li>`;
    }).join('');
    $('limits').innerHTML = LIMITS.map(l => `<li>${esc(l)}</li>`).join('');
  }
  // Tapping a meal ticks it off (today only, remembered for the day).
  $('timeline').addEventListener('click', e => {
    const li = e.target.closest('li[data-i]');
    if (!li || state.day !== todayIdx()) return;
    const k = 'done-' + dateKey(), done = store.get(k, {});
    done[li.dataset.i] = !done[li.dataset.i]; store.set(k, done); renderDiet();
  });

  // ---- training list ----
  function renderTraining() {
    const t = TRAINING[state.day], w = WEEKS[state.week];
    $('trainSub').textContent = t.list.length ? `${t.name} · ${w.label}` : '';
    if (!t.list.length) {
      $('exlist').innerHTML = '<li class="rest">Rest day. Recover, hydrate and sleep well.</li>';
      $('rules').textContent = '';
      return;
    }
    $('exlist').innerHTML = t.list.map((entry, i) => {
      const n = entryInfo(entry);
      return `<li><button type="button" data-i="${i}"><span><span class="nm">${esc(n.ex.name)}</span><br>
        <span class="sub">${esc(n.ex.muscle)} · ${esc(n.detail)}</span></span><span class="badge">${esc(n.badge)}</span></button></li>`;
    }).join('');
    $('rules').textContent = TRAINING_RULES.join(' · ') + '.';
  }
  $('exlist').addEventListener('click', e => {
    const b = e.target.closest('button[data-i]'); if (!b) return;
    openModal(TRAINING[state.day].list[+b.dataset.i]);
  });

  function render() {
    $('dayTitle').textContent = DAY_NAMES[state.day] + (state.day === todayIdx() ? ' (today)' : '');
    renderDiet(); renderTraining();
  }

  // ---- modal ----
  const modal = $('modal');
  let anim = null, timerId = 0;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function openModal(entry) {
    const n = entryInfo(entry), w = WEEKS[state.week], ex = n.ex;
    $('mTitle').textContent = ex.name;
    $('mMuscle').textContent = ex.muscle;
    $('cues').innerHTML = ex.cues.map(c => `<li>${esc(c)}</li>`).join('');

    let chips = '', setCount = 0;
    if (ex.kind === 'timed') {
      chips = `<div><b>${esc(n.dur)}</b><small>duration</small></div>`;
    } else {
      setCount = ex.kind === 'carry' ? w.carrySets : w.sets;
      chips = ex.kind === 'carry'
        ? `<div><b>${setCount}</b><small>sets</small></div><div><b>30 m</b><small>each</small></div>`
        : `<div><b>${setCount}</b><small>sets</small></div><div><b>${w.reps}</b><small>reps${ex.side ? ' each side' : ''}</small></div><div><b>${esc(w.rir)}</b><small>reps in reserve</small></div>`;
      chips += '<div><b>90 s</b><small>rest</small></div>';
    }
    $('chips').innerHTML = chips;

    clearInterval(timerId);
    $('tracker').innerHTML = setCount
      ? `<div class="setrow">${Array.from({ length: setCount }, (_, i) => `<button type="button" class="set" aria-pressed="false">Set ${i + 1}</button>`).join('')}
         <button type="button" class="timer" id="timerBtn">Rest 90 s</button></div>` : '';

    const reps = ex.kind === 'sets' ? w.reps : 0;
    anim = createAnimation($('anim'), n.id, {
      reps,
      onFrame: f => { $('phase').textContent = (reps ? `Rep ${f.rep}/${reps} · ` : '') + f.label; }
    });
    if (!reduced) { anim.play(); $('playBtn').textContent = 'Pause'; }
    else { anim.play(); anim.pause(); $('playBtn').textContent = 'Play'; }
    if (!modal.open) modal.showModal();
  }

  $('playBtn').addEventListener('click', () => {
    if (!anim) return;
    if (anim.isPlaying()) { anim.pause(); $('playBtn').textContent = 'Play'; }
    else { anim.play(); $('playBtn').textContent = 'Pause'; }
  });
  $('tracker').addEventListener('click', e => {
    const s = e.target.closest('button.set');
    if (s) { s.setAttribute('aria-pressed', s.getAttribute('aria-pressed') !== 'true'); return; }
    const t = e.target.closest('#timerBtn');
    if (!t) return;
    clearInterval(timerId);
    let left = 90;
    t.textContent = `Rest ${left} s`;
    timerId = setInterval(() => {
      left--;
      if (left <= 0) { clearInterval(timerId); t.textContent = 'Go! Rest 90 s'; }
      else t.textContent = `Rest ${left} s`;
    }, 1000);
  });
  function closeModal() { if (modal.open) modal.close(); }
  modal.addEventListener('close', () => { if (anim) anim.destroy(); anim = null; clearInterval(timerId); });
  $('mClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // ---- shopping ----
  $('shop').innerHTML = SHOPPING.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');

  renderWeeks(); renderDays(); render();
})();
