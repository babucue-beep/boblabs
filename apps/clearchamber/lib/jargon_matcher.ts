import jargonData from "../data/india_court_jargon.json";
import consumerRules from "../data/in_consumer_v1.json";

export type ClearChamberMode = "b2c_citizen" | "b2b_firm";

export const DEFAULT_PACK_ID = "IN-CPA-2019";

export interface JargonEntry {
  term: string;
  aliases: string[];
  category: string;
  severity: "info" | "action" | "urgent";
  plain_english: string;
  b2b_note: string;
  citation: string;
}

export interface DetectedJargonItem {
  term: string;
  standard_legal_term: string;
  badge_label: string;
  matched_phrase: string;
  category: string;
  severity: "info" | "action" | "urgent";
  plain_english: string;
  b2b_note: string;
  citation: string;
}

export interface NextVaidhaResult {
  date_text: string;
  source_line: string;
  days_away: number | null;
}

export interface JargonDetectionResult {
  pack_id: string;
  matches: DetectedJargonItem[];
  next_vaidha: NextVaidhaResult | null;
  consumer_flag: {
    detected: boolean;
    statute: string;
    citation: string;
    limitation_note: string;
  };
  plain_summary: string;
  action_checklist: string[];
}

const JARGON_LIST = jargonData as JargonEntry[];

const STANDARD_LABELS: Record<string, { short: string; standard: string }> = {
  vaidha: { short: "Next Hearing Date", standard: "Adjournment / Date of Hearing (Order XVII CPC)" },
  vakalatnama: { short: "Lawyer Authorization", standard: "Instrument of Appearance / Pleader Authority (Order III Rule 4 CPC)" },
  "show cause notice": { short: "Written Explanation Notice", standard: "Notice to Show Cause (Audi Alteram Partem)" },
  "ex parte": { short: "Order Passed Without You", standard: "Ex Parte Proceeding / Decree (Order IX Rules 6, 7 & 13 CPC)" },
  adjournment: { short: "Hearing Postponed", standard: "Adjournment of Hearing (Order XVII Rule 1 CPC)" },
  summons: { short: "Official Court Notice", standard: "Summons to Defendant / Accused (Order V CPC; BNSS ss. 63–71)" },
  "stay order": { short: "Temporary Pause Order", standard: "Interim Stay / Status Quo Order (Order XXXIX CPC)" },
  injunction: { short: "Stop/Act Court Order", standard: "Temporary / Perpetual Injunction (Specific Relief Act ss. 36–42)" },
  affidavit: { short: "Sworn Written Statement", standard: "Sworn Affidavit / Counter-Affidavit (Order XIX CPC)" },
  caveat: { short: "Hear-Me-First Notice", standard: "Caveat Petition (Section 148A CPC)" },
  "execution petition": { short: "Enforce Final Order", standard: "Execution Proceeding (Order XXI CPC)" },
  "interlocutory application": { short: "Temporary Request Filing", standard: "Interlocutory / Miscellaneous Application (IA)" },
  decree: { short: "Final Formal Decision", standard: "Formal Decree (Section 2(2) CPC)" },
  "bailable warrant": { short: "Appearance Warrant", standard: "Bailable / Non-Bailable Warrant (BNSS ss. 72–82)" },
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function titleCase(value: string): string {
  return value
    .split(/\s+/)
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : word))
    .join(" ");
}

export function extractNextVaidha(input: string): NextVaidhaResult | null {
  const lines = input.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const datePattern =
    /\b(\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+\d{2,4})\b/i;
  const triggerPattern =
    /(?:vaidha|next\s+date|next\s+hearing|date\s+of\s+hearing|adjourned\s+to|posted\s+to|listed\s+on)/i;

  const prioritized = lines.find((line) => triggerPattern.test(line) && datePattern.test(line));
  const fallback = lines.find((line) => datePattern.test(line));
  const targetLine = prioritized ?? fallback;

  if (!targetLine) return null;

  const match = targetLine.match(datePattern);
  if (!match?.[1]) return null;

  const dateText = match[1];
  let daysAway: number | null = null;

  const numericMatch = dateText.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/);
  if (numericMatch) {
    const day = Number(numericMatch[1]);
    const month = Number(numericMatch[2]) - 1;
    let year = Number(numericMatch[3]);
    if (year < 100) year += 2000;
    const parsed = new Date(year, month, day);
    if (!Number.isNaN(parsed.getTime())) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      daysAway = Math.ceil((parsed.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    }
  }

  return {
    date_text: dateText,
    source_line: targetLine,
    days_away: daysAway,
  };
}

