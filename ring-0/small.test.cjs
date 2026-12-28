// Checks for clear answers, plain words and short rounds. Run from this folder: node small.test.cjs
const fs=require('node:fs');
const top=fs.readFileSync(__dirname+'/smoke.cjs','utf8').split('\neval(src+`')[0].replace("process.argv[2]||'index.html'",'__dirname+"/index.html"');
const checks=String.raw`
assert.equal(pictureThis.length,25);assert.equal(plainAsk.length,25);
for(let [i,[a,b]] of pictureThis.entries()){for(let t of [a,b,plainAsk[i]])assert.ok(t.split(' ').length<=32,'too long '+i)}
let wipe=()=>{for(let k of Object.keys(state))if(!['skin','skins','audio','motion','bonus','pins'].includes(k))delete state[k];Object.assign(state,{id:0,passed:{},due:{},labs:{},notes:{},labSteps:{},labStars:{},labMemo:{},defended:{},defenseDraft:{},quests:{},research:{},study:{},activity:{},sessionLog:{},pins:[]})};
let right=()=>{let el=()=>Object.assign(node(),{querySelector:()=>node(),valueAsNumber:Number(answers[0])});if(q[5]==='order')answers.forEach((v,i)=>answer(i,el()));else answer(0,el())};
let wrong=()=>answer(1,Object.assign(node(),{valueAsNumber:-7}));
wipe();for(let i=0;i<5;i++)state.passed[i]=true;for(let k=0;k<4;k++)state.labStars[k]=1;state.defended={0:1,1:1};state.quests.proof4={solved:true,first:Date.now(),time:Date.now(),n:1,sample:0};save();
beginRound();assert.equal(screen,'play');assert.equal(id,5);assert.ok(main.innerHTML.includes(esc(pictureThis[5][0]))&&main.innerHTML.includes(esc(plainAsk[5])));
wrong();let seen=$('#feedback').innerHTML;assert.ok(seen.includes('Not quite')&&seen.includes('Answer: <b>User space')&&seen.includes(esc(pictureThis[5][1])));
advance();for(let k=0;k<3;k++){assert.equal(screen,'play');right();assert.ok($('#feedback').innerHTML.includes('✓ Right'));advance()}
assert.equal(screen,'outcome');assert.ok(main.innerHTML.includes('Done for today')&&main.innerHTML.includes('+75 XP'));
pathHome();assert.ok(main.innerHTML.includes('Done for today. Anything more'));
beginRound();right();advance();right();advance();assert.equal(screen,'outcome');assert.ok(main.innerHTML.includes('Done for today'));
beginRound();if(liveCheck){judgeProof(liveCheck.answer);assert.ok(main.innerHTML.includes('✓ Right'));nextStep();assert.ok(main.innerHTML.includes('Done for today'))}
for(let n of Object.keys(clipScenes).map(Number)){
 id=n;q=levels[Math.floor(n/5)][3+n%5];assert.ok(clipFor(n)&&clipMarkup(n).includes('canvas'));
 assert.ok(clipScenes[n].cues.every(([at])=>at<=clipScenes[n].len));
 for(let after of [false,true])for(let t=0;t<=clipScenes[n].len;t+=.2){clipNow={el:node(),scene:clipScenes[n],after,cues:[]};clipFrame(t)}
}
q=['another example'];assert.equal(clipFor((id=12)),null);clipNow=null;
for(let k of voiceHas)if(k)assert.ok(fs.existsSync(__dirname+'/voice/'+k+'.mp3'),'missing recording '+k);
for(let n=0;n<25;n++){id=n;q=levels[Math.floor(n/5)][3+n%5];answers=q[2].split('|');assert.ok(canRead([...cardLines(),...(q[5]==='number'?[]:answers.map(a=>[a])),...verdictLines(true,q[4]),...verdictLines(false,q[3])]),'card has no voice '+n)}
validSave(capture());console.log('A miss shows the answer and a plain reason. Three right answers end the round. Saves stay valid.');
`;
eval(top+'\neval(src+checks)');

const {lines,key,known}=require('../tools/ring0/lines.cjs'),lost=lines.filter(t=>!known.has(key(t)));
if(lost.length){console.error('Not recorded. Run tools/ring0/voice.py: '+lost.slice(0,5).join(' / '));process.exit(1)}
for(let f of ['lab.js','libv86.js','v86.wasm','seabios.bin','vgabios.bin','vmlinuz','initrd.xz','xterm.js','xterm.css','SOURCES.txt'])if(!require('fs').existsSync(__dirname+'/linux/'+f)){console.error('Real Linux is missing '+f);process.exit(1)}
console.log('Every line in weeks 1 to 12 and Real Linux has a recording.');process.exit(0)
