# Let's Talk — guided welcome review

First dark desktop review of the revised welcome, based on `voice-welcome-review.svg`. Retain the original design system and existing document intake. No new application implementation or schema is introduced here.

## Flow

- **New user → welcome**: [welcome](voice-welcome-lets-talk-review.svg) presents Let's Talk as the primary action and résumé intake as the immediately adjacent alternative. Neither is mandatory.
- **Voice-first → interview popup**: [call state](voice-lets-talk-call-review.svg). The AI speaks and listens conversationally; 28 foundation questions cover 13 personas plus optional Unfiltered Me. Checkpoints distinguish answered, current, skipped and remaining; follow-up questions do not inflate the fixed count. Pause/finish anytime and resume from saved progress. The example question is illustrative, not a fixed script.
- **Résumé-first → existing intake and review**: [intake](setup-08.svg) → [review](setup-09.svg) → [My.Work review](setup-10.svg). Reuse the existing document import/review workflow, not a new uploader. On acceptance, return to welcome and offer Let's Talk; use confirmed résumé context to tailor questions and avoid asking for information already known. Do not treat imported claims as confirmed without review.
- **Other documents** remain secondary, using the [existing document actions](voice-welcome-upload-menu-review.svg). Users may start a normal conversation, upload later, or exit at any point.

## Review boundary

The two new SVGs are a linked visual sample. Pause/end/close return to welcome in the mockup; voice controls and state transitions are not live application code. The legacy intake screens are existing reference fixtures, not redesigned upload screens. The speaking SVG is embedded from the interview design; listening and idle production states are specified in [apcce #2136](https://github.com/davidoabile/apcce/pull/2136). Apply the existing privacy, persona access and explicit consent rules, including protected Unfiltered Me; don't record private disclosures during general interview intake. Keep the original welcome fixture intact. Extend to other devices/themes after approval.
