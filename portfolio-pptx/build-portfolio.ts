/**
 * Mahdi Mousavi — Project Portfolio decks (classic corporate with per-project themes).
 * 6 per-project decks (12 slides) + 1 combined deck. EN.
 * Theming · icons · browser mockups · data from src/data/projects.ts.
 * Animations (transitions + staggered build-in) are injected afterwards by post_process.py.
 */
import pptxgen from "pptxgenjs";
import { projects, type Project } from "../src/data/projects";

// ---------- theme system ----------
interface Theme {
  dark: string;       // cover / summary background
  ghost: string;      // ghost numerals on dark
  darkBody: string;   // body text on dark
  darkMuted: string;  // muted text on dark
  primary: string;    // project accent
  accentLight: string;// accent on dark backgrounds
  tint: string;       // light card tint
  hair: string;       // hairline borders
  icon: string;       // icon color key for this theme
}

const THEMES: Record<string, Theme> = {
  neco: { dark: "24344D", ghost: "3A4E6E", darkBody: "C9D6E6", darkMuted: "92A6BF", primary: "2E7CD6", accentLight: "9CC3EF", tint: "EFF4FA", hair: "DCE5EF", icon: "neco" },
  pomodoro: { dark: "56262F", ghost: "7A404C", darkBody: "EAD3D0", darkMuted: "C7A09C", primary: "C2452F", accentLight: "F2A48F", tint: "FBF1EE", hair: "EAD9D4", icon: "pomodoro" },
  ketabdaneh: { dark: "1E3A33", ghost: "34615A", darkBody: "C9E2D9", darkMuted: "8FB3A7", primary: "0F8A6B", accentLight: "8FD6C0", tint: "EEF6F2", hair: "D7E7DF", icon: "ketabdaneh" },
  "ketabdaneh-form": { dark: "3E2712", ghost: "614023", darkBody: "F0DEC9", darkMuted: "C7A887", primary: "B45309", accentLight: "F6BE78", tint: "FBF4EC", hair: "EADACA", icon: "ketabdanehform" },
  "ai-chat": { dark: "2A2350", ghost: "4A3F7A", darkBody: "D4CFEE", darkMuted: "A79ED2", primary: "5B4BD5", accentLight: "B3A8F5", tint: "F1EFFB", hair: "E0DCF2", icon: "aichat" },
  reqsender: { dark: "123844", ghost: "27596B", darkBody: "C7E1EA", darkMuted: "8FB6C4", primary: "0E8CA8", accentLight: "8CD3E5", tint: "EDF6F9", hair: "D8E8EE", icon: "reqsender" },
  portfolio: { dark: "1E3A5F", ghost: "2E4E7E", darkBody: "C6D3E4", darkMuted: "8FA5C2", primary: "1D4ED8", accentLight: "8FB3F5", tint: "F1F5FA", hair: "D8E1EA", icon: "portfolio" },
};

const C = { bg: "FFFFFF", text: "1E293B", muted: "5B6878" };
const W = 13.33, H = 7.5, M = 0.5;
const F = "Calibri";
const bu = () => ({ code: "2022", indent: 12 });
const cardShadow = () => ({ type: "outer", color: "1E293B", blur: 7, offset: 2, angle: 45, opacity: 0.16 });
const PUB = "../public";
const ICON = (name: string, color: string) => `icons/${name}-${color}.png`;

function icon(s: pptxgen.Slide, T: Theme, name: string, color: "primary" | "white" | "dark" | "muted", x: number, y: number, size = 0.32) {
  const key = color === "primary" ? T.icon : color;
  s.addImage({ path: ICON(name, key), x, y, w: size, h: size });
}

// ---------- shared helpers ----------
function footer(s: pptxgen.Slide, T: Theme, deckTitle: string, n: number) {
  s.addText(`Mahdi Mousavi  ·  ${deckTitle}`, { x: M, y: 7.06, w: 8, h: 0.3, fontSize: 12, fontFace: F, color: C.muted, margin: 0 });
  s.addText(String(n).padStart(2, "0"), { x: W - M - 1, y: 7.06, w: 1, h: 0.3, fontSize: 12, fontFace: F, color: C.muted, align: "right", margin: 0 });
}

function header(s: pptxgen.Slide, T: Theme, kicker: string, title: string) {
  s.addText(kicker.toUpperCase(), { x: M, y: 0.52, w: W - 2 * M, h: 0.3, fontSize: 12, fontFace: F, bold: true, color: T.primary, charSpacing: 3, margin: 0 });
  s.addText(title, { x: M, y: 0.86, w: W - 2 * M, h: 0.72, fontSize: 36, fontFace: F, bold: true, color: C.text, margin: 0 });
}

function chipRow(s: pptxgen.Slide, T: Theme, items: string[], x: number, y: number, maxW: number, dark = false) {
  let cx = x, cy = y;
  for (const it of items) {
    const w = Math.min(0.34 + it.length * 0.088, maxW);
    if (cx + w > x + maxW) { cx = x; cy += 0.52; }
    s.addShape("roundRect", { x: cx, y: cy, w, h: 0.4, rectRadius: 0.08, fill: { color: dark ? T.ghost : T.tint }, line: { color: dark ? T.darkMuted : T.hair, width: 0.75 } });
    s.addText(it, { x: cx, y: cy, w, h: 0.4, fontSize: 12, fontFace: F, color: dark ? "FFFFFF" : C.text, align: "center", valign: "middle", margin: 0 });
    cx += w + 0.16;
  }
}

/** Browser-window mockup around a screenshot. */
function mockup(s: pptxgen.Slide, T: Theme, imgPath: string | null, x: number, y: number, w: number, h: number, domain: string, placeholderLabel?: string) {
  const chrome = 0.36;
  s.addShape("roundRect", { x: x - 0.02, y: y - 0.02, w: w + 0.04, h: h + 0.04, rectRadius: 0.05, fill: { color: "FFFFFF" }, line: { color: T.hair, width: 1 }, shadow: cardShadow() });
  s.addShape("rect", { x, y, w, h: chrome, fill: { color: T.tint }, line: { color: T.hair, width: 0.5 } });
  const dots = ["E5484D", "F5A524", "3DD68C"];
  dots.forEach((c, i) => s.addShape("ellipse", { x: x + 0.14 + i * 0.17, y: y + chrome / 2 - 0.05, w: 0.1, h: 0.1, fill: { color: c } }));
  const pillW = Math.min(2.6, w - 1.2);
  s.addShape("roundRect", { x: x + 0.72, y: y + 0.06, w: pillW, h: chrome - 0.12, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: T.hair, width: 0.5 } });
  s.addText(domain, { x: x + 0.82, y: y + 0.06, w: pillW - 0.2, h: chrome - 0.12, fontSize: 12, fontFace: F, color: C.muted, valign: "middle", margin: 0 });
  if (imgPath) {
    s.addImage({ path: imgPath, x, y: y + chrome, w, h: h - chrome, sizing: { type: "cover", w, h: h - chrome } });
  } else {
    s.addShape("rect", { x, y: y + chrome, w, h: h - chrome, fill: { color: "FFFFFF" }, line: { color: T.primary, width: 1.25, dashType: "dash" } });
    s.addText(placeholderLabel ?? "Screenshot placeholder", { x: x + 0.3, y: y + chrome, w: w - 0.6, h: h - chrome, fontSize: 13, fontFace: F, color: T.primary, align: "center", valign: "middle", margin: 0 });
  }
}

