# Study tutor readiness: first macOS proposal

[Open the single full-content SVG](01-study-readiness-macos-light-v1.svg).

One scrollable Persona page in the AOS shell, reached from Discover > My Personas. The Persona is "Year 12 Chemistry" in the existing category My.Learning, owned by the student. Native viewport 1440 × 1120; full content capture 1440 × 1785 (title bar, sidebar and composer stay fixed in implementation). Built from the approved Usage shell (`../usage-review/build.cjs`): same sidebar order of section 16.4, macOS chrome, original `logos/Main Logo.svg` vector, embedded Satoshi Regular and Medium (shared `../persona-management/fonts.json`, taken from `workers/sigmar-aos-site/public/fonts/satoshi/`) and the section 16.2 neutral light palette. Build with `node admin/study-tutor-review/build.cjs`.

## Screen intent

Operational. The student feeds the tutor their own material (study guide, teacher notes, past papers). The tutor teaches from that material and measures progress. It gives hints, asks the student to try and checks their working; it does not hand out answers. The calm note on the page uses the approved Sponsor wording: "Your tutor gives hints and checks your working. It won’t do the work for you."

Content, top to bottom: title, category label and exam date with days left; readiness by topic (five topics, each a meter with percent and a word); next practice card with the single primary action "Start practice"; your material with the secondary action "Add material" (reuses the section 26 Persona media library); recent practice (last three sessions with date, topic, score and trend); the tutor note; the composer with typing, attachment and "Talk to Sigmar".

## Review gate (section 16.6)

- Intent: operational. No Pitch Anything framing; no marketing copy, urgency or social proof.
- Terminology: Persona, My.Learning, My Personas and Discover as in sections 16.4 and 23. Sentence case, Australian English, no em or en dashes, no double dashes, no "people", no "your limits". Short sentences, grade 7 target.
- Primary action: one per decision context. "Start practice" is the only filled button. "Add material", "Choose a different topic", "Open media library" and "View" are secondary or text actions.
- State semantics: readiness uses the section 25 semantic tokens only for state. Ready is success (check icon), Practising is info (circle icon), Needs work is warning (triangle icon). Every meter carries the percent and a word, so colour is never the only signal. A key states the thresholds. The My.Learning label is a neutral chip. The tutor note is neutral, not a status colour.
- Accessibility: meters are `progressbar` roles with labels; controls have accessible names and 44 pt targets; text contrast follows section 16.2 and the section 25 token pairs; the sparkline has a text equivalent ("Up 2 from last time").
- Claims: no outcome claims (nothing says marks improve). Readiness is described as an estimate from the student's own answers. The statement that the material is private to the student follows the private-by-default Persona rule of section 23 and needs product confirmation.
- Exceptions: none known. Unresolved evidence: how readiness is computed, the 75% and 50% thresholds, and the question counts are product decisions. Age and exam context (16+ and university students, ATAR) are not shown on the screen.

## What is illustrative

All values: Persona name, exam date (Tuesday 15 December 2026, 15 days left from 30 November 2026), topics, percentages, 46 questions, file names, page counts, upload dates, session dates, scores and trends. The readiness method and the thresholds are proposed, not approved policy. No practice starts, no file uploads and no data changes in the SVG.

## Links

Existing navigation (New conversation, Search conversations, Discover, Projects, Settings, back to My Personas, Add material and Open media library into the existing Persona learning media library) link to existing gallery targets. New actions are route annotations in [route-plan.json](route-plan.json) until approval: Start practice, Choose a different topic, topic rows, View material, session rows and the composer controls. No other themes, devices or screens, and no raster exports, have been generated; rendering was checked in memory.
