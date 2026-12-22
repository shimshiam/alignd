// Align'd Interactive Showcase Demo — Vanilla ES SPA
(function () {
  const STORAGE_KEY = "alignd_showcase_v2_state";
  const START_HOUR = 7;
  const END_HOUR = 23;
  const PX_PER_MIN = 1;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.events && parsed.coach && parsed.calendar) return parsed;
      }
    } catch (_) {}
    return clone(window.ALIGND_INITIAL_DATA);
  }

  let state = loadState();
  let dragState = null;

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const meta = document.getElementById("theme-color-meta");
    if (meta) meta.setAttribute("content", state.theme === "midnight" ? "#0A0F1E" : "#EEF3FA");
  }

  function fmtTime(mins) {
    const clamped = Math.max(0, Math.min(24 * 60, Math.round(mins)));
    const h24 = Math.floor(clamped / 60);
    const m = clamped % 60;
    const ampm = h24 >= 12 && h24 < 24 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return h12 + ":" + String(m).padStart(2, "0") + " " + ampm;
  }

  function fmtTimeShort(mins) {
    const h24 = Math.floor(mins / 60);
    const m = mins % 60;
    const ampm = h24 >= 12 && h24 < 24 ? "p" : "a";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return m === 0 ? h12 + ampm : h12 + ":" + String(m).padStart(2, "0") + ampm;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatCoachMarkdown(str) {
    return esc(str)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .split("\n").join("<br>");
  }

  function toast(msg) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () { el.remove(); }, 2800);
  }

  function closeModal() {
    const root = document.getElementById("modal-root");
    if (root) root.innerHTML = "";
  }

  function openModal(html) {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = '<div class="modal-backdrop" data-close-modal="1"><div class="modal" role="dialog" aria-modal="true">' + html + '</div></div>';
    root.querySelector(".modal-backdrop").addEventListener("click", function (e) {
      if (e.target.dataset.closeModal === "1") closeModal();
    });
  }

  function computeKeptStats() {
    const total = state.commitments.length || 1;
    const kept = state.commitments.filter(function (c) { return c.status === "kept"; }).length;
    const moved = state.commitments.filter(function (c) { return c.status === "moved"; }).length;
    return { kept: kept, moved: moved, total: total, pct: Math.round((kept / total) * 100) };
  }

  function getTodayEvents() {
    return state.events
      .filter(function (e) { return e.day === state.todayIndex; })
      .sort(function (a, b) { return a.start - b.start; });
  }

  function render() {
    applyTheme();
    const pendingReqCount = state.requests.length;
    const app = document.getElementById("app");

    let pageHtml = "";
    if (state.activeTab === "today") pageHtml = renderToday();
    else if (state.activeTab === "calendar") pageHtml = renderCalendar();
    else if (state.activeTab === "work") pageHtml = renderWork();
    else if (state.activeTab === "coach") pageHtml = renderCoach();

    app.innerHTML = [
      '<div class="shell">',
      '  <header class="topbar">',
      '    <div class="topbar-inner">',
      '      <div class="brand">',
      '        <img src="icons/logo.svg" alt="Align’d">',
      '        <span>Align’d</span>',
      '        <span class="demo-pill">Interactive Demo · Sample Data</span>',
      '      </div>',
      '      <nav class="nav-tabs" aria-label="Primary navigation">',
      '        <button class="nav-tab ' + (state.activeTab === "today" ? "active" : "") + '" data-tab="today">Today' + (pendingReqCount ? ' <span class="nav-badge">' + pendingReqCount + '</span>' : '') + '</button>',
      '        <button class="nav-tab ' + (state.activeTab === "calendar" ? "active" : "") + '" data-tab="calendar">Calendar</button>',
      '        <button class="nav-tab ' + (state.activeTab === "work" ? "active" : "") + '" data-tab="work">Work &amp; Goals</button>',
      '        <button class="nav-tab ' + (state.activeTab === "coach" ? "active" : "") + '" data-tab="coach">Ask Coach</button>',
      '      </nav>',
      '      <div class="top-actions">',
      '        <button class="btn btn-sm" id="btn-theme" title="Toggle Daylight / Midnight theme">' + (state.theme === "midnight" ? "☀ Daylight" : "☾ Midnight") + '</button>',
      '        <button class="btn btn-primary btn-sm" id="btn-new-block">+ Block</button>',
      '        <button class="btn btn-ghost btn-sm hide-sm" id="btn-reset" title="Reset sample data">Reset</button>',
      '      </div>',
      '    </div>',
      '  </header>',
      '  <main class="main">' + pageHtml + '</main>',
      '  <nav class="mobile-nav" aria-label="Mobile navigation">',
      '    <button class="mobile-nav-btn ' + (state.activeTab === "today" ? "active" : "") + '" data-tab="today"><span>◉</span>Today</button>',
      '    <button class="mobile-nav-btn ' + (state.activeTab === "calendar" ? "active" : "") + '" data-tab="calendar"><span>▦</span>Calendar</button>',
      '    <button class="mobile-nav-btn ' + (state.activeTab === "work" ? "active" : "") + '" data-tab="work"><span>✓</span>Work</button>',
      '    <button class="mobile-nav-btn ' + (state.activeTab === "coach" ? "active" : "") + '" data-tab="coach"><span>✦</span>Coach</button>',
      '  </nav>',
      '</div>'
    ].join("\n");

    bindGlobalEvents();
    if (state.activeTab === "today") bindTodayEvents();
    else if (state.activeTab === "calendar") bindCalendarEvents();
    else if (state.activeTab === "work") bindWorkEvents();
    else if (state.activeTab === "coach") bindCoachEvents();
  }

  function renderToday() {
    const stats = computeKeptStats();
    const todayEvents = getTodayEvents();
    const hrsPct = Math.min(100, Math.round((state.user.loggedHours / state.user.weeklyTargetHours) * 100));

    let schedRows = "";
    for (let i = 0; i < todayEvents.length; i++) {
      const ev = todayEvents[i];
      const isNow = state.nowMinutes >= ev.start && state.nowMinutes < ev.end;
      const minsLeft = Math.max(1, ev.end - state.nowMinutes);
      schedRows += '<div class="sched-row ' + (isNow ? "is-now " : "") + (ev.cat === "shared" ? "is-partner " : "") + (ev.done ? "is-done" : "") + '" data-ev-id="' + ev.id + '">' +
        '<div class="sched-time">' + fmtTime(ev.start) + ' – ' + fmtTime(ev.end) + '</div>' +
        '<div class="sched-main">' +
        '  <button class="check-btn ' + (ev.done ? "kept" : "") + '" data-toggle-ev="' + ev.id + '" title="Toggle done">' + (ev.done ? "✓" : "") + '</button>' +
        '  <span class="sched-title">' + esc(ev.title) + '</span>' +
        (isNow ? '  <span class="pill pill-accent">NOW · ' + minsLeft + 'm left</span>' : '') +
        '  <span class="sched-tag hide-sm">' + esc(ev.project) + '</span>' +
        '</div>' +
        '<button class="btn btn-xs" data-open-ev="' + ev.id + '">Open</button>' +
      '</div>';

      if (i < todayEvents.length - 1) {
        const next = todayEvents[i + 1];
        const gap = next.start - ev.end;
        if (gap >= 30) {
          schedRows += '<div class="sched-gap"><span>Open gap · ' + fmtTime(ev.end) + ' – ' + fmtTime(next.start) + ' (' + gap + 'm)</span>' +
            '<button class="btn btn-ghost btn-xs" data-fill-gap="' + ev.end + ':' + next.start + '">+ Schedule</button></div>';
        }
      }
    }

    const commitRows = state.commitments.map(function (c) {
      const cls = c.status === "kept" ? "kept" : c.status === "moved" ? "moved" : "";
      const sym = c.status === "kept" ? "✓" : c.status === "moved" ? "→" : "";
      const pillCls = c.status === "kept" ? "pill-green" : c.status === "moved" ? "pill-amber" : "";
      const label = c.status === "kept" ? "Kept" : c.status === "moved" ? "Moved" : "Pending";
      return '<div class="commit-row"><div class="commit-left">' +
        '<button class="check-btn ' + cls + '" data-cycle-commit="' + c.id + '" title="Cycle Kept / Moved / Pending">' + sym + '</button>' +
        '<span class="commit-text ' + (c.status === "kept" ? "kept" : "") + '">' + esc(c.text) + '</span>' +
        '</div><span class="pill ' + pillCls + '">' + label + '</span></div>';
    }).join("");

    const reqHtml = state.requests.length ? state.requests.map(function (r) {
      return '<div class="req-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
        '  <strong style="font-size:13.5px;">' + esc(r.from) + ' · ' + esc(r.title) + '</strong>' +
        '  <span class="pill pill-green">' + esc(r.conflict) + '</span>' +
        '</div>' +
        '<div style="font-size:12.5px;color:var(--ink-2);">' + fmtTime(r.start) + ' – ' + fmtTime(r.end) + ' (' + r.duration + 'm) · “' + esc(r.note) + '”</div>' +
        '<div class="req-actions">' +
        '  <button class="btn btn-primary btn-xs" data-accept-req="' + r.id + '">✓ Accept &amp; Add to Calendar</button>' +
        '  <button class="btn btn-xs" data-suggest-req="' + r.id + '">Suggest 3:30 PM</button>' +
        '  <button class="btn btn-ghost btn-xs" data-decline-req="' + r.id + '">Decline</button>' +
        '</div></div>';
    }).join("") : '<div style="font-size:12.5px;color:var(--ink-3);padding:6px 2px;">All time requests handled. Your partner calendar is in sync.</div>';

    const contactsHtml = state.contacts.map(function (p) {
      return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-glass);">' +
        '<div style="display:flex;align-items:center;gap:8px;min-width:0;">' +
        '  <span class="dot ' + p.dot + '"></span>' +
        '  <div><div style="font-weight:650;font-size:12.5px;">' + esc(p.name) + ' <span style="font-weight:500;color:var(--ink-3);">· ' + esc(p.status) + '</span></div>' +
        '  <div style="font-size:11.5px;color:var(--ink-3);">' + esc(p.detail) + '</div></div>' +
        '</div><span class="pill">' + esc(p.share) + '</span></div>';
    }).join("");

    const winChips = state.partner.sharedWindows.map(function (w) {
      return '<button class="window-chip" data-book-window="' + w.start + ':' + w.end + '">+ ' + esc(w.label) + '</button>';
    }).join("");

    return '<section class="card partner-banner">' +
      '<div class="partner-left">' +
      '  <div class="avatar">' + esc(state.partner.initials) + '</div>' +
      '  <div>' +
      '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '      <strong>' + esc(state.partner.name) + '</strong>' +
      '      <span class="pill pill-partner"><span class="dot dot-partner"></span> ' + esc(state.partner.statusDetail) + '</span>' +
      '      <span class="card-sub">Tue, Dec 2 · 10:18 AM</span>' +
      '    </div>' +
      '    <div class="window-chips" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:650;color:var(--ink-3);">Shared free windows:</span>' + winChips + '</div>' +
      '  </div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '  <button class="btn btn-sm" id="btn-morning-checkin">☀ Morning Check-in ' + (state.user.morningDone ? "✓" : "") + '</button>' +
      '  <button class="btn btn-partner btn-sm" id="btn-evening-reflect">☾ Evening Reflection ' + (state.user.eveningDone ? "✓" : "") + '</button>' +
      '</div>' +
    '</section>' +
    '<section class="acc-strip">' +
      '<div class="card metric-card"><span class="metric-label">Today’s Commitments</span><div class="metric-val">' + stats.kept + ' / ' + stats.total + ' <span class="pill pill-green">' + stats.pct + '%</span></div><div class="progress-track"><div class="progress-fill green" style="width:' + stats.pct + '%"></div></div><span class="metric-sub">' + stats.moved + ' moved · tap any promise to update</span></div>' +
      '<div class="card metric-card"><span class="metric-label">Kept Streak</span><div class="metric-val">' + state.user.streakDays + ' days <span class="pill pill-accent">' + state.user.keptRate30d + '% 30d</span></div><span class="metric-sub">Moved items tracked as moved, not missed</span></div>' +
      '<div class="card metric-card"><span class="metric-label">Weekly Work Hours</span><div class="metric-val">' + state.user.loggedHours.toFixed(1) + 'h <span style="font-size:13px;font-weight:600;color:var(--ink-3);">/ ' + state.user.weeklyTargetHours + 'h</span></div><div class="progress-track"><div class="progress-fill" style="width:' + hrsPct + '%"></div></div><span class="metric-sub">Countable blocks + logged sessions</span></div>' +
      '<div class="card metric-card"><span class="metric-label">Partner Momentum</span><div class="metric-val">' + state.partner.loggedHours.toFixed(1) + 'h <span class="pill pill-partner">' + state.partner.streakDays + 'd streak</span></div><div class="progress-track"><div class="progress-fill partner" style="width:' + Math.round((state.partner.loggedHours / state.partner.weeklyTargetHours) * 100) + '%"></div></div><span class="metric-sub">Sam · 2 mutual free windows today</span></div>' +
    '</section>' +
    '<div class="today-grid">' +
      '<section class="card">' +
      '  <div class="card-head"><div><div class="card-title">Today’s Schedule <span class="pill pill-accent">' + todayEvents.length + ' blocks</span></div><div class="card-sub">Full start–end times · evening blocks through 11:00 PM</div></div><button class="btn btn-xs" id="btn-jump-cal">Open Week Grid →</button></div>' +
      '  <div class="schedule-list">' + schedRows + '</div>' +
      '</section>' +
      '<div class="stack">' +
      '  <section class="card">' +
      '    <div class="card-head"><div><div class="card-title">Said vs. Did · Today</div><div class="card-sub">Focus: “' + esc(state.user.intention) + '”</div></div><span class="pill pill-green">' + esc(state.user.energy) + '</span></div>' +
      '    <div class="commit-list">' + commitRows + '</div>' +
      '    <form id="form-add-commit" style="display:flex;gap:7px;margin-top:10px;"><input class="input" id="inp-new-commit" placeholder="Add a commitment for today..." style="padding:7px 10px;font-size:12.5px;"><button class="btn btn-sm" type="submit">Add</button></form>' +
      '  </section>' +
      '  <section class="card"><div class="card-head"><div class="card-title">Waiting on You <span class="pill pill-partner">' + state.requests.length + '</span></div><span class="card-sub">Conflict-checked automatically</span></div>' + reqHtml + '</section>' +
      '  <section class="card"><div class="card-head"><div class="card-title">Circle Presence &amp; Sharing</div><span class="card-sub">5 privacy tiers per person</span></div><div>' + contactsHtml + '</div></section>' +
      '</div>' +
    '</div>';
  }

  function renderCalendar() {
    const snap = state.calendar.snap;
    const totalHeight = (END_HOUR - START_HOUR) * 60 * PX_PER_MIN;
    let bodyHtml = "";

    if (state.calendar.view === "week") {
      const timeLabels = [];
      for (let h = START_HOUR; h <= END_HOUR; h++) {
        const top = (h - START_HOUR) * 60 * PX_PER_MIN;
        timeLabels.push('<div class="cal-time-label" style="top:' + top + 'px">' + fmtTimeShort(h * 60) + '</div>');
      }

      const dayCols = state.days.map(function (d) {
        const myEvs = state.events.filter(function (e) { return e.day === d.idx; });
        const samEvs = state.calendar.partnerOverlay ? state.partnerEvents.filter(function (e) { return e.day === d.idx; }) : [];

        const evHtml = myEvs.map(function (e) {
          const top = Math.max(0, (e.start - START_HOUR * 60) * PX_PER_MIN);
          const height = Math.max(24, (e.end - e.start) * PX_PER_MIN - 2);
          const overlapsPartner = samEvs.some(function (p) { return p.start < e.end && p.end > e.start; });
          return '<div class="cal-event cat-' + e.cat + (overlapsPartner ? " has-overlap" : "") + '" style="top:' + top + 'px;height:' + height + 'px" data-open-ev="' + e.id + '">' +
            '<div class="cal-ev-title">' + esc(e.title) + '</div>' +
            '<div class="cal-ev-time">' + fmtTimeShort(e.start) + '–' + fmtTimeShort(e.end) + '</div></div>';
        }).join("");

        const partnerHtml = samEvs.map(function (p) {
          const top = Math.max(0, (p.start - START_HOUR * 60) * PX_PER_MIN);
          const height = Math.max(24, (p.end - p.start) * PX_PER_MIN - 2);
          const overlapsMe = myEvs.some(function (e) { return e.start < p.end && e.end > p.start; });
          return '<div class="cal-event is-partner-ev' + (overlapsMe ? " has-overlap" : "") + '" style="top:' + top + 'px;height:' + height + 'px" title="' + esc(p.title) + '">' +
            '<div class="cal-ev-title">' + esc(p.title) + '</div>' +
            '<div class="cal-ev-time">' + fmtTimeShort(p.start) + '–' + fmtTimeShort(p.end) + '</div></div>';
        }).join("");

        let sharedSlotsHtml = "";
        if (state.calendar.showSharedSlots && d.idx === state.todayIndex) {
          sharedSlotsHtml = state.partner.sharedWindows.map(function (w) {
            const top = (w.start - START_HOUR * 60) * PX_PER_MIN;
            const height = (w.end - w.start) * PX_PER_MIN;
            return '<div class="cal-shared-slot" style="top:' + top + 'px;height:' + height + 'px">✓ Both Free · ' + fmtTimeShort(w.start) + '–' + fmtTimeShort(w.end) + '</div>';
          }).join("");
        }

        const nowLine = d.idx === state.todayIndex
          ? '<div class="cal-now-line" style="top:' + ((state.nowMinutes - START_HOUR * 60) * PX_PER_MIN) + 'px"></div>'
          : "";

        return '<div class="cal-day-col snap-' + snap + '" data-day-col="' + d.idx + '" style="height:' + totalHeight + 'px">' +
          sharedSlotsHtml + partnerHtml + evHtml + nowLine + '</div>';
      }).join("");

      const headDays = state.days.map(function (d) {
        return '<div class="cal-day-col-head ' + (d.idx === state.todayIndex ? "is-today" : "") + '">' + d.short + ' ' + d.num + '</div>';
      }).join("");

      bodyHtml = '<div class="cal-days-head"><div class="cal-day-col-head" style="border-left:none;color:var(--ink-3);">' + snap + 'm grid</div>' + headDays + '</div>' +
        '<div class="cal-scroll" id="cal-scroll"><div class="cal-body"><div class="cal-times" style="height:' + totalHeight + 'px">' + timeLabels.join("") + '</div>' + dayCols + '</div></div>';
    } else {
      const cells = [];
      for (let dayNum = 1; dayNum <= 28; dayNum++) {
        const dayIdx = (dayNum - 1) % 7;
        const evs = dayNum <= 7 ? state.events.filter(function (e) { return e.day === dayIdx; }) : [];
        const pills = evs.slice(0, 3).map(function (e) {
          return '<div class="month-pill" data-open-ev="' + e.id + '">' + fmtTimeShort(e.start) + ' ' + esc(e.title) + '</div>';
        }).join("");
        cells.push('<div class="month-cell ' + (dayNum === 2 ? "is-today" : "") + '">' +
          '<div class="month-day-num">Dec ' + dayNum + (dayNum === 2 ? ' <span class="pill pill-accent" style="padding:1px 6px;font-size:10px;">Today</span>' : '') + '</div>' +
          pills + (evs.length > 3 ? '<div style="font-size:10.5px;color:var(--ink-3);">+' + (evs.length - 3) + ' more</div>' : '') + '</div>');
      }
      bodyHtml = '<div class="month-grid">' + cells.join("") + '</div>';
    }

    return '<div class="cal-toolbar">' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '  <h2 style="margin:0;font-size:17px;letter-spacing:-0.02em;">' + esc(state.weekLabel) + '</h2>' +
      '  <div class="seg">' +
      '    <button class="seg-btn ' + (state.calendar.view === "week" ? "active" : "") + '" data-cal-view="week">Week</button>' +
      '    <button class="seg-btn ' + (state.calendar.view === "month" ? "active" : "") + '" data-cal-view="month">Month</button>' +
      '  </div>' +
      '  <div class="seg" title="Grid & drag snap increment">' +
      '    <button class="seg-btn ' + (snap === 15 ? "active" : "") + '" data-cal-snap="15">Snap 15m</button>' +
      '    <button class="seg-btn ' + (snap === 30 ? "active" : "") + '" data-cal-snap="30">Snap 30m</button>' +
      '  </div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '  <button class="btn btn-sm ' + (state.calendar.partnerOverlay ? "btn-partner" : "") + '" id="btn-toggle-partner"><span class="dot dot-partner"></span> Partner Overlay: ' + (state.calendar.partnerOverlay ? "ON" : "OFF") + '</button>' +
      '  <button class="btn btn-sm ' + (state.calendar.showSharedSlots ? "btn-green" : "") + '" id="btn-toggle-shared">✦ Shared Free Slots</button>' +
      '  <span class="card-sub hide-sm">Drag any slot to create · 7 AM – 11 PM</span>' +
      '</div>' +
    '</div>' +
    '<section class="card cal-wrap">' + bodyHtml + '</section>';
  }

  function renderWork() {
    const projCards = state.projects.map(function (p) {
      const pct = Math.min(100, Math.round((p.hoursLogged / p.hoursTarget) * 100));
      const fillClass = p.color === "green" ? "green" : p.color === "partner" ? "partner" : "";
      const tasks = p.tasks.map(function (t) {
        return '<div class="task-row"><button class="check-btn ' + (t.done ? "kept" : "") + '" data-toggle-task="' + p.id + ':' + t.id + '">' + (t.done ? "✓" : "") + '</button>' +
          '<span style="' + (t.done ? "text-decoration:line-through;color:var(--ink-3);" : "") + '">' + esc(t.title) + '</span></div>';
      }).join("");
      return '<div class="proj-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><strong style="font-size:13.5px;">' + esc(p.name) + '</strong><span class="pill">' + p.hoursLogged.toFixed(1) + 'h / ' + p.hoursTarget + 'h</span></div>' +
        '<div class="progress-track"><div class="progress-fill ' + fillClass + '" style="width:' + pct + '%"></div></div>' +
        '<div style="margin-top:2px;">' + tasks + '</div></div>';
    }).join("");

    const goalCards = state.goals.map(function (g) {
      const sum = g.krs.reduce(function (acc, kr) { return acc + Math.min(100, (kr.current / kr.target) * 100); }, 0);
      const avgPct = Math.round(sum / (g.krs.length || 1));
      const krs = g.krs.map(function (kr) {
        return '<div class="kr-row"><span>' + esc(kr.label) + '</span>' +
          '<div style="display:flex;align-items:center;gap:5px;">' +
          '  <button class="btn btn-xs" data-step-kr="' + g.id + ':' + kr.id + ':-1">−</button>' +
          '  <strong style="font-variant-numeric:tabular-nums;min-width:44px;text-align:center;">' + kr.current + '/' + kr.target + '</strong>' +
          '  <button class="btn btn-xs" data-step-kr="' + g.id + ':' + kr.id + ':1">+</button>' +
          '</div></div>';
      }).join("");
      return '<div class="goal-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
        '  <div><strong style="font-size:13.5px;">' + esc(g.title) + '</strong><span class="card-sub" style="margin-left:6px;">Due ' + esc(g.due) + '</span></div>' +
        '  <div style="display:flex;align-items:center;gap:6px;"><span class="pill pill-accent">' + avgPct + '%</span><button class="btn btn-ghost btn-xs" data-del-goal="' + g.id + '" title="Delete goal">✕</button></div>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill green" style="width:' + avgPct + '%"></div></div>' + krs + '</div>';
    }).join("");

    const hmCols = state.heatmap.map(function (week, wIdx) {
      const tiles = week.map(function (val, dIdx) {
        return '<div class="hm-tile ' + val + '" title="Week ' + (wIdx + 1) + ', Day ' + (dIdx + 1) + ': ' + val + '"></div>';
      }).join("");
      return '<div class="hm-col">' + tiles + '</div>';
    }).join("");

    return '<div class="work-top-grid">' +
      '<section class="card"><div class="card-head"><div><div class="card-title">Projects &amp; Weekly Hours</div><div class="card-sub">One hours rule: completed blocks + logged sessions</div></div><button class="btn btn-xs" id="btn-add-task">+ Quick Task</button></div><div class="project-grid">' + projCards + '</div></section>' +
      '<section class="card"><div class="card-head"><div><div class="card-title">Quarterly Goals &amp; Key Results</div><div class="card-sub">Tap + / − to update live progress</div></div><button class="btn btn-xs btn-primary" id="btn-new-goal">+ New Goal</button></div><div class="stack" style="gap:10px;">' + goalCards + '</div></section>' +
    '</div>' +
    '<section class="card">' +
      '<div class="card-head"><div><div class="card-title">12-Week Accountability Tracker · “Said vs. Did”</div><div class="card-sub">Rescheduled commitments are tracked honestly as Moved, never lumped into Missed</div></div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span class="pill pill-green">Alex: 91% kept · 14d streak</span><span class="pill pill-partner">Sam: 89% kept · 12d streak</span></div></div>' +
      '<div class="hm-split"><div class="heatmap-wrap"><div class="heatmap-grid">' + hmCols + '</div>' +
      '<div class="hm-legend">' +
      '  <span><span class="hm-swatch" style="background:var(--green);"></span>All kept</span>' +
      '  <span><span class="hm-swatch" style="background:rgba(16,185,129,0.52);"></span>Mostly kept</span>' +
      '  <span><span class="hm-swatch" style="background:var(--amber);"></span>Moved (rescheduled)</span>' +
      '  <span><span class="hm-swatch" style="background:var(--red-soft);border:1px solid rgba(239,68,68,0.4);"></span>Missed</span>' +
      '  <span><span class="hm-swatch" style="background:var(--tile-empty);"></span>Rest / Upcoming</span>' +
      '</div></div>' +
      '<div class="hm-stats-box">' +
      '  <div class="hm-mini"><div class="metric-label">Kept (12w)</div><div style="font-size:20px;font-weight:750;margin-top:2px;color:var(--green);">68 days</div><div class="card-sub">91% completion rate</div></div>' +
      '  <div class="hm-mini"><div class="metric-label">Moved Honestly</div><div style="font-size:20px;font-weight:750;margin-top:2px;color:var(--amber);">6 days</div><div class="card-sub">Rescheduled, never hidden</div></div>' +
      '  <div class="hm-mini"><div class="metric-label">Current Streak</div><div style="font-size:20px;font-weight:750;margin-top:2px;">14 days</div><div class="card-sub">Sam: 12 days active</div></div>' +
      '  <div class="hm-mini"><div class="metric-label">Weekly Pace</div><div style="font-size:20px;font-weight:750;margin-top:2px;color:var(--accent);">18.5h / 24h</div><div class="card-sub">+1.5h ahead of Tue target</div></div>' +
      '</div></div>' +
    '</section>';
  }

  function renderCoach() {
    const activeSession = state.coach.sessions.find(function (s) { return s.id === state.coach.activeSessionId; }) || state.coach.sessions[0];
    const budgetPct = Math.min(100, Math.round((state.coach.budgetUsed / state.coach.budgetLimit) * 100));

    const msgsHtml = activeSession.messages.map(function (m) {
      const act = m.action ? '<div class="msg-action-bar"><button class="btn btn-primary btn-xs" data-coach-action="' + m.action.type + '">' + esc(m.action.label) + '</button></div>' : '';
      return '<div class="msg ' + (m.role === "user" ? "msg-user" : "msg-coach") + '">' +
        '<div>' + formatCoachMarkdown(m.text) + '</div>' + act +
        '<div class="msg-meta" style="' + (m.role === "user" ? "color:rgba(255,255,255,0.75);" : "") + '"><span>' + esc(m.time) + '</span>' + (m.meta ? '<span>· ' + esc(m.meta) + '</span>' : '') + '</div></div>';
    }).join("");

    const visItems = [
      { key: "myCalendar", label: "My Calendar & Open Gaps" },
      { key: "partnerAvailability", label: "Partner Availability (Sam)" },
      { key: "workAndGoals", label: "Projects, Hours & Goals" },
      { key: "commitments", label: "Daily Commitments & Streaks" },
      { key: "externalImports", label: "Read-only External Imports" }
    ];

    const visHtml = visItems.map(function (v) {
      return '<div class="toggle-row"><span>' + esc(v.label) + '</span><button class="switch ' + (state.coach.visibility[v.key] ? "on" : "") + '" data-vis-key="' + v.key + '" aria-label="Toggle ' + esc(v.label) + '"></button></div>';
    }).join("");

    const logRows = state.coach.activityLog.map(function (a) {
      return '<div class="cost-row"><div><div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(a.prompt) + '</div>' +
        '<div style="color:var(--ink-3);font-size:10.5px;">' + esc(a.tokens) + ' tok · ' + esc(a.latency) + ' · ' + esc(a.time) + '</div></div>' +
        '<div style="font-weight:700;font-variant-numeric:tabular-nums;color:var(--accent);">$' + a.cost.toFixed(3) + '</div></div>';
    }).join("");

    const activeSessions = state.coach.sessions.filter(function (s) { return !s.archived; });
    const sessionRows = activeSessions.map(function (s) {
      return '<div class="session-row ' + (s.id === activeSession.id ? "active" : "") + '" data-select-session="' + s.id + '">' +
        '<div style="min-width:0;"><div style="font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(s.title) + '</div>' +
        '<div style="font-size:10.5px;color:var(--ink-3);">' + s.messages.length + ' msgs · ' + esc(s.updated) + '</div></div>' +
        (activeSessions.length > 1 ? '<button class="btn btn-ghost btn-xs" data-archive-session="' + s.id + '" title="Archive thread">✕</button>' : '') + '</div>';
    }).join("");

    return '<div class="coach-layout">' +
      '<section class="card coach-chat-card">' +
      '  <div class="coach-chat-head">' +
      '    <div style="display:flex;align-items:center;gap:10px;"><div class="avatar avatar-self" style="width:32px;height:32px;border-radius:10px;">✦</div><div><div style="font-weight:700;font-size:14px;">Align’d Coach</div><div style="font-size:11.5px;color:var(--ink-3);">' + esc(state.coach.model) + ' · Reads only enabled context</div></div></div>' +
      '    <span class="pill ' + (state.coach.enabled ? "pill-green" : "pill-amber") + '"><span class="dot ' + (state.coach.enabled ? "dot-green" : "dot-amber") + '"></span>' + (state.coach.enabled ? "Active" : "Paused") + '</span>' +
      '  </div>' +
      '  <div class="coach-messages" id="coach-messages">' + msgsHtml + '</div>' +
      '  <div class="coach-prompts">' +
      '    <button class="prompt-chip" data-prompt="When are Sam and I both free tomorrow?">When are Sam &amp; I free tomorrow?</button>' +
      '    <button class="prompt-chip" data-prompt="Am I on track for my 24h weekly target?">Am I on track for 24h?</button>' +
      '    <button class="prompt-chip" data-prompt="Rebalance my afternoon around deep work">Rebalance my afternoon</button>' +
      '    <button class="prompt-chip" data-prompt="Draft my evening check-in summary">Draft evening summary</button>' +
      '  </div>' +
      '  <form class="coach-composer" id="form-coach">' +
      '    <input class="input" id="inp-coach" placeholder="' + (state.coach.enabled ? "Ask about schedules, partner windows, hours, or commitments..." : "Coach is paused — toggle Active in the rail to resume") + '" ' + (state.coach.enabled ? "" : "disabled") + '>' +
      '    <button class="btn btn-primary" type="submit" ' + (state.coach.enabled ? "" : "disabled") + '>Send</button>' +
      '  </form>' +
      '</section>' +
      '<aside class="stack">' +
      '  <section class="card rail-section">' +
      '    <div class="toggle-row" style="padding-top:0;"><div><div style="font-weight:700;font-size:13px;">AI Accountability Coach</div><div style="font-size:11.5px;color:var(--ink-3);">Master toggle &amp; monthly spend cap</div></div><button class="switch ' + (state.coach.enabled ? "on" : "") + '" id="sw-coach-enabled" aria-label="Toggle AI Coach"></button></div>' +
      '    <div style="margin-top:10px;"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:650;"><span>Monthly Budget</span><span style="font-variant-numeric:tabular-nums;">$' + state.coach.budgetUsed.toFixed(2) + ' / $' + state.coach.budgetLimit.toFixed(2) + '</span></div><div class="progress-track"><div class="progress-fill" style="width:' + budgetPct + '%"></div></div></div>' +
      '  </section>' +
      '  <section class="card rail-section"><div class="card-title" style="font-size:13px;margin-bottom:6px;">What Coach Can See</div><div class="card-sub" style="margin-bottom:8px;">Changes apply immediately to every reply</div>' + visHtml + '</section>' +
      '  <section class="card rail-section"><div class="card-head" style="margin-bottom:8px;"><div class="card-title" style="font-size:13px;">Token &amp; Cost Activity</div><span class="pill">' + state.coach.activityLog.length + ' calls</span></div><div class="cost-log">' + logRows + '</div></section>' +
      '  <section class="card rail-section"><div class="card-head" style="margin-bottom:8px;"><div class="card-title" style="font-size:13px;">Coach Threads</div><button class="btn btn-xs" id="btn-new-thread">+ New</button></div><div class="stack" style="gap:6px;">' + sessionRows + '</div></section>' +
      '</aside>' +
    '</div>';
  }

  function showBlockModal(prefill) {
    const p = prefill || {};
    const existing = p.id ? state.events.find(function (e) { return e.id === p.id; }) : null;
    const day = existing ? existing.day : (p.day !== undefined ? p.day : state.todayIndex);
    const start = existing ? existing.start : (p.start !== undefined ? p.start : 11 * 60 + 30);
    const end = existing ? existing.end : (p.end !== undefined ? p.end : start + 60);
    const title = existing ? existing.title : (p.title || "");
    const project = existing ? existing.project : (p.project || state.projects[0].name);
    const cat = existing ? existing.cat : (p.cat || "deep");
    const countsHours = existing ? existing.countsHours : true;

    const timeOptions = [];
    for (let m = START_HOUR * 60; m <= END_HOUR * 60; m += 15) {
      timeOptions.push('<option value="' + m + '">' + fmtTime(m) + '</option>');
    }
    const dayOpts = state.days.map(function (d) {
      return '<option value="' + d.idx + '" ' + (d.idx === day ? "selected" : "") + '>' + d.full + '</option>';
    }).join("");
    const projOpts = state.projects.map(function (pr) {
      return '<option value="' + esc(pr.name) + '" ' + (pr.name === project ? "selected" : "") + '>' + esc(pr.name) + '</option>';
    }).join("");

    openModal(
      '<div style="display:flex;align-items:center;justify-content:space-between;"><h3 style="margin:0;font-size:16px;">' + (existing ? "Edit Time Block" : "New Time Block") + '</h3><button class="btn btn-ghost btn-xs" data-close-modal="1">✕</button></div>' +
      '<form id="form-block" class="stack" style="gap:11px;">' +
      '  <div><label class="field-label">Title</label><input class="input" name="title" value="' + esc(title) + '" placeholder="e.g., Deep Work · Sync Engine" required></div>' +
      '  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">' +
      '    <div><label class="field-label">Day</label><select class="input" name="day">' + dayOpts + '</select></div>' +
      '    <div><label class="field-label">Start</label><select class="input" name="start">' + timeOptions.join("") + '</select></div>' +
      '    <div><label class="field-label">End</label><select class="input" name="end">' + timeOptions.join("") + '</select></div>' +
      '  </div>' +
      '  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
      '    <div><label class="field-label">Project</label><select class="input" name="project">' + projOpts + '</select></div>' +
      '    <div><label class="field-label">Type</label><select class="input" name="cat"><option value="deep" ' + (cat === "deep" ? "selected" : "") + '>Deep Work</option><option value="shared" ' + (cat === "shared" ? "selected" : "") + '>Shared w/ Partner</option><option value="admin" ' + (cat === "admin" ? "selected" : "") + '>Admin / Triage</option></select></div>' +
      '  </div>' +
      '  <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;cursor:pointer;"><input type="checkbox" name="countsHours" ' + (countsHours ? "checked" : "") + '> Counts toward weekly work hours (' + state.user.weeklyTargetHours + 'h target)</label>' +
      '  <div style="display:flex;justify-content:space-between;gap:8px;margin-top:4px;">' +
      (existing ? '<button type="button" class="btn btn-xs" style="color:var(--red);" id="btn-del-block">Delete Block</button>' : '<span></span>') +
      '    <div style="display:flex;gap:8px;"><button type="button" class="btn btn-sm" data-close-modal="1">Cancel</button><button type="submit" class="btn btn-primary btn-sm">' + (existing ? "Save Changes" : "Add Block") + '</button></div>' +
      '  </div>' +
      '</form>'
    );

    const form = document.getElementById("form-block");
    form.start.value = String(start);
    form.end.value = String(Math.max(start + 15, end));

    const delBtn = document.getElementById("btn-del-block");
    if (delBtn && existing) {
      delBtn.addEventListener("click", function () {
        state.events = state.events.filter(function (e) { return e.id !== existing.id; });
        saveState(); closeModal(); toast("Block removed"); render();
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const s = parseInt(form.start.value, 10);
      const en = Math.max(s + 15, parseInt(form.end.value, 10));
      const payload = {
        id: existing ? existing.id : "e" + Date.now(),
        day: parseInt(form.day.value, 10),
        start: s, end: en,
        title: form.title.value.trim(),
        project: form.project.value,
        cat: form.cat.value,
        countsHours: form.countsHours.checked,
        done: existing ? existing.done : false,
        owner: "self"
      };
      if (existing) {
        const idx = state.events.findIndex(function (x) { return x.id === existing.id; });
        if (idx >= 0) state.events[idx] = payload;
      } else {
        state.events.push(payload);
      }
      saveState(); closeModal();
      toast(existing ? "Block updated" : "Added “" + payload.title + "” (" + fmtTime(s) + "–" + fmtTime(en) + ")");
      render();
    });
  }

  function showMorningCheckinModal() {
    const energies = ["High Energy", "Focused", "Steady", "Low Battery"];
    let selectedEnergy = state.user.energy;
    const chips = energies.map(function (en) {
      return '<button type="button" class="tap-chip ' + (en === selectedEnergy ? "selected" : "") + '" data-energy="' + en + '">' + en + '</button>';
    }).join("");

    openModal(
      '<div style="display:flex;align-items:center;justify-content:space-between;"><h3 style="margin:0;font-size:16px;">☀ Morning Check-in</h3><button class="btn btn-ghost btn-xs" data-close-modal="1">✕</button></div>' +
      '<div class="card-sub">Lock your energy and top intention in 15 seconds.</div>' +
      '<div><label class="field-label">How’s your energy this morning?</label><div class="chip-group" id="energy-chips">' + chips + '</div></div>' +
      '<div><label class="field-label">Today’s main intention</label><input class="input" id="inp-intention" value="' + esc(state.user.intention) + '"></div>' +
      '<div><label class="field-label">Add one more commitment (optional)</label><input class="input" id="inp-morning-commit" placeholder="e.g., Send beta invite link to Jordan"></div>' +
      '<div style="display:flex;justify-content:flex-end;gap:8px;"><button class="btn btn-sm" data-close-modal="1">Cancel</button><button class="btn btn-primary btn-sm" id="btn-save-morning">Save Morning Check-in</button></div>'
    );

    document.querySelectorAll("#energy-chips .tap-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedEnergy = btn.dataset.energy;
        document.querySelectorAll("#energy-chips .tap-chip").forEach(function (b) { b.classList.toggle("selected", b === btn); });
      });
    });

    document.getElementById("btn-save-morning").addEventListener("click", function () {
      state.user.energy = selectedEnergy;
      state.user.intention = document.getElementById("inp-intention").value.trim() || state.user.intention;
      state.user.morningDone = true;
      const extra = document.getElementById("inp-morning-commit").value.trim();
      if (extra) state.commitments.push({ id: "c" + Date.now(), text: extra, project: "Launchpad Web", status: "pending" });
      saveState(); closeModal(); toast("Morning Check-in saved ✓"); render();
    });
  }

  function showEveningReflectionModal() {
    const rows = state.commitments.map(function (c) {
      return '<div class="commit-row"><span class="commit-text" style="flex:1;">' + esc(c.text) + '</span>' +
        '<div class="seg">' +
        '  <button type="button" class="seg-btn ' + (c.status === "kept" ? "active" : "") + '" data-ref="' + c.id + ':kept">Kept</button>' +
        '  <button type="button" class="seg-btn ' + (c.status === "moved" ? "active" : "") + '" data-ref="' + c.id + ':moved">Moved</button>' +
        '  <button type="button" class="seg-btn ' + (c.status === "pending" ? "active" : "") + '" data-ref="' + c.id + ':pending">Open</button>' +
        '</div></div>';
    }).join("");

    openModal(
      '<div style="display:flex;align-items:center;justify-content:space-between;"><h3 style="margin:0;font-size:16px;">☾ Evening Reflection</h3><button class="btn btn-ghost btn-xs" data-close-modal="1">✕</button></div>' +
      '<div class="card-sub">Close out what you said you’d do. Moving a promise keeps your record honest.</div>' +
      '<div class="stack" style="gap:8px;">' + rows + '</div>' +
      '<div><label class="field-label">Quick win or note for tomorrow</label><textarea class="input" rows="2" id="inp-evening-note">Calendar snap & grid polish landed cleanly; ready to ship v2 demo.</textarea></div>' +
      '<div style="display:flex;justify-content:flex-end;gap:8px;"><button class="btn btn-sm" data-close-modal="1">Cancel</button><button class="btn btn-primary btn-sm" id="btn-save-evening">Complete Reflection</button></div>'
    );

    document.querySelectorAll("[data-ref]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const parts = btn.dataset.ref.split(":");
        const item = state.commitments.find(function (c) { return c.id === parts[0]; });
        if (item) item.status = parts[1];
        btn.parentElement.querySelectorAll(".seg-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
      });
    });

    document.getElementById("btn-save-evening").addEventListener("click", function () {
      state.user.eveningDone = true;
      saveState(); closeModal(); toast("Evening Reflection logged · Streak protected ✓"); render();
    });
  }

  function bindGlobalEvents() {
    document.querySelectorAll("[data-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeTab = btn.dataset.tab;
        saveState(); render();
      });
    });

    const themeBtn = document.getElementById("btn-theme");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      state.theme = state.theme === "midnight" ? "daylight" : "midnight";
      saveState(); render();
    });

    const nb = document.getElementById("btn-new-block");
    if (nb) nb.addEventListener("click", function () { showBlockModal(); });

    const rst = document.getElementById("btn-reset");
    if (rst) rst.addEventListener("click", function () {
      localStorage.removeItem(STORAGE_KEY);
      state = clone(window.ALIGND_INITIAL_DATA);
      toast("Demo reset to initial sample week");
      render();
    });

    document.querySelectorAll("[data-open-ev]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        showBlockModal({ id: el.dataset.openEv });
      });
    });
  }

  function bindTodayEvents() {
    const mc = document.getElementById("btn-morning-checkin");
    if (mc) mc.addEventListener("click", showMorningCheckinModal);
    const er = document.getElementById("btn-evening-reflect");
    if (er) er.addEventListener("click", showEveningReflectionModal);
    const jc = document.getElementById("btn-jump-cal");
    if (jc) jc.addEventListener("click", function () { state.activeTab = "calendar"; saveState(); render(); });

    document.querySelectorAll("[data-book-window]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const p = btn.dataset.bookWindow.split(":").map(Number);
        showBlockModal({ day: state.todayIndex, start: p[0], end: p[1], title: "Partner Sync w/ Sam", cat: "shared" });
      });
    });

    document.querySelectorAll("[data-fill-gap]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const p = btn.dataset.fillGap.split(":").map(Number);
        showBlockModal({ day: state.todayIndex, start: p[0], end: Math.min(p[1], p[0] + 60) });
      });
    });

    document.querySelectorAll("[data-toggle-ev]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const ev = state.events.find(function (x) { return x.id === btn.dataset.toggleEv; });
        if (ev) { ev.done = !ev.done; saveState(); render(); }
      });
    });

    document.querySelectorAll("[data-cycle-commit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const c = state.commitments.find(function (x) { return x.id === btn.dataset.cycleCommit; });
        if (!c) return;
        const order = ["pending", "kept", "moved"];
        c.status = order[(order.indexOf(c.status) + 1) % order.length];
        saveState(); render();
      });
    });

    const fac = document.getElementById("form-add-commit");
    if (fac) fac.addEventListener("submit", function (e) {
      e.preventDefault();
      const val = document.getElementById("inp-new-commit").value.trim();
      if (!val) return;
      state.commitments.push({ id: "c" + Date.now(), text: val, project: "Launchpad Web", status: "pending" });
      saveState(); toast("Commitment added"); render();
    });

    document.querySelectorAll("[data-accept-req]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const req = state.requests.find(function (r) { return r.id === btn.dataset.acceptReq; });
        if (!req) return;
        state.events.push({
          id: "e" + Date.now(), day: req.day, start: req.start, end: req.end,
          title: req.title + " w/ " + req.from, project: "Launchpad Web", cat: "shared",
          countsHours: true, done: false, owner: "self"
        });
        state.requests = state.requests.filter(function (r) { return r.id !== req.id; });
        saveState(); toast("Accepted · Added “" + req.title + "” at " + fmtTime(req.start)); render();
      });
    });

    document.querySelectorAll("[data-suggest-req]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const req = state.requests.find(function (r) { return r.id === btn.dataset.suggestReq; });
        if (!req) return;
        req.start = 15 * 60 + 30; req.end = 16 * 60;
        req.conflict = "Proposed 3:30 PM · Mutual window";
        saveState(); toast("Suggested 3:30 PM – 4:00 PM to Sam"); render();
      });
    });

    document.querySelectorAll("[data-decline-req]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.requests = state.requests.filter(function (r) { return r.id !== btn.dataset.declineReq; });
        saveState(); toast("Request declined"); render();
      });
    });
  }

  function bindCalendarEvents() {
    document.querySelectorAll("[data-cal-view]").forEach(function (btn) {
      btn.addEventListener("click", function () { state.calendar.view = btn.dataset.calView; saveState(); render(); });
    });

    document.querySelectorAll("[data-cal-snap]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.calendar.snap = parseInt(btn.dataset.calSnap, 10);
        saveState(); toast("Calendar grid snapped to " + state.calendar.snap + "m"); render();
      });
    });

    const tp = document.getElementById("btn-toggle-partner");
    if (tp) tp.addEventListener("click", function () { state.calendar.partnerOverlay = !state.calendar.partnerOverlay; saveState(); render(); });

    const ts = document.getElementById("btn-toggle-shared");
    if (ts) ts.addEventListener("click", function () { state.calendar.showSharedSlots = !state.calendar.showSharedSlots; saveState(); render(); });

    document.querySelectorAll("[data-day-col]").forEach(function (col) {
      col.addEventListener("mousedown", function (e) {
        if (e.target.closest(".cal-event")) return;
        const rect = col.getBoundingClientRect();
        const snap = state.calendar.snap;
        const startRaw = START_HOUR * 60 + (e.clientY - rect.top) / PX_PER_MIN;
        const startSnap = Math.max(START_HOUR * 60, Math.min(END_HOUR * 60 - snap, Math.floor(startRaw / snap) * snap));

        const preview = document.createElement("div");
        preview.className = "cal-drag-preview";
        col.appendChild(preview);

        dragState = { day: parseInt(col.dataset.dayCol, 10), rect: rect, startSnap: startSnap, endSnap: startSnap + snap, preview: preview };

        function updatePreview() {
          const s = Math.min(dragState.startSnap, dragState.endSnap);
          const en = Math.max(s + snap, Math.max(dragState.startSnap, dragState.endSnap));
          dragState.preview.style.top = (s - START_HOUR * 60) * PX_PER_MIN + "px";
          dragState.preview.style.height = Math.max(18, (en - s) * PX_PER_MIN) + "px";
          dragState.preview.textContent = fmtTimeShort(s) + "–" + fmtTimeShort(en) + " (" + (en - s) + "m)";
        }
        updatePreview();

        function onMove(ev) {
          if (!dragState) return;
          const curRaw = START_HOUR * 60 + (ev.clientY - dragState.rect.top) / PX_PER_MIN;
          const curSnap = Math.max(START_HOUR * 60, Math.min(END_HOUR * 60, Math.round(curRaw / snap) * snap));
          dragState.endSnap = curSnap === dragState.startSnap ? dragState.startSnap + snap : curSnap;
          updatePreview();
        }

        function onUp() {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
          if (!dragState) return;
          const s = Math.min(dragState.startSnap, dragState.endSnap);
          const en = Math.max(s + snap, Math.max(dragState.startSnap, dragState.endSnap));
          const day = dragState.day;
          dragState.preview.remove();
          dragState = null;
          showBlockModal({ day: day, start: s, end: en });
        }

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });
    });
  }

  function bindWorkEvents() {
    document.querySelectorAll("[data-toggle-task]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const p = btn.dataset.toggleTask.split(":");
        const pr = state.projects.find(function (x) { return x.id === p[0]; });
        const t = pr && pr.tasks.find(function (x) { return x.id === p[1]; });
        if (t) { t.done = !t.done; saveState(); render(); }
      });
    });

    document.querySelectorAll("[data-step-kr]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const p = btn.dataset.stepKr.split(":");
        const g = state.goals.find(function (x) { return x.id === p[0]; });
        const kr = g && g.krs.find(function (x) { return x.id === p[1]; });
        if (kr) {
          kr.current = Math.max(0, Math.min(kr.target, +(kr.current + Number(p[2])).toFixed(1)));
          saveState(); render();
        }
      });
    });

    document.querySelectorAll("[data-del-goal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const g = state.goals.find(function (x) { return x.id === btn.dataset.delGoal; });
        if (!g) return;
        openModal(
          '<h3 style="margin:0;font-size:16px;">Delete Goal?</h3>' +
          '<p style="margin:0;color:var(--ink-2);">Remove “' + esc(g.title) + '” and its key results from your tracker?</p>' +
          '<div style="display:flex;justify-content:flex-end;gap:8px;"><button class="btn btn-sm" data-close-modal="1">Cancel</button><button class="btn btn-sm" style="background:var(--red);color:#fff;" id="btn-confirm-del-goal">Delete</button></div>'
        );
        document.getElementById("btn-confirm-del-goal").addEventListener("click", function () {
          state.goals = state.goals.filter(function (x) { return x.id !== g.id; });
          saveState(); closeModal(); toast("Goal deleted"); render();
        });
      });
    });

    const at = document.getElementById("btn-add-task");
    if (at) at.addEventListener("click", function () {
      const opts = state.projects.map(function (p) { return '<option value="' + p.id + '">' + esc(p.name) + '</option>'; }).join("");
      openModal(
        '<h3 style="margin:0;font-size:16px;">Add Project Task</h3>' +
        '<form id="form-task" class="stack" style="gap:10px;">' +
        '  <div><label class="field-label">Project</label><select class="input" name="pid">' + opts + '</select></div>' +
        '  <div><label class="field-label">Task title</label><input class="input" name="title" placeholder="e.g., Audit mobile calendar spacing" required></div>' +
        '  <div style="display:flex;justify-content:flex-end;gap:8px;"><button type="button" class="btn btn-sm" data-close-modal="1">Cancel</button><button type="submit" class="btn btn-primary btn-sm">Add Task</button></div>' +
        '</form>'
      );
      document.getElementById("form-task").addEventListener("submit", function (e) {
        e.preventDefault();
        const pr = state.projects.find(function (p) { return p.id === e.target.pid.value; });
        if (pr) pr.tasks.push({ id: "t" + Date.now(), title: e.target.title.value.trim(), done: false });
        saveState(); closeModal(); toast("Task added"); render();
      });
    });

    const ng = document.getElementById("btn-new-goal");
    if (ng) ng.addEventListener("click", function () {
      openModal(
        '<h3 style="margin:0;font-size:16px;">New Quarterly Goal</h3>' +
        '<form id="form-goal" class="stack" style="gap:10px;">' +
        '  <div><label class="field-label">Goal title</label><input class="input" name="title" placeholder="e.g., Hit 50 active partner pairs" required></div>' +
        '  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div><label class="field-label">Key Result label</label><input class="input" name="kr" placeholder="e.g., Weekly active pairs" required></div><div><label class="field-label">Target number</label><input class="input" type="number" name="target" value="10" min="1" required></div></div>' +
        '  <div style="display:flex;justify-content:flex-end;gap:8px;"><button type="button" class="btn btn-sm" data-close-modal="1">Cancel</button><button type="submit" class="btn btn-primary btn-sm">Create Goal</button></div>' +
        '</form>'
      );
      document.getElementById("form-goal").addEventListener("submit", function (e) {
        e.preventDefault();
        state.goals.unshift({
          id: "g" + Date.now(), title: e.target.title.value.trim(), due: "Dec 31",
          krs: [{ id: "kr" + Date.now(), label: e.target.kr.value.trim(), current: 1, target: parseInt(e.target.target.value, 10) || 10 }]
        });
        saveState(); closeModal(); toast("Goal created"); render();
      });
    });
  }

  function generateCoachReply(prompt) {
    const q = prompt.toLowerCase();
    const v = state.coach.visibility;
    const stats = computeKeptStats();

    if (q.includes("sam") || q.includes("free") || q.includes("tomorrow")) {
      if (!v.partnerAvailability) {
        return { text: "I can't check Sam's open windows right now because **Partner Availability** is turned off in *What Coach Can See*. Flip it back on in the right rail and ask again.", action: null };
      }
      if (q.includes("tomorrow")) {
        return {
          text: "Tomorrow (Wednesday, Dec 3), you and Sam are both open **11:30 AM – 1:30 PM** (2 hours) and **3:00 PM – 5:00 PM** (2 hours). Want me to drop a 45m check-in at 11:30 AM?",
          action: { label: "Add Wed 11:30 AM Sync", type: "book_wed_sync" }
        };
      }
      return {
        text: "Today you and Sam share **11:30 AM – 12:30 PM** and **3:30 PM – 4:30 PM**. Both slots are conflict-free on your week grid.",
        action: { label: "Book 11:30 AM Sync w/ Sam", type: "book_sam_sync" }
      };
    }

    if (q.includes("track") || q.includes("24h") || q.includes("hours")) {
      if (!v.workAndGoals) {
        return { text: "**Projects, Hours & Goals** visibility is currently off. Turn it on in the rail so I can calculate your weekly pace.", action: null };
      }
      const rem = Math.max(0, state.user.weeklyTargetHours - state.user.loggedHours).toFixed(1);
      return {
        text: "You've logged **" + state.user.loggedHours.toFixed(1) + "h / " + state.user.weeklyTargetHours + "h** this week (**" + rem + "h remaining**). Your scheduled countable blocks today add **6.75h**, putting you ahead of target before Thursday.",
        action: null
      };
    }

    if (q.includes("rebalance") || q.includes("afternoon") || q.includes("deep")) {
      return {
        text: "Your afternoon has a **60m open window at 3:30 PM – 4:30 PM** between Priya's Design Audit and Landing Page Copy. Keep **3:30 PM – 4:00 PM** as a reset buffer so your **4:30 PM** deep block stays sharp, and protect your **8:30 PM – 9:45 PM** release QA block.",
        action: { label: "Block 3:30 PM Buffer (30m)", type: "book_buffer" }
      };
    }

    if (q.includes("evening") || q.includes("summary") || q.includes("check-in")) {
      if (!v.commitments) {
        return { text: "**Daily Commitments & Streaks** visibility is off. Enable it in the rail to draft your evening summary.", action: null };
      }
      return {
        text: "Draft Evening Summary:\n• **Commitments:** " + stats.kept + "/" + stats.total + " kept (" + stats.moved + " moved)\n• **Streak:** " + state.user.streakDays + " days active\n• **Hours:** " + state.user.loggedHours.toFixed(1) + "h / " + state.user.weeklyTargetHours + "h weekly target\n• **Next priority:** Lock Q1 launch copy with Sam and finalize Midnight contrast tokens.",
        action: { label: "Open Evening Reflection", type: "open_evening" }
      };
    }

    return {
      text: "Based on your active context (" + Object.values(v).filter(Boolean).length + "/5 sources enabled), you have **" + getTodayEvents().length + " blocks** today, **" + stats.kept + "/" + stats.total + " commitments kept**, and **" + state.user.loggedHours.toFixed(1) + "h** logged toward your " + state.user.weeklyTargetHours + "h target. Ask me to find shared time with Sam, check your pace, or rebalance a block.",
      action: null
    };
  }

  function sendCoachMessage(text) {
    if (!state.coach.enabled) return;
    const clean = text.trim();
    if (!clean) return;
    const session = state.coach.sessions.find(function (s) { return s.id === state.coach.activeSessionId; }) || state.coach.sessions[0];
    const nowStr = "10:19 AM";
    session.messages.push({ role: "user", text: clean, time: nowStr });

    const reply = generateCoachReply(clean);
    const inTok = 260 + clean.length * 3;
    const outTok = 85 + Math.round(reply.text.length / 4);
    const cost = +(0.002 + (inTok + outTok) * 0.000003).toFixed(3);

    session.messages.push({
      role: "coach", text: reply.text, time: nowStr,
      meta: inTok + " in · " + outTok + " out · $" + cost.toFixed(3),
      action: reply.action
    });
    session.updated = nowStr;
    state.coach.budgetUsed = +(state.coach.budgetUsed + cost).toFixed(3);
    state.coach.activityLog.unshift({
      id: "a" + Date.now(), prompt: clean.slice(0, 38),
      tokens: inTok + " / " + outTok, latency: "0.3s", cost: cost, time: nowStr
    });

    saveState(); render();
    const box = document.getElementById("coach-messages");
    if (box) box.scrollTop = box.scrollHeight;
  }

  function bindCoachEvents() {
    const fc = document.getElementById("form-coach");
    if (fc) fc.addEventListener("submit", function (e) {
      e.preventDefault();
      sendCoachMessage(document.getElementById("inp-coach").value);
    });

    document.querySelectorAll("[data-prompt]").forEach(function (btn) {
      btn.addEventListener("click", function () { sendCoachMessage(btn.dataset.prompt); });
    });

    const sw = document.getElementById("sw-coach-enabled");
    if (sw) sw.addEventListener("click", function () {
      state.coach.enabled = !state.coach.enabled;
      saveState(); toast(state.coach.enabled ? "AI Coach enabled" : "AI Coach paused"); render();
    });

    document.querySelectorAll("[data-vis-key]").forEach(function (el) {
      el.addEventListener("click", function () {
        const k = el.dataset.visKey;
        state.coach.visibility[k] = !state.coach.visibility[k];
        saveState(); render();
      });
    });

    document.querySelectorAll("[data-select-session]").forEach(function (row) {
      row.addEventListener("click", function (e) {
        if (e.target.closest("[data-archive-session]")) return;
        state.coach.activeSessionId = row.dataset.selectSession;
        saveState(); render();
      });
    });

    document.querySelectorAll("[data-archive-session]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const s = state.coach.sessions.find(function (x) { return x.id === btn.dataset.archiveSession; });
        if (s) s.archived = true;
        const firstActive = state.coach.sessions.find(function (x) { return !x.archived; });
        if (firstActive) state.coach.activeSessionId = firstActive.id;
        saveState(); toast("Thread archived"); render();
      });
    });

    const nt = document.getElementById("btn-new-thread");
    if (nt) nt.addEventListener("click", function () {
      const id = "s" + Date.now();
      state.coach.sessions.unshift({
        id: id, title: "New Coach Session", updated: "Just now", archived: false,
        messages: [{ role: "coach", text: "Fresh thread ready. Ask about your schedule, Sam's open windows, weekly work hours, or commitments.", time: "Just now", meta: "Local demo" }]
      });
      state.coach.activeSessionId = id;
      saveState(); render();
    });

    document.querySelectorAll("[data-coach-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const t = btn.dataset.coachAction;
        if (t === "book_sam_sync") {
          state.events.push({ id: "e" + Date.now(), day: 1, start: 11 * 60 + 30, end: 12 * 60, title: "Q1 Launch Copy Review w/ Sam", project: "Launchpad Web", cat: "shared", countsHours: true, done: false, owner: "self" });
          state.requests = state.requests.filter(function (r) { return r.id !== "r1"; });
          saveState(); toast("Booked 11:30 AM Sync w/ Sam on Today & Calendar ✓");
        } else if (t === "book_wed_sync") {
          state.events.push({ id: "e" + Date.now(), day: 2, start: 11 * 60 + 30, end: 12 * 60 + 15, title: "Midweek Sync w/ Sam", project: "Launchpad Web", cat: "shared", countsHours: true, done: false, owner: "self" });
          saveState(); toast("Added Wed 11:30 AM Sync w/ Sam ✓");
        } else if (t === "book_buffer") {
          state.events.push({ id: "e" + Date.now(), day: 1, start: 15 * 60 + 30, end: 16 * 60, title: "Deep Work Reset & Buffer", project: "Client Ops", cat: "admin", countsHours: false, done: false, owner: "self" });
          saveState(); toast("Added 3:30 PM Buffer block ✓");
        } else if (t === "open_evening") {
          showEveningReflectionModal();
        }
      });
    });
  }

  render();
})();