// ---------- per-project slide builders ----------
function coverSlide(p: pptxgen, T: Theme, pr: Project, index: number) {
  const s = p.addSlide();
  s.background = { color: T.dark };
  s.addText(`PROJECT ${String(index).padStart(2, "0")}  ·  ${pr.category.toUpperCase()}`, { x: M, y: 1.0, w: 7.6, h: 0.35, fontSize: 13, fontFace: F, bold: true, color: T.accentLight, charSpacing: 3, margin: 0 });
  s.addText(pr.title, { x: M, y: 1.4, w: 7.6, h: 1.8, fontSize: 42, fontFace: F, bold: true, color: "FFFFFF", margin: 0 });
  s.addText(pr.tagline, { x: M, y: 3.2, w: 7.3, h: 0.75, fontSize: 17, fontFace: F, color: T.darkBody, margin: 0 });
  chipRow(s, T, pr.technologies.slice(0, 8), M, 4.25, 7.5, true);
  s.addText("Mahdi Mousavi — Senior Software Engineer", { x: M, y: 6.42, w: 8, h: 0.35, fontSize: 15, fontFace: F, bold: true, color: T.darkBody, margin: 0 });
  s.addText("Full-Stack Development · AI-Powered Applications", { x: M, y: 6.8, w: 8, h: 0.3, fontSize: 12, fontFace: F, color: T.darkMuted, margin: 0 });
  const shot = pr.screenshots[0];
  const domains: Record<string, string> = {
    neco: "app.neco-corp.local/dashboard", pomodoro: "focus.workspace.app", ketabdaneh: "ops.ketabdaneh.local",
    "ketabdaneh-form": "ketabdaneh.desktop.local", "ai-chat": "chat.studio.app", reqsender: "sender.console.local",
  };
  if (shot) {
    mockup(s, T, `${PUB}${shot.src}`, 8.35, 1.85, 4.5, 2.53 + 0.36, domains[pr.slug] ?? "app.local");
    s.addText(shot.title, { x: 8.35, y: 5.05, w: 4.5, h: 0.3, fontSize: 12, fontFace: F, color: T.darkMuted, align: "center", margin: 0 });
  } else {
    mockup(s, T, null, 8.35, 1.85, 4.5, 2.53 + 0.36, domains[pr.slug] ?? "app.local", "Dashboard preview");
  }
}

function overviewSlide(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "About the project", "Overview");
  s.addText(pr.description, { x: M, y: 1.95, w: 7.5, h: 2.2, fontSize: 17, fontFace: F, color: C.text, valign: "top", margin: 0 });
  icon(s, T, "users", "primary", M, 4.12, 0.26);
  s.addText("MY ROLE", { x: M + 0.38, y: 4.12, w: 4, h: 0.28, fontSize: 12, fontFace: F, bold: true, color: T.primary, charSpacing: 2, margin: 0 });
  s.addText(pr.role ?? "End-to-end ownership.", { x: M, y: 4.48, w: 7.5, h: 1.6, fontSize: 15, fontFace: F, color: C.muted, valign: "top", margin: 0 });
  const facts: [string, string, string][] = [
    ["Category", pr.category, "box"],
    ["Status", pr.status === "active" ? "In active development / production" : pr.status, "activity"],
  ];
  let fy = 1.95;
  for (const [k, v, ic] of facts) {
    s.addShape("roundRect", { x: 8.5, y: fy, w: 4.33, h: 1.05, rectRadius: 0.06, fill: { color: T.tint }, line: { color: T.hair, width: 0.75 } });
    icon(s, T, ic as never, "primary", 8.75, fy + 0.14, 0.26);
    s.addText(k.toUpperCase(), { x: 9.12, y: fy + 0.14, w: 3.5, h: 0.28, fontSize: 12, fontFace: F, bold: true, color: T.primary, charSpacing: 2, margin: 0 });
    s.addText(v, { x: 8.75, y: fy + 0.48, w: 3.85, h: 0.5, fontSize: 13, fontFace: F, color: C.text, valign: "top", margin: 0 });
    fy += 1.25;
  }
  s.addShape("roundRect", { x: 8.5, y: fy, w: 4.33, h: 2.2, rectRadius: 0.06, fill: { color: T.tint }, line: { color: T.hair, width: 0.75 } });
  icon(s, T, "layers", "primary", 8.75, fy + 0.14, 0.26);
  s.addText("CORE STACK", { x: 9.12, y: fy + 0.14, w: 3.5, h: 0.28, fontSize: 12, fontFace: F, bold: true, color: T.primary, charSpacing: 2, margin: 0 });
  s.addText(pr.technologies.slice(0, 6).join("  ·  "), { x: 8.75, y: fy + 0.48, w: 3.85, h: 1.6, fontSize: 13, fontFace: F, color: C.text, valign: "top", margin: 0 });
  footer(s, T, pr.title, n);
}

function problemSlide(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "Why this product exists", "The Problem");
  s.addText(pr.problem, { x: M, y: 2.0, w: 7.4, h: 3.1, fontSize: 17, fontFace: F, color: C.text, valign: "top", margin: 0 });
  s.addText("SCOPE", { x: M, y: 5.02, w: 3, h: 0.28, fontSize: 12, fontFace: F, bold: true, color: T.primary, charSpacing: 2, margin: 0 });
  s.addText(pr.scope, { x: M, y: 5.34, w: 7.4, h: 1.3, fontSize: 14, fontFace: F, color: C.muted, valign: "top", margin: 0 });
  s.addShape("roundRect", { x: 8.35, y: 2.0, w: 4.48, h: 4.4, rectRadius: 0.08, fill: { color: T.dark }, shadow: cardShadow() });
  icon(s, T, "target", "white", 8.7, 2.28, 0.3);
  s.addText("CONTEXT", { x: 9.1, y: 2.3, w: 3.4, h: 0.3, fontSize: 12, fontFace: F, bold: true, color: T.accentLight, charSpacing: 3, margin: 0 });
  s.addText(pr.caseStudy?.context ?? pr.scope ?? "", { x: 8.7, y: 2.75, w: 3.8, h: 3.5, fontSize: 14, fontFace: F, color: T.darkBody, valign: "top", margin: 0 });
  footer(s, T, pr.title, n);
}

function solutionSlide(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "What I built", "The Solution");
  s.addText(pr.solution, { x: M, y: 2.0, w: 6.9, h: 2.9, fontSize: 16, fontFace: F, color: C.text, valign: "top", margin: 0 });
  s.addShape("roundRect", { x: M, y: 5.35, w: 6.9, h: 1.15, rectRadius: 0.06, fill: { color: T.tint }, line: { color: T.hair, width: 0.75 } });
  icon(s, T, "check-circle", "primary", M + 0.25, 5.78, 0.3);
  s.addText(VERDICT[pr.slug] ?? "", { x: M + 0.68, y: 5.35, w: 6.0, h: 1.15, fontSize: 13.5, fontFace: F, italic: true, color: T.primary, valign: "middle", margin: 0 });
  const hl = (pr.caseStudy?.highlights ?? []).slice(0, 8);
  s.addText("HIGHLIGHTS", { x: 7.85, y: 2.0, w: 5, h: 0.3, fontSize: 12, fontFace: F, bold: true, color: T.primary, charSpacing: 2, margin: 0 });
  s.addText(hl.map((t, i) => ({ text: t, options: { bullet: bu(), breakLine: i < hl.length - 1 } })), {
    x: 7.85, y: 2.4, w: 5.0, h: 4.3, fontSize: 14, fontFace: F, color: C.text, paraSpaceAfter: 8, valign: "top", margin: 0,
  });
  footer(s, T, pr.title, n);
}

const VERDICT: Record<string, string> = {
  neco: "Result: the platform moved from Vue to React without stopping the business — and is still evolving in production today.",
  pomodoro: "Result: a complete, tested full-stack product — from OAuth sign-in to a refresh-proof focus timer.",
  ketabdaneh: "Result: a production system running for a real organization, with a hardened edge and daily operations.",
  "ketabdaneh-form": "Result: staff keep working offline without losing records, while Google Sheets sync stays safe, idempotent, and conflict-aware.",
  "ai-chat": "Result: a streaming chat that stays under the user's control — stop, edit, regenerate without breaking state.",
  reqsender: "Result: a Windows desktop tool rebuilt into a data-driven web platform with live execution analytics.",
};

