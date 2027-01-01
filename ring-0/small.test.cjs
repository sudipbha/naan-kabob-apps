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
// Cards come back. The most overdue one opens the round and counts as one of its three right answers.
let day=86400000,fb=()=>$('#feedback').innerHTML;
let week2=()=>{wipe();for(let i=0;i<5;i++)state.passed[i]=true;for(let k=0;k<4;k++)state.labStars[k]=1;state.defended={0:1,1:1};state.quests.proof4={solved:true,first:Date.now(),time:Date.now(),n:1,sample:0}};
week2();save();assert.equal(comeback(),null);pathHome();assert.ok(!main.innerHTML.includes('one card from earlier'));
state.due={2:{step:0,at:Date.now()-5*day},3:{step:1,at:Date.now()-day},4:{step:0,at:Date.now()+day}};save();
assert.equal(comeback(),2);pathHome();assert.ok(main.innerHTML.includes('First, one card from earlier.'));
beginRound();assert.equal(screen,'play');assert.equal(id,2);assert.equal(trail.back,2);
assert.ok(main.innerHTML.includes('From earlier. See if it stuck.'));assert.notEqual(q,levels[0][5]);assert.ok($('#waypoint').innerHTML.includes('From earlier · Week 1'));
assert.ok(canRead([...cardLines(),...answers.map(a=>[a])]),'a card from earlier has no voice');
right();assert.ok(fb().includes('✓ Right')&&fb().includes('It stuck. This one comes back in 3 days.')&&!fb().includes('XP'));assert.equal(state.due[2].step,1);
advance();assert.equal(screen,'play');assert.equal(id,5);assert.equal(trail.back,undefined);assert.ok(!main.innerHTML.includes('From earlier'));
right();advance();assert.equal(id,6);right();advance();assert.equal(screen,'outcome');assert.ok(main.innerHTML.includes('Done for today')&&main.innerHTML.includes('+50 XP'));
// The second time back it is the original wording. A miss shows the answer, then a fresh example, and the card starts over tomorrow.
beginRound();assert.equal(id,3);assert.equal(q,levels[0][6]);wrong();assert.ok(fb().includes('Not quite')&&fb().includes('Answer: <b>Socket'));assert.equal(state.due[3].step,-1);
advance();assert.equal(id,3);assert.notEqual(q,levels[0][6]);right();assert.equal(state.due[3].step,0);assert.ok(fb().includes('This one comes back in 1 day.')&&!fb().includes('It stuck'));
advance();assert.equal(id,7);assert.equal(comeback(),null);
// The third time back is the last. After that the card is done.
week2();state.due={1:{step:2,at:Date.now()-day}};save();beginRound();assert.equal(id,1);assert.notEqual(q,levels[0][4]);right();assert.equal(state.due[1],undefined);assert.ok(fb().includes('This card is done.'));
// A retry or a memory check already waiting goes first, with no extra card in front of it.
week2();state.due={0:{step:0,at:Date.now()-day},1:{step:-1,at:Date.now()-day,alternate:true}};save();assert.equal(comeback(),null);beginRound();assert.equal(id,1);assert.equal(trail.back,undefined);
// Before a lab it is one quick card, then the lab.
wipe();for(let i=0;i<5;i++)state.passed[i]=true;state.due={4:{step:0,at:Date.now()-day}};save();
beginRound();assert.equal(id,4);assert.equal(trail.back,4);right();advance();assert.equal(trail.kind,'lab');assert.equal(trail.back,undefined);
pathHome();
// A refresh comes back to the same question, answered or not.
week2();beginRound();{let n=id,saw=()=>checkSpot(JSON.parse(JSON.stringify({last:1,dev:'x',on:'phone',at:spotNow()}))).at,a=saw();pathHome();assert.equal(spotNow(),null);assert.equal(checkSpot({last:1,dev:'x',at:{id:99}}),null);backToSpot(a);assert.equal(id,n);assert.equal(verdict,false);right();let d=JSON.stringify(state.due),b=saw();assert.ok(b.done);pathHome();backToSpot(b);assert.equal(id,n);assert.equal(verdict,true);assert.equal(JSON.stringify(state.due),d)}
pathHome();
validSave(capture());console.log('A miss shows the answer and a plain reason. Three right answers end the round. Earlier cards come back. Saves stay valid.');
`;
eval(top+'\neval(src+checks)');

const {lines,key,known}=require('../tools/ring0/lines.cjs'),lost=lines.filter(t=>!known.has(key(t)));
if(lost.length){console.error('Not recorded. Run tools/ring0/voice.py: '+lost.slice(0,5).join(' / '));process.exit(1)}
{let t=require('fs').readFileSync(__dirname+'/films.js','utf8');for(let n of require('fs').readFileSync(__dirname+'/index.html','utf8').match(/const filmCards=\[([^\]]*)\]/)[1].split(','))if(!t.includes('\n '+n.trim()+':{title:')){console.error('No film for card '+n);process.exit(1)}}
for(let f of ['lab.js','libv86.js','v86.wasm','seabios.bin','vgabios.bin','vmlinuz','initrd.xz','xterm.js','xterm.css','SOURCES.txt'])if(!require('fs').existsSync(__dirname+'/linux/'+f)){console.error('Real Linux is missing '+f);process.exit(1)}
console.log('Every line in weeks 1 to 12 and Real Linux has a recording.');process.exit(0)
