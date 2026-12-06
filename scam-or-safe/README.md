# Scam or Safe? – Banking Edition

A short training game: read 10 messages and decide if each one is a scam or safe.

## Run it

```bash
npm install
npm run dev
```

`npm run build` creates a static site in `dist/` that you can host anywhere.

## Edit the messages

All messages live in `src/data/messages.js`. Each one has:
`id`, `channel`, `from`, `text`, `answer` (`"scam"` or `"safe"`) and `why`.

All names and websites are fictional. Links are shown as plain text and are never clickable.