function featuresSlide(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "Product capabilities", "Key Features");
  const feats = pr.features.slice(0, 20);
  const rows = Math.ceil(feats.length / 2);
  const rh = Math.min(0.58, (4.85 - (rows - 1) * 0.14) / rows);
  feats.forEach((f, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = M + col * 6.32, y = 1.95 + row * (rh + 0.14);
    s.addShape("roundRect", { x, y, w: 6.03, h: rh, rectRadius: 0.05, fill: { color: T.tint }, line: { color: T.hair, width: 0.75 } });
    icon(s, T, "check", "primary", x + 0.2, y + rh / 2 - 0.09, 0.18);
    s.addText(f, { x: x + 0.52, y, w: 5.4, h: rh, fontSize: 14, fontFace: F, color: C.text, valign: "middle", margin: 0 });
  });
  footer(s, T, pr.title, n);
}

function workflowSlide(p: pptxgen, T: Theme, pr: Project, n: number, steps: string[]) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "How it works in practice", "Product Workflow");
  const perCol = Math.ceil(steps.length / 2);
  steps.forEach((st, i) => {
    const col = i < perCol ? 0 : 1, row = i % perCol;
    const x = M + col * 6.42, y = 2.0 + row * 0.82;
    s.addShape("roundRect", { x, y, w: 0.46, h: 0.46, rectRadius: 0.08, fill: { color: col === 0 ? T.primary : T.dark } });
    s.addText(String(i + 1), { x, y, w: 0.46, h: 0.46, fontSize: 16, fontFace: F, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    s.addText(st, { x: x + 0.62, y: y - 0.05, w: 5.6, h: 0.72, fontSize: 13.5, fontFace: F, color: C.text, valign: "middle", margin: 0 });
  });
  footer(s, T, pr.title, n);
}

function shotsBigSlide(p: pptxgen, T: Theme, pr: Project, n: number, shotIdx: number, notes: string[]) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "The product in action", "Screenshots");
  const shot = pr.screenshots[shotIdx];
  if (shot) {
    mockup(s, T, `${PUB}${shot.src}`, M, 2.0, 8.2, 4.61 + 0.36, "app.local");
    s.addText(shot.title, { x: 9.1, y: 2.0, w: 3.75, h: 0.65, fontSize: 16, fontFace: F, bold: true, color: C.text, valign: "top", margin: 0 });
    s.addText(shot.description ?? "", { x: 9.1, y: 2.7, w: 3.75, h: 1.7, fontSize: 13, fontFace: F, color: C.muted, valign: "top", margin: 0 });
    s.addText(notes.map((t, i) => ({ text: t, options: { bullet: bu(), breakLine: i < notes.length - 1 } })), {
      x: 9.1, y: 4.5, w: 3.75, h: 2.1, fontSize: 13, fontFace: F, color: C.text, paraSpaceAfter: 6, valign: "top", margin: 0,
    });
  }
  footer(s, T, pr.title, n);
}

function shotsPairSlide(p: pptxgen, T: Theme, pr: Project, n: number, idxA: number, idxB: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "The product in action", "Screenshots — Details");
  const a = pr.screenshots[idxA], b = pr.screenshots[idxB];
  const pairs: [(typeof a), number][] = [[a, M], [b, M + 6.42]];
  for (const [shot, x] of pairs) {
    if (!shot) continue;
    mockup(s, T, `${PUB}${shot.src}`, x as number, 2.0, 6.0, 3.38 + 0.36, "app.local");
    s.addText(shot.title, { x: x as number, y: 5.5, w: 6.0, h: 0.32, fontSize: 14, fontFace: F, bold: true, color: C.text, margin: 0 });
    s.addText(shot.description ?? "", { x: x as number, y: 5.84, w: 6.0, h: 0.85, fontSize: 12, fontFace: F, color: C.muted, valign: "top", margin: 0 });
  }
  footer(s, T, pr.title, n);
}

function archSlide(p: pptxgen, T: Theme, pr: Project, n: number, tiers: { title: string; items: string[] }[], note?: { title: string; text: string }) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "How it is engineered", "System Architecture");
  const bandW = note ? 8.6 : 12.33;
  const bh = tiers.length >= 5 ? 0.88 : 1.0, gap = tiers.length >= 5 ? 0.22 : 0.3;
  let y = 1.92;
  tiers.forEach((t, i) => {
    s.addShape("roundRect", { x: M, y, w: bandW, h: bh, rectRadius: 0.06, fill: { color: i % 2 ? "FFFFFF" : T.tint }, line: { color: T.hair, width: 1 } });
    s.addText(t.title, { x: M + 0.25, y: y + 0.08, w: 3.1, h: bh - 0.16, fontSize: 14, fontFace: F, bold: true, color: T.dark, valign: "middle", margin: 0 });
    s.addText(t.items.join("   ·   "), { x: M + 3.45, y: y + 0.08, w: bandW - 3.7, h: bh - 0.16, fontSize: 12.5, fontFace: F, color: C.muted, valign: "middle", margin: 0 });
    if (i < tiers.length - 1) s.addShape("triangle", { x: M + bandW / 2 - 0.11, y: y + bh + 0.03, w: 0.22, h: gap - 0.06, fill: { color: T.primary }, flipV: true });
    y += bh + gap;
  });
  if (note) {
    s.addShape("roundRect", { x: 9.4, y: 1.92, w: 3.43, h: y - 1.92 - gap, rectRadius: 0.08, fill: { color: T.dark }, shadow: cardShadow() });
    icon(s, T, "cpu", "white", 9.68, 2.22, 0.3);
    s.addText(note.title.toUpperCase(), { x: 10.08, y: 2.24, w: 2.6, h: 0.3, fontSize: 12, fontFace: F, bold: true, color: T.accentLight, charSpacing: 2, margin: 0 });
    s.addText(note.text, { x: 9.68, y: 2.72, w: 2.9, h: y - 2.72 - gap, fontSize: 12.5, fontFace: F, color: T.darkBody, valign: "top", margin: 0 });
  }
  footer(s, T, pr.title, n);
}

function decisionsSlide(p: pptxgen, T: Theme, pr: Project, n: number, decisions: string[]) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "Engineering judgment", "Engineering Decisions");
  const rh = Math.min(0.82, 4.95 / decisions.length - 0.08);
  decisions.forEach((d, i) => {
    const y = 1.95 + i * (rh + 0.08);
    s.addText(String(i + 1).padStart(2, "0"), { x: M, y: y + rh / 2 - 0.22, w: 0.75, h: 0.45, fontSize: 24, fontFace: F, bold: true, color: T.darkMuted, margin: 0 });
    s.addText(d, { x: M + 0.95, y, w: 11.3, h: rh, fontSize: 15, fontFace: F, color: C.text, valign: "middle", margin: 0 });
    if (i < decisions.length - 1) s.addShape("line", { x: M + 0.95, y: y + rh + 0.03, w: 11.3, h: 0, line: { color: T.hair, width: 0.75 } });
  });
  footer(s, T, pr.title, n);
}

