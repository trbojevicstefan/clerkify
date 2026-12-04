# Practice-area data

- One `PracticePage` object per practice (`types.ts`), exported in CONTENT.md order from `index.ts` as `practicePages`; rendered by `src/pages/practice-areas/[slug].astro`. Card data (name, hook, rate, fee group) also lives in `site.ts`; `index.ts` throws at build time if the two disagree.
- Sections render in `sectionOrder(page)` (privacy leads with `control`); exhibits follow `proof`, each in its own section, lettered A, B in page order. Eyebrows are shared (`sectionEyebrows`); every H2 comes from the page. `one-day` renders only when `dayInMail` exists (civil litigation).
- `hero.h1` is `before` + `<Highlight draw>{highlight}</Highlight>` + `after`; `heroFile` is the folder figure (`components/practice/PracticeFile`). `redline.clauses` 1 to 5 are `{ del, ins }`, 6 to 8 `{ keep }` (RedlineWeek takes `{ text }`).
- `clerks.items[]`: practice copy (`arrives`, `does`, `youApprove`), `runningAt` (only what the proof bank supports) and `vignette`, the exact props of `scenes/vignettes/Vignette<Clerk>.astro`. The clerks lead is always followed by `clerksLeadTail`.
- `proof`: `firmSlugs` key into `firms`; `exhibits` (`dryRun` = DryRunFunnel, `postedEntries` = PostedStream, `vanhookFinding` = the $2,500 figure); `quote` for Quotes (skipped when the Dimmich card already shows it).
- Calculator: `mode`, `rate` (hourly `rate` or capacity `hourValue`), `rateFor` (the Clio category; absent = national average), capacity `example`; the linked source line is `components/practice/CalcSource` in the `source` / `source-capacity` slot.
- Optional: `feeNote` (calculator section), `authority` (control section, always followed by `recordsDisclaimer`), `control.points` (privacy). `faqItems(page)` appends the bank's cost item; the page drops the "Objection: " prefix for AskedAndAnswered.
- Copy uses curly quotes and apostrophes and no dashes; scan for dashes and banned words after any edit.
