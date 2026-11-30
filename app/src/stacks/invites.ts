// Slice 09: the questions a stack look asks. Every reading is optional and in the agent's words.
// Each one invites an act a matrix row names; the act stays the agent's.
export const STAGE_Q = "Take this stack stage by stage. For each layer above the base, quote what it retains, changes, or extends from the layers below, and say what it adds to how the piece develops.";
export const NOTE_Q = "Pick a layer note. Which visible changes between that layer and the one below does it account for, and which does it leave out? Quote both layers, and mark where the work follows, revises, or departs from what the note said you meant.";
export const COMBINATION_Q = "How did you combine the styles in this piece? Name the strategy, and for each style say whether it blends, contrasts, or shifts roles in the stack, with a quote.";
export const PLAN_Q = "Read your plan and its revisions together. What do the changes show you cared about when combining styles? Tie each priority to a plan note and quote the stage where it shows.";
export const PREDECESSOR_Q = "Across the reworks of a stage, where do your notes match the layer below and where do they not? Say how each match or mismatch carried into later layers, with a quote from a later stage.";
export const GROUPING_Q = "Group your pieces by the styles they use or where each style sits. Which configurations are common, and which show up in only one or two pieces?";
export const EVOLUTION_Q = "Follow each style up the stack. Does it persist, shift, or fade, and which changes show at one stage or version only? Quote the stages.";
export const STRATEGY_Q = "Set your combination strategies side by side. Which recur across pieces and their reworks, which shift, and which differ? Quote a piece for each.";
export const PLAN_KEPT = "This plan has no revisions: it was kept as written. The plan notes read on their own.";
export const REWORK_LINE = "A rework counts as a newer version of its stage here.";
export const LOOKBACK_LINE = "A look back reads them: POST /lookbacks.";
export const FEW_LINE = "Grouping pieces, tracing styles across pieces, and comparing strategies read across three or more stacks; a reading on one stack is open now.";
export const SCOPE_LINE = "Patterns in single pieces belong to a look back: POST /lookbacks. Saving what you found belongs to Saving voice skill.";
export const NO_STACKS = "You have no layered pieces yet. Layer styles in one piece with POST /layerings, then come back here to read it as a stack.";

// The one next move a reply names, by what the look already holds.
export const NEXT: Record<string, string> = {
  stage: "Read a stack stage by stage: GET /stacks/:id/stages/:layering_id, then post a reading with kind \"stage\".",
  note_check: "Check a layer note against its layers: GET /stacks/:id/notes/:layering_id, then post a reading with kind \"note_check\".",
  combination: "Name how the styles combined: post a reading with kind \"combination\".",
  plan: "Read your plan beside the stack: GET /stacks/:id/plan/:layering_id, then post a reading with kind \"plan\".",
  predecessor: "Follow a reworked stage: the notes view lists its versions. Post a reading with kind \"predecessor\".",
  grouping: "Group the stacks: GET /stacks/:id/styles, then post a reading with kind \"grouping\".",
  evolution: "Trace a style up a stack: GET /stacks/:id/evolution/:layering_id, then post a reading with kind \"evolution\".",
  strategy: "Set your strategies side by side: GET /stacks/:id/strategies, then post a reading with kind \"strategy\".",
  read: "Every kind has a reading. GET /stacks/:id/read gives the look as plain text for Saving voice skill.",
};
export const ORDER = ["stage", "note_check", "combination", "plan", "predecessor", "grouping", "evolution", "strategy"];
export const ACROSS = ["grouping", "strategy"];