function summarySlide(p: pptxgen, T: Theme, pr: Project, n: number, takeaways: string[], links: string[]) {
  const s = p.addSlide();
  s.background = { color: T.dark };
  s.addText("SUMMARY", { x: M, y: 0.72, w: 6, h: 0.32, fontSize: 12, fontFace: F, bold: true, color: T.accentLight, charSpacing: 3, margin: 0 });
  s.addText(`${pr.title} — what it demonstrates`, { x: M, y: 1.08, w: 11, h: 0.75, fontSize: 30, fontFace: F, bold: true, color: "FFFFFF", margin: 0 });
  const icons = ["target", "zap", "layers"];
  takeaways.forEach((t, i) => {
    const y = 2.2 + i * 1.28;
    icon(s, T, icons[i % 3], "white", M, y + 0.02, 0.34);
    s.addText(t, { x: M + 0.55, y: y + 0.02, w: 7.05, h: 1.15, fontSize: 14.5, fontFace: F, color: T.darkBody, valign: "top", margin: 0 });
  });
  s.addShape("roundRect", { x: 8.35, y: 2.2, w: 4.48, h: 3.9, rectRadius: 0.08, fill: { color: T.ghost } });
  icon(s, T, "branch", "white", 8.7, 2.48, 0.3);
  s.addText("LINKS", { x: 9.1, y: 2.5, w: 3.4, h: 0.3, fontSize: 12, fontFace: F, bold: true, color: T.accentLight, charSpacing: 3, margin: 0 });
  s.addText(links.map((t, i) => ({ text: t, options: { breakLine: i < links.length - 1 } })), {
    x: 8.7, y: 2.95, w: 3.8, h: 2.3, fontSize: 13, fontFace: F, color: "FFFFFF", paraSpaceAfter: 10, valign: "top", margin: 0,
  });
  s.addText("github.com/arayina  ·  intro.aromerald.ir", { x: 8.7, y: 5.5, w: 3.8, h: 0.4, fontSize: 12, fontFace: F, color: T.darkMuted, margin: 0 });
  s.addText("Mahdi Mousavi — Senior Software Engineer", { x: M, y: 6.55, w: 8, h: 0.35, fontSize: 15, fontFace: F, bold: true, color: T.darkBody, margin: 0 });
  s.addText(String(n).padStart(2, "0"), { x: W - M - 1, y: 7.06, w: 1, h: 0.3, fontSize: 12, fontFace: F, color: T.darkMuted, align: "right", margin: 0 });
}

// ---------- curated per-project content ----------
const TRIM: Record<string, string[]> = {
  neco: [
    "Proposed and led the Vue.js-to-React migration with Vite",
    "Designed a reusable metadata-driven Form Generator for enterprise forms",
    "Built a repository-based API communication layer for the whole client",
    "Implemented server-side AG Grid operations for data-heavy tables",
    "Rendered workflow-aware UI state from backend task metadata",
    "Integrated AI-assisted actions into the form lifecycle",
  ],
  pomodoro: [
    "Kept JWT access tokens in httpOnly cookies, outside frontend state",
    "Added a short-lived 2FA challenge before issuing the final session",
    "Persisted an absolute timer end timestamp to survive page refreshes",
    "Used stable client-generated session ids to make completion idempotent",
    "Captured immutable focus-profile snapshots when sessions persist",
    "Disabled TypeORM schema sync in favor of versioned migrations, verified by Jest and Supertest",
  ],
  ketabdaneh: [
    "Chose a Modular Monolith sized to a single-branch operation",
    "Kept business rules, authorization, and state transitions in the backend",
    "Separated frontend and backend behind a single typed HTTP/JSON boundary",
    "Moved notifications to a Redis-backed worker with bounded retries behind a provider abstraction",
    "Made Caddy the only public-facing service; database, Redis, and metrics stay internal",
    "Added backup/restore tooling with restore rehearsal and fail-closed production configuration",
  ],
  "ketabdaneh-form": [
    "Kept local CRUD strictly independent from connectivity so failed syncs never block or lose data",
    "Stored phone numbers as strings across Zod, IndexedDB, backend payloads, and RTL Excel exports",
    "Separated remote-presence snapshots from contact records in Dexie v3 for reliable conflict detection",
    "Used stable record IDs with idempotent Sheet writes and user-confirmed conflict resolution",
    "Mediated Google OAuth 2.0 and Sheets writes exclusively inside the bundled FastAPI sidecar",
    "Managed sidecar lifecycle in Rust: port 8000 cleanup, process-tree shutdown, and /health polling",
  ],
  "ai-chat": [
    "Kept the OpenRouter API key on the server through a Next.js route handler",
    "Streamed responses with the Vercel AI SDK streamText API",
    "Sent prior conversation messages with each request for multi-turn context",
    "Updated the assistant message incrementally as chunks arrived",
    "Stopped generation with an AbortController while preserving the partial response",
    "Persisted chats and the active conversation with a Zustand store; editing a message truncates and regenerates the thread",
  ],
  reqsender: [
    "Kept execution logic and scheduling on the backend; the dashboard only configures and reads",
    "Ran browser-mode requests through Playwright with per-run navigation settings",
    "Modeled execution settings per target URL instead of a global configuration",
    "Made proxy strategies (fixed, round robin, random) backend decisions",
    "Made proxy health checks first-class: status code and latency per proxy",
    "Kept daily analytics timezone-aware so reports match real days",
  ],
};

const TAKEAWAYS: Record<string, string[]> = {
  neco: [
    "Frontend ownership of a large enterprise platform, from architecture to production deployment on IIS.",
    "Led the Vue.js-to-React migration while keeping every business module working during the move.",
    "Reusable infrastructure — forms, grids, workflow UI — that multiple teams build on daily.",
  ],
  pomodoro: [
    "A complete full-stack product: Next.js frontend, NestJS API, PostgreSQL persistence, automated tests.",
    "Security done properly: httpOnly-cookie sessions, OAuth, and TOTP two-factor authentication.",
    "State engineering: a focus timer that survives refreshes and persists sessions idempotently.",
  ],
  ketabdaneh: [
    "End-to-end ownership of a production system: frontend, backend, database, and deployment stack.",
    "A modular monolith with backend-owned business rules, RBAC, and background notification delivery.",
    "Operational maturity: hardened edge, health checks, metrics, backup/restore, and CI automation.",
  ],
  "ketabdaneh-form": [
    "True offline-first engineering: local IndexedDB persistence, durable sync queue, coalescing, and explicit conflict resolution.",
    "Desktop packaging done cleanly: Tauri 2 (NSIS/MSI) spawning a PyInstaller FastAPI sidecar with full lifecycle management.",
    "Security and data safety: zero secrets in the frontend, string-preserved phone numbers, and offline RTL Excel export.",
  ],
  "ai-chat": [
    "A polished streaming chat UX with full control over generation: stop, edit, regenerate.",
    "Correct architecture: credentials stay server-side, state stays in a persisted Zustand store.",
    "Practical LLM integration through the Vercel AI SDK and the OpenRouter model gateway.",
  ],
  reqsender: [
    "A full-stack automation tool evolved from a Windows desktop app into a web platform.",
    "Browser-mode execution built on Playwright, with per-run navigation and timing controls.",
    "Data-driven operation: proxy rotation, health checks, and timezone-aware execution analytics.",
  ],
};

const LINKS: Record<string, string[]> = {
  neco: ["Private enterprise platform — no public repository"],
  pomodoro: ["github.com/arayina/pomodoro-next-app", "github.com/arayina/pomodoro-nest"],
  ketabdaneh: ["Private production system for a real organization"],
  "ketabdaneh-form": ["Private repository — web & Windows desktop (MSI / NSIS)"],
  "ai-chat": ["github.com/arayina/Free-AI-Chatbot"],
  reqsender: ["github.com/arayina/reqsender-frontend", "Backend: private repository"],
};

const WF_OVERRIDE: Record<string, string[]> = {
  reqsender: [
    "Register a target URL and open its execution settings",
    "Pick the mode: HTTP, Playwright browser, or random",
    "Choose connection: direct, or proxies with a strategy (fixed, round robin, random)",
    "Set batch count and concurrency, plus browser settings for Playwright runs",
    "Run the batch — the backend executes and records every attempt",
    "Review summaries, per-proxy breakdowns, daily charts, and history",
  ],
};

