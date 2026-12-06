import fs from 'node:fs';
import path from 'node:path';

const csv=fs.readFileSync(path.resolve('metrics/ai-log.csv'),'utf8').trim().split(/\r?\n/);
const headers=csv[0].split(',');
const rows=csv.slice(1).map(line=>Object.fromEntries(line.split(',').map((value,i)=>[headers[i],value])));
for(const mode of ['manual','ai']){
  const group=rows.filter(row=>row.mode===mode);
  if(!group.length) continue;
  const sum=(key:string)=>group.reduce((total,row)=>total+Number(row[key]),0);
  console.log(JSON.stringify({mode,source:'provided example dataset',tasks:group.length,meanMinutes:sum('minutes')/group.length,testsWritten:sum('tests_written'),testsKept:sum('tests_kept'),defectsFound:sum('defects_found'),falsePositives:sum('false_positives'),reworkMinutes:sum('rework_minutes')}));
}
console.log('These are supplied practice examples, not measurements from the current capstone work.');
