import { getCaptureWorkspace } from "@/lib/ingestion/pipeline";
import type { Quest } from "@/lib/quests/types";

export type HeroMetric = {
  label: string;
  value: string;
  note: string;
};

export type ScheduleItem = {
  id: string;
  title: string;
  start: string;
  end: string;
  lane: "anchor" | "quest";
  detail: string;
};

type ScheduleWindow = {
  start: string;
  end: string;
};

type ScheduledQuest = {
  quest: Quest;
  scheduleItem: ScheduleItem | null;
};

export type CharacterProgress = {
  totalXp: number;
  baseXpToLevel: number;
  growthRate: number;
};

export const heroMetrics: HeroMetric[] = [
  {
    label: "Focus Window",
    value: "08:30 - 11:00",
    note: "Protected deep work block",
  },
  {
    label: "Main Priority",
    value: "Renal review",
    note: "High-yield exam prep",
  },
  {
    label: "Energy Mode",
    value: "Steady",
    note: "Good time for hard tasks",
  },
];

export const heroOverview = {
  eyebrow: "Nexus_OS // Dashboard",
  title: "A calm command center for the day ahead.",
  description:
    "Start with one premium overview that shows what deserves attention first, where your time is going, and what to protect next.",
  status: "Next anchor: Clinical placement prep at 10:00",
  support:
    "Milestone 1 focuses on the shell, layout, and hero only so the foundation stays clean and expandable.",
};

export const shellNavigation = [
  {
    label: "Dashboard",
    href: "/",
  },
  {
    label: "Capture Inbox",
    href: "/capture",
  },
  {
    label: "Calendar",
    href: "/",
  },
  {
    label: "Updates",
    href: "/capture",
  },
  {
    label: "Progress",
    href: "/",
  },
] as const;

export const baseQuestInbox: Quest[] = [
  {
    id: "renal-flashcards",
    title: "Renal rapid review",
    description:
      "Tighten nephritic syndrome differentials and finish one active recall pass before the afternoon lecture.",
    durationMinutes: 45,
    dueAt: "2026-04-10T11:30:00",
    xpReward: 80,
    track: "USMLE prep",
    tasks: [
      "Review nephritic versus nephrotic syndrome notes",
      "Complete one flashcard pass on renal pathology",
      "Write a three-line summary of weak spots to revisit",
    ],
  },
  {
    id: "placement-brief",
    title: "Placement briefing notes",
    description:
      "Read the consultant briefing, capture key patient logistics, and prepare three questions to bring into placement.",
    durationMinutes: 30,
    dueAt: "2026-04-10T16:00:00",
    xpReward: 55,
    track: "Clinical",
    tasks: [
      "Read the placement briefing pack end to end",
      "Extract key timings, location details, and expectations",
      "Prepare three placement questions for tomorrow",
    ],
  },
  {
    id: "email-followup",
    title: "Reply to research supervisor",
    description:
      "Send a concise update on data cleaning progress and confirm your availability for next week's meeting.",
    durationMinutes: 20,
    dueAt: "2026-04-10T18:00:00",
    xpReward: 30,
    track: "Admin",
    tasks: [
      "Draft a short progress update on data cleaning",
      "Confirm next week's meeting availability",
      "Send the email and archive the thread",
    ],
  },
];

const captureWorkspace = getCaptureWorkspace();

const generatedQuestInbox: Quest[] = captureWorkspace.drafts
  .filter((draft) => draft.reviewDisposition === "pending" || draft.reviewDisposition === "approved")
  .map((draft) => ({
    id: `quest-${draft.id}`,
    title: draft.title,
    description: draft.description,
    durationMinutes: draft.durationMinutes,
    dueAt: draft.dueAt,
    xpReward: draft.xpReward,
    track: draft.track,
    tasks: draft.tasks,
    sourceLabel: `${draft.sourceKind} - ${draft.sourceLabel}`,
    origin: "capture",
  }));

export const questInbox: Quest[] = [...generatedQuestInbox, ...baseQuestInbox];

export const characterProgress: CharacterProgress = {
  totalXp: 0,
  baseXpToLevel: 100,
  growthRate: 1.35,
};