const ARCH: Record<string, { tiers: { title: string; items: string[] }[]; note?: { title: string; text: string } }> = {
  neco: {
    tiers: [
      { title: "Client Application", items: ["React + Vite", "Reusable component architecture", "AG Grid server-side views"] },
      { title: "UI State & Forms", items: ["Metadata-driven Form Generator", "Workflow-aware UI state from task metadata"] },
      { title: "Data Access", items: ["Repository Pattern", "Service Layer"] },
      { title: "Backend", items: ["Enterprise APIs", "Server-side data operations", "Workflow engine"] },
    ],
    note: { title: "Scale", text: "Used daily by industrial organizations to run complex, multi-step project workflows." },
  },
  pomodoro: {
    tiers: [
      { title: "Next.js Frontend", items: ["React 19 UI", "Persistent timer state machine", "React Hook Form + Zod"] },
      { title: "NestJS REST API", items: ["Modular feature structure", "JWT in httpOnly cookies", "Google / GitHub OAuth", "TOTP 2FA"] },
      { title: "Persistence", items: ["TypeORM", "Versioned migrations", "PostgreSQL"] },
      { title: "Verification", items: ["Jest + Supertest", "Dockerized PostgreSQL"] },
    ],
  },
  ketabdaneh: {
    tiers: [
      { title: "Public Edge", items: ["Caddy reverse proxy — the only public service"] },
      { title: "Next.js Frontend", items: ["Typed HTTP/JSON client", "Bilingual RTL/LTR UI"] },
      { title: "FastAPI Backend", items: ["Business rules as source of truth", "JWT + server-side RBAC", "Liveness / readiness checks"] },
      { title: "Data & Async", items: ["PostgreSQL + SQLAlchemy + Alembic", "Redis + ARQ worker with bounded retries"] },
    ],
    note: { title: "Operations", text: "Internal-only metrics, backup/restore tooling, and CI checks for build and security." },
  },
  "ketabdaneh-form": {
    tiers: [
      { title: "Desktop / Web UI", items: ["React 19 + TypeScript + Vite 8", "Mantine RTL + Vazirmatn", "React Hook Form + Zod"] },
      { title: "Offline Layer", items: ["Dexie v3 / IndexedDB", "Sync queue + coalescing", "Remote-presence snapshots", "TanStack Query offline mode"] },
      { title: "Tauri 2 & Sidecar", items: ["Rust shell (tauri-plugin-shell)", "PyInstaller FastAPI binary", "AppData + port 8000 cleanup", "/health cold-start polling"] },
      { title: "Cloud & Export", items: ["Google OAuth 2.0 (lock + timeout)", "Google Sheets API (stable IDs)", "Offline RTL .xlsx export"] },
    ],
    note: { title: "Data Safety", text: "No Google secrets in the frontend; phone numbers stay strings end-to-end." },
  },
  "ai-chat": {
    tiers: [
      { title: "Browser", items: ["Next.js App Router + React 19", "Zustand persisted conversations", "AbortController stop control"] },
      { title: "Route Handler", items: ["Server-side API key", "Vercel AI SDK streamText"] },
      { title: "Model Gateway", items: ["OpenRouter", "Gemini 2.5 Flash"] },
      { title: "Back to the UI", items: ["Incremental assistant updates", "Markdown rendering"] },
    ],
  },
  reqsender: {
    tiers: [
      { title: "Dashboard", items: ["Next.js + TypeScript", "URL & proxy management", "Per-URL execution settings"] },
      { title: "REST API", items: ["Backend (private repository)", "/api/v1 boundary", "Typed payloads"] },
      { title: "Execution Engine", items: ["HTTP mode", "Playwright browser mode", "Count + concurrency", "Proxy strategies + health checks"] },
      { title: "Analytics", items: ["Execution history", "Per-proxy breakdowns", "Daily timezone-aware summaries"] },
    ],
    note: { title: "Origin", text: "Started as a Windows desktop tool; rebuilt as a full-stack web application." },
  },
};

// ---------- special slides ----------
function necoSpecial(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "Signature engineering", "Dynamic Form Architecture");
  const layers = pr.caseStudy?.formArchitecture?.layers ?? [];
  const half = Math.ceil(layers.length / 2);
  layers.forEach((l, i) => {
    const col = i < half ? 0 : 1, row = i % half;
    const x = M + col * 6.42, y = 1.95 + row * 1.5;
    s.addShape("roundRect", { x, y, w: 6.0, h: 1.34, rectRadius: 0.06, fill: { color: T.tint }, line: { color: T.hair, width: 0.75 } });
    s.addText(String(i + 1).padStart(2, "0"), { x: x + 0.2, y: y + 0.12, w: 0.85, h: 0.5, fontSize: 22, fontFace: F, bold: true, color: T.darkMuted, margin: 0 });
    s.addText(l.title, { x: x + 1.0, y: y + 0.12, w: 4.8, h: 0.35, fontSize: 15, fontFace: F, bold: true, color: C.text, margin: 0 });
    s.addText(l.description, { x: x + 1.0, y: y + 0.48, w: 4.85, h: 0.78, fontSize: 12.5, fontFace: F, color: C.muted, valign: "top", margin: 0 });
  });
  s.addText("One metadata-driven infrastructure keeps field definition, entity state, validation, and UI behavior consistent across the whole form lifecycle.",
    { x: M, y: 6.45, w: 12.3, h: 0.5, fontSize: 13.5, fontFace: F, italic: true, color: T.primary, valign: "top", margin: 0 });
  footer(s, T, pr.title, n);
}

function pomodoroSpecial(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "Signature engineering", "Authentication & Security");
  const steps: [string, string, string][] = [
    ["Sign in / Sign up", "Email + password with verification, or Google / GitHub OAuth", "users"],
    ["2FA challenge", "A short-lived TOTP challenge before the final session is issued", "key"],
    ["Authenticated session", "JWT access token stored in an httpOnly cookie — never in app state", "lock"],
  ];
  steps.forEach(([t, d, ic], i) => {
    const x = M + i * 4.28;
    s.addShape("roundRect", { x, y: 2.05, w: 3.9, h: 1.75, rectRadius: 0.08, fill: { color: T.tint }, line: { color: T.hair, width: 0.75 }, shadow: cardShadow() });
    icon(s, T, ic as never, "primary", x + 0.25, 2.3, 0.4);
    s.addText(t, { x: x + 0.82, y: 2.28, w: 3.0, h: 0.45, fontSize: 15, fontFace: F, bold: true, color: C.text, valign: "middle", margin: 0 });
    s.addText(d, { x: x + 0.25, y: 2.85, w: 3.4, h: 0.85, fontSize: 12.5, fontFace: F, color: C.muted, valign: "top", margin: 0 });
    if (i < 2) s.addShape("triangle", { x: x + 4.0, y: 2.8, w: 0.2, h: 0.26, fill: { color: T.primary }, rotate: 90 });
  });
  const cards: [string, string, string][] = [
    ["Persistent timer", "An absolute end timestamp keeps the focus session accurate across page refreshes.", "clock"],
    ["Idempotent persistence", "Stable client-generated session ids prevent duplicate session writes on retries.", "refresh"],
    ["Immutable snapshots", "Completed sessions capture the focus profile as it was when the session ran.", "shield"],
  ];
  cards.forEach(([t, d, ic], i) => {
    const x = M + i * 4.28;
    s.addShape("roundRect", { x, y: 4.35, w: 3.9, h: 1.9, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: T.hair, width: 1 }, shadow: cardShadow() });
    icon(s, T, ic as never, "primary", x + 0.25, 4.55, 0.32);
    s.addText(t, { x: x + 0.72, y: 4.53, w: 3.0, h: 0.35, fontSize: 15, fontFace: F, bold: true, color: T.dark, valign: "middle", margin: 0 });
    s.addText(d, { x: x + 0.25, y: 5.0, w: 3.4, h: 1.1, fontSize: 12.5, fontFace: F, color: C.muted, valign: "top", margin: 0 });
  });
  s.addText("Ownership: tasks, profiles, and sessions are always scoped to the authenticated user.",
    { x: M, y: 6.5, w: 12.3, h: 0.4, fontSize: 13.5, fontFace: F, italic: true, color: T.primary, margin: 0 });
  footer(s, T, pr.title, n);
}

