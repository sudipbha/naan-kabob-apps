// Every line the RING-0 voice should know: cards, memory checks, labs and cases for weeks 1 to 12.
// Prints them as JSON for voice.py. small.test.cjs uses the same list to find missing recordings.
const fs=require('node:fs'),dir=__dirname+'/../../ring-0/';
const top=fs.readFileSync(dir+'smoke.cjs','utf8').split('\neval(src+`')[0].replace("process.argv[2]||'index.html'",JSON.stringify(dir+'index.html'));
const list=String.raw`
;globalThis.voiceLines=()=>{
 let out=new Set(['Right.','Not quite.','The answer is:']),add=(...a)=>a.forEach(t=>out.add(saidWith(t)[0]));
 for(let w=0;w<12;w++){
 for(let n=5*w;n<5*w+5;n++){
   let base=levels[Math.floor(n/5)][3+n%5];
   for(let v of [base,drillCard(n,{due:{[n]:{alternate:true}}})]){
    id=n;q=v;answers=q[2].split('|');let plain=plainCard(n);
    add(plain?pictureThis[n][0]:q[0],askText());
    if(q[5]!=='number')add(...answers);
    if(plain)add(plain[1]);else add(q[4],q[3])
   }
  }
  if(plainCheck[w])add(plainCheck[w][0]);
  for(let n=0;n<8;n++)add(proofTask(w,4,n)[0]);
  for(let n=0;n<4;n++)add(transferCheck(w,n)[0]);
  for(let t=0;t<2;t++){
   let r=labEngine(w,t,[]);
   add(incidentFX[w][t+1],w===0?(t?'Try 3 bytes first. Then select 5 bytes, send HELLO again and receive it.':'Try Send on 8000. Then aim for the listener on 9000 and receive PING.'):labSay[2*w+t]||r.goal,r.why)
  }
  for(let a=0;a<3;a++){let [,story,prompt,,,ask,opts]=caseEvidence(w,a);add(story,prompt,ask,...opts)}
 }
 for(let x of linuxSteps)for(let [say,,,after] of x.steps)add(say,after);
 add(...filmSay);
 return [...out]
};
globalThis.voiceKey=lineKey;globalThis.voiceKnown=voiceHas;
`;
// The Real Linux steps are read from its own file.
const filmSay=[...fs.readFileSync(dir+'films.js','utf8').matchAll(/\{say:'([^']*)'/g)].map(m=>m[1]);
const linux=fs.readFileSync(dir+'linux/lab.js','utf8').match(/const linuxSteps=\[[\s\S]*?\n\];/)[0]+'\n';
eval(top+'\neval(src+linux+list)');
module.exports={lines:voiceLines(),key:voiceKey,known:voiceKnown};
if(require.main===module){fs.writeSync(1,JSON.stringify(module.exports.lines.map(t=>[voiceKey(t),t])));process.exit(0)}