export const baseSchedule: ScheduleItem[] = [
  {
    id: "anchor-morning-roundup",
    title: "Morning systems check",
    start: "2026-04-10T08:00:00",
    end: "2026-04-10T08:30:00",
    lane: "anchor",
    detail: "Inbox triage and daily alignment",
  },
  {
    id: "anchor-placement-prep",
    title: "Clinical placement prep",
    start: "2026-04-10T10:00:00",
    end: "2026-04-10T10:30:00",
    lane: "anchor",
    detail: "Round objectives and handover notes",
  },
  {
    id: "anchor-lecture",
    title: "Cardio lecture",
    start: "2026-04-10T13:00:00",
    end: "2026-04-10T14:30:00",
    lane: "anchor",
    detail: "Attend teaching block",
  },
  {
    id: "anchor-gym",
    title: "Reset block",
    start: "2026-04-10T18:30:00",
    end: "2026-04-10T19:30:00",
    lane: "anchor",
    detail: "Walk, food, and recovery",
  },
];

const scheduleWindows: ScheduleWindow[] = [
  {
    start: "2026-04-10T08:30:00",
    end: "2026-04-10T10:00:00",
  },
  {
    start: "2026-04-10T10:30:00",
    end: "2026-04-10T13:00:00",
  },
  {
    start: "2026-04-10T14:45:00",
    end: "2026-04-10T18:15:00",
  },
];

function toMinutes(value: string) {
  return new Date(value).getTime() / 60000;
}

function toLocalDateTime(minutes: number) {
  const date = new Date(minutes * 60000);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const mins = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${mins}:${seconds}`;
}

export function formatTime(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatDueDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function getXpRequiredForLevel(level: number, config: CharacterProgress) {
  return Math.round(config.baseXpToLevel * config.growthRate ** level);
}

export function getCharacterLevelProgress(totalXp: number, config: CharacterProgress) {
  let remainingXp = totalXp;
  let level = 0;
  let xpForNextLevel = getXpRequiredForLevel(level, config);

  while (remainingXp >= xpForNextLevel) {
    remainingXp -= xpForNextLevel;
    level += 1;
    xpForNextLevel = getXpRequiredForLevel(level, config);
  }

  const previousLevelThreshold = totalXp - remainingXp;
  const progressPercent = xpForNextLevel === 0 ? 0 : (remainingXp / xpForNextLevel) * 100;

  return {
    level,
    currentLevelXp: remainingXp,
    xpForNextLevel,
    progressPercent,
    previousLevelThreshold,
    nextLevelTarget: previousLevelThreshold + xpForNextLevel,
    totalXp,
  };
}

export function buildQuestSchedule(quests: Quest[]) {
  const sortedQuests = [...quests].sort((left, right) => {
    return toMinutes(left.dueAt) - toMinutes(right.dueAt);
  });
  const remainingWindows = scheduleWindows.map((window) => ({
    nextStart: toMinutes(window.start),
    hardEnd: toMinutes(window.end),
  }));

  const scheduledQuests: ScheduledQuest[] = sortedQuests.map((quest) => {
    const dueAt = toMinutes(quest.dueAt);

    for (const window of remainingWindows) {
      const endCandidate = window.nextStart + quest.durationMinutes;

      if (window.nextStart >= dueAt) {
        continue;
      }

      if (endCandidate <= Math.min(window.hardEnd, dueAt)) {
        const start = window.nextStart;
        window.nextStart = endCandidate;

        return {
          quest,
          scheduleItem: {
            id: `scheduled-${quest.id}`,
            title: quest.title,
            start: toLocalDateTime(start),
            end: toLocalDateTime(endCandidate),
            lane: "quest",
            detail: `${quest.track} - +${quest.xpReward} XP`,
          },
        };
      }
    }

    return {
      quest,
      scheduleItem: null,
    };
  });

  const schedule = [...baseSchedule, ...scheduledQuests.flatMap((item) => item.scheduleItem ?? [])].sort(
    (left, right) => toMinutes(left.start) - toMinutes(right.start),
  );

  return {
    schedule,
    scheduledQuests,
  };
}