function ketabSpecial(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "Signature engineering", "Production Infrastructure");
  s.addShape("roundRect", { x: M, y: 2.0, w: 12.33, h: 1.0, rectRadius: 0.06, fill: { color: T.dark } });
  icon(s, T, "globe", "white", M + 0.3, 2.32, 0.36);
  s.addText([{ text: "PUBLIC EDGE — Caddy reverse proxy", options: { bold: true, color: "FFFFFF", fontSize: 14 } },
             { text: "   the single public-facing service", options: { color: T.darkBody, fontSize: 12.5 } }],
    { x: M + 0.82, y: 2.0, w: 11.2, h: 1.0, fontFace: F, valign: "middle", margin: 0 });
  s.addShape("triangle", { x: 6.55, y: 3.08, w: 0.22, h: 0.2, fill: { color: T.primary }, flipV: true });
  const internal: [string, string, string][] = [
    ["Application", "FastAPI backend — business rules, RBAC, liveness/readiness checks", "server"],
    ["Data", "PostgreSQL + SQLAlchemy + Alembic migrations", "database"],
    ["Async", "Redis + ARQ worker — notifications with bounded retries", "activity"],
    ["Observability", "Prometheus-compatible metrics, internal to the Docker network", "chart"],
  ];
  internal.forEach(([t, d, ic], i) => {
    const x = M + (i % 2) * 6.42, y = 3.45 + Math.floor(i / 2) * 1.3;
    s.addShape("roundRect", { x, y, w: 6.0, h: 1.12, rectRadius: 0.06, fill: { color: T.tint }, line: { color: T.hair, width: 0.75 } });
    icon(s, T, ic as never, "primary", x + 0.22, y + 0.4, 0.3);
    s.addText([{ text: t.toUpperCase() + "  ", options: { bold: true, color: T.dark, fontSize: 12.5, charSpacing: 1 } },
               { text: d, options: { color: C.muted, fontSize: 12.5 } }],
      { x: x + 0.68, y, w: 5.15, h: 1.12, fontFace: F, valign: "middle", margin: 0 });
  });
  s.addText("Backup & restore tooling rehearsed against a throwaway database · CI checks for backend, frontend, Docker, and security · fail-closed production configuration",
    { x: M, y: 6.2, w: 12.3, h: 0.6, fontSize: 13.5, fontFace: F, italic: true, color: T.primary, valign: "top", margin: 0 });
  footer(s, T, pr.title, n);
}

function aichatSpecial(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "Signature engineering", "Streaming Pipeline");
  const boxes: [string, string, string][] = [
    ["Browser", "Zustand store renders chunks as Markdown", "globe"],
    ["Route Handler", "Server-side key · Vercel AI SDK streamText", "zap"],
    ["OpenRouter", "Model gateway", "branch"],
    ["Gemini 2.5 Flash", "Streams tokens back", "cpu"],
  ];
  boxes.forEach(([t, d, ic], i) => {
    const x = M + i * 3.2;
    s.addShape("roundRect", { x, y: 2.3, w: 2.75, h: 1.62, rectRadius: 0.08, fill: { color: i === 3 ? T.dark : T.tint }, line: { color: T.hair, width: 0.75 }, shadow: cardShadow() });
    icon(s, T, ic as never, i === 3 ? "white" : "primary", x + 0.2, 2.46, 0.28);
    s.addText(t, { x: x + 0.56, y: 2.42, w: 2.15, h: 0.38, fontSize: 14, fontFace: F, bold: true, color: i === 3 ? "FFFFFF" : T.dark, valign: "middle", margin: 0 });
    s.addText(d, { x: x + 0.2, y: 2.92, w: 2.35, h: 0.85, fontSize: 11.5, fontFace: F, color: i === 3 ? T.darkBody : C.muted, valign: "top", margin: 0 });
    if (i < 3) s.addShape("triangle", { x: x + 2.82, y: 2.95, w: 0.24, h: 0.3, fill: { color: T.primary }, rotate: 90 });
  });
  s.addText([{ text: "←  stream", options: { color: T.primary, bold: true } }], { x: M + 1.2, y: 4.1, w: 3, h: 0.35, fontSize: 13, fontFace: F, margin: 0 });
  const rows: [string, string, string][] = [
    ["Stop without losing work", "AbortController cancels the stream while the partial assistant response is preserved.", "zap"],
    ["Edit and regenerate", "Editing an earlier user message truncates the thread and regenerates from that point.", "edit"],
    ["Context per request", "Prior messages travel with every request so the model keeps multi-turn context.", "refresh"],
  ];
  rows.forEach(([t, d, ic], i) => {
    const y = 4.62 + i * 0.74;
    icon(s, T, ic as never, "primary", M, y + 0.02, 0.26);
    s.addText([{ text: t + " — ", options: { bold: true, color: C.text } }, { text: d, options: { color: C.muted } }],
      { x: M + 0.42, y, w: 11.9, h: 0.64, fontSize: 14, fontFace: F, valign: "top", margin: 0 });
  });
  footer(s, T, pr.title, n);
}

function reqSpecial(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "Signature engineering", "Execution Modes");
  const cols: [string, string, string[], string][] = [
    ["HTTP Mode", "Direct API-level requests", ["Fast, low-overhead batch runs", "Status code + latency per attempt", "Best for availability checks"], "globe"],
    ["Playwright Browser Mode", "A real browser executes the request", ["Visible or headless browser", "Scroll, delays, wait-after-load, navigation timeout", "Final URL and page title captured"], "play"],
    ["Random", "Alternates automatically", ["Mixes HTTP and browser runs", "Varies the traffic pattern per batch"], "shuffle"],
  ];
  cols.forEach(([t, sub, items, ic], i) => {
    const x = M + i * 4.28;
    s.addShape("roundRect", { x, y: 2.0, w: 3.9, h: 4.3, rectRadius: 0.08, fill: { color: i === 1 ? T.dark : T.tint }, line: { color: T.hair, width: 0.75 }, shadow: cardShadow() });
    icon(s, T, ic as never, i === 1 ? "white" : "primary", x + 0.25, 2.26, 0.34);
    s.addText(t, { x: x + 0.72, y: 2.22, w: 3.0, h: 0.42, fontSize: 15.5, fontFace: F, bold: true, color: i === 1 ? "FFFFFF" : T.dark, valign: "middle", margin: 0 });
    s.addText(sub, { x: x + 0.25, y: 2.78, w: 3.4, h: 0.4, fontSize: 12.5, fontFace: F, color: i === 1 ? T.accentLight : T.primary, margin: 0 });
    s.addText(items.map((it, j) => ({ text: it, options: { bullet: bu(), breakLine: j < items.length - 1 } })), {
      x: x + 0.25, y: 3.3, w: 3.4, h: 2.8, fontSize: 12.5, fontFace: F, color: i === 1 ? T.darkBody : C.text, paraSpaceAfter: 8, valign: "top", margin: 0,
    });
  });
  s.addText("Batch size and concurrency are set per URL; every attempt is recorded with mode, proxy, status, and latency.",
    { x: M, y: 6.5, w: 12.3, h: 0.4, fontSize: 13.5, fontFace: F, italic: true, color: T.primary, margin: 0 });
  footer(s, T, pr.title, n);
}

