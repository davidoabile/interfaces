from pathlib import Path
from xml.etree import ElementTree as ET
from html import escape
import textwrap,json
ROOT=Path(__file__).parent
# Original Sigmar paths, extracted from the approved AOS mockup artwork.
LOGO=json.loads((ROOT/'logo-paths.json').read_text())
DOC=json.loads((ROOT/'document.json').read_text())
DARK=dict(bg='#201C18',side='#171411',panel='#2B2520',raised='#332D27',sel='#3B2B20',head='#E8DCCB',body='#BFB5A9',muted='#A69B8E',line='#494037',accent='#F08D4C',btn='#E87832',on='#201C18')
LIGHT=dict(bg='#F8F9FB',side='#F0F2F5',panel='#FFFFFF',raised='#FFFFFF',sel='#E4E8EF',head='#202630',body='#424C5B',muted='#5B6573',line='#DCE1E8',accent='#98450F',btn='#202630',on='#FFFFFF')
def render(name,admin,dark,mobile,state='read'):
 p=DARK if dark else LIGHT; W=393 if mobile else 1440; H=1050 if mobile else 1000; a=[]
 def rect(x,y,w,h,c,r=0,stroke='none'): a.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}" stroke="{stroke}"/>')
 def text(x,y,s,size=15,c='body',weight=400): a.append(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{p.get(c,c)}">{escape(str(s))}</text>')
 def line(x,y,x2,y2): a.append(f'<path d="M{x} {y}H{x2}" stroke="{p["line"]}"/>')
 def button(x,y,w,label,primary=False):
  rect(x,y,w,42,p['btn'] if primary else p['raised'],8,p['line']);text(x+13,y+26,label,13,'on' if primary else 'head',500)
 def icon(x,y,kind,c='muted'):
  paths={'menu':'M2 5h20M2 12h20M2 19h20','plus':'M12 4v16M4 12h16','search':'M18 18l5 5M20 10a9 9 0 1 1-18 0a9 9 0 1 1 18 0','grid':'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','folder':'M2 5h7l3 3h10v13H2z','chevron':'M6 9l6 6 6-6','close':'M5 5l14 14M19 5L5 19'}
  a.append(f'<g transform="translate({x} {y}) scale(.78)" fill="none" stroke="{p.get(c,c)}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="{paths[kind]}"/></g>')
 def logo(x,y,scale):
  a.append(f'<g transform="translate({x} {y}) scale({scale})">');
  for d,c in LOGO: a.append(f'<path d="{d}" fill="{("#FFFFFF" if dark else "#000000") if c=="#000000" else c}"/>')
  a.append('</g>')
 def para(x,y,s,maxchars,size=16):
  for ln in textwrap.wrap(s,maxchars,break_long_words=False):text(x,y,ln,size);y+=27
  return y
 rect(0,0,W,H,p['bg'])
 if admin and not mobile:
  rect(0,0,W,48,p['side']);line(0,48,W,48)
  for i,c in enumerate(['#FF6058','#FFBD2E','#28C840']):a.append(f'<circle cx="{20+i*20}" cy="24" r="6" fill="{c}"/>')
  text(650,29,'Sigmar AOS',13,'muted');rect(0,49,264,H-49,p['side']);logo(24,73,.67);text(24,139,'Personal AOS',12,'muted');button(16,161,232,'',True);icon(28,173,'plus','on');text(56,187,'New conversation',14,'on',500)
  for yy,label,kind in [(239,'Search conversations','search'),(287,'Discover','grid'),(335,'Projects','folder')]:icon(29,yy-15,kind);text(59,yy,label,14)
  text(24,391,'Recent conversations',12,'muted',500);text(24,429,'Planning my week',13);text(24,466,'Notes from the course',13);line(16,918,248,918);text(24,950,'Personal account',14,'head',500);text(24,970,'Settings',12,'muted');x=312;top=90
 elif mobile:
  rect(0,0,W,64,p['side']);logo(21,16,.59);icon(347,23,'menu','head');line(0,64,W,64);x=20;top=93
 else:
  rect(0,0,W,82,p['side']);logo(48,21,.78);line(0,82,W,82)
  for xx,s in [(825,'Home'),(900,'Solutions'),(997,'About'),(1070,'Book a demo'),(1240,'Login')]:text(xx,48,s,15,'head')
  x=64;top=120
 text(x,top,'Settings  /  Legal' if admin else 'Home  /  Legal',13,'muted')
 if not mobile:
  navw=238; main=x+navw+36; right=W-235 if not admin else W-48; cw=right-main-24 if not admin else right-main; cw=min(cw,720 if not admin else 730)
  text(x,top+46,'Legal documents',19,'head',500)
  for i,s in enumerate(DOC['documents']):
   yy=top+66+i*46
   if i==0:rect(x-8,yy,navw,40,p['sel'],8)
   text(x+8,yy+25,s,14,'head' if i==0 else 'body',500 if i==0 else 400)
  if not admin:
   tx=W-225;text(tx,top+51,'On this page',14,'head',500)
   for i,s in enumerate(DOC['sections']):text(tx,top+86+i*35,s['title'],12,'accent' if i==0 else 'muted')
  y=top+41
 else:
  main=x;cw=W-40;y=top+30
  button(x,y,cw,'Terms of service');icon(x+cw-32,y+11,'chevron');y+=73
 text(main,y,DOC['title'],29 if not mobile else 26,'head',500);y+=34
 text(main,y,'Illustrative document • Not published',12,'accent',500);y+=28
 text(main,y,'Version 1.0  ·  Effective date: [date]',13,'muted');y+=20
 if mobile:
  button(main,y+8,165,'Contents');icon(main+130,y+19,'chevron');button(main+177,y+8,176,'Version history');y+=66
 else:
  button(main,y+7,142,'Version history');button(main+154,y+7,132,'Download PDF');y+=67
 line(main,y,main+cw,y);y+=34
 if not mobile and admin:
  text(main,y,'Contents',14,'head',500);y+=26
  for s in DOC['sections']:text(main,y,s['title'],13,'accent');y+=24
  y+=12
 elif mobile:
  text(main,y,'Download PDF',13,'accent',500);y+=34
 for i,s in enumerate(DOC['sections']):
  text(main,y,s['title'],19 if not mobile else 18,'head',500);y+=29
  y=para(main,y,s['body'],int(cw/8.0),15 if mobile else 16)+20
 if y+75>H:
  H=y+95;a[0]=f'<rect width="{W}" height="{H}" fill="{p["bg"]}"/>'
 line(main,y,main+cw,y);text(main,y+28,'Questions about this document?',14,'head',500);text(main,y+52,'Contact CustomerCare',14,'accent');
 if state!='read':
  a.append(f'<rect width="{W}" height="{H}" fill="#000000" opacity=".43"/>')
  dx=20 if mobile else (W-540)//2; dw=W-40 if mobile else 540; dy=120 if mobile else 220
  items=DOC['sections'] if state=='contents' else DOC['documents'] if state=='documents' else []
  dh=108+len(items)*52 if items else 290
  rect(dx,dy,dw,dh,p['panel'],12,p['line']);text(dx+22,dy+37,{'contents':'On this page','documents':'Legal documents','history':'Version history'}[state],21,'head',500);icon(dx+dw-42,dy+19,'close')
  if items:
   for j,item in enumerate(items):
    yy=dy+61+j*52;line(dx+20,yy,dx+dw-20,yy);text(dx+22,yy+32,item['title'] if isinstance(item,dict) else item,15,'accent')
  else:
   text(dx+22,dy+77,'Terms of service',15,'head',500);line(dx+20,dy+95,dx+dw-20,dy+95)
   text(dx+22,dy+124,'Version 1.0',16,'head',500);text(dx+22,dy+147,'Illustrative only · Not published',13,'muted');line(dx+20,dy+170,dx+dw-20,dy+170);text(dx+22,dy+199,'No published versions in this sample.',13,'muted');button(dx+22,dy+224,100,'Close')
 a.insert(0,'<g font-family="Satoshi, Lato, sans-serif">');a.append('</g>');(ROOT/name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="Legal document template">'+''.join(a)+'</svg>')
for name,admin,dark,mobile in [('web-charcoal.svg',False,True,False),('web-mobile-charcoal.svg',False,True,True),('admin-light.svg',True,False,False),('admin-charcoal.svg',True,True,False),('admin-mobile-light.svg',True,False,True),('admin-mobile-charcoal.svg',True,True,True)]:render(name,admin,dark,mobile)

for name,admin,dark,mobile in [('web-charcoal',False,True,False),('web-mobile-charcoal',False,True,True),('admin-light',True,False,False),('admin-charcoal',True,True,False),('admin-mobile-light',True,False,True),('admin-mobile-charcoal',True,True,True)]:
 render(name+'-history.svg',admin,dark,mobile,'history')
 if mobile:
  render(name+'-contents.svg',admin,dark,mobile,'contents')
  render(name+'-documents.svg',admin,dark,mobile,'documents')
