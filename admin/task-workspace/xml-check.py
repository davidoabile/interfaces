from pathlib import Path
import json, xml.etree.ElementTree as ET
from fontTools.ttLib import TTFont
home=Path(__file__).resolve().parent
m=json.loads((home/'manifest.json').read_text())
font=TTFont('/Users/doabile/workspace/hedgetech/workers/sigmar-aos-site/public/fonts/satoshi/Satoshi-Regular.otf')
cmap=font.getBestCmap();bad=[];n=0
ns='{http://www.w3.org/2000/svg}'
for e in m['entries']:
    f=home/e['svg'];root=ET.parse(f).getroot();n+=1
    assert root.attrib['width']==str(e['width']),f
    assert root.attrib['height']==str(e['canvasHeight']),f
    assert root.find(ns+'title') is not None,f
    for t in root.iter(ns+'text'):
        for c in ''.join(t.itertext()):
            if ord(c) not in cmap:bad.append({'file':e['svg'],'character':c,'codepoint':ord(c)})
    for a in root.iter(ns+'a'):
        target=a.attrib.get('href','')
        assert target and (f.parent/target).resolve().exists(),(f,target)
report={'parsed':n,'unsupportedGlyphs':len(bad),'errors':bad[:30]}
(home/'xml-verification.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report))
assert not bad