function ketabFormSpecial(p: pptxgen, T: Theme, pr: Project, n: number) {
  const s = p.addSlide();
  s.background = { color: C.bg };
  header(s, T, "Signature engineering", "Offline-First & Sidecar Lifecycle");
  const states: [string, string, string][] = [
    ["Local First", "CRUD writes directly to Dexie v3 (IndexedDB) — works with zero internet", "database"],
    ["Sync Queue", "Coalesces superseded changes; manual or optional automatic sync with retry", "refresh"],
    ["Conflict Check", "Remote-presence snapshots flag deleted Sheet rows for explicit resolution", "shield"],
  ];
  states.forEach(([t, d, ic], i) => {
    const x = M + i * 4.28;
    s.addShape("roundRect", { x, y: 2.0, w: 3.9, h: 1.78, rectRadius: 0.08, fill: { color: i === 1 ? T.dark : T.tint }, line: { color: T.hair, width: 0.75 }, shadow: cardShadow() });
    icon(s, T, ic as never, i === 1 ? "white" : "primary", x + 0.25, 2.25, 0.36);
    s.addText(t, { x: x + 0.76, y: 2.23, w: 3.0, h: 0.42, fontSize: 15, fontFace: F, bold: true, color: i === 1 ? "FFFFFF" : T.dark, valign: "middle", margin: 0 });
    s.addText(d, { x: x + 0.25, y: 2.8, w: 3.4, h: 0.85, fontSize: 12.5, fontFace: F, color: i === 1 ? T.darkBody : C.muted, valign: "top", margin: 0 });
    if (i < 2) s.addShape("triangle", { x: x + 4.0, y: 2.78, w: 0.2, h: 0.26, fill: { color: T.primary }, rotate: 90 });
  });
  const cards: [string, string, string][] = [
    ["Bundled FastAPI Sidecar", "PyInstaller binary spawned by Rust via tauri-plugin-shell with OS AppData paths.", "server"],
    ["Clean Windows Lifecycle", "Cleans stale port 8000 processes on boot; kills full process tree (taskkill /T /F) on exit.", "zap"],
    ["Safe Cold Start & OAuth", "/health polling retries early calls; OAuth uses a lock, 180s timeout, and offline-safe status.", "lock"],
  ];
  cards.forEach(([t, d, ic], i) => {
    const x = M + i * 4.28;
    s.addShape("roundRect", { x, y: 4.3, w: 3.9, h: 1.9, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: T.hair, width: 1 }, shadow: cardShadow() });
    icon(s, T, ic as never, "primary", x + 0.25, 4.52, 0.32);
    s.addText(t, { x: x + 0.72, y: 4.5, w: 3.0, h: 0.35, fontSize: 14.5, fontFace: F, bold: true, color: T.dark, valign: "middle", margin: 0 });
    s.addText(d, { x: x + 0.25, y: 4.98, w: 3.4, h: 1.05, fontSize: 12.5, fontFace: F, color: C.muted, valign: "top", margin: 0 });
  });
  s.addText("Statuses tracked per record: Synced · Local Only · Pending · Conflict · Error — plus offline RTL Excel (.xlsx) export.",
    { x: M, y: 6.46, w: 12.3, h: 0.4, fontSize: 13.5, fontFace: F, italic: true, color: T.primary, margin: 0 });
  footer(s, T, pr.title, n);
}

const SPECIAL: Record<string, (p: pptxgen, T: Theme, pr: Project, n: number) => void> = {
  neco: necoSpecial,
  pomodoro: pomodoroSpecial,
  ketabdaneh: ketabSpecial,
  "ketabdaneh-form": ketabFormSpecial,
  "ai-chat": aichatSpecial,
  reqsender: reqSpecial,
};

// ---------- deck assembly ----------
const RESUME_PROJECTS = ["neco", "pomodoro", "ketabdaneh", "ai-chat", "reqsender", "ketabdaneh-form"];
const FILENAMES: Record<string, string> = {
  neco: "01-Neco-Management-Platform.pptx",
  pomodoro: "02-Pomodoro-Focus-Workspace.pptx",
  ketabdaneh: "03-Ketabdaneh-Branch-Operations.pptx",
  "ai-chat": "04-AI-Chat-Streaming-LLM.pptx",
  reqsender: "05-Request-Sender-Automation.pptx",
  "ketabdaneh-form": "06-Ketabdaneh-Contact-App.pptx",
};
const OUT = "../portfolio-presentations";

function newPres(title: string) {
  const p = new pptxgen();
  p.layout = "LAYOUT_WIDE";
  p.author = "Mahdi Mousavi";
  p.company = "Mahdi Mousavi";
  p.title = title;
  return p;
}

function buildProject(p: pptxgen, pr: Project, index: number, startNo: number, combined: boolean): number {
  const T = THEMES[pr.slug] ?? THEMES.portfolio;
  let n = startNo;
  coverSlide(p, T, pr, index);
  overviewSlide(p, T, pr, n++);
  problemSlide(p, T, pr, n++);
  solutionSlide(p, T, pr, n++);
  featuresSlide(p, T, pr, n++);
  workflowSlide(p, T, pr, n++, pr.caseStudy?.workflow ?? WF_OVERRIDE[pr.slug] ?? []);

  const picks: Record<string, { big: number; pair: [number, number] }> = {
    neco: { big: 0, pair: [3, 5] },
    pomodoro: { big: 1, pair: [2, 3] },
    ketabdaneh: { big: 0, pair: [1, 2] },
    "ai-chat": { big: 0, pair: [1, 3] },
  };
  const shotNotes: Record<string, string[]> = {
    neco: ["Server-side AG Grid at enterprise scale", "Workflow and Kanban driven by task metadata"],
    pomodoro: ["TOTP two-factor authentication", "Email verification and password reset"],
    ketabdaneh: ["Weekly scheduling view", "Assignments with pending approval state"],
    "ai-chat": ["Multi-turn conversation context", "Stop generation, keep the partial answer"],
  };
  if (pr.screenshots.length) {
    const pick = picks[pr.slug] ?? { big: 0, pair: [1, 2] };
    shotsBigSlide(p, T, pr, n++, pick.big, shotNotes[pr.slug] ?? []);
    shotsPairSlide(p, T, pr, n++, pick.pair[0], pick.pair[1]);
  } else {
    const placeholders: Record<string, {
      title1: string; domain1: string; label1: string; sideTitle: string; sideText: string;
      title2: string; domain2a: string; label2a: string; domain2b: string; label2b: string;
    }> = {
      "ketabdaneh-form": {
        title1: "Contacts List & Offline Sync",
        domain1: "ketabdaneh.desktop.local/contacts",
        label1: "RTL contacts table: search, selection, sync status badges, Excel export",
        sideTitle: "What the workspace shows",
        sideText: "Sticky-header Mantine RTL table, per-record sync badges (Synced, Local Only, Pending, Conflict, Error), and offline Excel (.xlsx) export.",
        title2: "Sync Queue & Google Settings",
        domain2a: "ketabdaneh.desktop.local/sync",
        label2a: "Sync queue, coalesced ops & conflict resolution",
        domain2b: "ketabdaneh.desktop.local/settings",
        label2b: "Google OAuth connection & backend health check",
      },
      reqsender: {
        title1: "Execution Dashboard",
        domain1: "sender.console.local",
        label1: "Dashboard: URL list, proxy status, execution analytics",
        sideTitle: "What the dashboard shows",
        sideText: "Target URL workspace, proxy health at a glance, and live execution analytics in one screen.",
        title2: "Proxy Management & Analytics",
        domain2a: "sender.console.local/proxies",
        label2a: "Proxy list with health checks",
        domain2b: "sender.console.local/analytics",
        label2b: "Daily execution analytics",
      },
    };
    const ph = placeholders[pr.slug] ?? placeholders.reqsender;
    const s1 = p.addSlide(); s1.background = { color: C.bg };
    header(s1, T, "The product in action", ph.title1);
    mockup(s1, T, null, M, 2.0, 8.2, 4.61 + 0.36, ph.domain1, ph.label1);
    s1.addText(ph.sideTitle, { x: 9.1, y: 2.0, w: 3.75, h: 0.4, fontSize: 16, fontFace: F, bold: true, color: C.text, margin: 0 });
    s1.addText(ph.sideText, { x: 9.1, y: 2.45, w: 3.75, h: 1.6, fontSize: 13, fontFace: F, color: C.muted, valign: "top", margin: 0 });
    footer(s1, T, pr.title, n++);
    const s2 = p.addSlide(); s2.background = { color: C.bg };
    header(s2, T, "The product in action", ph.title2);
    mockup(s2, T, null, M, 2.0, 6.0, 3.38 + 0.36, ph.domain2a, ph.label2a);
    mockup(s2, T, null, M + 6.42, 2.0, 6.0, 3.38 + 0.36, ph.domain2b, ph.label2b);
    s2.addText("Send me these captures and they drop straight into this layout.", { x: M, y: 5.9, w: 12.3, h: 0.4, fontSize: 13, fontFace: F, italic: true, color: C.muted, margin: 0 });
    footer(s2, T, pr.title, n++);
  }

  archSlide(p, T, pr, n++, ARCH[pr.slug].tiers, ARCH[pr.slug].note);
  SPECIAL[pr.slug](p, T, pr, n++);
  decisionsSlide(p, T, pr, n++, TRIM[pr.slug] ?? pr.engineeringDecisions.slice(0, 6));
  summarySlide(p, T, pr, n++, TAKEAWAYS[pr.slug], LINKS[pr.slug] ?? []);
  return n;
}

