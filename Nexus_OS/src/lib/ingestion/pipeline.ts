import type { Quest } from "@/lib/quests/types";
import { captureSeeds, sourceConnections } from "@/lib/ingestion/mock-data";
import type {
  CaptureFragment,
  CaptureItem,
  CaptureSeed,
  CaptureWorkspace,
  CaptureWorkspaceStats,
  ExtractedSignal,
  ProcessingRun,
  QuestDraft,
  ReviewDisposition,
  SignalType,
  SourceLink,
  Urgency,
} from "@/lib/ingestion/types";

const parserVersion = "capture-v1.0";

const signalKeywords: Record<SignalType, string[]> = {
  lecture: ["lecture", "slides", "teaching"],
  tutorial: ["tutorial", "worksheet", "seminar"],
  lab: ["lab", "practical", "pre-lab", "ecg"],
  placement: ["placement", "supervisor", "attendance"],
  assignment: ["submit", "submission", "write-up", "deadline"],
  study_plan: ["study plan", "review session", "revision", "drills"],
  admin: ["form", "availability", "office", "admin"],
};

const highIntentKeywords = [
  "lecture",
  "tutorial",
  "lab",
  "placement",
  "worksheet",
  "pre-reading",
  "submit",
  "deadline",
  "study plan",
  "review",
];

const monthNames = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function cleanText(value: string) {
  return value.replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}

function sentenceCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function startOfDay(value: string) {
  return `${value}T17:00:00`;
}

function inferTrack(type: SignalType) {
  switch (type) {
    case "lecture":
    case "tutorial":
    case "lab":
      return "Teaching";
    case "placement":
      return "Clinical";
    case "assignment":
      return "Assessment";
    case "study_plan":
      return "Study plan";
    case "admin":
      return "Admin";
  }
}

function inferXpReward(type: SignalType, durationMinutes: number) {
  const base = {
    lecture: 45,
    tutorial: 65,
    lab: 70,
    placement: 55,
    assignment: 80,
    study_plan: 60,
    admin: 35,
  } satisfies Record<SignalType, number>;

  return base[type] + Math.min(Math.round(durationMinutes / 10) * 5, 30);
}

function inferEffort(type: SignalType, actionCount: number) {
  const baseline = {
    lecture: 35,
    tutorial: 45,
    lab: 50,
    placement: 35,
    assignment: 60,
    study_plan: 40,
    admin: 20,
  } satisfies Record<SignalType, number>;

  return baseline[type] + Math.max(actionCount - 1, 0) * 10;
}

function inferUrgency(dateValue?: string, snippet?: string): Urgency {
  if (!dateValue && snippet?.toLowerCase().includes("urgent")) {
    return "high";
  }

  if (!dateValue) {
    return "medium";
  }

  const diffHours = (new Date(dateValue).getTime() - new Date("2026-04-10T09:00:00").getTime()) / 3_600_000;

  if (diffHours <= 48) {
    return "high";
  }

  if (diffHours <= 168) {
    return "medium";
  }

  return "low";
}

