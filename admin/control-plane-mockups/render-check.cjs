/* In-memory raster validation only. No raster deliverables. */
const fs=require('node:fs'),path=require('node:path');
const {sharp}=require('../aos-native-mockups/components.cjs');
const m=JSON.parse(fs.readFileSync(path.join(__dirname,'manifest.json')));
(async()=>{let count=0;for(const e of m.entries){const r=await sharp(path.join(__dirname,e.svg)).resize({width:400}).png().toBuffer({resolveWithObject:true});if(r.info.width!==400||r.info.height<250)throw Error(e.svg);count++;}const report={svgs:count,result:'passed',method:'Every SVG rasterised to a 400 px wide in-memory PNG; no raster files exported.'};fs.writeFileSync(path.join(__dirname,'render-verification.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));})().catch(e=>{console.error(e);process.exitCode=1;});
