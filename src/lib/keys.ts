import type { Cmd } from "./commands";

/** The first CUA chord of a command, and its macOS form for the swap a small script makes on a Mac. */
export function chordOf(cmd: Cmd): { pc: string; mac: string } | null {
  const pc = cmd.keys.cua[0];
  if (!pc) return null;
  return { pc, mac: cmd.keys.mac[0] ?? pc };
}
