export type Quest = {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  dueAt: string;
  xpReward: number;
  track: string;
  tasks: string[];
  sourceLabel?: string;
  origin?: "manual" | "capture";
};
