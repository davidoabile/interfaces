/* DRAFT states for the Sponsor's review, built with the approved Flows generator's own helpers and
   renderer. Nothing here changes the approved set in ../flows-mockups: the states are added to the
   in-memory catalogue only and rendered into this folder.
   1. REQUIRE_EVIDENCE: a builder adds any number of files of each kind, then marks the evidence
      complete; the engine fingerprints and anchors it.
   2. A registered URL's signing secret, shown once on approval (Standard Webhooks headers).
   Run: node evidence-and-signing.cjs */
const fs = require('node:fs'), path = require('node:path');
const approved = path.resolve(__dirname, '../flows-mockups');
require(path.join(approved, 'data.cjs'));
const { screens, add, row, info, field, group, act } = require(path.join(approved, 'catalogue.cjs'));
const { render, layouts } = require(path.join(approved, 'render.cjs'));

const site = { model: 'escrow', context: 'construction-1042 · Foundation milestone · Builder', back: 'flow-evidence-request' };
const photos = [
  row('IMG_0412.jpg', 'JPG · 2.4 MB · fingerprinted on this device.', 'flow-evidence-request'),
  row('IMG_0413.jpg', 'JPG · 2.1 MB · fingerprinted on this device.', 'flow-evidence-request'),
  row('IMG_0418.jpg', 'JPG · 2.6 MB · fingerprinted on this device.', 'flow-evidence-request'),
];
const draft = [];
const state = (id, ...rest) => { add(id, ...rest); draft.push(id); };

state('flow-evidence-request', 'Submit foundation evidence',
  'Add as many files as the work needs for each kind, then mark the evidence complete.',
  [group('Photos · 3 added', [...photos, row('Add photos', 'Choose one or more files.', 'flow-evidence-add')]),
   group('Inspection report · none yet', [row('Add inspection report', 'Choose one or more files.', 'flow-evidence-add')]),
   group('What happens next', [info('Owner review', 'The property owner reviews the evidence before the milestone is paid.'),
     info('Nothing is approved yet', 'Adding files does not complete the step; marking it complete does.')])],
  [act('Mark evidence complete', 'flow-evidence-incomplete'), act('Save and finish later', 'flow-escrow-view', 'secondary')], site);

state('flow-evidence-add', 'Add evidence files', 'Choose JPG, PNG, PDF or HEIC. Each file is encrypted and fingerprinted before it leaves this device.',
  [], [act('Choose files', 'flow-evidence-ready'), act('Back to evidence', 'flow-evidence-request', 'secondary')], { ...site, uploadZone: true });

state('flow-evidence-incomplete', 'Add an inspection report first',
  'Every kind of evidence this step asks for needs at least one file.',
  [group('Still needed', [row('Inspection report', 'No file yet · add one or more.', 'flow-evidence-add')])],
  [act('Add inspection report', 'flow-evidence-add'), act('Back to evidence', 'flow-evidence-request', 'secondary')],
  { ...site, tone: 'warning', feedbackTitle: 'The evidence cannot be completed yet', feedbackDetail: 'Photos are added; the inspection report is missing.' });

state('flow-evidence-ready', 'Submit foundation evidence', 'Both kinds have files. Add more, or mark the evidence complete.',
  [group('Photos · 3 added', [...photos, row('Add photos', 'Choose one or more files.', 'flow-evidence-add')]),
   group('Inspection report · 1 added', [row('Inspection_0412.pdf', 'PDF · 640 KB · fingerprinted on this device.', 'flow-evidence-ready'),
     row('Add inspection report', 'Choose one or more files.', 'flow-evidence-add')])],
  [act('Mark evidence complete', 'flow-evidence-confirm'), act('Save and finish later', 'flow-escrow-view', 'secondary')], site);

state('flow-evidence-confirm', 'Mark the evidence complete?', '4 files · photos and an inspection report.',
  [group('After you complete', [info('No more files', 'This milestone’s evidence closes; a correction is a new request from the owner.'),
     info('Anchored', 'The files’ fingerprints are combined into one evidence anchor the owner and the bank can check.'),
     info('Payment', 'The owner reviews the evidence; the bank is asked to pay only after that approval.')])],
  [act('Complete evidence', 'flow-evidence-completed'), act('Back', 'flow-evidence-ready', 'secondary')], site);

state('flow-evidence-completed', 'Evidence submitted', 'construction-1042 · Foundation · waiting for the owner’s review.',
  [group('Evidence anchor', [info('Fingerprint', '7f3a 91c2 0d4e … e19c'), info('Files', '3 photos · 1 inspection report')])],
  [act('Back to Flow', 'flow-escrow-view')],
  { ...site, tone: 'success', feedbackTitle: 'The foundation evidence is complete', feedbackDetail: 'The owner has been asked to review it.' });

const url = { context: 'Acme Studio · Commerce project · Registered URLs', back: 'flow-registered-urls' };
state('flow-url-approved-secret', 'Copy your signing secret', 'Order service is approved. This secret is shown once.',
  [group('Signing secret', [info('Secret', 'whsec_MfKQ9r2… · copy it now; it is not shown again.'),
     info('Where it goes', 'Store it in the receiving service, the way you store a payment provider’s webhook secret.')]),
   group('Each call carries', [info('webhook-id', 'The call’s key; the same on a retry.'),
     info('webhook-timestamp', 'When it was sent; refuse an old one.'),
     info('webhook-signature', 'v1, then the HMAC-SHA256 of id.timestamp.body with this secret (Standard Webhooks).')]),
   group('The body', [info('Sealed', 'Encrypted to your receiver key; your vault can open any call for you.')])],
  [act('Copy secret', 'flow-url-secret-copied'), act('Rotate later from the registration', 'flow-url-order-service', 'secondary')], url);

state('flow-url-secret-copied', 'Signing secret copied', 'Order service · approved.',
  [group('Next', [info('Verify', 'Check webhook-signature on every call before acting on it.'),
     info('Lost the secret?', 'Rotate it from the registration; the old one stops at once.')])],
  [act('Back to Registered URLs', 'flow-registered-urls')],
  { ...url, tone: 'success', feedbackTitle: 'The signing secret is copied', feedbackDetail: 'It is not shown again.' });

const globalEntries = JSON.parse(fs.readFileSync(path.resolve(approved, '../global-mockups/manifest.json'))).entries;
const out = __dirname, chosen = layouts.filter(l => ['macos', 'ios'].includes(l.id));
const links = [];
for (const l of chosen) for (const theme of ['light', 'dark']) {
  fs.mkdirSync(path.join(out, l.id, theme), { recursive: true });
  for (const id of draft) {
    const sc = screens.find(s => s.id === id);
    const file = path.join(l.id, theme, id + '.svg');
    fs.writeFileSync(path.join(out, file), render(sc, l, theme, globalEntries).svg);
    links.push(`<li><a href="${file}">${l.label} · ${theme} · ${sc.title}</a></li>`);
  }
}
fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html><meta charset="utf-8"><title>Draft: evidence and signing secret</title><h1>DRAFT for review: REQUIRE_EVIDENCE and the signing secret</h1><ul>${links.join('')}</ul>`);
console.log(`${draft.length} states x ${chosen.length} layouts x 2 themes = ${links.length} drafts`);
