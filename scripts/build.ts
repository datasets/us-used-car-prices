// BLS CPI-U used cars and trucks; FRED distribution snapshot 2026-12-10.
// Public-domain BLS data: https://www.bls.gov/bls/linksite.htm
// Offline build: primary BLS archives verify overlapping observations only.
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url);
const evidence=JSON.parse(await readFile(new URL('archive/fetch-evidence.json',root),'utf8'));
for(const name of ['fred-both.csv','bls-sa.json','bls-nsa.json'])assert.equal(evidence.filter(e=>e.file===name).length,1,`Missing source evidence ${name}`);
for(const e of evidence){const bytes=await readFile(new URL('archive/'+e.file,root));assert.equal(bytes.length,e.bytes,`Byte count ${e.file}`);assert.equal(createHash('sha256').update(bytes).digest('hex'),e.sha256,`Checksum ${e.file}`);}
const text=await readFile(new URL('archive/fred-both.csv',root),'utf8');
// This fixed source contains no quoted fields: dates and positive numbers only.
assert.ok(!text.includes('"'),'Quoted CSV requires an RFC4180 parser');
const lines=text.trimEnd().split(/\r?\n/);assert.equal(lines.shift(),'observation_date,CUSR0000SETA02,CUUR0000SETA02');
assert.equal(lines.length,887,'Frozen snapshot row count');
const missingNsa=new Set(['1968-03-01','1968-06-01','1968-07-01','1968-08-01','1968-10-01','1968-11-01']);
const rows=lines.map((line,i)=>{
 const parts=line.split(',');assert.equal(parts.length,3,`CSV width row ${i+2}`);
 const [date,sa,nsa]=parts;assert.match(date,/^\d{4}-(0[1-9]|1[0-2])-01$/);
 assert.equal(Number(date.slice(0,4))*12+Number(date.slice(5,7))-1,1952*12+11+i,'Consecutive monthly dates');
 assert.equal(sa==='',date==='1952-12-01','Unexpected SA missingness');assert.equal(nsa==='',missingNsa.has(date),'Unexpected NSA missingness');
 for(const v of [sa,nsa])if(v!==''){assert.match(v,/^\d+(?:\.\d+)?$/);assert.ok(Number.isFinite(+v)&&+v>0);}
 return {date,index_sa:sa,index_nsa:nsa,nsa_year_over_year_percent:''};
});
assert.equal(rows.at(-1).date,'2026-10-01');
const byDate=new Map(rows.map(r=>[r.date,r]));assert.equal(byDate.size,rows.length);
for(const row of rows){const prior=byDate.get(String(Number(row.date.slice(0,4))-1)+row.date.slice(4));if(row.index_nsa!==''&&prior?.index_nsa)row.nsa_year_over_year_percent=String((Number(row.index_nsa)/Number(prior.index_nsa)-1)*100);}
assert.equal(rows.filter(r=>r.nsa_year_over_year_percent==='').length,24,'Expected 12 initial + 6 missing + 6 missing prior-year annual changes');
const checked={};
for(const [file,id,column] of [['bls-sa.json','CUSR0000SETA02','index_sa'],['bls-nsa.json','CUUR0000SETA02','index_nsa']]){
 const response=JSON.parse(await readFile(new URL('archive/'+file,root),'utf8'));assert.equal(response.status,'REQUEST_SUCCEEDED');assert.equal(response.Results.series.length,1);
 const series=response.Results.series[0];assert.equal(series.seriesID,id);assert.equal(series.data.length,119,'BLS frozen monthly coverage Jan2017–Nov2026');
 const seen=new Set();let compared=0;
 for(const observation of series.data){assert.match(observation.period,/^M(0[1-9]|1[0-2])$/);const date=`${observation.year}-${observation.period.slice(1)}-01`;assert.ok(!seen.has(date),'Duplicate BLS date');seen.add(date);
  assert.match(observation.value,/^\d+(?:\.\d+)?$/);const row=byDate.get(date);if(row){assert.notEqual(row[column],'','Missing FRED value overlaps BLS');assert.equal(Number(row[column]),Number(observation.value),`${id} disagrees with primary BLS at ${date}`);compared++;}
 }
 assert.equal(compared,118,`${id} overlap Jan2017–Oct2026`);assert.ok(seen.has('2026-11-01'));checked[id]=compared;
}
for(const [date,sa,nsa] of [['1952-12-01','','28.400'],['1953-01-01','28.700','28.600'],['2020-01-01','139.424','136.064'],['2022-02-01','216.876','212.040'],['2026-10-01','179.946','180.768']]){assert.equal(byDate.get(date)?.index_sa,sa,`SA anchor ${date}`);assert.equal(byDate.get(date)?.index_nsa,nsa,`NSA anchor ${date}`);}
const columns=Object.keys(rows[0]);await mkdir(new URL('data/',root),{recursive:true});
await writeFile(new URL('data/monthly.csv',root),columns.join(',')+'\n'+rows.map(r=>columns.map(c=>r[c]).join(',')).join('\n')+'\n');
console.log(JSON.stringify({rows:rows.length,start:rows[0].date,end:rows.at(-1).date,missing_sa:1,missing_nsa:6,missing_yoy:24,primary_bls_values_checked:checked},null,2));
