/* One macOS/light first sample: Study tutor readiness view. Await explicit approval before linked states or variants. */
const fs=require('node:fs'),path=require('node:path');
const {vector,uiIcon,esc}=require('../aos-native-mockups/components.cjs');
const font=require('../persona-management/fonts.json'); // Satoshi Regular and Medium, from workers/sigmar-aos-site/public/fonts/satoshi/
const W=1440,home=__dirname;
const t={canvas:'#F8F9FB',sidebar:'#F0F2F5',title:'#F4F5F7',card:'#FFFFFF',ink:'#202630',body:'#424C5B',muted:'#5B6573',border:'#DCE1E8',control:'#8C96A5',selected:'#E4E8EF',copper:'#98450F',iconBack:'#F4F5F7',track:'#E9EDF2'};
// Section 25 semantic feedback tokens: [text/icon, background, border]
const sem={success:['#326146','#EDF6EF','#5B8768'],info:['#315477','#EEF4FB','#718AA5'],warning:['#785417','#FFF6E3','#AA7E24']};
const overflow=[];
const txt=(x,y,v,z=14,c=t.ink,w=400,anchor='start',max)=>{if(max&&v.length*z*0.5>max)overflow.push(`${v} (${Math.round(v.length*z*0.5)}>${max})`);return `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-weight="${w}" text-anchor="${anchor}">${esc(v)}</text>`;};
const rect=(x,y,w,h,fill,stroke='none',r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const line=(x,y,w)=>`<path d="M${x} ${y}h${w}" stroke="${t.border}"/>`;
const custom={clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.2"/>',settings:'<circle cx="12" cy="12" r="4"/><path d="m10 2-.6 3-2 .9-2.7-1.1-2 3.4L5 10v2l-2.3 1.8 2 3.4 2.7-1.1 2 .9.6 3h4l.6-3 2-.9 2.7 1.1 2-3.4L19 12v-2l2.3-1.8-2-3.4L16.6 6l-2-.9L14 2Z"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m7 12 3 3 7-7"/>',warn:'<path d="M12 3 22 21H2Z"/><path d="M12 9v5m0 3v.2"/>',doc:'<path d="M6 2h8l5 5v15H6Z"/><path d="M14 2v5h5M9 13h7M9 17h7"/>',mic:'<rect x="8" y="2" width="8" height="13" rx="4"/><path d="M4 11v1a8 8 0 0 0 16 0v-1M12 20v3M8 23h8"/>',up:'<path d="M12 19V5m-6 6 6-6 6 6"/>',down2:'<path d="M12 5v14m-6-6 6 6 6-6"/>',flat:'<path d="M4 12h16"/>',pencil:'<path d="M4 20h4L19 9l-4-4L4 16Z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'};
const icon=(n,x,y,z=20,c=t.muted)=>custom[n]?`<g transform="translate(${x},${y}) scale(${z/24})" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${custom[n]}</g>`:uiIcon(n,x,y,z,c);
const routes=[];
function control(label,route,body,href){routes.push({label,route,href:href||null});const c=`<g role="button" tabindex="0" aria-label="${esc(label)}" data-route="${route}"><title>${esc(label)}</title>${body}</g>`;return href?`<a href="${href}">${c}</a>`:c;}
function button(label,route,x,y,w=160,primary=false,href){return control(label,route,rect(x,y,w,44,primary?t.ink:t.card,primary?'none':t.control,8)+txt(x+w/2,y+27,label,14,primary?'#FFFFFF':t.ink,500,'middle'),href);}
function textLink(label,route,x,y,href){return control(label,route,rect(x-8,y-27,label.length*7.1+16,44,'transparent')+txt(x,y,label,13,t.copper,500),href);}
function card(y,h){return `<g filter="url(#shadow)">${rect(320,y,1056,h,t.card,t.border,12)}</g>`;}
function bar(x,y,w,p,label,colour=t.body){return `<g role="progressbar" aria-label="${esc(label)}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100">${rect(x,y,w,8,t.track,'none',4)}${p?rect(x,y,w*p/100,8,colour,'none',4):''}</g>`;}
function chip(kind,word,x,y,w=140){const [c,bg,bd]=sem[kind];const ic=kind==='success'?'check':kind==='warning'?'warn':'info';return rect(x,y,w,30,bg,bd,15)+icon(ic,x+12,y+7,16,c)+txt(x+36,y+20,word,13,c,500);}
function neutralLabel(label,x,y,w){return rect(x,y,w,28,t.selected,'none',14)+txt(x+w/2,y+19,label,13,t.ink,500,'middle');}

const topics=[['Equilibrium',84,'Ready',10],['Acids and bases',76,'Ready',8],['Redox',61,'Practising',9],['Organic reactions',38,'Needs work',11],['Analytical techniques',55,'Practising',8]];
const kindOf={Ready:'success',Practising:'info','Needs work':'warning'};

// Vertical plan
const Y={read:205,readH:424};Y.next=Y.read+Y.readH+24;Y.nextH=140;Y.mat=Y.next+Y.nextH+24;Y.matH=330;Y.rec=Y.mat+Y.matH+24;Y.recH=302;Y.note=Y.rec+Y.recH+24;Y.noteH=96;Y.comp=Y.note+Y.noteH+36;const H=Y.comp+108+48;

const styles=['Regular','Medium'].map((n,i)=>`@font-face{font-family:Satoshi;font-weight:${i?500:400};src:url(data:font/woff;base64,${font[n]}) format('woff');}`).join('');
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc"><title id="title">Sigmar AOS · Study tutor readiness · macOS light first proposal</title><desc id="desc">One vertically scrollable Persona page for Year 12 Chemistry, a My.Learning Persona used as a study tutor. It shows readiness by topic with text labels, one next practice action, the student's own material, recent practice and a conversation composer with typing, attachments and Talk to Sigmar. All figures are illustrative. No practice starts and no file uploads in the SVG.</desc><metadata>${esc(JSON.stringify({screen:'study-tutor-review',platform:'macos',theme:'light',viewport:[1440,1120],canvasHeight:H,scroll:'One main vertical scroll region; title bar, AOS sidebar and composer remain fixed in implementation',approval:'First sample awaiting approval',data:'Illustrative snapshot, 30 Nov 2026',intent:'Operational study progress view; no persuasion, no outcome claims'}))}</metadata><defs><filter id="shadow" x="-5%" y="-10%" width="110%" height="125%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#202630" flood-opacity=".045"/></filter><filter id="lift" x="-5%" y="-20%" width="110%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#202630" flood-opacity=".055"/></filter></defs><style>${styles}text{font-family:Satoshi,sans-serif}a{text-decoration:none}[tabindex]:focus-visible{outline:2px solid #98450F;outline-offset:3px}</style>`;
s+=rect(0,0,W,H,t.canvas)+rect(0,0,264,H,t.sidebar)+rect(264,0,1176,56,t.title)+line(264,56,1176)+`<path d="M264 0V${H}" stroke="${t.border}"/>`;
for(const [x,c]of [[24,'#FF5F57'],[44,'#FEBC2E'],[64,'#28C840']])s+=`<circle cx="${x}" cy="28" r="6" fill="${c}"/>`;
s+=icon('board',224,19,17)+txt(292,35,'My Personas',13,t.body)+txt(1392,35,'Personal account',12,t.muted,400,'end');
s+=vector('logos/Main Logo.svg',28,88,138,32)+txt(28,145,'Personal AOS',12,t.muted);
const nav=[['New conversation','plus','aos-01',191],['Search conversations','search','search',243],['Discover','board','discover',295],['Projects','layers','projects',347]];
for(const[label,ic,to,y]of nav){const prim=label==='New conversation',sel=label==='Discover';s+=control(label,'app-'+to,rect(16,y-26,232,44,prim?t.ink:sel?t.selected:'transparent','none',8)+icon(ic,30,y-13,18,prim?'#FFFFFF':sel?t.ink:t.muted)+txt(62,y+1,label,14,prim?'#FFFFFF':sel?t.ink:t.body,sel?500:400),`../global-mockups/macos/${to}.svg`);}
s+=txt(28,413,'Recent conversations',12,t.muted)+txt(28,454,'Equilibrium questions',13,t.body)+txt(28,496,'Planning my study week',13,t.body)+txt(28,538,'Notes from the course',13,t.body);
s+=line(24,H-136,216)+control('Settings','settings',rect(16,H-120,232,44,'transparent','none',8)+icon('settings',30,H-108,20,t.muted)+txt(62,H-92,'Settings',14,t.body),'../settings-mockups/macos/light/settings-general.svg');
s+=rect(28,H-60,34,34,t.selected,'none',17)+txt(45,H-38,'AL',11,t.body,500,'middle')+txt(76,H-47,'Alex L.',13,t.ink,500)+txt(76,H-28,'Personal account',11,t.muted)+icon('chevron',228,H-48,14);

s+='<g id="study-content" data-scroll-region="vertical">';
// Header
s+=textLink('‹  My Personas','back-personas',320,96,'../persona-management/macos/light/persona-home.svg');
s+=txt(320,144,'Year 12 Chemistry',28,t.ink,500)+rect(566,121,126,28,t.selected,'none',14)+icon('graduate',578,127,16,t.body)+txt(602,140,'My.Learning',13,t.ink,500);
s+=txt(1376,140,'Owned by you · Active',13,t.muted,400,'end')+icon('clock',320,160,18)+txt(346,175,'Exam: Tuesday, 15 December 2026 · 15 days left',15,t.body,400,'start',520);
// Readiness
s+=card(Y.read,Y.readH)+txt(344,Y.read+40,'Readiness by topic',18,t.ink,500)+txt(344,Y.read+66,'Based on 46 questions from your past papers and practice.',14,t.body,400,'start',640)+txt(1352,Y.read+40,'Updated Sunday 29 Nov',12,t.muted,400,'end');
s+=line(344,Y.read+86,1008);
topics.forEach(([n,p,w,q],i)=>{const y=Y.read+86+i*58+36,k=kindOf[w],c=sem[k][0];
 s+=control(`${n}: ${p}% ${w}. Open topic`,'study-topic-'+n.toLowerCase().replace(/ /g,'-'),rect(336,y-30,1024,52,'transparent')+txt(344,y,n,15,t.ink,500,'start',200)+bar(560,y-10,380,p,`${n} readiness`,c)+txt(964,y,p+'%',15,t.ink,500)+txt(1022,y,q+' questions',13,t.muted,400,'start',110)+chip(k,w,1212,y-21,140));
 if(i<topics.length-1)s+=line(344,y+22,1008);});
s+=line(344,Y.read+86+5*58+4,1008)+txt(344,Y.read+86+5*58+34,'Ready is 75% or more. Practising is 50% to 74%. Needs work is under 50%. Readiness is an estimate from your own answers.',13,t.muted,400,'start',1008);
// Next practice
s+=card(Y.next,Y.nextH)+rect(344,Y.next+30,52,52,t.iconBack,'none',12)+icon('target',357,Y.next+43,26,'#78543E')+txt(416,Y.next+40,'Next practice',12,t.muted,500)+txt(416,Y.next+68,'15-minute practice: Organic reactions',19,t.ink,500,'start',600)+txt(416,Y.next+94,'From your 2023 and 2024 papers. Your tutor gives hints first, then checks your working.',14,t.body,400,'start',700)+textLink('Choose a different topic','study-choose-topic',416,Y.next+122)+button('Start practice','study-start-practice',1174,Y.next+48,178,true);
// Material
const m=Y.mat;
s+=card(m,Y.matH)+txt(344,m+40,'Your material',18,t.ink,500)+txt(344,m+66,'Your tutor teaches from what you add here. It is private to you.',14,t.body,400,'start',600)+button('Add material','study-add-material',1202,m+20,150,false,'../persona-management/macos/light/persona-media-learning-library.svg');
s+=line(344,m+86,1008);
const mats=[['Year 12 Chemistry study guide','PDF · 48 pages · Added 12 Oct 2026',null],['Teacher notes, Terms 3 and 4','Word document · 14 pages · Added 3 Nov 2026',null],['Past exam papers, 2020 to 2024','5 PDFs · 62 pages in total · Added 12 Oct 2026',['2020','2021','2022','2023','2024']]];
mats.forEach(([n,meta,chips],i)=>{const y=m+86+i*66;s+=rect(344,y+14,40,40,t.iconBack,'none',10)+icon('doc',353,y+23,22,'#78543E')+txt(400,y+31,n,15,t.ink,500,'start',520)+txt(400,y+52,meta,13,t.muted,400,'start',520);
 if(chips){chips.forEach((c,j)=>{s+=rect(850+j*70,y+22,60,28,t.iconBack,t.border,14)+txt(880+j*70,y+41,c,12,t.body,500,'middle');});}
 else s+=control('View '+n,'study-view-material-'+i,rect(1262,y+10,90,44,'transparent')+txt(1352,y+37,'View',13,t.copper,500,'end'));
 s+=line(344,y+66,1008);});
s+=textLink('Open media library','study-media-library',344,m+86+3*66+34,'../persona-management/macos/light/persona-media-learning-library.svg')+txt(1352,m+86+3*66+34,'7 files',12,t.muted,400,'end');
// Recent practice
const r=Y.rec;
s+=card(r,Y.recH)+txt(344,r+40,'Recent practice',18,t.ink,500)+txt(344,r+66,'Your last three sessions. Scores come from your own answers.',14,t.body,400,'start',600)+line(344,r+86,1008);
const sess=[['Sunday 29 Nov','Redox','7 of 10',[5,4,5,7],'up','Up 2 from last time'],['Friday 27 Nov','Organic reactions','4 of 10',[3,5,5,4],'down2','Down 1 from last time'],['Wednesday 25 Nov','Equilibrium','9 of 10',[6,7,8,9],'up','Up 1 from last time']];
sess.forEach(([d,tp,sc,pts,tr,tx],i)=>{const y=r+86+i*58;
 let sp='';const x0=1010,w=90,h=24,by=y+16;const pts2=pts.map((v,j)=>`${x0+j*w/3},${by+h-(v/10)*h}`).join(' ');sp=`<polyline points="${pts2}" fill="none" stroke="${t.body}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`+`<circle cx="${x0+w}" cy="${by+h-(pts[3]/10)*h}" r="3" fill="${t.body}"/>`;
 s+=control(`${d}, ${tp}, ${sc}. Open session`,'study-session-'+i,rect(336,y+4,1024,50,'transparent')+txt(344,y+34,d,14,t.body,400,'start',190)+txt(560,y+34,tp,15,t.ink,500,'start',220)+txt(790,y+34,sc,15,t.ink,500)+`<g role="img" aria-label="Score trend over the last four sessions on this topic">${sp}</g>`+icon(tr,1126,y+20,16,t.body)+txt(1150,y+34,tx,13,t.body,400,'start',200));
 s+=line(344,y+58,1008);});
s+=txt(344,r+86+3*58+30,'The line shows your last four scores on that topic.',12,t.muted);
// Note
const n0=Y.note;
s+=rect(320,n0,1056,Y.noteH,t.sidebar,t.border,12)+icon('info',344,n0+28,22,t.body)+txt(382,n0+38,'How your tutor works',16,t.ink,500)+txt(382,n0+64,'Your tutor gives hints and checks your working. It won’t do the work for you.',14,t.body,400,'start',900)+txt(382,n0+84,'Stuck? Ask for a hint and try the next step yourself.',13,t.muted,400,'start',900);
s+='</g>';
// Composer (fixed in implementation)
const c0=Y.comp;
s+=`<g filter="url(#lift)">${rect(320,c0,1056,108,t.card,t.border,16)}</g>`+rect(334,c0+12,190,30,t.card,t.control,8)+icon('graduate',343,c0+19,16,t.body)+txt(367,c0+32,'Year 12 Chemistry',13,t.ink,500)+icon('down',500,c0+20,14,t.muted);
s+=control('Add attachment','composer-attach',rect(1318,c0+5,44,44,'transparent')+icon('attach',1329,c0+16,22,t.body));
s+=txt(338,c0+82,'Ask your tutor about this topic',16,t.muted,400,'start',700);
s+=control('Talk to Sigmar','composer-talk',rect(1186,c0+52,176,44,'#E87832','none',12)+icon('mic',1202,c0+62,22,'#1F1A16')+txt(1234,c0+80,'Talk to Sigmar',14,'#1F1A16',500));
s+=`<g role="button" aria-label="Send (unavailable until you type)" aria-disabled="true"><title>Send is available after you type</title>${rect(1128,c0+52,44,44,t.track,'none',12)}${icon('send',1139,c0+63,22,'#7C8594')}</g>`;
s+=txt(320,H-18,'Illustrative example · figures and dates are examples',12,t.muted)+`<rect x=".5" y=".5" width="${W-1}" height="${H-1}" rx="12" fill="none" stroke="${t.border}"/></svg>`;
fs.writeFileSync(path.join(home,'01-study-readiness-macos-light-v1.svg'),s);
fs.writeFileSync(path.join(home,'route-plan.json'),JSON.stringify({approval:'First macOS study tutor sample awaiting approval (drafting approved by the Executive Sponsor, 30 Nov 2026)',routes},null,2));
if(overflow.length){console.error('Possible text overflow:\n'+overflow.join('\n'));process.exitCode=1;}
console.log('One macOS/light Study tutor readiness sample',W+'x'+H);
