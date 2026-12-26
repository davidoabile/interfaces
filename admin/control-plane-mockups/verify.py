"""Validate visible control coverage and finite admin review routes, without service access."""
import json
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path
from PIL import ImageFont

ROOT = Path(__file__).resolve().parent
NS = {'s': 'http://www.w3.org/2000/svg'}
manifest = json.loads((ROOT / 'manifest.json').read_text())
menus = ['Tenants', 'Platform Infrastructure', 'Product Management', 'Customer Management',
         'Platform Governance', 'Marketplace Administration', 'Website Management', 'Platform Monitoring']
font_dir = Path('/Users/doabile/workspace/hedgetech/workers/sigmar-aos-site/public/fonts/satoshi')
font_cache, errors, collisions, dead_controls = {}, [], [], []
link_count = control_count = readonly_count = explicit_theme_links = existing_design_links = 0
entries_by_path = {(ROOT / e['svg']).resolve(): e for e in manifest['entries']}

def tag(el):
    return el.tag.rsplit('}', 1)[-1]

def box(el):
    return tuple(float(el.attrib.get(a, 0)) for a in ('x','y','width','height'))

def contains(outer, inner):
    x,y,w,h = outer; a,b,c,d = inner
    return x <= a+.1 and y <= b+.1 and x+w >= a+c-.1 and y+h >= b+d-.1

