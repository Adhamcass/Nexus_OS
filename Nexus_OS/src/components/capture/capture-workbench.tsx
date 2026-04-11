"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  GitMerge,
  Inbox,
  Mail,
  MessageSquareText,
  PencilLine,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { CaptureWorkspace, QuestDraft, ReviewDisposition, SourceKind } from "@/lib/ingestion/types";

type CaptureWorkbenchProps = {
  workspace: CaptureWorkspace;
};

export function CaptureWorkbench({ workspace }: CaptureWorkbenchProps) {
  const [drafts, setDrafts] = useState(workspace.drafts);
  const [editingDraftId, setEditingDraftId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftDuration, setDraftDuration] = useState("");

  const liveStats = useMemo(() => {
    return {
      pending: drafts.filter((draft) => draft.reviewDisposition === "pending").length,
      approved: drafts.filter((draft) => draft.reviewDisposition === "approved").length,
      ignored: drafts.filter((draft) => draft.reviewDisposition === "ignored").length,
      merged: drafts.filter((draft) => draft.reviewDisposition === "merged").length,
    };
  }, [drafts]);

  const draftsByCaptureId = useMemo(() => {
    return drafts.reduce<Record<string, QuestDraft[]>>((record, draft) => {
      record[draft.captureId] = [...(record[draft.captureId] ?? []), draft];
      return record;
    }, {});
  }, [drafts]);

  const editingDraft = drafts.find((draft) => draft.id === editingDraftId) ?? null;

  function updateDisposition(draftId: string, reviewDisposition: ReviewDisposition) {
    setDrafts((current) =>
      current.map((draft) => (draft.id === draftId ? { ...draft, reviewDisposition } : draft)),
    );
  }

  function openEditor(draft: QuestDraft) {
    setEditingDraftId(draft.id);
    setDraftTitle(draft.title);
    setDraftDuration(String(draft.durationMinutes));
  }

  function saveLightEdit() {
    if (!editingDraft) {
      return;
    }

    setDrafts((current) =>
      current.map((draft) =>
        draft.id === editingDraft.id
          ? {
              ...draft,
              title: draftTitle.trim() || draft.title,
              durationMinutes: Number(draftDuration) > 0 ? Number(draftDuration) : draft.durationMinutes,
            }
          : draft,
      ),
    );
    setEditingDraftId(null);
  }

  return (
    <>
      <section className="space-y-4">
        <Card className="nexus-panel rounded-[32px] border-white/10">
          <CardContent className="grid gap-6 p-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-teal-100">
                <Inbox className="h-3.5 w-3.5" />
                Forward + upload ingestion
              </div>
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-white">Review what the system extracted before it becomes live work</h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                  Every forwarded email, WhatsApp export, and uploaded study file lands here first. The capture pipeline normalizes content, extracts academic signals, generates quest drafts, and keeps a clear source trace for quick approval.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
                  Dedicated inbox: <span className="font-medium text-white">capture@nexus-os.local</span>
                </div>
                <Button
                  render={<Link href="/" />}
                  variant="outline"
                  className="h-11 rounded-2xl border-white/10 bg-white/[0.03] text-slate-100 hover:bg-white/[0.08]"
                >
                  Back to dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <StatTile label="Total captures" value={String(workspace.stats.totalCaptures)} detail="Raw emails, WhatsApp exports, and documents stored safely" />
              <StatTile label="Pending drafts" value={String(liveStats.pending)} detail="Need your quick review before they become active quests" />
              <StatTile label="Approved drafts" value={String(liveStats.approved)} detail="Already eligible to flow into the dashboard quest inbox" />
              <StatTile label="Queued only" value={String(workspace.stats.queuedOnlyCaptures)} detail="Low-confidence items held in the inbox without auto-creating work" />
            </div>
          </CardContent>
        </Card>

        <section className="grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
          <Card className="nexus-panel rounded-[32px] border-white/10">
            <CardContent className="space-y-5 p-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-slate-200">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Source connections
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">Low-friction input lanes</h3>
              </div>

              <div className="space-y-3">
                {workspace.connections.map((connection) => (
                  <div key={connection.id} className="rounded-[26px] border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <SourceIcon sourceKind={connection.sourceKind} />
                          <p className="text-base font-medium text-white">{connection.label}</p>
                        </div>
                        <p className="mt-2 text-sm text-slate-300">{connection.mode}</p>
                      </div>
                      <span className="rounded-full border border-teal-300/15 bg-teal-300/10 px-3 py-1 text-xs text-teal-100">
                        {connection.status}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-300">{connection.note}</p>
                    {connection.forwardingAddress ? (
                      <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-300">
                        Forward to <span className="font-medium text-white">{connection.forwardingAddress}</span>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="nexus-panel rounded-[32px] border-white/10">
            <CardContent className="space-y-5 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-amber-100">
                    <Sparkles className="h-3.5 w-3.5" />
                    Draft review
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">Quest proposals with source trace</h3>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Live queue</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{drafts.length}</p>
                </div>
              </div>

              <div className="space-y-3">
                {drafts.map((draft) => (
                  <DraftCard
                    key={draft.id}
                    draft={draft}
                    onApprove={() => updateDisposition(draft.id, "approved")}
                    onIgnore={() => updateDisposition(draft.id, "ignored")}
                    onMerge={() => updateDisposition(draft.id, "merged")}
                    onEdit={() => openEditor(draft)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <Card className="nexus-panel rounded-[32px] border-white/10">
          <CardContent className="space-y-5 p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-sky-100">
                  <FileText className="h-3.5 w-3.5" />
                  Capture log
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">Raw captures and processing status</h3>
              </div>
              <div className="text-right text-sm text-slate-400">Low-confidence items stay here without creating active work</div>
            </div>

            <div className="grid gap-3 xl:grid-cols-2">
              {workspace.captures.map((capture) => {
                const run = workspace.processingRuns.find((item) => item.captureId === capture.id);
                const captureDrafts = draftsByCaptureId[capture.id] ?? [];
                const captureSignals = workspace.signals.filter((signal) => signal.captureId === capture.id);

                return (
                  <div key={capture.id} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2">
                        <SourceBadge sourceKind={capture.sourceKind} />
                        <h4 className="text-xl font-semibold tracking-tight text-white">{capture.title}</h4>
                        <p className="text-sm text-slate-400">{`${capture.senderLabel} - ${formatDateTime(capture.receivedAt)}`}</p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          run?.status === "processed"
                            ? "border border-teal-300/15 bg-teal-300/10 text-teal-100"
                            : "border border-amber-300/15 bg-amber-300/10 text-amber-100"
                        }`}
                      >
                        {run?.status === "processed" ? "processed" : "review hold"}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-slate-300">{capture.summary}</p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      <MiniMeta label="Confidence" value={run ? `${Math.round(run.confidence * 100)}%` : "n/a"} />
                      <MiniMeta label="Signals" value={String(captureSignals.length)} />
                      <MiniMeta label="Drafts" value={String(captureDrafts.length)} />
                    </div>

                    <div className="mt-4 rounded-[22px] border border-white/10 bg-slate-950/45 p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Processing note</p>
                      <p className="mt-2 text-sm text-slate-300">{run?.note}</p>
                    </div>

                    {captureDrafts.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {captureDrafts.map((draft) => (
                          <span
                            key={draft.id}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-200"
                          >
                            {draft.title}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-4 rounded-[22px] border border-dashed border-white/10 bg-black/20 p-4 text-sm text-slate-300">
                        No quest draft yet. This capture is safely queued for later review.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </section>

      <Dialog open={Boolean(editingDraft)} onOpenChange={(open) => (!open ? setEditingDraftId(null) : undefined)}>
        <DialogContent className="border border-white/10 bg-slate-950 text-slate-100 sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Light edit draft</DialogTitle>
            <DialogDescription>
              Make a quick title or duration adjustment before approving the draft.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-slate-300" htmlFor="draft-title">
                Draft title
              </label>
              <Input
                id="draft-title"
                value={draftTitle}
                onChange={(event) => setDraftTitle(event.target.value)}
                className="border-white/10 bg-white/[0.04] text-slate-100"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-300" htmlFor="draft-duration">
                Duration in minutes
              </label>
              <Input
                id="draft-duration"
                value={draftDuration}
                onChange={(event) => setDraftDuration(event.target.value)}
                className="border-white/10 bg-white/[0.04] text-slate-100"
              />
            </div>
          </div>

          <DialogFooter className="border-white/10 bg-slate-950/80">
            <Button variant="outline" className="border-white/10 bg-white/[0.03] text-slate-100" onClick={() => setEditingDraftId(null)}>
              Cancel
            </Button>
            <Button className="bg-teal-300 text-slate-950 hover:bg-teal-200" onClick={saveLightEdit}>
              Save edit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

type DraftCardProps = {
  draft: QuestDraft;
  onApprove: () => void;
  onIgnore: () => void;
  onMerge: () => void;
  onEdit: () => void;
};

function DraftCard({ draft, onApprove, onIgnore, onMerge, onEdit }: DraftCardProps) {
  const dispositionStyles: Record<ReviewDisposition, string> = {
    pending: "border-amber-300/15 bg-amber-300/10 text-amber-100",
    approved: "border-teal-300/15 bg-teal-300/10 text-teal-100",
    ignored: "border-rose-300/15 bg-rose-300/10 text-rose-100",
    merged: "border-sky-300/15 bg-sky-300/10 text-sky-100",
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <SourceBadge sourceKind={draft.sourceKind} />
            <span className={`rounded-full border px-3 py-1 text-xs ${dispositionStyles[draft.reviewDisposition]}`}>
              {draft.reviewDisposition}
            </span>
          </div>
          <h4 className="mt-3 text-xl font-semibold tracking-tight text-white">{draft.title}</h4>
          <p className="mt-2 text-sm leading-6 text-slate-300">{draft.description}</p>
        </div>
        <div className="rounded-[22px] border border-white/10 bg-slate-950/45 px-4 py-3 text-right">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Confidence</p>
          <p className="mt-2 text-xl font-semibold text-white">{Math.round(draft.confidence * 100)}%</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <MiniMeta label="Track" value={draft.track} />
        <MiniMeta label="Duration" value={`${draft.durationMinutes} min`} />
        <MiniMeta label="Due" value={formatDue(draft.dueAt)} />
      </div>

      <div className="mt-4 rounded-[22px] border border-white/10 bg-slate-950/45 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Why this was created</p>
        <p className="mt-2 text-sm text-slate-300">{draft.rationale}</p>
        <p className="mt-3 text-sm text-slate-400">Source trace: {draft.sourceSnippet}</p>
      </div>

      <div className="mt-4 space-y-2">
        {draft.tasks.map((task) => (
          <div key={task} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
            <CheckCircle2 className="h-4 w-4 text-teal-200" />
            {task}
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Button onClick={onApprove} className="h-11 rounded-2xl bg-teal-300 px-4 text-slate-950 hover:bg-teal-200">
          <CheckCircle2 className="mr-2 h-4 w-4" />
          Approve
        </Button>
        <Button onClick={onEdit} variant="outline" className="h-11 rounded-2xl border-white/10 bg-white/[0.03] text-slate-100 hover:bg-white/[0.08]">
          <PencilLine className="mr-2 h-4 w-4" />
          Edit lightly
        </Button>
        <Button onClick={onIgnore} variant="outline" className="h-11 rounded-2xl border-white/10 bg-white/[0.03] text-slate-100 hover:bg-white/[0.08]">
          <XCircle className="mr-2 h-4 w-4" />
          Ignore
        </Button>
        <Button onClick={onMerge} variant="outline" className="h-11 rounded-2xl border-white/10 bg-white/[0.03] text-slate-100 hover:bg-white/[0.08]">
          <GitMerge className="mr-2 h-4 w-4" />
          Merge with existing
        </Button>
      </div>
    </div>
  );
}

function StatTile({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-white/[0.03] p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-2 text-sm text-slate-300">{detail}</p>
    </div>
  );
}

function MiniMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-white/[0.03] px-4 py-3">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-100">{value}</p>
    </div>
  );
}

function SourceBadge({ sourceKind }: { sourceKind: SourceKind }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/50 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-200">
      <SourceIcon sourceKind={sourceKind} />
      {sourceKind}
    </span>
  );
}

function SourceIcon({ sourceKind }: { sourceKind: SourceKind }) {
  if (sourceKind === "email") {
    return <Mail className="h-3.5 w-3.5 text-sky-200" />;
  }

  if (sourceKind === "whatsapp") {
    return <MessageSquareText className="h-3.5 w-3.5 text-emerald-200" />;
  }

  return <FileText className="h-3.5 w-3.5 text-amber-200" />;
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatDue(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
