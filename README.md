# Mr & Mrs Sam — Wedding Invitation

A static digital wedding invitation in the colours of the day: Ivory, Champagne, Burgundy and Mocha.

## Edit the details
All names, dates, programme, venue, bank details and RSVP numbers are in the `CONFIG` object at the top of `script.js`.
To add background music, put an mp3 in `music/` and set `CONFIG.music` to its path, e.g. `/music/song.mp3`.

## Deploy
Static site, no build step. Import the repo in Vercel (framework: Other) or run `npx vercel --prod`.