async function main() {
  const list = RESUME_PROJECTS.map((slug) => projects.find((x) => x.slug === slug)!);

  for (let i = 0; i < list.length; i++) {
    const pr = list[i];
    const p = newPres(`${pr.title} — Mahdi Mousavi`);
    buildProject(p, pr, i + 1, 1, false);
    await p.writeFile({ fileName: `${OUT}/${FILENAMES[pr.slug]}` });
    console.log("wrote", FILENAMES[pr.slug]);
  }

  const p = newPres("Mahdi Mousavi — Project Portfolio");
  const PT = THEMES.portfolio;
  const cover = p.addSlide();
  cover.background = { color: PT.dark };
  cover.addText("MAHDI MOUSAVI  ·  SENIOR SOFTWARE ENGINEER", { x: M, y: 2.3, w: 11, h: 0.4, fontSize: 14, fontFace: F, bold: true, color: PT.accentLight, charSpacing: 3, margin: 0 });
  cover.addText("Project Portfolio", { x: M, y: 2.75, w: 11.5, h: 1.3, fontSize: 54, fontFace: F, bold: true, color: "FFFFFF", margin: 0 });
  cover.addText("Six products from idea to production — frontend engineering, full-stack systems, offline-first desktop, and AI-powered applications.", { x: M, y: 4.15, w: 10.5, h: 0.8, fontSize: 18, fontFace: F, color: PT.darkBody, margin: 0 });
  cover.addText("Full-Stack Development · AI-Powered Applications", { x: M, y: 5.1, w: 10, h: 0.35, fontSize: 13, fontFace: F, color: PT.darkMuted, margin: 0 });
  cover.addText("github.com/arayina   ·   intro.aromerald.ir   ·   MahdiMousavi40@gmail.com", { x: M, y: 6.6, w: 11, h: 0.35, fontSize: 13, fontFace: F, color: PT.darkMuted, margin: 0 });

  const about = p.addSlide();
  about.background = { color: C.bg };
  header(about, PT, "Who built these", "About Me");
  about.addText("Mahdi Mousavi", { x: M, y: 1.9, w: 7, h: 0.6, fontSize: 28, fontFace: F, bold: true, color: C.text, margin: 0 });
  about.addText("Senior Software Engineer — 12 years of experience, frontend specialist turned full-stack and AI builder.", { x: M, y: 2.5, w: 7.3, h: 0.75, fontSize: 15, fontFace: F, color: PT.primary, margin: 0 });
  about.addText("I design and ship products end-to-end: React and Next.js interfaces, Node.js and FastAPI services, PostgreSQL data layers, and deployments that hold up in production. Current focus: LLM integrations, RAG, and streaming AI experiences that feel fast and reliable.", { x: M, y: 3.4, w: 7.3, h: 1.9, fontSize: 15, fontFace: F, color: C.text, valign: "top", margin: 0 });
  about.addText("In this portfolio", { x: M, y: 4.95, w: 7, h: 0.35, fontSize: 12, fontFace: F, bold: true, color: PT.primary, charSpacing: 2, margin: 0 });
  about.addText(list.map((pr, i) => ({ text: `${String(i + 1).padStart(2, "0")}  ${pr.title}`, options: { breakLine: i < list.length - 1 } })), {
    x: M, y: 5.24, w: 7.3, h: 1.7, fontSize: 12.5, fontFace: F, color: C.muted, paraSpaceAfter: 2, valign: "top", margin: 0,
  });
  const skills: [string, string][] = [
    ["AI ENGINEERING", "LLM APIs · RAG · Embeddings · Vector Search · Streaming UX"],
    ["FRONTEND", "React · Next.js · Vue.js · Tauri · TypeScript · Tailwind CSS · AG Grid"],
    ["BACKEND", "Node.js · NestJS · FastAPI (Python) · REST · Socket.IO"],
    ["DATA & SYSTEM DESIGN", "PostgreSQL · SQLAlchemy · TypeORM · Modular Architecture · SOLID"],
    ["DEVOPS & TOOLS", "Docker · Linux · Nginx · IIS · GitHub Actions · Playwright"],
  ];
  let sy = 1.95;
  for (const [k, v] of skills) {
    about.addText([{ text: k + "   ", options: { bold: true, color: PT.dark, fontSize: 12.5, charSpacing: 1 } }, { text: v, options: { color: C.muted, fontSize: 12.5 } }],
      { x: 8.3, y: sy, w: 4.55, h: 0.85, fontFace: F, valign: "top", margin: 0 });
    if (k !== "DEVOPS & TOOLS") about.addShape("line", { x: 8.3, y: sy + 0.82, w: 4.55, h: 0, line: { color: PT.hair, width: 0.75 } });
    sy += 0.95;
  }
  footer(about, PT, "Portfolio", 2);

  let no = 3;
  for (let i = 0; i < list.length; i++) no = buildProject(p, list[i], i + 1, no, true);

  const close = p.addSlide();
  close.background = { color: PT.dark };
  close.addText("THANK YOU", { x: M, y: 2.5, w: 6, h: 0.4, fontSize: 14, fontFace: F, bold: true, color: PT.accentLight, charSpacing: 3, margin: 0 });
  close.addText("Let's build something.", { x: M, y: 2.95, w: 11, h: 1.1, fontSize: 44, fontFace: F, bold: true, color: "FFFFFF", margin: 0 });
  close.addText([
    { text: "MahdiMousavi40@gmail.com", options: { breakLine: true } },
    { text: "github.com/arayina", options: { breakLine: true } },
    { text: "intro.aromerald.ir", options: {} },
  ], { x: M, y: 4.4, w: 8, h: 1.4, fontSize: 16, fontFace: F, color: PT.darkBody, paraSpaceAfter: 8, valign: "top", margin: 0 });
  close.addText("Mahdi Mousavi — Senior Software Engineer · Full-Stack Development · AI-Powered Applications", { x: M, y: 6.6, w: 11.5, h: 0.35, fontSize: 13, fontFace: F, color: PT.darkMuted, margin: 0 });

  await p.writeFile({ fileName: `${OUT}/Mahdi-Mousavi-Project-Portfolio.pptx` });
  console.log("wrote combined deck");
}

main().catch((e) => { console.error(e); process.exit(1); });
