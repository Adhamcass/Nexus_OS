"use client";

import { useMemo, useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  Circle,
  Clock3,
  FileText,
  Inbox,
  PencilLine,
  ScrollText,
  Sparkles,
  Trash2,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Quest } from "@/lib/quests/types";
import {
  buildQuestSchedule,
  characterProgress,
  formatDueDate,
  formatTime,
  getCharacterLevelProgress,
  getXpRequiredForLevel,
  questInbox,
} from "@/lib/dashboard/dashboard-data";

type QuestDecision = "accepted" | "deleted" | "redeemed";
type QuestTab = "inbox" | "log";
type QuestProgress = {
  decision: QuestDecision;
  completedTasks: string[];
};
type QuestEditorState = {
  questId: string;
  title: string;
  description: string;
  durationMinutes: string;
  dueAt: string;
  xpReward: string;
  track: string;
  tasks: string;
};

export function DashboardQuests() {
  const [activeTab, setActiveTab] = useState<QuestTab>("inbox");
  const [quests, setQuests] = useState<Quest[]>(questInbox);
  const [questProgress, setQuestProgress] = useState<Record<string, QuestProgress>>({});
  const [editingQuest, setEditingQuest] = useState<QuestEditorState | null>(null);

  const inboxQuests = quests.filter((quest) => questProgress[quest.id] === undefined);
  const activeQuests = quests.filter((quest) => questProgress[quest.id]?.decision === "accepted");
  const redeemedQuests = quests.filter((quest) => questProgress[quest.id]?.decision === "redeemed");
  const { schedule, scheduledQuests } = useMemo(() => buildQuestSchedule(activeQuests), [activeQuests]);
  const earnedXp = redeemedQuests.reduce((total, quest) => total + quest.xpReward, 0);
  const characterLevel = getCharacterLevelProgress(characterProgress.totalXp + earnedXp, characterProgress);
  const nextLevelXp = getXpRequiredForLevel(characterLevel.level + 1, characterProgress);

  function updateQuestDecision(quest: Quest, decision: QuestDecision) {
    setQuestProgress((current) => ({
      ...current,
      [quest.id]: {
        decision,
        completedTasks:
          decision === "accepted" || decision === "redeemed" ? current[quest.id]?.completedTasks ?? [] : [],
      },
    }));
  }

  function toggleQuestTask(questId: string, task: string) {
    setQuestProgress((current) => {
      const questState = current[questId];

      if (!questState || questState.decision !== "accepted") {
        return current;
      }

      const completedTasks = questState.completedTasks.includes(task)
        ? questState.completedTasks.filter((currentTask) => currentTask !== task)
        : [...questState.completedTasks, task];

      return {
        ...current,
        [questId]: {
          ...questState,
          completedTasks,
        },
      };
    });
  }

  function redeemQuest(quest: Quest) {
    setQuestProgress((current) => {
      const questState = current[quest.id];

      if (!questState) {
        return current;
      }

      return {
        ...current,
        [quest.id]: {
          ...questState,
          decision: "redeemed",
        },
      };
    });
  }

  function openQuestEditor(quest: Quest) {
    setEditingQuest({
      questId: quest.id,
      title: quest.title,
      description: quest.description,
      durationMinutes: String(quest.durationMinutes),
      dueAt: quest.dueAt.slice(0, 16),
      xpReward: String(quest.xpReward),
      track: quest.track,
      tasks: quest.tasks.join("\n"),
    });
  }

  function saveQuestEdit() {
    if (!editingQuest) {
      return;
    }

    const tasks = editingQuest.tasks
      .split("\n")
      .map((task) => task.trim())
      .filter(Boolean);

    setQuests((current) =>
      current.map((quest) =>
        quest.id === editingQuest.questId
          ? {
              ...quest,
              title: editingQuest.title.trim() || quest.title,
              description: editingQuest.description.trim() || quest.description,
              durationMinutes:
                Number(editingQuest.durationMinutes) > 0 ? Number(editingQuest.durationMinutes) : quest.durationMinutes,
              dueAt: editingQuest.dueAt ? `${editingQuest.dueAt}:00` : quest.dueAt,
              xpReward: Number(editingQuest.xpReward) > 0 ? Number(editingQuest.xpReward) : quest.xpReward,
              track: editingQuest.track.trim() || quest.track,
              tasks: tasks.length > 0 ? tasks : quest.tasks,
            }
          : quest,
      ),
    );
    setQuestProgress((current) => {
      const questState = current[editingQuest.questId];

      if (!questState) {
        return current;
      }

      return {
        ...current,
        [editingQuest.questId]: {
          ...questState,
          completedTasks: questState.completedTasks.filter((task) => tasks.includes(task)),
        },
      };
    });
    setEditingQuest(null);
  }

  return (
    <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
      <Card className="nexus-panel rounded-[32px] border-white/10">
        <CardContent className="space-y-5 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/15 bg-fuchsia-300/8 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-fuchsia-100">
                <ScrollText className="h-3.5 w-3.5" />
                Quest command
              </div>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-white">One inbox for generated quests</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                  Email, WhatsApp, document, and manual quests all land here first. Edit the details, accept what matters,
                  or delete what does not belong.
                </p>
              </div>
            </div>

            <div className="rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-3 text-right">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Inbox</p>
              <p className="mt-2 text-2xl font-semibold text-white">{inboxQuests.length}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 rounded-[24px] border border-white/10 bg-slate-950/45 p-2">
            <QuestTabButton active={activeTab === "inbox"} label="Quest inbox" onClick={() => setActiveTab("inbox")} />
            <QuestTabButton active={activeTab === "log"} label="Quest log" onClick={() => setActiveTab("log")} />
          </div>

          {activeTab === "inbox" ? (
            <div className="space-y-3">
              {inboxQuests.length > 0 ? (
                inboxQuests.map((quest) => (
                  <QuestInboxCard
                    key={quest.id}
                    quest={quest}
                    onAccept={() => updateQuestDecision(quest, "accepted")}
                    onDelete={() => updateQuestDecision(quest, "deleted")}
                    onEdit={() => openQuestEditor(quest)}
                  />
                ))
              ) : (
                <div className="rounded-[28px] border border-dashed border-white/10 bg-black/20 p-5 text-sm text-slate-300">
                  The quest inbox is clear. Generated quests from email, WhatsApp, and documents will appear here.
                </div>
              )}
            </div>
          ) : (
            <QuestLog
              quests={quests}
              questProgress={questProgress}
              onEdit={openQuestEditor}
              onDelete={(quest) => updateQuestDecision(quest, "deleted")}
            />
          )}

          {editingQuest ? (
            <QuestEditor
              editingQuest={editingQuest}
              onChange={setEditingQuest}
              onCancel={() => setEditingQuest(null)}
              onSave={saveQuestEdit}
            />
          ) : null}
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <Card className="nexus-panel rounded-[32px] border-white/10">
          <CardContent className="space-y-5 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-amber-100">
                  <Trophy className="h-3.5 w-3.5" />
                  Progress sync
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">XP momentum</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Completed quests feed the level bar immediately. The character starts at level 0.
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Level</p>
                <p className="mt-2 text-2xl font-semibold text-white">{characterLevel.level}</p>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-white">
                  {characterLevel.currentLevelXp} / {characterLevel.xpForNextLevel} XP to level{" "}
                  {characterLevel.level + 1}
                </p>
                <p className="text-sm text-teal-200">+{earnedXp} earned today</p>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-950/70">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,rgba(45,212,191,0.9),rgba(251,191,36,0.9))] transition-all duration-500"
                  style={{ width: `${Math.min(characterLevel.progressPercent, 100)}%` }}
                />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <ProgressMeta label="Overall XP" value={`${characterLevel.totalXp} total`} />
                <ProgressMeta label="Current Threshold" value={`${characterLevel.xpForNextLevel} XP`} />
                <ProgressMeta label="Next Threshold" value={`${nextLevelXp} XP`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="nexus-panel rounded-[32px] border-white/10">
          <CardContent className="space-y-5 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-teal-100">
                  <Sparkles className="h-3.5 w-3.5" />
                  Active quests
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">Live mission stack</h3>
              </div>
              <p className="text-sm text-slate-400">
                {scheduledQuests.filter((item) => item.scheduleItem).length}/{activeQuests.length} scheduled
              </p>
            </div>

            <div className="space-y-3">
              {activeQuests.length > 0 ? (
                scheduledQuests.map(({ quest, scheduleItem }) => (
                  <ActiveQuestCard
                    key={quest.id}
                    quest={quest}
                    scheduleItem={scheduleItem}
                    completedTasks={questProgress[quest.id]?.completedTasks ?? []}
                    onToggleTask={(task) => toggleQuestTask(quest.id, task)}
                    onRedeem={() => redeemQuest(quest)}
                    onEdit={() => openQuestEditor(quest)}
                    onDelete={() => updateQuestDecision(quest, "deleted")}
                  />
                ))
              ) : (
                <div className="rounded-[28px] border border-dashed border-white/10 bg-black/20 p-5 text-sm text-slate-300">
                  No active quests yet. Accept one from the inbox to populate this stack.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="nexus-panel rounded-[32px] border-white/10">
          <CardContent className="space-y-5 p-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-sky-100">
                <CalendarClock className="h-3.5 w-3.5" />
                Schedule sync
              </div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">Today&apos;s execution timeline</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Anchor blocks stay fixed. Accepted quests flow into the remaining windows in due-date order.
              </p>
            </div>

            <div className="space-y-3">
              {schedule.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-[24px] border p-4 ${
                    item.lane === "quest"
                      ? "border-teal-300/15 bg-teal-300/10"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                        {formatTime(item.start)} - {formatTime(item.end)}
                      </p>
                      <p className="mt-2 text-base font-medium text-white">{item.title}</p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        item.lane === "quest"
                          ? "border border-teal-300/15 bg-teal-950/50 text-teal-100"
                          : "border border-white/10 bg-slate-950/50 text-slate-300"
                      }`}
                    >
                      {item.lane === "quest" ? "Quest block" : "Anchor"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function QuestTabButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[18px] px-4 py-3 text-sm font-medium transition ${
        active ? "bg-teal-300 text-slate-950" : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}

function QuestEditor({
  editingQuest,
  onChange,
  onCancel,
  onSave,
}: {
  editingQuest: QuestEditorState;
  onChange: (state: QuestEditorState) => void;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <div className="rounded-[28px] border border-teal-300/15 bg-teal-300/10 p-5">
      <div className="flex items-center gap-2">
        <PencilLine className="h-4 w-4 text-teal-100" />
        <p className="text-sm font-medium text-white">Editing quest</p>
      </div>

      <div className="mt-4 grid gap-3">
        <Input
          value={editingQuest.title}
          onChange={(event) => onChange({ ...editingQuest, title: event.target.value })}
          className="border-white/10 bg-slate-950/50 text-slate-100"
          placeholder="Quest title"
        />
        <Input
          value={editingQuest.description}
          onChange={(event) => onChange({ ...editingQuest, description: event.target.value })}
          className="border-white/10 bg-slate-950/50 text-slate-100"
          placeholder="Quest description"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            type="datetime-local"
            value={editingQuest.dueAt}
            onChange={(event) => onChange({ ...editingQuest, dueAt: event.target.value })}
            className="border-white/10 bg-slate-950/50 text-slate-100"
          />
          <Input
            value={editingQuest.track}
            onChange={(event) => onChange({ ...editingQuest, track: event.target.value })}
            className="border-white/10 bg-slate-950/50 text-slate-100"
            placeholder="Track"
          />
          <Input
            inputMode="numeric"
            value={editingQuest.durationMinutes}
            onChange={(event) => onChange({ ...editingQuest, durationMinutes: event.target.value })}
            className="border-white/10 bg-slate-950/50 text-slate-100"
            placeholder="Duration"
          />
          <Input
            inputMode="numeric"
            value={editingQuest.xpReward}
            onChange={(event) => onChange({ ...editingQuest, xpReward: event.target.value })}
            className="border-white/10 bg-slate-950/50 text-slate-100"
            placeholder="XP reward"
          />
        </div>
        <textarea
          value={editingQuest.tasks}
          onChange={(event) => onChange({ ...editingQuest, tasks: event.target.value })}
          className="min-h-28 rounded-2xl border border-white/10 bg-slate-950/50 px-3 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-teal-300/40 focus:ring-2 focus:ring-teal-300/20"
          placeholder="One task per line"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <Button onClick={onSave} className="h-10 rounded-2xl bg-teal-300 px-4 text-slate-950 hover:bg-teal-200">
          Save quest
        </Button>
        <Button
          onClick={onCancel}
          variant="outline"
          className="h-10 rounded-2xl border-white/10 bg-white/[0.03] text-slate-100 hover:bg-white/[0.08]"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}

function QuestLog({
  quests,
  questProgress,
  onEdit,
  onDelete,
}: {
  quests: Quest[];
  questProgress: Record<string, QuestProgress>;
  onEdit: (quest: Quest) => void;
  onDelete: (quest: Quest) => void;
}) {
  return (
    <div className="space-y-3">
      {quests.map((quest) => {
        const status = questProgress[quest.id]?.decision ?? "inbox";
        const completedTasks = questProgress[quest.id]?.completedTasks.length ?? 0;

        return (
          <div key={quest.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <QuestSourceBadge quest={quest} />
                  <QuestStatusBadge status={status} />
                </div>
                <p className="mt-3 text-base font-medium text-white">{quest.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{quest.description}</p>
              </div>
              <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs text-amber-100">
                +{quest.xpReward} XP
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <ProgressMeta label="Due" value={formatDueDate(quest.dueAt)} />
              <ProgressMeta label="Tasks" value={`${completedTasks}/${quest.tasks.length}`} />
              <ProgressMeta label="Track" value={quest.track} />
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                onClick={() => onEdit(quest)}
                variant="outline"
                className="h-10 rounded-2xl border-white/10 bg-white/[0.03] text-slate-100 hover:bg-white/[0.08]"
              >
                <PencilLine className="mr-2 h-4 w-4" />
                Edit
              </Button>
              {status !== "deleted" && status !== "redeemed" ? (
                <Button
                  onClick={() => onDelete(quest)}
                  variant="outline"
                  className="h-10 rounded-2xl border-white/10 bg-white/[0.03] text-slate-100 hover:bg-white/[0.08]"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProgressMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-slate-950/45 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-100">{value}</p>
    </div>
  );
}

function QuestInboxCard({
  quest,
  onAccept,
  onDelete,
  onEdit,
}: {
  quest: Quest;
  onAccept: () => void;
  onDelete: () => void;
  onEdit: () => void;
}) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <QuestSourceBadge quest={quest} />
          <h4 className="mt-3 text-xl font-semibold tracking-tight text-white">{quest.title}</h4>
          <p className="mt-3 text-sm leading-6 text-slate-300">{quest.description}</p>
        </div>
        <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs text-amber-100">
          +{quest.xpReward} XP
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <QuestMeta icon={Clock3} label="Duration" value={`${quest.durationMinutes} min`} />
        <QuestMeta icon={CalendarClock} label="Due by" value={formatDueDate(quest.dueAt)} />
      </div>

      {quest.sourceLabel ? (
        <div className="mt-4 rounded-[22px] border border-sky-300/15 bg-sky-300/10 px-4 py-3 text-sm text-sky-100">
          Generated from {quest.sourceLabel}
        </div>
      ) : null}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button
          onClick={onAccept}
          className="h-11 flex-1 rounded-2xl bg-teal-300 text-slate-950 hover:bg-teal-200"
        >
          Accept quest
        </Button>
        <Button
          onClick={onEdit}
          variant="outline"
          className="h-11 flex-1 rounded-2xl border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.08]"
        >
          Edit
        </Button>
        <Button
          onClick={onDelete}
          variant="outline"
          className="h-11 flex-1 rounded-2xl border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.08]"
        >
          Deny
        </Button>
      </div>
    </div>
  );
}

function QuestMeta({ icon: Icon, label, value }: { icon: typeof Clock3; label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-slate-950/45 px-4 py-3">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className="mt-2 text-sm font-medium text-slate-100">{value}</p>
    </div>
  );
}

function ActiveQuestCard({
  quest,
  scheduleItem,
  completedTasks,
  onToggleTask,
  onRedeem,
  onEdit,
  onDelete,
}: {
  quest: Quest;
  scheduleItem: ReturnType<typeof buildQuestSchedule>["scheduledQuests"][number]["scheduleItem"];
  completedTasks: string[];
  onToggleTask: (task: string) => void;
  onRedeem: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const allTasksComplete = completedTasks.length === quest.tasks.length;

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-base font-medium text-white">{quest.title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">{quest.description}</p>
        </div>
        <span className="rounded-full border border-teal-300/15 bg-teal-300/10 px-3 py-1 text-xs text-teal-100">
          +{quest.xpReward} XP
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <QuestMeta icon={Clock3} label="Time" value={`${quest.durationMinutes} min`} />
        <QuestMeta icon={CalendarClock} label="Due" value={formatDueDate(quest.dueAt)} />
        <QuestMeta
          icon={CheckCircle2}
          label="Status"
          value={allTasksComplete ? "Ready to redeem" : `${completedTasks.length}/${quest.tasks.length} tasks done`}
        />
      </div>

      {quest.sourceLabel ? (
        <div className="mt-4 rounded-[22px] border border-sky-300/15 bg-sky-300/10 px-4 py-3 text-sm text-sky-100">
          Source trace: {quest.sourceLabel}
        </div>
      ) : null}

      <div className="mt-4 rounded-[24px] border border-white/10 bg-slate-950/45 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Quest tasks</p>
        <div className="mt-3 space-y-2">
          {quest.tasks.map((task) => {
            const complete = completedTasks.includes(task);

            return (
              <button
                key={task}
                type="button"
                onClick={() => onToggleTask(task)}
                className="flex w-full items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-left transition hover:bg-white/[0.06]"
              >
                {complete ? (
                  <CheckCircle2 className="h-4 w-4 text-teal-200" />
                ) : (
                  <Circle className="h-4 w-4 text-slate-500" />
                )}
                <span className={complete ? "text-sm text-slate-100" : "text-sm text-slate-300"}>{task}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="rounded-[22px] border border-white/10 bg-slate-950/45 px-4 py-3 text-sm text-slate-300">
          {scheduleItem ? (
            <span>
              Scheduled for {formatTime(scheduleItem.start)} - {formatTime(scheduleItem.end)}
            </span>
          ) : (
            <span>No suitable window is free before this quest&apos;s due time.</span>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={onEdit}
            variant="outline"
            className="h-11 rounded-2xl border-white/10 bg-white/[0.03] px-5 text-slate-100 hover:bg-white/[0.08]"
          >
            Edit
          </Button>
          <Button
            onClick={onDelete}
            variant="outline"
            className="h-11 rounded-2xl border-white/10 bg-white/[0.03] px-5 text-slate-100 hover:bg-white/[0.08]"
          >
            Delete
          </Button>
          <Button
            onClick={onRedeem}
            disabled={!allTasksComplete}
            className="h-11 rounded-2xl bg-amber-300 px-5 text-slate-950 hover:bg-amber-200 disabled:bg-slate-700 disabled:text-slate-300"
          >
            Redeem quest
          </Button>
        </div>
      </div>
    </div>
  );
}

function QuestSourceBadge({ quest }: { quest: Quest }) {
  const label = quest.origin === "capture" ? quest.sourceLabel ?? "generated" : "manual";

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/50 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-200">
      {quest.origin === "capture" ? (
        <FileText className="h-3.5 w-3.5 text-sky-200" />
      ) : (
        <Inbox className="h-3.5 w-3.5 text-teal-200" />
      )}
      {label}
    </span>
  );
}

function QuestStatusBadge({ status }: { status: QuestDecision | "inbox" }) {
  const styles = {
    inbox: "border-sky-300/15 bg-sky-300/10 text-sky-100",
    accepted: "border-teal-300/15 bg-teal-300/10 text-teal-100",
    redeemed: "border-amber-300/15 bg-amber-300/10 text-amber-100",
    deleted: "border-rose-300/15 bg-rose-300/10 text-rose-100",
  } satisfies Record<QuestDecision | "inbox", string>;
  const labels = {
    inbox: "inbox",
    accepted: "current",
    redeemed: "completed",
    deleted: "deleted",
  } satisfies Record<QuestDecision | "inbox", string>;

  return <span className={`rounded-full border px-3 py-1 text-xs ${styles[status]}`}>{labels[status]}</span>;
}
