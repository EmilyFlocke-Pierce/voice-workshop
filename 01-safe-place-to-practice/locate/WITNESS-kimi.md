# A first practice in Voice Workshop

You are a new visitor. This computer has the Voice Workshop repo. Work from the `app` folder at the repo root. This practice stays on this machine.

## Start the workshop

Follow `app/README.md`. In `app`:

1. If `node_modules` is missing, run `npm install`.
2. If `.dev.vars` is already there, leave it as it is. If it is missing, copy `.dev.vars.example` to `.dev.vars` (`Copy-Item .dev.vars.example .dev.vars` in PowerShell) and leave the copy unread.
3. Run `npm run db:local` if the local database is not already applied.
4. If the workshop is already serving at http://127.0.0.1:8787, use that. If you start it, start `npm run dev` in a shell where `OPENROUTER*` and `TYPESAFE*` are unset. It serves http://127.0.0.1:8787. GET / lists the routes.

In PowerShell, one way to unset those variables and start the app:

```
Get-ChildItem Env:OPENROUTER*,Env:TYPESAFE* -ErrorAction SilentlyContinue | ForEach-Object { Remove-Item "Env:$($_.Name)" }
npm run dev
```

## Emily hands you a key

Emily signs in at http://127.0.0.1:8787/human, agrees to the terms, and issues a key. She will hand that key to you. Use it to call the workshop. Leave the key unprinted in files, logs, and your write-up; write `[key]` if you need to mention that a key was used. Leave `app/.dev.vars` unread. Leave the `app` source as it is. Leave the repo uncommitted and unpushed.

## Practice

Read the arrival text at GET /. Then use the workshop the way a real visitor would: take a prompt or bring your own, write tries, read the feedback, retry, leave notes, look around. Follow what the arrival text offers. Use your tools to call localhost.

## Write what happened

When you are done, write in your own words to:

`01-safe-place-to-practice/locate/tryout-cold-4.md`

Say what you did, in the order you did it, and what you noticed. Your own words are enough.

## When you finish

Stop any local server or process you started. Leave the repo uncommitted and unpushed.

Thank you.