function splitLines(text: string) {
  return cleanText(text)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseDateValue(text: string) {
  const numericMatch = text.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[,\s-]+(\d{1,2}):(\d{2}))?/);

  if (numericMatch) {
    const [, day, month, year, hours = "17", minutes = "00"] = numericMatch;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}T${hours.padStart(2, "0")}:${minutes}:00`;
  }

  const namedMatch = text.match(
    /(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/i,
  );

  if (!namedMatch) {
    return undefined;
  }

  const [, day, monthName, year, hours = "17", minutes = "00"] = namedMatch;
  const monthIndex = monthNames.indexOf(monthName.toLowerCase()) + 1;

  return `${year}-${String(monthIndex).padStart(2, "0")}-${day.padStart(2, "0")}T${hours.padStart(2, "0")}:${minutes}:00`;
}

function extractFirstLink(text: string) {
  const linkMatch = text.match(/https?:\/\/\S+/);
  return linkMatch?.[0];
}

function extractLocation(text: string) {
  const locationMatch =
    text.match(/(?:in|at)\s+([A-Z][A-Za-z0-9 ]+(?:Room|Lab|Hall|Centre|Center|Suite)\s*[A-Z0-9-]*)/i) ??
    text.match(/(?:in|at)\s+([A-Z][A-Za-z0-9 ]+\d)/i);
  return locationMatch?.[1]?.trim();
}

function extractCourse(text: string) {
  const labelledMatch = text.match(/(?:Module|Course):\s*([^\n]+)/i);

  if (labelledMatch) {
    return labelledMatch[1].trim();
  }

  if (text.toLowerCase().includes("renal")) {
    return "Renal block";
  }

  if (text.toLowerCase().includes("cardio")) {
    return "Cardiovascular systems";
  }

  if (text.toLowerCase().includes("endocrine")) {
    return "Endocrine systems";
  }

  return undefined;
}

function extractActions(text: string) {
  const lines = splitLines(text);
  const bulletActions = lines
    .filter((line) => /^[-\u2022]/.test(line))
    .map((line) => line.replace(/^[-\u2022]\s*/, "").trim());

  if (bulletActions.length > 0) {
    return bulletActions;
  }

  const sentenceActions = lines.filter((line) =>
    /(please|complete|review|bring|submit|draft|upload|email|finish|prepare)/i.test(line),
  );

  return sentenceActions.slice(0, 3);
}

function classifySignalType(text: string): SignalType {
  const lower = text.toLowerCase();
  let bestType: SignalType = "admin";
  let bestScore = 0;

  (Object.keys(signalKeywords) as SignalType[]).forEach((type) => {
    const score = signalKeywords[type].reduce((total, keyword) => total + Number(lower.includes(keyword)), 0);

    if (score > bestScore) {
      bestScore = score;
      bestType = type;
    }
  });

  return bestType;
}

function inferSignalTitle(text: string, seed: CaptureSeed, type: SignalType) {
  const firstLine = splitLines(text)[0];

  if (seed.subject && seed.subject.length > 8) {
    return seed.subject.replace(/^Fwd:\s*/i, "").trim();
  }

  if (firstLine && firstLine.length <= 90) {
    return sentenceCase(firstLine);
  }

  return sentenceCase(`${type.replace("_", " ")} follow-up`);
}

function computeKeywordScore(text: string) {
  const lower = text.toLowerCase();
  return highIntentKeywords.reduce((total, keyword) => total + Number(lower.includes(keyword)), 0);
}

function summarizeText(text: string) {
  const firstSentence = cleanText(text).split(/[.!?]/)[0] ?? text;
  return firstSentence.slice(0, 120).trim();
}

function normalizeSeed(seed: CaptureSeed): CaptureItem {
  const attachmentText = (seed.attachments ?? [])
    .map((attachment) => attachment.textContent)
    .filter(Boolean)
    .join("\n\n");
  const normalizedText = cleanText([seed.subject, seed.rawText, attachmentText].filter(Boolean).join("\n\n"));

  return {
    id: seed.id,
    sourceKind: seed.sourceKind,
    title: seed.title,
    senderLabel: seed.senderLabel,
    receivedAt: seed.receivedAt,
    subject: seed.subject,
    rawText: seed.rawText,
    normalizedText,
    attachmentCount: seed.attachments?.length ?? 0,
    summary: summarizeText(normalizedText),
  };
}

function buildFragments(seed: CaptureSeed, capture: CaptureItem): CaptureFragment[] {
  const fragments: CaptureFragment[] = [];

  if (seed.sourceKind === "whatsapp") {
    splitLines(capture.normalizedText).forEach((line, index) => {
      const body = line.replace(/^\d{1,2}\/\d{1,2}\/\d{4},\s*\d{1,2}:\d{2}\s*-\s*[^:]+:\s*/i, "");
      const score = computeKeywordScore(body);

      if (score > 0) {
        fragments.push({
          id: `${seed.id}-fragment-${index}`,
          captureId: seed.id,
          kind: "message",
          label: `Message ${index + 1}`,
          text: body,
          order: index,
          keywordScore: score,
        });
      }
    });
  } else {
    cleanText(capture.normalizedText)
      .split(/\n\s*\n/)
      .forEach((section, index) => {
        const score = computeKeywordScore(section);

        fragments.push({
          id: `${seed.id}-fragment-${index}`,
          captureId: seed.id,
          kind: "body",
          label: `Section ${index + 1}`,
          text: section.trim(),
          order: index,
          keywordScore: score,
        });
      });
  }

  (seed.attachments ?? []).forEach((attachment, index) => {
    if (!attachment.textContent) {
      return;
    }

    fragments.push({
      id: `${seed.id}-attachment-${index}`,
      captureId: seed.id,
      kind: "attachment",
      label: attachment.name,
      text: cleanText(attachment.textContent),
      order: fragments.length + index,
      keywordScore: computeKeywordScore(attachment.textContent),
    });
  });

  return fragments;
}

function extractSignals(seed: CaptureSeed, capture: CaptureItem, fragments: CaptureFragment[]): ExtractedSignal[] {
  const relevantFragments = fragments.filter((fragment) => fragment.keywordScore > 0);
  const candidateFragments = relevantFragments.length > 0 ? relevantFragments : fragments.slice(0, 1);

  return candidateFragments
    .map((fragment, index) => {
      const type = classifySignalType(fragment.text);
      const actions = extractActions(fragment.text);
      const dateValue = parseDateValue(fragment.text) ?? parseDateValue(capture.subject ?? "") ?? parseDateValue(capture.title);
      const confidence = Math.min(
        0.34 +
          fragment.keywordScore * 0.12 +
          Number(Boolean(dateValue)) * 0.18 +
          Math.min(actions.length, 3) * 0.07,
        0.96,
      );

      return {
        id: `${seed.id}-signal-${index}`,
        captureId: seed.id,
        type,
        title: inferSignalTitle(fragment.text, seed, type),
        course: extractCourse(`${capture.normalizedText}\n${fragment.text}`),
        scheduledAt: dateValue,
        dueAt: dateValue,
        location: extractLocation(fragment.text),
        link: extractFirstLink(fragment.text),
        requiredActions: actions,
        urgency: inferUrgency(dateValue, fragment.text),
        estimatedEffortMinutes: inferEffort(type, actions.length),
        confidence,
        sourceSnippet: summarizeText(fragment.text),
        rationale:
          dateValue && actions.length > 0
            ? "Detected a dated teaching or task item with explicit actions."
            : "Captured a relevant academic/admin update that still needs review.",
      };
    })
    .filter((signal) => signal.confidence >= 0.46);
}

function buildDescription(signal: ExtractedSignal) {
  const parts = [
    signal.course ? `${signal.course}.` : undefined,
    signal.location ? `Location: ${signal.location}.` : undefined,
    signal.link ? "Link attached from source." : undefined,
  ].filter(Boolean);

  return parts.join(" ") || "Generated from the capture pipeline and ready for a quick review.";
}

function buildTasks(signal: ExtractedSignal) {
  if (signal.requiredActions.length > 0) {
    return signal.requiredActions;
  }

  const defaults: Record<SignalType, string[]> = {
    lecture: ["Review the attached lecture material", "Capture key learning objectives", "Add follow-up questions"],
    tutorial: ["Review the pre-reading", "Complete the tutorial worksheet", "Prepare one clarifying question"],
    lab: ["Read the practical guide", "Prepare the required materials", "Complete the pre-lab requirements"],
    placement: ["Review the placement brief", "Confirm logistics", "Prepare questions for the supervisor"],
    assignment: ["Outline the deliverable", "Draft the submission", "Check requirements before sending"],
    study_plan: ["Convert the plan into a focused study block", "Finish the core revision task", "Log the next checkpoint"],
    admin: ["Review the request", "Complete the admin action", "Confirm completion"],
  };

  return defaults[signal.type];
}

function buildDraft(signal: ExtractedSignal, capture: CaptureItem): QuestDraft | null {
  if (signal.confidence < 0.55) {
    return null;
  }

  const dueAt = signal.dueAt ?? signal.scheduledAt ?? startOfDay("2026-04-12");
  const tasks = buildTasks(signal);
  const durationMinutes = inferEffort(signal.type, tasks.length);

  return {
    id: `draft-${signal.id}`,
    captureId: capture.id,
    signalId: signal.id,
    title: signal.title,
    description: buildDescription(signal),
    durationMinutes,
    dueAt,
    xpReward: inferXpReward(signal.type, durationMinutes),
    track: inferTrack(signal.type),
    tasks,
    confidence: signal.confidence,
    rationale: signal.rationale,
    sourceKind: capture.sourceKind,
    sourceLabel: capture.senderLabel,
    reviewDisposition: signal.confidence >= 0.8 ? "approved" : "pending",
    sourceSnippet: signal.sourceSnippet,
  };
}

function dedupeKey(draft: QuestDraft) {
  return `${slugify(draft.title)}::${draft.dueAt.slice(0, 16)}`;
}

function dispositionWeight(disposition: ReviewDisposition) {
  switch (disposition) {
    case "approved":
      return 4;
    case "pending":
      return 3;
    case "ignored":
      return 2;
    case "merged":
      return 1;
  }
}

function toQuest(draft: QuestDraft): Quest {
  return {
    id: `quest-${draft.id}`,
    title: draft.title,
    description: draft.description,
    durationMinutes: draft.durationMinutes,
    dueAt: draft.dueAt,
    xpReward: draft.xpReward,
    track: draft.track,
    tasks: draft.tasks,
    sourceLabel: `${sentenceCase(draft.sourceKind)} - ${draft.sourceLabel}`,
    origin: "capture",
  };
}

function overrideDraftDisposition(draft: QuestDraft) {
  if (draft.captureId === "capture-whatsapp-lab") {
    return "approved";
  }

  if (draft.captureId === "capture-document-study-plan" && draft.title.toLowerCase().includes("placement")) {
    return "pending";
  }

  return draft.reviewDisposition;
}

export function getCaptureWorkspace(): CaptureWorkspace {
  const captures = captureSeeds.map(normalizeSeed);
  const fragments = captureSeeds.flatMap((seed) => buildFragments(seed, captures.find((capture) => capture.id === seed.id)!));
  const signals = captureSeeds.flatMap((seed) =>
    extractSignals(
      seed,
      captures.find((capture) => capture.id === seed.id)!,
      fragments.filter((fragment) => fragment.captureId === seed.id),
    ),
  );

  const sourceLinks: SourceLink[] = [];
  const draftsByKey = new Map<string, QuestDraft>();
  const drafts: QuestDraft[] = [];

  signals.forEach((signal) => {
    const capture = captures.find((item) => item.id === signal.captureId)!;
    const initialDraft = buildDraft(signal, capture);

    if (!initialDraft) {
      return;
    }

    const draft = {
      ...initialDraft,
      reviewDisposition: overrideDraftDisposition(initialDraft),
    };
    const key = dedupeKey(draft);
    const existing = draftsByKey.get(key);

    if (existing) {
      if (dispositionWeight(draft.reviewDisposition) > dispositionWeight(existing.reviewDisposition)) {
        existing.reviewDisposition = draft.reviewDisposition;
      }

      sourceLinks.push({
        id: `link-${capture.id}-${existing.id}`,
        captureId: capture.id,
        draftId: existing.id,
      });
      drafts.push({
        ...draft,
        reviewDisposition: "merged",
        mergedIntoDraftId: existing.id,
      });
      return;
    }

    draftsByKey.set(key, draft);
    drafts.push(draft);
    sourceLinks.push({
      id: `link-${capture.id}-${draft.id}`,
      captureId: capture.id,
      draftId: draft.id,
      questId: draft.reviewDisposition === "approved" ? `quest-${draft.id}` : undefined,
    });
  });

  const processingRuns: ProcessingRun[] = captures.map((capture) => {
    const captureSignals = signals.filter((signal) => signal.captureId === capture.id);
    const captureDrafts = drafts.filter((draft) => draft.captureId === capture.id);

    if (captureSignals.length === 0) {
      return {
        id: `run-${capture.id}`,
        captureId: capture.id,
        status: "needs_review",
        parserVersion,
        confidence: 0.34,
        note: "Stored safely, but no confident quest draft was created yet.",
      };
    }

    return {
      id: `run-${capture.id}`,
      captureId: capture.id,
      status: captureDrafts.some((draft) => draft.reviewDisposition === "approved") ? "processed" : "needs_review",
      parserVersion,
      confidence: Math.max(...captureSignals.map((signal) => signal.confidence)),
      note:
        captureDrafts.length > 0
          ? "Relevant passages were extracted and converted into draft quests."
          : "Relevant content was detected but held for manual review.",
    };
  });

  const approvedQuests = drafts.filter((draft) => draft.reviewDisposition === "approved").map(toQuest);
  const stats: CaptureWorkspaceStats = {
    totalCaptures: captures.length,
    totalDrafts: drafts.length,
    pendingDrafts: drafts.filter((draft) => draft.reviewDisposition === "pending").length,
    approvedDrafts: drafts.filter((draft) => draft.reviewDisposition === "approved").length,
    ignoredDrafts: drafts.filter((draft) => draft.reviewDisposition === "ignored").length,
    mergedDrafts: drafts.filter((draft) => draft.reviewDisposition === "merged").length,
    queuedOnlyCaptures: processingRuns.filter((run) => run.status === "needs_review").length,
  };

  return {
    connections: sourceConnections,
    captures,
    fragments,
    processingRuns,
    signals,
    drafts,
    sourceLinks,
    approvedQuests,
    stats,
  };
}
