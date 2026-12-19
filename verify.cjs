const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const read=p=>fs.readFileSync(p,'utf8'),doc=p=>JSON.parse(read(p));
for(const line of read('SHA256SUMS').trim().split(/\r?\n/)){
 const [sum,name]=line.split('  ');
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(name)).digest('hex'),sum,name);
}
const {score}=require('./agents/scoring.js');
for(const name of ['home','index','origin','cache','schema']){
 const m=doc('agents/missions/'+name+'-001.json'),r=m.rubric;
 const script=read(name==='home'?'agents/mission-data.js':'agents/missions/'+name+'-001.js');
 assert.deepEqual(JSON.parse(script.slice(script.indexOf('=' )+1).trim().replace(/;$/,'')),m);
 const a={supportedMap:[r.supportedMap.correctOptionId],repair:r.repair.required,evidence:r.evidence.groups.flatMap(g=>g.allOf),missingInfo:[r.missingInfo.correctOptionId]};
 assert.equal(score(m,{}).total,0);assert.equal(score(m,a).total,10);
}
for(const [name,sum] of Object.entries(doc('agents/contracts-v2.json').schemas))assert.equal(crypto.createHash('sha256').update(fs.readFileSync('agents/schemas/'+name)).digest('hex'),sum);
console.log('Checksums, schema digests, five mission packets and scoring passed.');
