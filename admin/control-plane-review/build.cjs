/* Editable design utility only. One admin dashboard sample; no operational calls. */
const fs=require('node:fs'),path=require('node:path');
const {vector,uiIcon,esc}=require('../aos-native-mockups/components.cjs');
const W=1600,H=1080;
const t={canvas:'#F8F9FB',side:'#F0F2F5',white:'#FFFFFF',selected:'#E4E8EF',ink:'#202630',body:'#424C5B',muted:'#5B6573',line:'#DCE1E8',control:'#7B8594',copper:'#98450F',green:'#326146',amber:'#785417',red:'#9C3434',info:'#2F6485'};
const fonts='/Users/doabile/workspace/hedgetech/workers/sigmar-aos-site/public/fonts/satoshi';
const css=['Regular','Medium'].map((n,i)=>`@font-face{font-family:Satoshi;font-weight:${i?500:400};src:url(data:font/otf;base64,${fs.readFileSync(path.join(fonts,`Satoshi-${n}.otf`)).toString('base64')}) format('opentype');}`).join('');
const tx=(x,y,s,z=13,c=t.ink,w=400,a='start')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-weight="${w}" text-anchor="${a}">${esc(s)}</text>`;
const r=(x,y,w,h,f=t.white,b='none',rad=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${f}" stroke="${b}"/>`;
const line=(x,y,w)=>`<path d="M${x} ${y}h${w}" stroke="${t.line}"/>`;
const ic=(n,x,y,z=18,c=t.muted)=>n==='info'?`<g transform="translate(${x},${y}) scale(${z/24})" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.2"/></g>`:uiIcon(n,x,y,z,c);
const card=(x,y,w,h)=>r(x,y,w,h,t.white,t.line,12);
function pill(x,y,label,color=t.muted,bg='#F0F2F5',width){const w=width||label.length*6.1+22;return r(x,y,w,24,bg,'none',6)+tx(x+11,y+16,label,11,color,500);}
function button(x,y,w,label,primary=false,icon){return `<g aria-label="${esc(label)}"><title>${esc(label)} · static design control</title>${r(x,y,w,44,primary?t.ink:t.white,primary?'none':t.control,8)}${icon?ic(icon,x+13,y+13,18,primary?t.white:t.body):''}${tx(icon?x+41:x+w/2,y+27,label,13,primary?t.white:t.ink,500,icon?'start':'middle')}</g>`;}
function field(x,y,w,label,value){return tx(x,y,label,12,t.body,500)+r(x,y+10,w,44,t.white,t.control,8)+tx(x+13,y+37,value,13)+ic('down',x+w-28,y+24,16);}
function state(x,y,label,color){return `<circle cx="${x+3}" cy="${y-4}" r="3" fill="${color}"/>`+tx(x+14,y,label,12,color);}
let s=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc"><title id="title">Sigmar administration dashboard · manual commands · first screen</title><desc id="desc">Desktop web admin dashboard, approved visual direction with existing admin menu correction. All metrics, process labels and command results are illustrative. Overview of registered infrastructure with separate runtime, health and availability. Manual command builder shows FETCH LOGS for a scoped process and a bounded example result. This static SVG executes nothing.</desc><metadata>${esc(JSON.stringify({approval:'approved',platform:'desktop-web',theme:'light',sourcePR:1831,revision:4,viewport:[W,H],illustrative:true,operational:false}))}</metadata><defs><style>${css}text{font-family:Satoshi,sans-serif}</style><linearGradient id="side" x2="0" y2="1"><stop stop-color="#F3F5F7"/><stop offset="1" stop-color="#EBEFF3"/></linearGradient><linearGradient id="canvas" x2="0" y2="1"><stop stop-color="#FCFDFE"/><stop offset="1" stop-color="#F6F8FA"/></linearGradient></defs>`;
s+=r(0,0,W,H,'url(#canvas)','none',0)+r(0,0,224,H,'url(#side)','none',0)+`<path d="M224 0v1080" stroke="${t.line}"/>`;
const products=[['Home','home'],['HTQLDB','finance'],['Sigmar AOS','layers'],['HTQL CLI','terminal'],['Profit Guard','licence'],['Marketplace','shop'],['Workspace management','business'],['Help & Support','info']];
products.forEach(([label,icon],i)=>{const y=86+i*42;s+=ic(icon,23,y+12,18)+tx(52,y+26,label,12,t.body)+ic('chevron',198,y+14,13);});
s+=line(16,437,192)+tx(24,464,'PLATFORM ADMINISTRATION',10,t.muted,500);
const nav=[['Tenants','business'],['Platform Infrastructure','layers'],['Product Management','shop'],['Customer Management','user'],['Platform Governance','lock'],['Marketplace Administration','licence'],['Website Management','board'],['Platform Monitoring','changes']];
nav.forEach(([label,icon],i)=>{const y=480+i*44;s+=(i===1?r(12,y,200,42,t.selected,'none',8)+r(12,y+10,3,22,t.copper,'none',1):'')+ic(icon,23,y+13,17,i===1?t.copper:t.muted)+tx(49,y+27,label,11.5,i===1?t.ink:t.body,i===1?500:400);});
s+=r(16,902,192,68,'#E9EDF2','none',9)+ic('lock',29,917,17,t.copper)+tx(57,930,'Scoped operator access',12,t.ink,500)+tx(29,951,'Actions are recorded in audit history.',10,t.muted);
s+=line(16,992,192)+tx(24,1028,'Authorised platform context',11,t.body,500)+tx(24,1048,'Access checked per request',10,t.muted);
// Desktop browser surface: no native macOS traffic lights in page content.
s+=r(0,0,1600,65,t.white,'none',0)+line(0,65,1600)+vector('logos/Main Logo.svg',24,19,132,30)+r(256,13,230,40,t.white,t.control,8)+ic('business',269,24,18)+tx(298,38,'Sigmar platform',13,t.ink,500)+ic('down',459,25,16)+r(520,13,380,40,t.white,t.control,8)+ic('search',533,24,18)+tx(563,38,'Search authorised resources',12,t.muted);
s+=pill(1170,21,'Illustrative data',t.muted,'#F0F2F5',118)+ic('sun',1297,25,19)+ic('bell',1334,25,19)+r(1375,13,139,40,t.white,t.control,8)+tx(1388,38,'Production',12,t.ink,500)+ic('down',1486,25,16)+`<circle cx="1547" cy="33" r="17" fill="${t.selected}"/>`+tx(1547,37,'DW',10,t.ink,500,'middle');
s+=tx(256,95,'Platform Infrastructure',11,t.muted,500)+ic('chevron',392,84,12)+tx(416,95,'Control plane',11,t.muted)+tx(256,132,'Infrastructure dashboard',26,t.ink,500)+tx(256,160,'Monitor registered processes and run authorised management commands.',14,t.body);
s+=tx(1367,123,'Snapshot 21 Dec 2026, 16:12 AEDT',11,t.muted,400,'end')+button(1390,99,178,'Refresh observations',false,'changes');
const stats=[['Registered processes','24','Workers, cells and runtimes',t.ink],['Ready for new work','20','2 draining · 1 busy · 1 unavailable',t.green],['Needs attention','2','Degraded health or stale data',t.amber],['Active executions','38','Reported by managed processes',t.ink]];
stats.forEach(([label,n,sub,c],i)=>{const x=256+i*332;s+=card(x,188,316,117)+tx(x+19,216,label,12,t.muted,500)+tx(x+19,255,n,29,c,500)+tx(x+19,281,sub,11,t.muted);});
// Left: operational inventory, with health and runtime deliberately separate.
s+=card(256,329,798,397)+tx(276,361,'Processes',16,t.ink,500)+tx(276,384,'Selected environment · latest accepted observations',12,t.muted)+tx(1033,361,'24 registered',11,t.muted,400,'end');
s+=r(276,401,378,40,t.white,t.control,7)+ic('search',288,412,17)+tx(317,426,'Search processes or IDs',12,t.muted)+r(668,401,178,40,t.white,t.control,7)+tx(682,426,'All process kinds',12)+ic('down',820,413,15)+tx(1033,426,'View all processes →',12,t.copper,500,'end');
s+=r(257,458,796,35,'#F6F8FA','none',0)+tx(276,480,'Process',11,t.muted,500)+tx(511,480,'Kind',11,t.muted,500)+tx(606,480,'Runtime',11,t.muted,500)+tx(737,480,'Health',11,t.muted,500)+tx(880,480,'Availability',11,t.muted,500);
const rows=[['sigmar-control','Worker','Idle','Healthy','Ready','16:12:08'],['htql-cell-02','Cell','Running','Degraded','Draining','16:12:07'],['htql-io','Service','Running','Healthy','Busy','16:12:05'],['archive-runtime','Container','Sleeping','Unknown','Unavailable','Yesterday'],['mcp-runtime','Worker','Idle','Healthy','Ready','16:12:03']];
rows.forEach(([name,kind,runtime,health,avail,time],i)=>{const y=493+i*44;s+=(i===1?r(257,y,796,44,'#F7F2EA','none',0):'')+line(276,y,758)+tx(276,y+19,name,12,t.ink,500)+tx(276,y+35,i===3?'Historical observation':`Observed ${time}`,10,t.muted)+tx(511,y+25,kind,12,t.body)+tx(606,y+25,runtime,12,t.body)+state(737,y+25,health,health==='Healthy'?t.green:health==='Degraded'?t.amber:t.muted)+tx(880,y+25,avail,12,avail==='Draining'?t.amber:t.body)+ic('chevron',1022,y+15,14);});
// Attention is actionable without inferring unauthorised recovery or thresholds.
s+=card(256,746,798,184)+tx(276,779,'Needs attention',16,t.ink,500)+pill(985,759,'2',t.amber,'#F6F0E4',43);
s+=ic('warning',276,797,18,t.amber)+tx(306,812,'Cell readiness degraded',13,t.ink,500)+tx(306,833,'htql-cell-02 · new work withdrawn; in-flight work is completing.',12,t.body)+tx(1033,814,'Review health →',12,t.copper,500,'end');
s+=line(276,850,758)+ic('info',276,868,18,t.info)+tx(306,881,'Observation is stale',13,t.ink,500)+tx(306,902,'archive-runtime · sleeping; health remains unknown until reported.',12,t.body)+tx(1033,881,'Review evidence →',12,t.copper,500,'end');
// Right: fixed command builder, with visible authority, target and bounded output.
s+=card(1074,329,494,675)+tx(1094,361,'Run a command',16,t.ink,500)+pill(1455,342,'Manual',t.muted,'#F0F2F5',93)+tx(1094,386,'Choose a command and a registered target.',12,t.body);
s+=field(1094,418,454,'Command','Fetch logs')+field(1094,498,454,'Target process','htql-cell-02 · Cell');
s+=tx(1094,579,'Result limit',12,t.body,500)+r(1094,589,134,44,t.white,t.control,8)+tx(1107,617,'10 entries',13)+ic('down',1201,603,15)+tx(1246,579,'Scope',12,t.body,500)+tx(1246,609,'Production · this process',12,t.ink,500)+tx(1246,628,'Read only',11,t.green,500);
s+=r(1094,652,454,83,'#F4F6F8',t.line,8)+tx(1109,675,'Command preview',11,t.muted,500)+tx(1109,700,'FETCH LOGS <process_id> LIMIT 10',13,t.ink,500)+tx(1109,720,'Target resolves to the selected registered process ID.',11,t.muted);
s+=ic('lock',1094,754,16,t.muted)+tx(1120,767,'Permission checked at run time · access is audited',11,t.body)+button(1094,785,454,'Run command',true,'terminal');
s+=line(1094,850,454)+tx(1094,877,'Latest result',13,t.ink,500)+pill(1437,861,'Completed',t.green,'#EBF3ED',111)+tx(1094,901,'16:11:42 AEDT · 10 entries returned · 84 ms',11,t.muted)+r(1094,918,454,62,'#F6F8FA','none',8)+tx(1108,940,'16:11:39   INFO   Drain accepted; new work withdrawn.',11,t.body)+tx(1108,962,'16:11:38   WARN   Database readiness check failed.',11,t.amber);
// Quiet architectural context belongs in an admin console, never a customer flow.
s+=card(256,950,798,54)+ic('lock',273,967,18,t.copper)+tx(303,973,'Management through the control plane',12,t.ink,500)+tx(303,992,'Fixed commands · scoped targets · no arbitrary shell or SQL',11,t.muted)+tx(1034,982,'POST /q',11,t.muted,500,'end');
s+=line(256,1026,1312)+tx(256,1052,'Design review · example process names, observations and results · no commands are executed',11,t.muted)+tx(1568,1052,'Desktop web · first screen',11,t.muted,400,'end');
s+='</svg>';
fs.writeFileSync(path.join(__dirname,'01-admin-dashboard-web-light-v2.svg'),s);
console.log('One SVG written, 1600 × 1080. Static design only.');
