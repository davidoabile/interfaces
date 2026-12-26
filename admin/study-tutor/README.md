# Sigmar AOS Tutor — UX review

All mockups are local SVG review artifacts. No GitHub repository changes were made.

## Start here

Extract the archive and open `mockups/macos/light/index.svg` in a browser. The index links to all screen states. Each device/theme folder has its own `index.svg`; linked mockup controls open their corresponding review states in that same folder. The CSVs provide a screen-by-screen inventory and control-to-destination mapping.

| Journey | Open this screen |
|---|---|
| Student overview | `overview.svg` |
| School course directory | `courses.svg` |
| University course directory | `courses-university.svg` |
| Personal courses | `courses-personal.svg` |
| Course detail | `bio-course.svg` |
| Teacher moderator (email and phone) | `bio-moderator.svg` |
| Lecturer moderator (email only) | `cs-moderator.svg` |
| Moderator without published contact details | `eng-moderator.svg` |
| Course enrolment | `add-course.svg` |
| Practice | `practice.svg` |
| Readiness | `readiness.svg` |
| Study Guilds | `guilds.svg` |
| Study record | `record.svg` |
| Guardian approval | `guardian-review.svg` |
| School moderator management | `inst-school-courses.svg` |
| University lecturer management | `inst-university-courses.svg` |
| Moderator contact settings | `bio-inst-moderator.svg` |

The filenames above are relative to the chosen layout/theme folder.

## Coverage

750 named screen states (including course-specific and role-specific examples), across seven layouts and two themes. 10,500 SVG screen mockups plus 14 navigation indexes.

- 01 · Student overview: 3 states
- 02 · Course directory: 30 states
- 03 · Enrolment and course setup: 20 states
- 04 · Study materials: 51 states
- 05 · Practice and exams: 309 states
- 06 · Readiness and evidence: 30 states
- 07 · Study Guilds: 48 states
- 08 · Study record and Career DNA: 49 states
- 09 · Eligibility and guardian approval: 24 states
- 10 · Institution courses and moderation: 65 states
- 11 · Institution resources and queue: 82 states
- 12 · Institutional readiness and governance: 29 states
- 13 · Navigation and responsive states: 10 states

## Review boundaries

- All courses, people, contact details, readiness scores and study records are fictional examples. Email and telephone actions are static handoff mockups, not live communication.
- Teachers and lecturers are course moderators. Their names and roles appear in the directory, course, and Guild. Work email and work phone are independently optional and can be published only when institution-approved. Self-directed courses do not require a moderator.
- Readiness calculation, evidence thresholds, institutional data visibility, consent policy, minimum aggregate cohort size and source-retention rules remain subject to approval. No actual access, publishing, approval, scoring, enrolment, contact or data transfer is performed by these SVGs.
- The existing global AOS navigation is retained as an illustrative shell; its original non-Tutor destinations are outside this new review. Every authored internal SVG review link resolves locally. Inputs, text fields and native picker previews are static, not running application controls. Alternate error, timeout, consent and guardian outcomes are separately accessible in the index.
- Mobile views use readable responsive cards and a sections selector, with long content represented as scroll captures.
- Original Sigmar logo paths and the approved cool-light and charcoal palette are used. Satoshi is specified in the SVG font stack but was not available locally; the review render uses Lato fallback. No font files are supplied. Native OS chrome is illustrative.
- The complete marketing brief was used as scope; adjacent first-job, finances and scam-check capabilities are not separate Tutor journeys here.

## Research basis

- Nielsen Norman Group, Teenager’s UX: https://www.nngroup.com/articles/usability-of-websites-for-teenagers/
- Australian Education Research Organisation, spacing and retrieval: https://www.edresearch.edu.au/summaries-explainers/explainers/spacing-retrieval
- Khan Academy, student learning experience: https://www.khanacademy.org/khan-for-educators/k4e-us-demo/xb78db74671c953a7%3Aget-to-know-khan-academy/xb78db74671c953a7%3Aexplore-the-student-experience/v/working-through-content
- Sigmar interface standards: https://github.com/davidoabile/interfaces/blob/main/MOCKUP_REQUIREMENTS.md

## Verification

SVG XML and local link checks: 10,514 files, 65,884 links, 0 missing destinations. Renderer card-height and text-width checks reported 0 and 0 issues respectively. Selected desktop and mobile screens were visually inspected; this is not a full accessibility or functional test.
