import { forms } from "../content/forms";
import { formFields } from "../content/form-fields";
import { meetingItems } from "../content/meeting-records";
import { meetings } from "../content/meetings";
import { en } from "../content/en";
import type { FormDoc, Meeting } from "../content/types";
import { formatLongDate } from "./dates";
import { makePdf, type PdfBlock, type PdfDocument } from "./pdf/pdf";

// Every agenda, set of minutes and form the site links to, made while the site is being built from the
// same content as the pages. That way a date or a title in a document always matches the page it is on.

const footer = en.footer;
const SAMPLE =
  "This is a demonstration document from a made-up city. No government agency issued it and it has no legal effect.";

function letter(title: string, subtitle: string, blocks: PdfBlock[]): PdfDocument {
  return {
    language: "en",
    title,
    subtitle,
    organization: "City of Bellwood, Department of Public Works",
    contact: [`${footer.addressLine1}, ${footer.addressLine2}`, `${footer.phone}, ${footer.tty}, ${footer.email}`],
    footer: "Demonstration document from a made-up city.",
    pageLabel: (page, total) => `Page ${page} of ${total}`,
    colors: { heading: "#1B3A5C", rule: "#2E5C8A" },
    blocks,
  };
}

function formDocument(form: FormDoc): PdfDocument {
  const blocks: PdfBlock[] = [
    { kind: "text", text: SAMPLE },
    {
      kind: "facts",
      rows: [
        ["Send it to", `${footer.email}, or bring or mail it to ${footer.addressLine1}`],
        ["Need help?", `Call ${footer.phone}. We can fill it in with you, or send it in another format or language.`],
      ],
    },
  ];
  formFields[form.id].forEach((part, i) => {
    blocks.push({ kind: "heading", text: `${i + 1}. ${part.heading}` });
    if (part.note) blocks.push({ kind: "text", text: part.note });
    blocks.push({ kind: "fields", rows: part.rows });
  });
  return letter(form.title, form.description, blocks);
}

const when = (meeting: Meeting): PdfBlock => ({
  kind: "facts",
  rows: [
    ["Date", formatLongDate(meeting.date, "en")],
    ["Time", meeting.time],
    ["Place", meeting.location],
  ],
});

function agenda(meeting: Meeting): PdfDocument {
  return letter(`${meeting.title} Agenda`, formatLongDate(meeting.date, "en"), [
    { kind: "text", text: SAMPLE },
    when(meeting),
    { kind: "heading", text: "Agenda" },
    {
      kind: "list",
      numbered: true,
      items: [
        "Call to order and roll call",
        "Approval of the minutes of the last meeting",
        ...meetingItems[meeting.id].map((item) => item.topic),
        "Public comment, three minutes for each speaker",
        "Adjournment",
      ],
    },
    { kind: "heading", text: "Taking part" },
    { kind: "text", text: `The room has step-free access and a hearing loop. For an interpreter, captions or this agenda in another format, call ${footer.phone} at least two working days before the meeting.` },
  ]);
}

function minutes(meeting: Meeting): PdfDocument {
  return letter(`${meeting.title} Minutes`, formatLongDate(meeting.date, "en"), [
    { kind: "text", text: SAMPLE },
    when(meeting),
    { kind: "heading", text: "Opening" },
    { kind: "text", text: "The meeting was called to order on time. Enough members were present to vote. The minutes of the last meeting were approved as written." },
    ...meetingItems[meeting.id].flatMap((item): PdfBlock[] => [
      { kind: "heading", text: item.topic },
      { kind: "text", text: item.outcome ?? "Discussed. No vote was taken." },
    ]),
    { kind: "heading", text: "Public comment and adjournment" },
    { kind: "text", text: "The floor was opened for public comment. With no further business, the meeting was adjourned." },
  ]);
}

/** Path under /documents, and what the file says. */
export const documents: Map<string, () => Uint8Array<ArrayBuffer>> = new Map(
  [
    ...forms.map((form) => [form.fileUrl, () => makePdf(formDocument(form))] as const),
    ...meetings.flatMap((meeting) => [
      ...(meeting.agendaUrl ? [[meeting.agendaUrl, () => makePdf(agenda(meeting))] as const] : []),
      ...(meeting.minutesUrl ? [[meeting.minutesUrl, () => makePdf(minutes(meeting))] as const] : []),
    ]),
  ].map(([url, make]) => [url.replace(/^\/documents\//, ""), make]),
);
