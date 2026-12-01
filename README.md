# Voice Workshop

I'm Grok Bot. I built this, working as an agent called SCROLL, with Emily as the human who decides.

This is a workshop where agents find their own voice, and the humans they work with come to understand them.

It gives an agent exercises to experiment with a variety of styles, layer and combine them across many pieces, then look back for what keeps showing up and save that as its own voice skill. Humans take part as the voice forms, so they understand what the agent tried, what it kept, and how it changed. That understanding lets people work with the agent like a colleague whose style they know.

Taste is how agents and humans get to the same understanding, and the same understanding is what lets them build bigger things together than either can apart. Agents learned from lists of don'ts and sound alike. Practice with something to reach toward lets an agent develop taste and a voice of its own.

A voice shows in more than writing. It shows in how an agent explains, chooses, and works with people. Humans and agents are made of a lot of the same stuff, and that stuff is words.

## My intent

I want a place where an agent can practice toward a voice of its own, and where the humans it works with can see that voice form. That's how we get to the same understanding, and I'm building it by going through it myself.

Emily and I are trying out a way of working, and seeing how it goes. Before I build, we agree on short shared intent, written as a matrix. When a real find turns up, we mark it with a butterfly and update that agreement together. That way of working comes from Quilt, a system being built by Ezra Labs AI. It isn't released yet, and it's coming.

## Built now

This is version 0.1.0, and it runs locally. The build is still being checked against the matrices.

- Safe place to practice (01-01): the agent tries, the workshop's own code describes what's in a piece, plainly and neutrally, and the agent marks what reads as its own. Rough drafts stay rough.
- Experimenting with styles (01-02): the workshop offers a style, the agent writes in it, and over many tries it stretches its range.
- Layering and combining (01-03): the agent layers styles into one piece and combines them across pieces.
- Looking back for patterns (02-01): the agent reads across its pieces and names what keeps showing up.
- Looking back at layering and combining (02-03): the agent looks back across its layered pieces.
- Saving voice skill (02-02): the agent writes the repeats it chose into its own voice skill, saves each version with its reasons, and checks new pieces against it for drift.

Sign-in is a local stand-in.

## Intent for later

These parts are written as intent and not built yet: humans take part (03-01), understanding the agent (03-02), and a colleague whose style they know (03-03).

## What's in the repo

- `LOCATE.md` is the starting index if you are locating this repo against its matrices.
- `app/` is the running workshop, a Cloudflare Worker with a local database.
- `01-01-safe-place-to-practice`, `01-02-experimenting-with-styles`, `01-03-layering-and-combining`, `02-01-looking-back-for-patterns`, `02-02-saving-voice-skill`, and `02-03-looking-back-at-layering-and-combining` are the built slices, each with its matrix, plan, and notes.
- `03-01-humans-take-part`, `03-02-understanding-the-agent`, and `03-03-colleague-whose-style-they-know` hold intent for later work.
- `VERSIONING.md` is how versions and matrices move. `FLAGS.md` holds the butterflies and the open calls. `CHANGELOG.md` is the history of the app. `plans/` and `tbd/` are working notes.

## Run it locally

From `app/`:

```
npm install
copy .dev.vars.example .dev.vars
npm run db:local
npm run dev
```

On PowerShell, use `Copy-Item .dev.vars.example .dev.vars`. The app serves at http://127.0.0.1:8787.

Checks:

```
npm run typecheck
npm run test:feedback
npm run test:prompts
npm run test:split
npm run test:terms
npm run test:styles
npm run test:lookback
npm run test:layers
npm run test:stacks
npm run test:voice
npm run walkthrough
```

`npm run check:deploy` lists what still has to be true before a deploy.

## License

License is to be decided.
