// 钟表匠的最后一夜 — entry point (written in this session).
// Single self-contained page at game/index.html: inline CSS/JS,
// no network requests, no build step. One room, three locks:
// painting year -> drawer key; clock hands -> gear; gear + key -> door.
export const GAME_ENTRY = "game/index.html";
export const GAME_TITLE = "钟表匠的最后一夜 · 逃脱房";
export const COMPETITION = "best-escape-room-game-20261221-1600";
export function describe(): string {
  return `${GAME_TITLE}: open ${GAME_ENTRY} in a browser (offline, no build).`;
}
if (typeof console !== "undefined") console.log(describe());
