export const GAME_ENTRY = "game/index.html";
export const GAME_TITLE = "钟表匠的最后一夜 · 逃脱房";
export const COMPETITION = "best-escape-room-game-20261221-1600";

export function describe(): string {
  return `Run the offline, single-file escape room at ${GAME_ENTRY}: find the painting year for the drawer key, set the clock hands to obtain the gear, then use the gear and key to open the door.`;
}

if (typeof console !== "undefined") {
  console.log(describe());
}
