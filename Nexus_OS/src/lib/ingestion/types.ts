import type { Quest } from "@/lib/quests/types";

export type SourceKind = "email" | "whatsapp" | "document";
export type SignalType = "lecture" | "tutorial" | "lab" | "placement" | "assignment" | "study_plan" | "admin";
export type ProcessingStatus = "processed" | "needs_review" | "failed";
export type ReviewDisposition = "pending" | "approved" | "ignored" | "merged";
export type Urgency = "low" | "medium" | "high";

export type SourceConnection = {
  id: string;
  sourceKind: SourceKind;
  label: string;
  status: "ready" | "planned";
  mode: string;
  note: string;
  forwardingAddress?: string;
};

export type CaptureAttachmentSeed = {
  id: string;
  name: string;
  mimeType: string;
  textContent?: string;
};

export type CaptureSeed = {
  id: string;
  sourceKind: SourceKind;
  title: string;
  senderLabel: string;
  receivedAt: string;
  rawText: string;
  subject?: string;
  attachments?: CaptureAttachmentSeed[];
};

export type CaptureItem = {
  id: string;
  sourceKind: SourceKind;
  title: string;
  senderLabel: string;
  receivedAt: string;
  subject?: string;
  rawText: string;
  normalizedText: string;
  attachmentCount: number;
  summary: string;
};

export type CaptureFragment = {
  id: string;
  captureId: string;
  kind: "body" | "message" | "attachment";
  label: string;
  text: string;
  order: number;
  keywordScore: number;
};

export type ProcessingRun = {
  id: string;
  captureId: string;
  status: ProcessingStatus;
  parserVersion: string;
  confidence: number;
  note: string;
  errorMessage?: string;
};

export type ExtractedSignal = {
  id: string;
  captureId: string;
  type: SignalType;
  title: string;
  course?: string;
  scheduledAt?: string;
  dueAt?: string;
  location?: string;
  link?: string;
  requiredActions: string[];
  urgency: Urgency;
  estimatedEffortMinutes: number;
  confidence: number;
  sourceSnippet: string;
  rationale: string;
};

export type QuestDraft = {
  id: string;
  captureId: string;
  signalId: string;
  title: string;
  description: string;
  durationMinutes: number;
  dueAt: string;
  xpReward: number;
  track: string;
  tasks: string[];
  confidence: number;
  rationale: string;
  sourceKind: SourceKind;
  sourceLabel: string;
  reviewDisposition: ReviewDisposition;
  sourceSnippet: string;
  mergedIntoDraftId?: string;
};

export type SourceLink = {
  id: string;
  captureId: string;
  draftId: string;
  questId?: string;
};

export type CaptureWorkspaceStats = {
  totalCaptures: number;
  totalDrafts: number;
  pendingDrafts: number;
  approvedDrafts: number;
  ignoredDrafts: number;
  mergedDrafts: number;
  queuedOnlyCaptures: number;
};

export type CaptureWorkspace = {
  connections: SourceConnection[];
  captures: CaptureItem[];
  fragments: CaptureFragment[];
  processingRuns: ProcessingRun[];
  signals: ExtractedSignal[];
  drafts: QuestDraft[];
  sourceLinks: SourceLink[];
  approvedQuests: Quest[];
  stats: CaptureWorkspaceStats;
};
