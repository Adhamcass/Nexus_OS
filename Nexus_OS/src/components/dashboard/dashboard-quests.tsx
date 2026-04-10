"use client";

import { useMemo, useState } from "react";
import { CalendarClock, CheckCircle2, Circle, Clock3, ScrollText, Sparkles, Trophy, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  buildQuestSchedule,
  characterProgress,
  formatDueDate,
  formatTime,
  getCharacterLevelProgress,
  getXpRequiredForLevel,
  questInbox,
  type Quest,
} from "@/lib/dashboard/dashboard-data";

type QuestDecision = "accepted" | "declined" | "redeemed";
type QuestProgress = {
  decision: QuestDecision;
  completedTasks: string[];
};

export function DashboardQuests() {
  const [questProgress, setQuestProgress] = useState<Record<string, QuestProgress>>({});

  const availableQuests = questInbox.filter((quest) => questProgress[quest.id] === undefined);
  const activeQuests = questInbox.filter((quest) => questProgress[quest.id]?.decision === "accepted");
  const declinedQuests = questInbox.filter((quest) => questProgress[quest.id]?.decision === "declined");
  const redeemedQuests = questInbox.filter((quest) => questProgress[quest.id]?.decision === "redeemed");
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

  return (
    <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
      <Card className="nexus-panel rounded-[32px] border-white/10">
        <CardContent className="space-y-5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/15 bg-fuchsia-300/8 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-fuchsia-100">
                <ScrollText className="h-3.5 w-3.5" />
                Quest inbox
              </div>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-white">Review incoming missions</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                  Accepting a quest moves it straight into active work and automatically reserves the best fitting slot in today&apos;s schedule.
                </p>
              </div>
            </div>

            <div className="rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-3 text-right">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Active quests</p>
              <p className="mt-2 text-2xl font-semibold text-white">{activeQuests.length}</p>
            </div>
          </div>

          <div className="space-y-3">
            {availableQuests.length > 0 ? (
              availableQuests.map((quest) => (
                <QuestInboxCard
                  key={quest.id}
                  quest={quest}
                  onAccept={() => updateQuestDecision(quest, "accepted")}
                  onDecline={() => updateQuestDecision(quest, "declined")}
                />
              ))
            ) : (
              <div className="rounded-[28px] border border-dashed border-white/10 bg-black/20 p-5 text-sm text-slate-300">
                The inbox is clear for now. New quests can drop in here as new study, clinical, or admin priorities appear.
              </div>
            )}
          </div>

          {declinedQuests.length > 0 ? (
            <div className="rounded-[28px] border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Declined today</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {declinedQuests.map((quest) => (
                  <span
                    key={quest.id}
                    className="inline-flex items-center gap-2 rounded-full border border-rose-400/15 bg-rose-400/10 px-3 py-1 text-xs text-rose-100"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    {quest.title}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {redeemedQuests.length > 0 ? (
            <div className="rounded-[28px] border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Redeemed today</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {redeemedQuests.map((quest) => (
                  <span
                    key={quest.id}
                    className="inline-flex items-center gap-2 rounded-full border border-amber-300/15 bg-amber-300/10 px-3 py-1 text-xs text-amber-100"
                  >
                    <Trophy className="h-3.5 w-3.5" />
                    {quest.title} - +{quest.xpReward} XP
                  </span>
                ))}
              </div>
            </div>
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
                  The character starts at level 0, and each level demands more XP than the last.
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
                  {characterLevel.currentLevelXp} / {characterLevel.xpForNextLevel} XP to level {characterLevel.level + 1}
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

type ProgressMetaProps = {
  label: string;
  value: string;
};

function ProgressMeta({ label, value }: ProgressMetaProps) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-slate-950/45 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-100">{value}</p>
    </div>
  );
}

type QuestInboxCardProps = {
  quest: Quest;
  onAccept: () => void;
  onDecline: () => void;
};

function QuestInboxCard({ quest, onAccept, onDecline }: QuestInboxCardProps) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-300">
            {quest.track}
          </div>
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

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button
          onClick={onAccept}
          className="h-11 flex-1 rounded-2xl bg-teal-300 text-slate-950 hover:bg-teal-200"
        >
          Accept quest
        </Button>
        <Button
          onClick={onDecline}
          variant="outline"
          className="h-11 flex-1 rounded-2xl border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.08]"
        >
          Deny quest
        </Button>
      </div>
    </div>
  );
}

type QuestMetaProps = {
  icon: typeof Clock3;
  label: string;
  value: string;
};

function QuestMeta({ icon: Icon, label, value }: QuestMetaProps) {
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

type ActiveQuestCardProps = {
  quest: Quest;
  scheduleItem: ReturnType<typeof buildQuestSchedule>["scheduledQuests"][number]["scheduleItem"];
  completedTasks: string[];
  onToggleTask: (task: string) => void;
  onRedeem: () => void;
};

function ActiveQuestCard({
  quest,
  scheduleItem,
  completedTasks,
  onToggleTask,
  onRedeem,
}: ActiveQuestCardProps) {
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
        <Button
          onClick={onRedeem}
          disabled={!allTasksComplete}
          className="h-11 rounded-2xl bg-amber-300 px-5 text-slate-950 hover:bg-amber-200 disabled:bg-slate-700 disabled:text-slate-300"
        >
          Redeem quest
        </Button>
      </div>
    </div>
  );
}

