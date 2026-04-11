import type { CaptureSeed, SourceConnection } from "@/lib/ingestion/types";

export const sourceConnections: SourceConnection[] = [
  {
    id: "email-forwarding",
    sourceKind: "email",
    label: "Email forwarding",
    status: "ready",
    mode: "Forward important messages",
    note: "Best V1 path for lecture changes, admin updates, and teaching notices.",
    forwardingAddress: "capture@nexus-os.local",
  },
  {
    id: "whatsapp-share",
    sourceKind: "whatsapp",
    label: "WhatsApp share/export",
    status: "ready",
    mode: "Share text or export chat",
    note: "Use chat export text or email bridge instead of a fragile native sync.",
  },
  {
    id: "document-upload",
    sourceKind: "document",
    label: "Document upload",
    status: "ready",
    mode: "Upload PDF, DOCX, or image",
    note: "Study plans, lecture handouts, placement briefs, and screenshots land in the same review queue.",
  },
];

export const captureSeeds: CaptureSeed[] = [
  {
    id: "capture-email-renal-tutorial",
    sourceKind: "email",
    title: "Renal tutorial update",
    senderLabel: "Year 3 Medicine Office",
    receivedAt: "2026-04-10T07:42:00",
    subject: "Renal tutorial moved to Tuesday 14 April 2026 at 09:00",
    rawText: `Hi all,

The renal tutorial has been moved to Tuesday 14 April 2026 at 09:00 in Seminar Room B.
Please complete the pre-reading on nephritic syndrome and bring the tutorial worksheet.

Action points:
- Review nephritic versus nephrotic syndrome
- Complete the worksheet before arrival
- Arrive 10 minutes early for attendance

Module: Renal block
Teams link: https://teams.example.com/renal-tutorial`,
    attachments: [
      {
        id: "att-renal-sheet",
        name: "renal-tutorial-worksheet.pdf",
        mimeType: "application/pdf",
        textContent:
          "Renal tutorial worksheet. Prepare one summary on nephritic syndrome differentials and note two management questions.",
      },
    ],
  },
  {
    id: "capture-whatsapp-lab",
    sourceKind: "whatsapp",
    title: "Lab prep from WhatsApp group",
    senderLabel: "Cardio Lab Group",
    receivedAt: "2026-04-10T08:04:00",
    rawText: `10/04/2026, 07:58 - Maya: morning
10/04/2026, 07:58 - Hassan: anyone in today?
10/04/2026, 08:01 - Maya: Reminder from Dr Khan - Cardio lab starts Wednesday 15 April at 14:00 in Physiology Lab 2.
10/04/2026, 08:02 - Maya: Please read the ECG practical guide and bring your printed lab sheet.
10/04/2026, 08:03 - Adam: thanks
10/04/2026, 08:04 - Maya: We also need to submit the pre-lab questions by Tuesday 14 April 18:00.`,
  },
  {
    id: "capture-document-study-plan",
    sourceKind: "document",
    title: "Exam study sprint plan",
    senderLabel: "Local upload",
    receivedAt: "2026-04-10T08:20:00",
    rawText: `Study Plan // Systems Sprint

15 April 2026 19:00
Cardio review session
- Review arrhythmia lecture slides
- Finish ECG interpretation drills

17 April 2026 18:00
Endocrine lab write-up
- Draft the lab discussion section
- Verify references before submission

20 April 2026
Placement admin
- Upload attendance form
- Email supervisor with weekly availability`,
    attachments: [
      {
        id: "att-study-plan",
        name: "systems-sprint.pdf",
        mimeType: "application/pdf",
      },
    ],
  },
  {
    id: "capture-email-renal-tutorial-duplicate",
    sourceKind: "email",
    title: "Fwd: Renal tutorial update",
    senderLabel: "Forwarded by self",
    receivedAt: "2026-04-10T08:31:00",
    subject: "Fwd: Renal tutorial moved to Tuesday 14 April 2026 at 09:00",
    rawText: `Forwarding this so it lands in Nexus_OS.

The renal tutorial has been moved to Tuesday 14 April 2026 at 09:00 in Seminar Room B.
Please complete the pre-reading on nephritic syndrome and bring the tutorial worksheet.`,
  },
  {
    id: "capture-document-vague-screenshot",
    sourceKind: "document",
    title: "Screenshot note",
    senderLabel: "Quick upload",
    receivedAt: "2026-04-10T08:40:00",
    rawText:
      "OSCE practice maybe next week if people are free. We should decide later once placements settle down.",
    attachments: [
      {
        id: "att-screenshot",
        name: "osce-group-chat.png",
        mimeType: "image/png",
      },
    ],
  },
];
