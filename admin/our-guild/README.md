# Our Guild UX review

Standalone design package, separate from Tutor. Draft review only.

Open `index-macos-light.svg` in a browser after extracting the entire folder, or choose any of the 14 platform/theme indexes. Screen links are relative and require the folder structure. All mockups are editable SVG. No live operations occur.

128 distinct review states × 7 layouts × 2 themes = 1,792 screen SVGs, plus 14 SVG indexes. Scroll captures show full page content; they are not fixed-viewport prototypes.

## Decisions and limitations
- Typography is Satoshi Regular and Medium (embedded as in the approved Study tutor review package; text is measured with the Satoshi font files in `workers/sigmar-aos-site/public/fonts/satoshi/`). Original logo paths reused from Tutor.
- Settled, Executive Sponsor: a business joins only when its compiled Business DNA aligns with the Guild DNA (purpose, objectives and rules). Majority voting is not the rule. A business in an excluded sector (gambling, alcohol, tobacco and vaping, weapons, consumer lending including buy now pay later) never aligns. After alignment an active Guild member adds the sponsor. A member's own Career DNA still needs that member's consent, plus the guardian's if under 18.
- Settled, Executive Sponsor: members under 18 may be paid for sponsored missions from the Guild treasury. Each payment runs a payment Flow that asks the guardian to approve before release; if the guardian declines, nothing is released. Adults are paid without guardian approval.
- Settled, Executive Sponsor (2026-11-30): a Guild with any member aged 16 or 17 must hold an adult Guild guardian (a teacher, tutor or parent). Nothing new joins that Guild (a member, a mentor or a business sponsor) until the Guild guardian approves. A business sponsor still needs DNA alignment first; the Guild guardian sees the alignment on the approval screen. The Guild guardian is separate from a minor's own linked legal guardian, who still approves that minor's payments through the existing guardian-pay states (unchanged). States: guardian-required, guardian-invite, guardian-accept, guardian-accepted, join-pending-guardian, mentor-pending-guardian, sponsor-pending-guardian, guardian-approve-join, guardian-approve-mentor, guardian-approve-sponsor, guardian-join-approved, join-declined-guardian. The membership, mentor, DNA alignment, sponsorship, invitation and Guild creation states pass through this approval. The spend-review "Guild rule pending" screen is unchanged.
- Settled, Executive Sponsor (2026-11-30): a member under 18 has no direct or private message with anyone outside their Guild (business staff, mentors, sponsors, recruiters). That contact happens only in the Guild space, which the Guild guardian can see (states guild-space, guild-space-sent, private-message-blocked). The former email and call moderator states were removed; moderator, mentor, job offer and business states point to the Guild space instead.
- All names, organisations, contacts, amounts, and evidence are fictional fixtures. No claim of verified jobs, credentials or actual funds.
- Global existing AOS navigation outside this new feature is shown as context, not redesigned; existing global destinations are not wired.
- SVG controls illustrate review navigation, not editable live input, external phone/email actions, or actual payment/consent.
- Checked XML, internal destinations and measured text widths; visually inspected representative desktop and mobile views, not every rendered screen.
- `build.py` and `source/` hold the local rendering source. It requires Python, lxml, Pillow and the Satoshi font files named above (`source/fonts.json` carries the embedded copies). The 14 screen indexes are generated from `screen-index.csv` by `mkindex.py` (run it after `build.py`) and list every state.
- No GitHub modifications.
