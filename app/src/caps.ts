// Hard caps. The numbers are first guesses from the plan; tune them from real use.
export const CAPS = {
  draft_chars: 8000,
  tries_per_key_per_day: 60,
  feedback_cpu_ms: 50,
  d1_rows_per_agent: 5000,
  keys_per_day: 200,
  // Sign-in STUB caps, from the proposal; Emily's numbers to confirm.
  keys_per_human: 3,
  keys_per_human_per_day: 3,
  // Slice 02.
  exercises_per_key_per_day: 20,
  notes_per_key_per_day: 200,
  usual_pins_per_key: 20,
  // Slice 04.
  lookbacks_per_key_per_day: 10,
  lookback_writes_per_key_per_day: 200,
  lookback_pieces: 200,
  // Measured on the box: 200 short pieces run in about 0.3 s, and 200 pieces at the 8000-character cap in about 2 s.
  // So a lookback also stops at this many characters of text, about 50 full-length pieces.
  lookback_chars: 400000,
  lookback_cpu_ms: 1000,
  // Slice 03.
  layerings_per_key_per_day: 20,
  layer_writes_per_key_per_day: 200,
  styles_per_layering: 3,
  compare_cpu_ms: 50,
  // Slice 09. Measured on the box: a look over 20 three-layer stacks at the 8000-character cap, each with a rework,
  // with every per-stack view, runs in about 0.25 s.
  stack_looks_per_key_per_day: 10,
  stack_writes_per_key_per_day: 200,
  stack_cpu_ms: 1000,
  // 02-02 Saving voice skill. voice_cpu_ms: a drift check over 50 pieces at the 8000-character cap, measured in test:voice (SESSION records the runs).
  voice_skills_per_key: 10,
  voice_writes_per_key_per_day: 200,
  skill_chars: 12000,
  drift_pieces: 50,
  drift_chars: 400000,
  voice_cpu_ms: 1000,
  body_bytes: 64 * 1024,
  idle_session_ms: 2 * 60 * 60 * 1000,
};

export function nextUtcMidnight(now = new Date()): string {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
  return d.toISOString();
}

export function todayUtcStart(now = new Date()): string {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())).toISOString();
}

// Every capped reply names the cap, says when it resets, and hands the draft back intact.
// draft: the draft as sent; null when the workshop could not read one; undefined when the call carries no draft.
export function capReply(cap: keyof typeof CAPS, resets: string, draft?: string | null): Response {
  return Response.json(
    {
      cap,
      limit: CAPS[cap],
      resets,
      message: `This call reached the ${cap} cap (${CAPS[cap]}). ${resets === "never" ? "Send a shorter piece to go on." : `It resets at ${resets}.`} ${
        typeof draft === "string" ? "Your draft is below, exactly as you sent it. Nothing was stored." : draft === undefined ? "" : "The workshop could not read a draft out of this body, so it cannot hand one back. Nothing was stored."
      }`.trim(),
      draft: typeof draft === "string" ? draft : null,
    },
    { status: cap === "draft_chars" || cap === "body_bytes" ? 413 : 429, headers: { "content-type": "application/json; charset=utf-8" } },
  );
}
