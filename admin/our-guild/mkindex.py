import csv,re,sys,math
from pathlib import Path
from collections import OrderedDict
root=Path(sys.argv[1]); refdir=Path(sys.argv[2]) if len(sys.argv)>2 else root
rows=list(csv.DictReader((root/'screen-index.csv').open()))
for f in sorted(refdir.glob('index-*.svg')):
    plat_theme=f.stem[len('index-'):]
    ref=f.read_text()
    theme='charcoal' if plat_theme.endswith('charcoal') else 'light'
    platform=plat_theme[:-len(theme)-1]
    bg=re.search(r'<rect width="1160" height="\d+" fill="([^"]+)"',ref).group(1)
    tx=re.search(r'<text x="32" y="43"[^>]*fill="([^"]+)"',ref).group(1)
    tf,ts=re.search(r'<rect x="32" y="116" width="354" height="45" rx="8" fill="([^"]+)" stroke="([^"]+)"',ref).groups()
    fontdef=re.search(r'<defs>.*?</defs>',ref,re.S).group(0)
    sel=[r for r in rows if r['platform']==platform and r['theme']==theme]
    groups=OrderedDict()
    for r in sel: groups.setdefault(r['workflow'],[]).append(r)
    out=[];y=94;first=True
    for g,items in groups.items():
        name=g[3:].replace('-',' ').title()
        t=f'<text x="32" y="{y}" font-size="18" fill="{tx}">{name}</text>'
        out.append(t+(t if first else '')); first=False
        y+=22
        for i,r in enumerate(items):
            x=32+370*(i%3);yy=y+53*(i//3)
            h=r['path']
            out.append(f'<a href="{h}" xlink:href="{h}"><rect x="{x}" y="{yy}" width="354" height="45" rx="8" fill="{tf}" stroke="{ts}"/><text x="{x+12}" y="{yy+28}" font-size="14" fill="{tx}">{r["title"]}</text></a>')
        y+=53*math.ceil(len(items)/3)+30
    H=y-30+ (2997-2997)
    # derive height rule from reference later
    n=len(set(r['id'] for r in sel))
    svg=(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1160" height="{{H}}" viewBox="0 0 1160 {{H}}"><rect width="1160" height="{{H}}" fill="{bg}"/>{fontdef}<g font-family="Satoshi, sans-serif"><text x="32" y="43" font-size="26" fill="{tx}">Our Guild · screen review</text><text x="32" y="68" font-size="14" fill="{tx}">{platform} / {theme} · {n} states</text>'+''.join(out)+'</g></svg>')
    svg=svg.replace('{H}',str(y))
    (Path(sys.argv[3])/f.name).write_text(svg)
