// Align'd Interactive Demo — 100% Anonymized Sample Data
window.ALIGND_INITIAL_DATA = {
  theme: "midnight",
  activeTab: "today",
  nowMinutes: 10 * 60 + 18,
  todayIndex: 1,
  weekLabel: "Week of Dec 1 – Dec 7",
  days: [
    { idx: 0, short: "Mon", num: "1", full: "Mon, Dec 1" },
    { idx: 1, short: "Tue", num: "2", full: "Tue, Dec 2" },
    { idx: 2, short: "Wed", num: "3", full: "Wed, Dec 3" },
    { idx: 3, short: "Thu", num: "4", full: "Thu, Dec 4" },
    { idx: 4, short: "Fri", num: "5", full: "Fri, Dec 5" },
    { idx: 5, short: "Sat", num: "6", full: "Sat, Dec 6" },
    { idx: 6, short: "Sun", num: "7", full: "Sun, Dec 7" }
  ],
  user: {
    name: "Alex",
    initials: "AL",
    weeklyTargetHours: 24,
    loggedHours: 18.5,
    streakDays: 14,
    keptRate30d: 91,
    morningDone: true,
    eveningDone: false,
    energy: "Focused",
    intention: "Ship the calendar snap pass and lock Q1 launch copy with Sam."
  },
  partner: {
    name: "Sam",
    initials: "SM",
    status: "Focus",
    statusDetail: "Heads-down · Free at 11:30 AM",
    weeklyTargetHours: 24,
    loggedHours: 19.0,
    streakDays: 12,
    sharedWindows: [
      { id: "w1", start: 11 * 60 + 30, end: 12 * 60 + 30, label: "11:30 AM – 12:30 PM" },
      { id: "w2", start: 15 * 60 + 30, end: 16 * 60 + 30, label: "3:30 PM – 4:30 PM" }
    ]
  },
  contacts: [
    { name: "Sam", role: "Co-Founder", status: "Focus", detail: "Free at 11:30 AM", share: "Full Work & Goals", dot: "dot-partner" },
    { name: "Priya N.", role: "Design Advisor", status: "Free", detail: "Open until 2:00 PM", share: "Free / Busy", dot: "dot-green" },
    { name: "Jordan K.", role: "Frontend Partner", status: "Busy", detail: "In sprint review", share: "Calendar Blocks", dot: "dot-amber" },
    { name: "Devon R.", role: "Ops Contractor", status: "Away", detail: "Back tomorrow 9 AM", share: "Presence Only", dot: "dot-accent" }
  ],
  events: [
    { id: "e1", day: 0, start: 9 * 60, end: 11 * 60, title: "Mobile Sync Architecture", project: "Mobile Sync v2", cat: "deep", countsHours: true, done: true, owner: "self" },
    { id: "e2", day: 0, start: 13 * 60, end: 14 * 60 + 30, title: "Weekly Planning w/ Sam", project: "Launchpad Web", cat: "shared", countsHours: true, done: true, owner: "self" },
    { id: "e3", day: 0, start: 16 * 60, end: 17 * 60 + 30, title: "Component Token Polish", project: "Design System", cat: "deep", countsHours: true, done: true, owner: "self" },
    { id: "e4", day: 1, start: 8 * 60 + 30, end: 9 * 60 + 30, title: "Morning Triage & Inbox Zero", project: "Client Ops", cat: "admin", countsHours: true, done: true, owner: "self" },
    { id: "e5", day: 1, start: 9 * 60 + 30, end: 11 * 60, title: "Calendar Snap & Grid Polish", project: "Launchpad Web", cat: "deep", countsHours: true, done: false, owner: "self" },
    { id: "e6", day: 1, start: 12 * 60 + 30, end: 14 * 60, title: "Offline Sync Queue Tests", project: "Mobile Sync v2", cat: "deep", countsHours: true, done: false, owner: "self" },
    { id: "e7", day: 1, start: 14 * 60, end: 15 * 60 + 30, title: "Glass Theme Audit w/ Priya", project: "Design System", cat: "shared", countsHours: true, done: false, owner: "self" },
    { id: "e8", day: 1, start: 16 * 60 + 30, end: 18 * 60, title: "Landing Page Copy & Metrics", project: "Launchpad Web", cat: "deep", countsHours: true, done: false, owner: "self" },
    { id: "e9", day: 1, start: 20 * 60 + 30, end: 21 * 60 + 45, title: "Evening Release Prep & QA", project: "Mobile Sync v2", cat: "deep", countsHours: true, done: false, owner: "self" },
    { id: "e10", day: 2, start: 9 * 60, end: 11 * 60, title: "Push Notification Bridge", project: "Mobile Sync v2", cat: "deep", countsHours: true, done: false, owner: "self" },
    { id: "e11", day: 2, start: 13 * 60 + 30, end: 15 * 60, title: "Partner Accountability Review", project: "Client Ops", cat: "shared", countsHours: true, done: false, owner: "self" },
    { id: "e12", day: 2, start: 19 * 60 + 30, end: 21 * 60, title: "Late Night Bug Bash", project: "Launchpad Web", cat: "deep", countsHours: true, done: false, owner: "self" },
    { id: "e13", day: 3, start: 10 * 60, end: 12 * 60, title: "Design Token Contrast Pass", project: "Design System", cat: "deep", countsHours: true, done: false, owner: "self" },
    { id: "e14", day: 3, start: 14 * 60, end: 15 * 60 + 30, title: "Client Onboarding Dry Run", project: "Client Ops", cat: "shared", countsHours: true, done: false, owner: "self" },
    { id: "e15", day: 4, start: 9 * 60 + 30, end: 11 * 60 + 30, title: "Sprint Demo & Retro w/ Sam", project: "Launchpad Web", cat: "shared", countsHours: true, done: false, owner: "self" },
    { id: "e16", day: 4, start: 13 * 60, end: 15 * 60, title: "Weekly Metrics & Ship Notes", project: "Client Ops", cat: "admin", countsHours: true, done: false, owner: "self" },
    { id: "e17", day: 5, start: 10 * 60, end: 11 * 60 + 30, title: "Weekend Deep Reading", project: "Design System", cat: "deep", countsHours: false, done: false, owner: "self" }
  ],
  partnerEvents: [
    { id: "p1", day: 0, start: 10 * 60, end: 12 * 60, title: "Sam: Pricing Deck Draft" },
    { id: "p2", day: 0, start: 13 * 60, end: 14 * 60 + 30, title: "Sam: Weekly Planning w/ Alex" },
    { id: "p3", day: 1, start: 9 * 60, end: 11 * 60 + 30, title: "Sam: Focus · Launch Copy" },
    { id: "p4", day: 1, start: 12 * 60 + 30, end: 15 * 60 + 30, title: "Sam: Partner Calls & QA" },
    { id: "p5", day: 1, start: 16 * 60 + 30, end: 18 * 60, title: "Sam: Analytics Dashboard" },
    { id: "p6", day: 2, start: 9 * 60 + 30, end: 11 * 60 + 30, title: "Sam: Customer Interviews" },
    { id: "p7", day: 2, start: 13 * 60 + 30, end: 15 * 60, title: "Sam: Partner Review" },
    { id: "p8", day: 3, start: 9 * 60, end: 11 * 60, title: "Sam: Release Video Cut" },
    { id: "p9", day: 4, start: 9 * 60 + 30, end: 11 * 60 + 30, title: "Sam: Sprint Demo & Retro" }
  ],
  commitments: [
    { id: "c1", text: "Finish 15m/30m calendar snap interactions", project: "Launchpad Web", status: "kept" },
    { id: "c2", text: "Verify offline queue retry edge cases", project: "Mobile Sync v2", status: "kept" },
    { id: "c3", text: "Review Q1 launch copy with Sam", project: "Launchpad Web", status: "pending" },
    { id: "c4", text: "Finalize Midnight glass contrast tokens", project: "Design System", status: "pending" }
  ],
  requests: [
    {
      id: "r1",
      from: "Sam",
      title: "Q1 Launch Copy Review",
      day: 1,
      start: 11 * 60 + 30,
      end: 12 * 60,
      duration: 30,
      note: "Both of us are open at 11:30 AM — quick 30m pass before lunch?",
      conflict: "No conflicts · Fits shared window"
    }
  ],
  projects: [
    {
      id: "pr1",
      name: "Launchpad Web",
      color: "accent",
      hoursLogged: 7.5,
      hoursTarget: 9,
      tasks: [
        { id: "t1", title: "Ship 15m/30m snap grid", done: true },
        { id: "t2", title: "Lock Q1 headline & proof strip", done: false },
        { id: "t3", title: "Publish interactive demo v2", done: false }
      ]
    },
    {
      id: "pr2",
      name: "Mobile Sync v2",
      color: "partner",
      hoursLogged: 5.5,
      hoursTarget: 7,
      tasks: [
        { id: "t4", title: "Background delta sync queue", done: true },
        { id: "t5", title: "Push notification tap deep-links", done: false }
      ]
    },
    {
      id: "pr3",
      name: "Design System",
      color: "green",
      hoursLogged: 3.5,
      hoursTarget: 5,
      tasks: [
        { id: "t6", title: "Daylight specular border tokens", done: true },
        { id: "t7", title: "Midnight card elevation audit", done: false }
      ]
    },
    {
      id: "pr4",
      name: "Client Ops",
      color: "amber",
      hoursLogged: 2.0,
      hoursTarget: 3,
      tasks: [
        { id: "t8", title: "Onboarding checklist v2", done: true },
        { id: "t9", title: "Weekly partner digest template", done: false }
      ]
    }
  ],
  goals: [
    {
      id: "g1",
      title: "Ship Align’d v2 Public Launch",
      due: "Dec 20",
      krs: [
        { id: "kr1", label: "Core flows passing zero-error QA", current: 11, target: 12 },
        { id: "kr2", label: "Beta partner teams onboarded", current: 7, target: 10 }
      ]
    },
    {
      id: "g2",
      title: "Maintain 90%+ Weekly Commitment Rate",
      due: "Ongoing",
      krs: [
        { id: "kr3", label: "Consecutive days with reflection", current: 14, target: 21 },
        { id: "kr4", label: "Weekly target hours hit (24h/wk)", current: 18.5, target: 24 }
      ]
    },
    {
      id: "g3",
      title: "Sub-100ms Cross-Device Calendar Sync",
      due: "Dec 15",
      krs: [
        { id: "kr5", label: "Offline conflict test cases green", current: 18, target: 20 }
      ]
    }
  ],
  heatmap: [
    ["kept-hi","kept-hi","kept-mid","kept-hi","kept-hi","moved","empty"],
    ["kept-hi","kept-hi","kept-hi","moved","kept-hi","kept-mid","empty"],
    ["kept-mid","kept-hi","kept-hi","kept-hi","kept-hi","kept-mid","empty"],
    ["kept-hi","moved","kept-hi","kept-hi","kept-mid","empty","empty"],
    ["kept-hi","kept-hi","kept-hi","kept-hi","kept-hi","kept-mid","empty"],
    ["kept-hi","kept-hi","missed","kept-hi","kept-hi","moved","empty"],
    ["kept-hi","kept-hi","kept-hi","kept-hi","kept-mid","kept-hi","empty"],
    ["kept-hi","kept-mid","kept-hi","moved","kept-hi","kept-mid","empty"],
    ["kept-hi","kept-hi","kept-hi","kept-hi","kept-hi","kept-mid","empty"],
    ["kept-hi","kept-hi","kept-hi","kept-hi","moved","kept-hi","empty"],
    ["kept-hi","kept-hi","kept-hi","kept-hi","kept-hi","kept-hi","kept-mid"],
    ["kept-hi","kept-hi","empty","empty","empty","empty","empty"]
  ],
  calendar: {
    view: "week",
    snap: 15,
    partnerOverlay: true,
    showSharedSlots: false
  },
  coach: {
    enabled: true,
    budgetUsed: 4.20,
    budgetLimit: 15.00,
    model: "Align’d Coach · Local Demo",
    visibility: {
      myCalendar: true,
      partnerAvailability: true,
      workAndGoals: true,
      commitments: true,
      externalImports: false
    },
    activeSessionId: "s1",
    sessions: [
      {
        id: "s1",
        title: "Today's Schedule & Sam Sync",
        updated: "10:14 AM",
        archived: false,
        messages: [
          {
            role: "user",
            text: "When are Sam and I both free today, and am I on track for my 24h target?",
            time: "10:14 AM"
          },
          {
            role: "coach",
            text: "You and Sam share **two clean windows today**: **11:30 AM – 12:30 PM** (60m) and **3:30 PM – 4:30 PM** (60m). Sam already requested 11:30 AM for Q1 Launch Copy Review — accepting it leaves your afternoon deep work untouched.\n\nOn weekly hours: you're at **18.5h / 24h (77%)** on Tuesday morning, with **6.75h** of countable blocks still on today's schedule. Keeping today's blocks puts you ahead of pace by Wednesday noon.",
            time: "10:14 AM",
            meta: "412 in · 148 out · $0.004",
            action: { label: "Book 11:30 AM Sync w/ Sam", type: "book_sam_sync" }
          }
        ]
      },
      {
        id: "s2",
        title: "Weekly Hours & Focus Audit",
        updated: "Yesterday",
        archived: false,
        messages: [
          {
            role: "user",
            text: "Which project is furthest behind its weekly hour target?",
            time: "Yesterday"
          },
          {
            role: "coach",
            text: "**Design System** is at **3.5h / 5h (70%)** and **Mobile Sync v2** is at **5.5h / 7h (79%)**. Your 2:00 PM Glass Theme Audit with Priya today closes Design System to 100%.",
            time: "Yesterday",
            meta: "298 in · 92 out · $0.002"
          }
        ]
      }
    ],
    activityLog: [
      { id: "a1", prompt: "Shared windows + 24h target check", tokens: "412 / 148", latency: "0.4s", cost: 0.004, time: "10:14 AM" },
      { id: "a2", prompt: "Morning check-in commitment rank", tokens: "340 / 110", latency: "0.3s", cost: 0.003, time: "8:35 AM" },
      { id: "a3", prompt: "Weekly project hours gap audit", tokens: "298 / 92", latency: "0.3s", cost: 0.002, time: "Yesterday" }
    ]
  }
};