/**
 * Local 0-token jargon & date detector run strictly before any optional AI call.
 */
export function detectJargon(input: string): JargonDetectionResult {
  const text = input.trim();
  if (!text) {
    return {
      pack_id: DEFAULT_PACK_ID,
      matches: [],
      next_vaidha: null,
      consumer_flag: {
        detected: false,
        statute: consumerRules.statute,
        citation: consumerRules.limitation.citation,
        limitation_note: consumerRules.limitation.note,
      },
      plain_summary: "",
      action_checklist: [],
    };
  }

  const matches: DetectedJargonItem[] = [];

  for (const entry of JARGON_LIST) {
    const candidates = [entry.term, ...entry.aliases];
    let matchedPhrase: string | null = null;

    for (const candidate of candidates) {
      const trimmed = candidate.trim();
      if (!trimmed) continue;
      const pattern = new RegExp(`\\b${escapeRegExp(trimmed)}\\b`, "i");
      const found = text.match(pattern);
      if (found?.[0]) {
        matchedPhrase = found[0];
        break;
      }
    }

    if (matchedPhrase) {
      const labels = STANDARD_LABELS[entry.term.toLowerCase()];
      const displayTerm = titleCase(entry.term);
      const shortLabel = labels?.short ?? entry.category;
      const standardTerm = labels?.standard ?? `${displayTerm} (${entry.citation})`;

      matches.push({
        term: entry.term,
        standard_legal_term: standardTerm,
        badge_label: `${displayTerm} → ${shortLabel}`,
        matched_phrase: matchedPhrase,
        category: entry.category,
        severity: entry.severity,
        plain_english: entry.plain_english,
        b2b_note: entry.b2b_note,
        citation: entry.citation,
      });
    }
  }

  const nextVaidha = extractNextVaidha(text);
  const lower = text.toLowerCase();
  const consumerDetected = consumerRules.trigger_keywords.some((kw) =>
    lower.includes(kw.toLowerCase()),
  );

  const urgentCount = matches.filter((m) => m.severity === "urgent").length;
  const summaryParts: string[] = [];

  if (matches.length > 0) {
    summaryParts.push(
      `Detected ${matches.length} court term${matches.length === 1 ? "" : "s"} (${matches
        .slice(0, 3)
        .map((m) => titleCase(m.term))
        .join(", ")}${matches.length > 3 ? ", ..." : ""}).`,
    );
  } else {
    summaryParts.push("No specific court jargon terms matched in the local dictionary.");
  }

  if (urgentCount > 0) {
    summaryParts.push(
      `${urgentCount} item${urgentCount === 1 ? " is" : "s are"} time-sensitive and may require a written reply or appearance.`,
    );
  }

  if (nextVaidha) {
    summaryParts.push(`Likely next hearing / deadline date found: ${nextVaidha.date_text}.`);
  }

  if (consumerDetected) {
    summaryParts.push(
      `This reads like a potential ${consumerRules.statute} matter (${consumerRules.limitation.years}-year filing limit generally applies).`,
    );
  }

  const checklist: string[] = [];
  if (nextVaidha) {
    checklist.push(`Confirm the next date (${nextVaidha.date_text}) against the official court cause list.`);
  } else {
    checklist.push("Locate the next hearing date (vaidha) on the official court notice or eCourts portal.");
  }

  if (matches.some((m) => m.term === "vakalatnama")) {
    checklist.push("Verify the signed Vakalatnama is on record for your advocate.");
  }
  if (matches.some((m) => m.term === "show cause notice" || m.term === "summons" || m.term === "ex parte")) {
    checklist.push("Prepare a dated written reply or appearance plan before the deadline.");
  }
  if (matches.some((m) => m.term === "affidavit")) {
    checklist.push("Double-check facts, annexure numbering, and notarization before filing.");
  }
  if (consumerDetected) {
    for (const item of consumerRules.checklist) {
      checklist.push(item.label);
    }
  } else {
    checklist.push("Save a dated copy of the original notice, SMS, and payment/acknowledgement receipts.");
  }

  return {
    pack_id: DEFAULT_PACK_ID,
    matches,
    next_vaidha: nextVaidha,
    consumer_flag: {
      detected: consumerDetected,
      statute: consumerRules.statute,
      citation: consumerRules.limitation.citation,
      limitation_note: consumerRules.limitation.note,
    },
    plain_summary: summaryParts.join(" "),
    action_checklist: checklist,
  };
}

export function matchCourtJargon(input: string, mode: ClearChamberMode = "b2c_citizen") {
  const detection = detectJargon(input);
  return {
    mode,
    ...detection,
  };
}
