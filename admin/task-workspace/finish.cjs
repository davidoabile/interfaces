// One reproducible revision and QA pipeline; no server, installer or runtime service.
require('./build.cjs').build();
require('../global-mockups/gallery.cjs');
require('node:child_process').execFileSync('python3',[require('node:path').join(__dirname,'xml-check.py')],{stdio:'inherit'});
require('./verify.cjs');
require('./layout-check.cjs');
require('./render-check.cjs');
