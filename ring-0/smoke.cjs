const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>')[1].split('</script>')[0];
let storage={},localStorage={getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v};
const matchMedia=()=>({matches:true}),cancelAnimationFrame=()=>{},requestAnimationFrame=()=>1;
const drawing=new Proxy({},{get:()=>()=>({addColorStop(){}})});
const node=()=>({getContext:()=>drawing,clientWidth:1000,clientHeight:300,isConnected:true,close(){},showModal(){},querySelectorAll:()=>[],classList:{add(){}},querySelector:()=>node(),scrollIntoView(){},focus(){},remove(){},style:{},value:12});
const window={addEventListener(){},scrollTo(){}}, pool={},document={querySelector:s=>pool[s]??=node(),createElement:node,addEventListener(){}};
eval(src+`
assert.equal(mix([]).length,0);shortRun();assert.equal(list.length,3);assert.equal(levels.length,12);assert.equal(labs.length,12);
for(let i=0;i<60;i++){
 start(i);assert.equal(levels[lev].length,8);assert.ok(q[4]);assert.ok(answers.length);
 hint();pin();pin();let input=node();input.valueAsNumber=-7;answer(1,input);assert.equal(result,false);advance();
 if(q[5]==='order')answers.forEach((v,i)=>answer(i,node()));else {input.valueAsNumber=Number(answers[0]);answer(0,input)}
 assert.equal(result,true);assert.equal(xp(),(i+1)*25);advance();
}
for(let i=0;i<6;i++){trial(i);$('#expr').value='p + 0 > end';checkExpr();assert.equal((state.guards||[]).length,i);$('#expr').value='p + '+(cases[i][0]+cases[i][1])+' > end';checkExpr();assert.equal(state.guards.length,i+1)}
for(let n=0;n<6;n++){routeLab(n);let [,,y,other,o]=routes[n];assert.ok(fixtures(n,o+1,y,other).every(t=>t.ok));assert.ok(!fixtures(n,o+1,y==='PASS'?'TX':'PASS',other).every(t=>t.ok));if(o){assert.ok(fixtures(n,o,y,other).some(t=>t.got==='OOB'));assert.ok(!fixtures(n,o+2,y,other).every(t=>t.ok))}}
shortRun();assert.equal(list.length,3);assert.equal(new Set(list).size,3);console.log('6 packet lab cases, boundary tests, 6 workshop cases and sprint passed');
go('map');plan();go('labs');for(let i=0;i<12;i++){selectSector(i);openLab(i);linuxNotes(i);state.notes[i]='lab';recordLab(i)}
go('codex');findTerms('xdp');bench();sources();settings();go('play');blitzIntro();blitz(true);for(let i=0;i<5;i++)hit(task,node());assert.equal(score,5);assert.equal(state.id,0);assert.equal(xp(),1500);assert.equal(Object.keys(state.labs).length,12);assert.equal(JSON.parse(storage[key]).passed[59],true);console.log(terms.length+' terms, 60 retry and pass paths, 12 labs, blitz, map, dialog and save checks passed.');
const solutions=[[[1,2,3],[1,2,3]],[[2,2],[1,3,3]],[[1,3],[1,3]],[[1,2,4],[1,4]],[[1,2,3],[1,2,3]],[[1,2],[1,2]],[[0,1,2,3],[0,0,1,1,1,2]],[[2,4],[2,4]],[[1,4],[3,4]],[[1,2,3],[0,1,2,3]],[[0,1,2,3,4,5],[0,1,2,3,7,0,1,6,4,5]],[[0,1,0,1,2],[0,2,3]]];
for(let i=0;i<12;i++){
 for(let st=0;st<2;st++){
  let path=solutions[i][st];openLab(i,st,[]);
  for(let n=0;n<path.length;n++){
   assert.equal(fieldResult.ok,false,'early '+i+' stage '+st);
   assert.ok(fieldResult.actions[path[n]]);
   labAct(path[n]);
   if(n===0){restorePlace();assert.equal(labTaps.length,1)}
  }
  assert.ok(fieldResult.ok,'unsolved '+i+' trial '+st+': '+fieldResult.trace.at(-1));
  assert.equal(xp(),1550+i*100+st*50);
  labReset();path.forEach(labAct);assert.equal(xp(),1550+i*100+st*50);
  for(let z=0;z<80;z++){let t=[];for(let p=0;p<12;p++){let r=labEngine(i,st,t);if(r.ok)break;t.push(Math.floor(Math.random()*r.actions.length))}}
 }
}
assert.equal(medals(),12);assert.equal(xp(),2700);
let merged=reconcile({cursorTime:3,passed:{1:true},labStars:{0:22},notes:{1:'A'},pins:[1]}, {cursorTime:4,passed:{2:true},labStars:{1:34},notes:{2:'B'},resume:{kind:'lab',i:2,t:1}});
assert.ok(merged.passed[1]&&merged.passed[2]);assert.equal(merged.resume.i,2);assert.equal(merged.notes[1],'A');assert.equal(merged.notes[2],'B');
assert.equal(defenses.length,12);
const targets=[120-112-3,48-7-21-8,Math.ceil((4090+8200)/4096),14+8+24+2,28,1,8,2,24-5-3,3,256-100-50-24-20-46-10,5];
let mockInput=node();let mockBtn=node();mockBtn.dataset={response:'0'};
$('#math').querySelector=()=>mockInput;
main.querySelectorAll=sel=>sel==='[data-response]'?[mockBtn]:[];
for(let j=0;j<12;j++){
 assert.equal(defenses[j][3],targets[j]);defend(j);mockInput.valueAsNumber=-1;$('#math').onsubmit({preventDefault(){}});assert.ok(!state.defended[j]);mockInput.valueAsNumber=targets[j];mockInput.value=String(targets[j]);$('#math').onsubmit({preventDefault(){}});mockBtn.onclick();assert.ok(state.defended[j]);assert.equal(xp(),2775+j*75);
}
validSave(capture());assert.equal(xp(),3600);
for(let i=0;i<12;i++){assert.equal(ringScore(i),8);assert.ok(ringReceipt(i).includes('Sector ring earned'))}
trophyRoom();defend(11);focusCard();focusCheck();assert.equal(screen,'labs');assert.ok(main.innerHTML.includes('Case 12'));assert.equal(state.resume.kind,'defense');
assert.equal(tally(1,'answers'),'1 answer');assert.equal(tally(2,'cards'),'2 cards');assert.ok(syncHint().includes('Link devices'));
let hist=capture();assert.ok(Object.keys(hist.sessionLog).length);assert.ok(sessionHistory().includes('Recent sessions'));
state.id=7;delete state.resume;delete state.cursorTime;importCheckpoint();
let old=reconcile({id:0,passed:{}},validSave(capture()));
assert.equal(old.resume.id,7);assert.equal(old.id,7);assert.equal(reconcile(old,{id:0,passed:{}}).id,7);
assert.equal(reconcile(old,{cursorTime:909,id:11,resume:{kind:'quiz',id:11}}).id,11);
console.log('Legacy sync ordering and session history passed.');
console.log('12 sector rings, trophy display and focus return passed.');
console.log('12 numeric and evidence defenses passed.');
console.log('24 challenges solved, replay XP, mid-lab reloads, random traces and merge passed.');
`);
