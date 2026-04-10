export const whatMattersNow = {
  eyebrow: "Action-first dashboard",
  title: "Protect the renal review block before the rest of the day crowds in.",
  description:
    "This section leads with the highest-value work for today so the dashboard feels like a command center, not a passive report.",
  now: "Renal review sprint from 08:30 to 10:00",
  nowSupport:
    "Use the quiet morning window for the hardest cognitive task before placements, admin, and inbox traffic start competing for attention.",
  next: "Clinical placement prep at 10:30",
  nextSupport:
    "Keep 20 minutes clear after the sprint to reset, gather notes, and move into the next anchor without context-switching chaos.",
};

export const prioritySignals = [
  {
    label: "Focus Window",
    value: "08:30 - 10:00",
    note: "Protected deep work block",
  },
  {
    label: "Main Priority",
    value: "Renal review",
    note: "Highest-yield task for today",
  },
  {
    label: "Energy Mode",
    value: "Steady",
    note: "Best used on hard material first",
  },
];

export const missionsSummary = {
  completed: 1,
  total: 4,
  primaryLane: "Exam prep",
  estimatedLoad: "3h 10m",
  momentum: "One mission closed before 09:00",
};

export const todayMissions = [
  {
    id: "renal-review",
    title: "Finish renal review question set",
    description:
      "Close the highest-yield study block first while energy is still high and before placement prep begins.",
    category: "Study",
    status: "In Focus",
    priority: "Highest",
    time: "08:30 - 10:00",
    effort: "90 min focus block",
    cta: "Resume mission",
  },
  {
    id: "placement-prep",
    title: "Prepare placement notes and ward essentials",
    description:
      "Condense key notes, confirm the placement checklist, and avoid a rushed context switch later in the morning.",
    category: "Placement",
    status: "Queued",
    priority: "High",
    time: "10:10 - 10:30",
    effort: "20 min setup",
    cta: "Open checklist",
  },
  {
    id: "admin-email",
    title: "Reply to the course admin deadline email",
    description:
      "Handle the one admin reply that could become a blocker if it gets pushed too far into the day.",
    category: "Admin",
    status: "Blocked",
    priority: "Medium",
    time: "12:30 - 12:45",
    effort: "15 min response",
    cta: "Review blocker",
  },
] as const;

export const scheduleOverview = {
  nextAnchor: "10:30 placement prep",
  title: "The day is structured around two hard anchors and one recovery window.",
  description:
    "Use the snapshot to protect the deep work block, prepare for placement, and spot the one flexible window left for admin cleanup.",
};

export const scheduleSnapshot = [
  {
    id: "renal-sprint",
    kind: "Focus Block",
    time: "08:30 - 10:00",
    title: "Renal review sprint",
    description: "Deep work block reserved for question-bank review and annotated mistakes.",
    state: "In progress",
    location: "Library quiet floor",
  },
  {
    id: "placement-prep",
    kind: "Prep Window",
    time: "10:10 - 10:30",
    title: "Placement prep and notes reset",
    description: "Tight transition window to gather notes, check essentials, and reset context.",
    state: "Next",
    location: "Study desk",
  },
  {
    id: "clinical-placement",
    kind: "Fixed Anchor",
    time: "11:00 - 13:00",
    title: "Clinical placement session",
    description: "Protected academic commitment with low scheduling flexibility.",
    state: "Locked",
    location: "Teaching hospital ward",
  },
] as const;

export const updatesSummary = {
  needsAttention: "2 messages",
  prioritySender: "Course admin",
  clearanceWindow: "12:30 - 12:50",
  goal: "Leave no deadline unanswered today",
};

export const importantUpdates = [
  {
    id: "course-admin",
    title: "Deadline clarification needed for placement paperwork",
    source: "Year 4 course admin",
    preview:
      "A form deadline looks ambiguous. This likely needs a short reply today so it does not become tomorrow's blocker.",
    receivedAt: "Received 07:42",
    urgency: "High",
    action: "Reply before lunch",
  },
  {
    id: "research-supervisor",
    title: "Supervisor note on abstract revisions",
    source: "Research supervisor",
    preview:
      "Feedback arrived with two revision requests. Not urgent for this hour, but worth scheduling into the next flexible study block.",
    receivedAt: "Received yesterday",
    urgency: "Medium",
    action: "Queue for afternoon edit pass",
  },
  {
    id: "student-services",
    title: "Updated room for tomorrow's teaching session",
    source: "Student services",
    preview:
      "Logistics update only. Useful to note now so tomorrow starts smoothly, but it does not need a reply.",
    receivedAt: "Received 06:58",
    urgency: "Low",
    action: "Mark as noted",
  },
] as const;

export const progressSummary = {
  level: "Level 04",
  headline: "Momentum is steady enough to level up this week if today's anchors stay protected.",
  support:
    "Keep the exam prep block, clear the admin blocker, and the weekly gain stays on track without adding more volume.",
  currentXp: 380,
  nextLevelXp: 500,
  remainingXp: 120,
  weeklyGain: "+92 XP this week",
  streak: "5 focused days",
  focusRating: "8.4 / 10",
};

export const weeklyMomentum = [
  {
    label: "Study consistency",
    note: "Deep work completed on 5 of the last 6 days",
    value: "Strong",
  },
  {
    label: "Admin discipline",
    note: "Small blockers still need faster same-day responses",
    value: "Improving",
  },
  {
    label: "Placement preparation",
    note: "Preparation windows are holding without spilling into core study time",
    value: "Stable",
  },
] as const;

export const dashboardSections = [
  {
    title: "Missions",
    eyebrow: "Execution Queue",
    description: "A focused list of the tasks that deserve action today.",
    placeholderTitle: "Mission placeholders are ready for prioritised tasks.",
    placeholderDescription:
      "This slot will hold the short list of today’s missions with priority, timing, and status so execution stays visible.",
  },
  {
    title: "Schedule",
    eyebrow: "Time Horizon",
    description: "Upcoming anchors and protected time blocks for the day.",
    placeholderTitle: "Schedule placeholders are ready for calendar visibility.",
    placeholderDescription:
      "This slot will turn into the schedule snapshot that shows what is next, what is fixed, and what time remains flexible.",
  },
  {
    title: "Important Updates",
    eyebrow: "Signal Feed",
    description: "High-signal messages that need attention without opening a full inbox.",
    placeholderTitle: "Update placeholders are ready for important message summaries.",
    placeholderDescription:
      "This slot will become the compact inbox view for urgent academic, admin, or personal updates that need a response.",
  },
  {
    title: "XP / Progress",
    eyebrow: "Momentum",
    description: "Progress cues that reinforce consistency without becoming a full tracker.",
    placeholderTitle: "XP placeholders are ready for momentum and streak feedback.",
    placeholderDescription:
      "This slot will show level progress, streaks, and weekly gain so the dashboard keeps motivation visible without clutter.",
  },
] as const;
