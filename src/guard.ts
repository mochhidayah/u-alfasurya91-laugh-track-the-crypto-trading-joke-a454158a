// Gate guard: mirrors the sealed scorer — /output/entry.txt must be UTF-8
// text of 1 to 200 characters, not only white space.

export function checkLine(line: string): { ok: true } | { ok: false; reason: string } {
  if (typeof line !== "string" || line.length === 0) {
    return { ok: false, reason: "empty entry" };
  }
  if (line.trim().length === 0) {
    return { ok: false, reason: "entry is only white space" };
  }
  if (line.length > 200) {
    return { ok: false, reason: `entry is ${line.length} chars, over the 200 cap` };
  }
  // Reject lone surrogates / broken UTF-8 round-trip before writing.
  if (line !== Buffer.from(line, "utf8").toString("utf8")) {
    return { ok: false, reason: "entry is not clean UTF-8" };
  }
  return { ok: true };
}