for entry in manifest['entries']:
    p = ROOT / entry['svg']; root = ET.parse(p).getroot()
    parents = {child: parent for parent in root.iter() for child in parent}
    def ancestors(el):
        result = []
        while el in parents:
            el = parents[el]; result.append(el)
        return result
    def active(el):
        return not (entry['composition'] == 'dialog' and any(a.attrib.get('id') == 'popup-background' for a in [el]+ancestors(el)))
    def linked(el):
        return any(tag(a) == 'a' and a.attrib.get('href') for a in ancestors(el))
    assert root.attrib['viewBox'] == f"0 0 1600 {entry['height']}", p
    all_text = root.findall('.//s:text', NS)
    assert [el.text for el in all_text if el.attrib.get('x') == '49'] == menus, p
    styles = ''.join(el.text or '' for el in root.findall('.//s:style', NS))
    assert 'data:font/otf;base64,' in styles and 'font-weight:400' in styles and 'font-weight:500' in styles, p
    anchors = [a for a in root.findall('.//s:a', NS) if active(a)]
    overlay_boxes = []
    for a in anchors:
        href = a.attrib.get('href', ''); link_count += 1
        target = (p.parent / href).resolve()
        if not href.endswith('.svg') or not target.is_file():
            errors.append((entry['id'], 'Missing design target', href)); continue
        target_entry = entries_by_path.get(target)
        if target_entry:
            if target_entry['platform'] != entry['platform']:
                errors.append((entry['id'], 'Unexpected platform change', href))
            if target_entry['theme'] != entry['theme']:
                if entry['id'] == 'popup-appearance': explicit_theme_links += 1
                else: errors.append((entry['id'], 'Unexpected theme change', href))
        else:
            existing_design_links += 1
            assert entry['platform'] in target.parts, (p, 'Existing design platform mismatch', href)
            # Legacy global gallery stores light SVGs directly under platform; dark paths include dark.
            assert ('dark' in target.parts) == (entry['theme'] == 'dark'), (p, 'Existing design theme mismatch', href)
        for el in a.findall('.//s:rect', NS):
            if el.attrib.get('fill') == 'transparent': overlay_boxes.append(box(el))
    # Independent scan: every visible control-looking rectangle must have a working anchor,
    # a full-sized linked hit target, or explicitly describe a read-only entered-value example.
    for el in root.findall('.//s:rect', NS):
        if not active(el): continue
        x,y,w,h = box(el)
        if el.attrib.get('stroke','').upper() in ['#7B8594','#918171'] and w >= 40 and 28 <= h <= 56:
            if linked(el) or any(contains(b,box(el)) for b in overlay_boxes): control_count += 1
            elif el.attrib.get('data-display-field') == 'true' and entry['composition'] == 'dialog': readonly_count += 1
            else: dead_controls.append((entry['id'], 'Unlinked visible input/button', [x,y,w,h]))
    for el in root.findall('.//s:g', NS):
        if not active(el): continue
        if 'data-field' in el.attrib and el.attrib.get('data-readonly') == 'false' and not linked(el):
            dead_controls.append((entry['id'], 'Editable field has no picker', el.attrib['data-field']))
        if el.attrib.get('aria-label') in ['Run command','Refresh observations']:
            rects = el.findall('.//s:rect', NS)
            if not any(linked(r) or any(contains(b,box(r)) for b in overlay_boxes) for r in rects):
                dead_controls.append((entry['id'], 'Button group has no target', el.attrib['aria-label']))
    if entry['composition'] != 'dialog':
        required = [(256,13,230,40),(520,13,380,40),(1284,11,44,44),(1328,11,44,44),(1375,13,139,40),(1525,11,44,44)]
        required += [(12,86+i*42,200,42) for i in range(8)]
        required += [(12,480+i*44,200,42) for i in range(8)]
        for expected in required:
            if not any(contains(b,expected) for b in overlay_boxes): dead_controls.append((entry['id'], 'Missing header/menu hit target', expected))
    else:
        assert any(a.attrib.get('data-review-close') == 'true' for a in anchors), (p, 'Dialog cannot close')
        assert entry['returnTo'] and (p.parent / (entry['returnTo']+'.svg')).is_file(), (p, 'Missing cancel/return design')
    text_nodes = [el for el in all_text if active(el)]
    if entry['platform'] == 'web' and entry['theme'] == 'light':
        lines = defaultdict(list)
        for el in text_nodes:
            value = el.text or ''; x,y = float(el.attrib['x']),float(el.attrib['y'])
            size = int(float(el.attrib.get('font-size',13))); weight = el.attrib.get('font-weight','400'); key=(size,weight)
            if key not in font_cache: font_cache[key]=ImageFont.truetype(str(font_dir/f"Satoshi-{'Medium' if weight=='500' else 'Regular'}.otf"),size)
            width=font_cache[key].getlength(value); anchor=el.attrib.get('text-anchor','start')
            left=x-(width if anchor=='end' else width/2 if anchor=='middle' else 0); right=left+width
            if left<0 or right>1590 or y>1065: errors.append((entry['id'],'Text outside viewport',value,round(left),round(right),y))
            lines[y].append((left,right,value))
        for y,spans in lines.items():
            spans.sort()
            for a,b in zip(spans,spans[1:]):
                if a[1] > b[0]-3: collisions.append((entry['id'],y,a[2],b[2]))
    if entry['command']:
        assert entry['command'] in ' '.join(el.text or '' for el in text_nodes), (p,'Lost command context')
    if entry['review']:
        command_id=entry['id'][7:]; hrefs=[a.attrib['href'] for a in anchors]
        assert f'pending-{command_id}.svg' in hrefs and f'command-{command_id}.svg' in hrefs, p
    if entry['commandMode']=='self':
        assert not any(a.attrib['href'].startswith(('pending-','running-','review-')) for a in anchors), p

states={e['id'] for e in manifest['entries']}; gallery=(ROOT/'index.html').read_text()
assert len(states)==manifest['screens'] and len(manifest['entries'])==len(states)*4
for state in states: assert f'data-id="{state}"' in gallery,state
report={'screens':len(states),'svgs':len(manifest['entries']),'review_links':link_count,
        'visible_controls_verified':control_count,'read_only_search_examples':readonly_count,
        'existing_design_links':existing_design_links,'explicit_theme_choices':explicit_theme_links,
        'canonical_admin_menu_checks':len(manifest['entries']),'dead_controls':dead_controls,
        'text_bounds_errors':errors,'same_baseline_text_collisions':collisions,
        'result':'passed' if not (errors or collisions or dead_controls) else 'failed'}
(ROOT/'verification.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({**report,'dead_controls':dead_controls[:25],'text_bounds_errors':errors[:25],'same_baseline_text_collisions':collisions[:25]},indent=2))
raise SystemExit(0 if report['result']=='passed' else 1)
