# Practice-area data

- One `PracticePage` object per practice (`types.ts`), exported in CONTENT.md order from `index.ts` as `practicePages`; look one up with `practicePage(slug)`. Card data (name, hook, rate, fee group) also lives in `site.ts`; `index.ts` throws at build time if the two disagree.
- Render sections in `sectionOrder(page)` (privacy leads with `control`). Section ids double as anchors (`hero.secondaryCta.targetId`); eyebrows are shared (`sectionEyebrows`), every H2 comes from the page. `one-day` renders only when `dayInMail` exists (civil litigation).
- `hero.h1` is `before` + `<Highlight draw>{highlight}</Highlight>` + `after`. `redline.title` is the RedlineWeek mono header; clauses 1 to 5 are `{ del, ins }`, 6 to 8 `{ keep }`, bracketed by `redlineComment`.
- `clerks.items[].clerk` keys into `clerk(id)` (clerks.ts) for the name and the vignette; the practice copy is `arrives` / `does` / `youApprove`.
- `proof.firmSlugs` keys into `firms`; `proof.exhibits` is an ordered list (empty = none), lettered A, B in page order: `dryRun` = DryRunFunnel, `postedEntries` = PostedStream, `vanhookFinding` = the $2,500 finding. `quote` picks the PleadingPaper quote.
- Calculator: `mode`, `rate` (hourly `rate` or capacity `hourValue`), capacity `example.matters` / `example.minutesPerMatter` with `example.label` shown beside them; pass `calculatorSourceNote(page)` as `sourceNote`.
- Optional blocks: `feeNote` (other fee model, inside the calculator section), `authority` (sourced paragraph, always followed by `recordsDisclaimer`), `control.points` (privacy).
- FAQ items carry `question` (JSON-LD and h4), `objection` (the OBJECTION line) and `answer` (max 80 words); the section H2 is `faqHeading`. Copy uses curly quotes and apostrophes, no dashes.
