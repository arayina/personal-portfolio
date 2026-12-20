/**
 * Generates stroke-style icon PNGs (lucide aesthetic) in the colors the decks need.
 * Run once: node gen-icons.ts
 */
import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const S = 'fill="none" stroke="CUR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

// 24x24 stroke icons — hand-drawn simple geometry
const ICONS: Record<string, string> = {
  check: `<path ${S} d="M20 6 9 17l-5-5"/>`,
  "check-circle": `<circle ${S} cx="12" cy="12" r="10"/><path ${S} d="m9 12 2 2 4-4"/>`,
  zap: `<polygon ${S} points="13 2 3 14 12 14 11 22 21 10 12 10"/>`,
  shield: `<path ${S} d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path ${S} d="m9 12 2 2 4-4"/>`,
  database: `<ellipse ${S} cx="12" cy="5" rx="9" ry="3"/><path ${S} d="M3 5V19A9 3 0 0 0 21 19V5"/><path ${S} d="M3 12A9 3 0 0 0 21 12"/>`,
  server: `<rect ${S} x="2" y="2" width="20" height="8" rx="2"/><rect ${S} x="2" y="14" width="20" height="8" rx="2"/><line ${S} x1="6" y1="6" x2="6.01" y2="6"/><line ${S} x1="6" y1="18" x2="6.01" y2="18"/>`,
  layers: `<polygon ${S} points="12 2 2 7 12 12 22 7 12 2"/><polyline ${S} points="2 17 12 22 22 17"/><polyline ${S} points="2 12 12 17 22 12"/>`,
  cpu: `<rect ${S} x="4" y="4" width="16" height="16" rx="2"/><rect ${S} x="9" y="9" width="6" height="6"/><path ${S} d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>`,
  branch: `<circle ${S} cx="6" cy="3" r="3"/><line ${S} x1="6" y1="22" x2="6" y2="9"/><path ${S} d="M18 9a9 9 0 0 1-9 9"/><circle ${S} cx="18" cy="6" r="3"/>`,
  activity: `<path ${S} d="M22 12h-4l-3 9L9 3l-3 9H2"/>`,
  clock: `<circle ${S} cx="12" cy="12" r="10"/><polyline ${S} points="12 6 12 12 16 14"/>`,
  lock: `<rect ${S} x="3" y="11" width="18" height="11" rx="2"/><path ${S} d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
  globe: `<circle ${S} cx="12" cy="12" r="10"/><path ${S} d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path ${S} d="M2 12h20"/>`,
  chart: `<path ${S} d="M3 3v18h18"/><path ${S} d="M7 15v3M12 10v8M17 6v12"/>`,
  box: `<path ${S} d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path ${S} d="m3.3 7 8.7 5 8.7-5"/><path ${S} d="M12 22V12"/>`,
  target: `<circle ${S} cx="12" cy="12" r="10"/><circle ${S} cx="12" cy="12" r="6"/><circle ${S} cx="12" cy="12" r="2"/>`,
  users: `<path ${S} d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle ${S} cx="9" cy="7" r="4"/><path ${S} d="M22 21v-2a4 4 0 0 0-3-3.87"/><path ${S} d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
  edit: `<path ${S} d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path ${S} d="m15 5 4 4"/>`,
  refresh: `<path ${S} d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path ${S} d="M21 3v5h-5"/><path ${S} d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path ${S} d="M8 16H3v5"/>`,
  shuffle: `<path ${S} d="m18 14 4 4-4 4"/><path ${S} d="m18 2 4 4-4 4"/><path ${S} d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path ${S} d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path ${S} d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>`,
  play: `<polygon ${S} points="6 3 20 12 6 21 6 3"/>`,
  key: `<circle ${S} cx="7.5" cy="15.5" r="5.5"/><path ${S} d="m21 2-9.6 9.6"/><path ${S} d="m15.5 7.5 3 3L22 7l-3-3"/>`,
  puzzle: `<path ${S} d="M19.439 7.85c-.049.322.059.754.173 1.043a1.5 1.5 0 0 1-1.96 1.96c-.29-.114-.72-.222-1.043-.173a1.417 1.417 0 0 0-1.227 1.417 1.5 1.5 0 0 0 .173.715 1.5 1.5 0 1 1-2.062 2.062 1.5 1.5 0 0 0-.715-.173 1.417 1.417 0 0 0-1.417 1.227c-.049.323.059.754.173 1.043a1.5 1.5 0 1 1-1.96 1.96c-.29-.114-.72-.222-1.043-.173A1.417 1.417 0 0 0 5.6 21.001 1.5 1.5 0 0 1 4.1 19.439"/>`,
  route: `<circle ${S} cx="6" cy="19" r="3"/><path ${S} d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle ${S} cx="18" cy="5" r="3"/>`,
};

const COLORS: Record<string, string> = {
  neco: "#2E7CD6",
  pomodoro: "#C2452F",
  ketabdaneh: "#0F8A6B",
  ketabdanehform: "#B45309",
  aichat: "#5B4BD5",
  reqsender: "#0E8CA8",
  portfolio: "#1D4ED8",
  dark: "#1E293B",
  white: "#FFFFFF",
  muted: "#5B6878",
};

const OUT = path.join(__dirname, "icons");
fs.mkdirSync(OUT, { recursive: true });

async function main() {
  const jobs: Promise<unknown>[] = [];
  for (const [name, svg] of Object.entries(ICONS)) {
    for (const [cname, hex] of Object.entries(COLORS)) {
      const body = svg.replaceAll("CUR", hex);
      const full = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24">${body}</svg>`;
      jobs.push(
        sharp(Buffer.from(full))
          .resize(96, 96, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
          .png()
          .toFile(path.join(OUT, `${name}-${cname}.png`)),
      );
    }
  }
  await Promise.all(jobs);
  console.log("icons:", fs.readdirSync(OUT).length);
}

main().catch((e) => { console.error(e); process.exit(1); });
