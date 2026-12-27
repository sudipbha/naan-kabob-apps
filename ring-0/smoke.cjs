const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>')[1].split('</script>')[0];
let storage={},localStorage={getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v};
const matchMedia=()=>({matches:true}),cancelAnimationFrame=()=>{},requestAnimationFrame=()=>1;
const drawing=new Proxy({},{get:()=>()=>({addColorStop(){}})});
const node=()=>({getContext:()=>drawing,clientWidth:1000,clientHeight:300,isConnected:true,close(){this.open=false},showModal(){this.open=true},querySelectorAll:()=>[],classList:{add(){}},querySelector:()=>node(),scrollIntoView(){},focus(){},remove(){},style:{},value:12});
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
go('map');plan();go('labs');for(let i=0;i<12;i++){selectSector(i);openLab(i);linuxNotes(i);state.notes[i]='lab';save()}
go('codex');findTerms('xdp');bench();sources();settings();go('play');blitzIntro();blitz(true);for(let i=0;i<5;i++)hit(task,node());assert.equal(score,5);assert.equal(state.id,0);assert.equal(xp(),1500);assert.equal(Object.keys(state.labs).length,0);assert.equal(JSON.parse(storage[key]).passed[59],true);console.log(terms.length+' terms, 60 retry and pass paths, 12 labs, blitz, map, dialog and save checks passed.');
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
trophyRoom();defend(11);focusMode();closeRide();assert.equal(screen,'labs');assert.ok(main.innerHTML.includes('Case 12'));assert.equal(state.resume.kind,'defense');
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

let refused=labEngine(0,0,[2]);assert.equal(labEvent(0,refused,2),'dropped');assert.equal(refused.model.pending,'');assert.ok(showUDP(refused.model,'dropped').includes('REFUSED'));
let shortRead=labEngine(0,1,[2,3]);assert.equal(shortRead.model.got,'HEL');assert.equal(shortRead.model.lost,2);assert.ok(showUDP(shortRead.model,'truncated').includes('lostByte'));
assert.equal(labEngine(0,1,[2,3,1,3]).ok,false);assert.ok(labEngine(0,1,[2,3,1,2,3]).ok);
let snapshot=JSON.stringify(state),stored=JSON.stringify(storage);
focusMode();puzzleStart();matchFX(true);matchFX(true);matchFX(true);bridgeFX();recallFX(true);parkFX();closeRide();
assert.equal(JSON.stringify(storage),stored);assert.equal(JSON.stringify(state),snapshot);assert.equal($('#breather').innerHTML,'');
console.log('Closed door, truncation, no recovery without resend, and transient break passed.');

for(let i=1;i<12;i++)for(let t=0;t<2;t++){
 let path=solutions[i][t];
 for(let j=0;j<=path.length;j++){
 let z=labEngine(i,t,path.slice(0,j)),pic=plotLab(i,t,z,'scan');
 assert.ok(!/NaN|undefined/.test(pic),'scene '+i+' stage '+t+' action '+j);
 }}
console.log('All foundation solution paths rendered.');
let figureCount=0;
for(let i=0;i<24;i++)for(let b=0;b<2;b++){
 let z=rig(i,b);for(let x=0;x<z.opts.length;x++)for(let y=0;y<z.alts.length;y++){
 let pic=plotRig(i,rig(i,b,x,y),x,y,b);figureCount++;assert.ok(!/NaN|undefined/.test(pic),'research '+i);
 }}
console.log(figureCount+' research figures checked.');
assert.equal(forecastFX.length,52);assert.equal(new Set(forecastFX.map(q=>q[0])).size,52);
for(let [w,[prompt,n,note]] of forecastFX.entries()){
 assert.ok(Number.isInteger(n)&&n>=0&&note.length>15&&forecastPanel(w).includes('Test prediction'));
 let field={value:String(n+1)},panel={nextElementSibling:node(),querySelector:()=>field};
 scoreForecast(w,panel);assert.ok(!panel.hidden);field.value=String(n);scoreForecast(w,panel);assert.ok(panel.hidden&&panel.nextElementSibling.innerHTML.includes('verified'));
}
console.log('All 52 prediction problems accepted right answers and rejected wrong answers.');
const strategies=['21 12','22 31','11 12','12 22','21 32','01 10','12 33','31 32','11 12','11 23','01 21','01 12','22 31','22 33','11 22','11 32','11 21','21 32','11 22','11 12','11 21','21 11','11 21','20 21'];
let countComb=0;
league();assert.ok(main.innerHTML.includes('Research League'));
for(let i=0;i<24;i++){
 openRig(i);
 for(let b=0;b<2;b++){
  const r=rig(i,b);assert.equal(rb,b);assert.ok(r.trace);assert.ok(r.goal);assert.ok(r.why);assert.ok(r.hint);
  let sol=strategies[i].split(' ')[b].split('').map(Number),hits=0;
  for(let x=0;x<r.opts.length;x++)for(let y=0;y<r.alts.length;y++){
    let v=rig(i,b,x,y);assert.ok(v.readings.every(t=>Number.isFinite(t[1])));countComb++;if(v.ok)hits++;
    assert.equal(v.ok,(x===sol[0]&&y===sol[1])||(i===5&&b===0&&x===1&&y===1),'Unexpected setting '+[i,b,x,y])
  }
  assert.ok(hits>0);rigGuide();assessRig();assert.equal(rb,b);
  rigChoice(0,sol[0]);restorePlace();assert.equal(rx,sol[0]);rigChoice(1,sol[1]);assessRig();assert.equal(stageOf(i),b+1);validSave(capture());
 }
 assessRig(2);assert.equal(stageOf(i),2);assessRig(0);assert.equal(stageOf(i),3);
 restorePlace();assert.ok(main.innerHTML.includes('Lab notebook'));assert.equal(xp(),3600+(i+1)*100);
 openRig(i,0);rigChoice(0,0);rigChoice(1,0);assessRig();validSave(capture());assert.equal(stageOf(i),3);assert.equal(xp(),3700+i*100);
}
assert.equal(seals(),72);assert.equal(xp(),6000);assert.equal(rank(),'League Champion');
for(let i=8;i<14;i++)assert.ok(state.skins.includes(i));
let completed=capture();
validSave(reconcile(completed,{}));validSave(reconcile({},completed));
let fresh={research:{0:{time:Date.now()+3000,level:0,draft0:[1,1]}},cursorTime:Date.now()+3000,resume:{kind:'rig',i:0,view:0}};
let oldComplete=validSave(reconcile(fresh,completed));assert.equal(oldComplete.research[0].level,3);assert.equal(oldComplete.research[0].draft0[1],1);
assert.equal(pairP([1,2,3,4,5]),.0625);assert.equal(statsOf([1,2,3,4,5]).mean,3);
console.log('24 advanced labs, '+countComb+' configurations, 72 diamonds, replay, resume, skin unlocks and sync passed.');
for(let real of [0,1]){
 state.study={};project();studyNext();assert.ok(!state.study.phase);
 studySet('hyp','Lower latency');studySet('setup','Block by host');studySet('real',real);studyNext();assert.equal(state.study.phase,1);
 studySet('hyp','Rewritten');assert.equal(state.study.hyp,'Lower latency');
 for(let n=0;n<2;n++){
  if(real){studyNext();assert.equal(state.study.phase,n+1);studySet(n?'externalB':'externalA',Array(8).fill(n?'101 100':'100 92').join(' '));project()}
  let z=studyResult(n,state.study);assert.equal(z.rows.length,8);
  studySet('verdict',Number(!z.pass));studyNext();assert.equal(state.study.phase,n+1);
  studySet('verdict',Number(z.pass));studyNext();assert.equal(state.study.phase,n+2);restorePlace()
 }
 studyNext();assert.equal(state.study.phase,3);for(let k of ['claim','threat','related'])studySet(k,'<draft>');studyNext();assert.equal(state.study.phase,4);assert.ok(main.innerHTML.includes('&lt;draft&gt;'));
 const report=studyReport(state.study);assert.equal(report.initial.pass,true);assert.equal(report.replication.pass,!real);validSave(capture());assert.ok(main.innerHTML.includes('Export JSON'));assert.ok(reportText().includes('Pair, A (ns)'));showReport();assert.ok(modal.innerHTML.includes('&lt;draft&gt;'));
}
let fromSecondTab=JSON.parse(storage[key]);
fromSecondTab.quests={...fromSecondTab.quests,w76:true};fromSecondTab.cursorTime=state.cursorTime+1;
fromSecondTab.resume={kind:'lab',i:2,t:1};fromSecondTab.labSteps[5]={taps:[1],time:Date.now()+20};
storage[key]=JSON.stringify(fromSecondTab);
state.quests={...state.quests,w77:true};storeState();
let recovered=JSON.parse(storage[key]);assert.ok(saved);assert.ok(recovered.quests.w76&&recovered.quests.w77);
assert.equal(recovered.resume.kind,'lab');assert.equal(recovered.labSteps[5].taps.length,1);
assert.equal(recovered.labStars[0],state.labStars[0]);
console.log('Two tabs merged weekly ticks and retained the latest lab checkpoint.');
{
 const before=JSON.stringify(state.resume),score=xp(),original=state.quests;
 state.quests={...original};for(let n=0;n<3;n++)delete state.quests['dock'+n];
 for(let seed=0;seed<12;seed++)for(let i=0;i<3;i++){
  let cargo=makeFreight(i,seed),out=freightRead(cargo);
  assert.equal(out.event,['delivered','truncated','dropped'][i]);
  if(i===2){assert.equal(out.lost,0);assert.equal(out.got,'')}
  if(i===1)assert.equal(out.got.length+out.lost,cargo.data.length);
 }
 beginShift();assert.equal(shift.i,0);freightAct('predict','delivered');assert.equal(shift.phase,'queued');
 focusMode();freightAct('read');assert.equal(shift.phase,'queued');closeRide();freightAct('read');assert.equal(shift.phase,'done');
 beginShift();assert.equal(shift.i,1);freightAct('predict','delivered');freightAct('read');assert.equal(shift.phase,'observed');
 freightAct('repair');freightAct('capacity');freightAct('send');freightAct('read');freightAct('next');
 assert.equal(shift.i,2);freightAct('predict','dropped');freightAct('repair');freightAct('port');freightAct('send');freightAct('read');
 assert.equal(shift.phase,'observed');freightAct('repair');freightAct('capacity');freightAct('send');freightAct('read');freightAct('next');
 assert.equal(shift.phase,'report');assert.equal(shiftCount(),3);assert.equal(shift.hits,1);assert.equal(xp(),score);
 assert.equal(JSON.stringify(state.resume),before);validSave(capture());assert.ok(main.innerHTML.includes('Dispatch clear'));
 state.quests=original;save();go('map');
 console.log('Packet shift passed 36 fixtures, pause, retries, two simultaneous faults, resume and unchanged campaign XP.');
}
{
 const dueSaved=state.due,passSaved=state.passed,idxSaved=state.id;
 const testDue={0:{step:0,at:8},6:{step:-1,at:20},7:{step:-1,at:22},14:{step:-1,at:27},15:{step:0,at:5},17:{step:-1,at:100}};
 assert.equal(pickReview(dueCards(30,testDue),5,testDue).join(','),'6,14,7,15,0');
 state.due=testDue;state.id=0;state.passed={};
 assert.equal(sprintPlan(30).join(','),'6,14,7');assert.ok(reviewPane().includes('Recall queue'));
 state.due={};assert.equal(sprintPlan(30).join(','),'0,1,2');assert.equal(waitLabel(60000),'1 minute');
 assert.equal(traceSteps.length,60);
 for(let k=0;k<60;k++){
  assert.equal(traceSteps[k].length,3);
  start(k);let field=node();field.valueAsNumber=-1;answer(1,field);
  let prior=JSON.stringify(capture());
  for(let j=0;j<3;j++){traceCard(k,j);assert.ok($('#traceTutor').innerHTML.includes(esc(traceSteps[k][j])))}
  assert.equal(JSON.stringify(capture()),prior);
  advance();assert.equal(verdict,false);assert.equal(id,k)
 }
 state.id=idxSaved;state.passed=passSaved;state.due=dueSaved;
 console.log('Due ordering, sprint diversity, 180 explanation steps, no extra save writes and retries passed.');
}
{
 let oldBest=state.blitz;
 blitz(true);let firstSet=[];
 for(let j=0;j<3;j++){firstSet.push(task);hit(j===0?(task+1)%3:task,node())}
 assert.equal(new Set(firstSet).size,3);assert.equal(task,firstSet[0]);
 hit(task,node());hit(task,node());assert.equal(score,4);assert.ok(!blitzLive);
 assert.ok(main.innerHTML.includes('4 of 5 correct'));assert.equal(state.blitz,oldBest);
 blitz();const startClock=Date.now();until=startClock+12000;
 document.hidden=true;waveClock(startClock+2500);assert.equal(waveRemainder,9500);assert.equal(timer,null);
 modal.showModal();document.hidden=false;waveClock(startClock+33000);assert.equal(waveRemainder,9500);
 focusMode();waveClock(startClock+36000);hit(task,node());assert.equal(total,0);
 closeRide();assert.equal(waveRemainder,9500);modal.close();waveClock(startClock+60000);
 assert.equal(until,startClock+69500);assert.equal(waveRemainder,null);
 hit(task,node());assert.equal(total,1);waveClock(startClock+69600);assert.ok(!blitzLive);
 assert.ok(main.innerHTML.includes('Final frame correct.'));assert.equal(state.blitz,Math.max(1,oldBest));
 assert.ok(waveDiagram(2).includes('Back via NIC'));assert.ok(!/NaN|undefined/.test(waveDiagram(1)));
 go('map');console.log('Three XDP paths, practice recovery, overlapping pauses, backgrounding and timed final-frame summary passed.');
}
{
 const originalMotion=state.motion,originalSetting=motionQuery.matches,priorAudio=state.audio;
 let seen,resize,disconnected=0,reads=0,builds=0,draws=0,width=200;
 const fake=node(), renderer=new Proxy({},{get:(t,k)=>()=>{if(k==='drawImage')draws++;return {addColorStop(){}}}});
 fake.getContext=()=>renderer;fake.clientHeight=200;
 Object.defineProperty(fake,'clientWidth',{get(){reads++;return width}});
 Object.defineProperty(fake,'width',{set(v){builds++}});
 window.IntersectionObserver=class{constructor(f){seen=f}observe(){}disconnect(){disconnected++}};
 window.ResizeObserver=class{constructor(f){resize=f}observe(){}disconnect(){disconnected++}};
 state.motion=true;motionQuery.matches=false;modal.close();paused=false;
 landscape(fake,0);assert.equal(draws,1);assert.equal(builds,1);
 for(let j=0;j<12;j++)redraw();assert.equal(builds,1);
 seen([{isIntersecting:false}]);let startReads=reads,priorDraws=draws;
 resize();redraw();assert.equal(startReads,reads);assert.equal(priorDraws,draws);
 width=820;seen([{isIntersecting:true}]);assert.equal(builds,2);assert.equal(draws,priorDraws+1);
 motionQuery.matches=true;reflectMotion();assert.ok(!motionOK());assert.ok(!panelFX('','test').includes('scopeFX moving'));
 leave();assert.equal(disconnected,2);priorDraws=draws;resize();seen([{isIntersecting:true}]);assert.equal(draws,priorDraws);
 delete window.IntersectionObserver;delete window.ResizeObserver;motionQuery.matches=originalSetting;state.motion=originalMotion;
 state.audio=false;settings();assert.ok(modal.innerHTML.includes('Effects volume'));
 const before=JSON.stringify(capture());adjustEffects(-2,true);assert.equal(fxVolume(),0);adjustEffects(110,true);assert.equal(fxVolume(),100);
 for(let [event,label] of cueLabels){previewCue(event);assert.ok($('#cueStatus').textContent.includes(label))}
 assert.equal(JSON.stringify(capture()),before);state.audio=priorAudio;state.effectLevel=68;modal.close();
 console.log('No background rebuild on repeated narrow renders. Offscreen pause, resize, observer disposal, motion and six device-local effects passed.');
}
console.log('Thesis studio passed with synthetic and entered pairs, plan locking, failed replications, report and note escaping.');


{
 function resetPath(seed={}){
  Object.assign(state,{id:0,passed:{},defended:{},defenseDraft:{},due:{},quests:{},labSteps:{},labStars:{},labMemo:{},research:{},study:{},resume:undefined,activity:{},sessionLog:{},inputDraft:{},notes:{},pins:[],skins:[0]},seed);
  save();pathHome();
  assert.ok(main.innerHTML.includes('Continue'));assert.ok(!main.innerHTML.includes('League'));assert.ok($('nav').innerHTML.includes('Focus'))
 }
 function solveCard(){
  let input=node();input.valueAsNumber=Number(answers[0]);
  if(q[5]==='order')answers.forEach((v,i)=>answer(i,node()));else answer(0,input);
  assert.ok(result);assert.ok($('#feedback').innerHTML.includes('Next'))
 }
 function solveRoute(){
  const {kind,index:i,part:b,w,j}=trail;
  if(kind==='card'){
   while(firstCard(w)!=null){solveCard();if(firstCard(w)!=null)advance()}
  }else if(kind==='lab'){
   for(let a of solutions[i][b])labAct(a);
   assert.ok(fieldResult.ok);
  }else if(kind==='case'){
   mockInput.valueAsNumber=targets[i];mockInput.value=String(targets[i]);$('#math').onsubmit({preventDefault(){}});mockBtn.onclick()
  }else if(kind==='check'){
   assert.ok(Number.isInteger(liveCheck.answer));judgeProof(liveCheck.answer)
  }else if(kind==='rig'){
   if(b<2){let [x,y]=strategies[i].split(' ')[b].split('').map(Number);rigChoice(0,x);rigChoice(1,y)}
   assessRig(0)
  }else{
   if(w===48){studySet('hyp','B changes the paired latency');studySet('setup','Block by host and randomize order')}
   if(w===49||w===50)studySet('verdict',Number(studyResult(w-49,state.study).pass));
   if(w===51)for(let k of ['claim','threat','related'])studySet(k,'Evidence for '+k);
   studyNext()
  }
  if(kind!=='card')assert.ok(main.innerHTML.includes('Next →'),'Next missing '+[w,j,kind]);
  assert.ok(yearDone(w,j),'No credit '+[w,j,kind]);
  validSave(capture())
 }
 for(let returning of [false,true]){
  resetPath(returning?{passed:{0:true,1:true,2:true,3:true,4:true},labStars:{0:1,1:2,2:3},defended:{0:3,1:4},quests:{w4:true,w9:true},notes:{0:'keep'}}:{});
  assert.equal(pathStats().solved,returning?6:0);assert.equal(pathStats().learned.length,0);
  pathExplore();assert.ok(!main.innerHTML.includes('Research League'));assert.ok(!main.innerHTML.includes('Mark session'));
  assert.equal(nextPath().j,returning?4:0);
  for(let w of weeks)for(let j of slots){
   if(yearDone(w,j))continue;
   followPath();assert.equal(trail.w,w);assert.equal(trail.j,j);
   assert.ok(!main.innerHTML.includes('undefined'),'Missing text '+[w,j]);
   if(returning&&w===1&&j===2){
    labAct(1);labAct(3);assert.equal(labCount(1),1);pathHome();assert.ok(main.innerHTML.includes('One more read'));
    followPath();assert.ok(main.innerHTML.includes('Read once more'));labAct(3);assert.equal(labCount(1),2);assert.ok(main.innerHTML.includes('Next →'));assert.equal(nextPath().j,4)
   }else solveRoute()
  }
  assert.equal(pathStats().solved,260);assert.equal(pathStats().learned.length,0);assert.equal(nextPath(),null);
  if(returning)assert.equal(state.notes[0],'keep');
  let beforeRecall=capture(),last=Math.max(...weeks.map(w=>proof(w).first));
  for(let w of weeks){
   let a=nextPath(state,last+delayPath+1);
   assert.ok(a.review);runPath(a.w,a.j);openProof(last+delayPath+1);
   assert.ok(challengeFor(a.w,0)[0]!==liveCheck.prompt);
   judgeProof(liveCheck.answer,last+delayPath+1)
  }
  assert.equal(nextPath(state,last+delayPath+1),null);assert.equal(pathStats().learned.length,52);
  for(let merged of [reconcile(beforeRecall,capture()),reconcile(capture(),beforeRecall)]){
   validSave(merged);assert.equal(pathStats(merged).learned.length,52);assert.equal(pathStats(merged).solved,260)
  }
  for(let w of weeks){
   runPath(w,4);let original=liveCheck.prompt;
   judgeProof(-999999);assert.equal(nextPath().w,w);assert.equal(pathStats().solved,260);
   followPath();assert.ok(liveCheck.prompt!==original);judgeProof(liveCheck.answer);
   assert.equal(nextPath(),null);assert.equal(pathStats().learned.length,52)
  }
  console.log((returning?'Returning':'Fresh')+' player completed 260 steps, 52 delayed recalls, Next and merge checks.')
 }
 resetPath({passed:{0:true,1:true,2:true,3:true,4:true},labStars:{0:1,1:1},defended:{0:1}});
 followPath();let prompt=liveCheck.prompt;judgeProof(9999);assert.equal(pathStats().weak.length,1);followPath();assert.ok(liveCheck.prompt!==prompt);
 hintProof(node());judgeProof(liveCheck.answer);assert.ok(yearDone(0,4));assert.ok(!proof(0).first);
 followPath();let oldPrompt=liveCheck.prompt;hintProof(node());pathHome();followPath();assert.ok(oldPrompt!==liveCheck.prompt);
 judgeProof(liveCheck.answer);let first=proof(0).first;
 assert.equal(nextPath(state,first+delayPath-1).w,1);
 assert.equal(nextPath(state,first+delayPath).w,0);
 runPath(0,4);judgeProof(liveCheck.answer,first+delayPath-1);assert.ok(!proof(0).learned);
 runPath(0,4);judgeProof(9999,first+delayPath);assert.equal(nextPath().w,0);assert.ok(!proof(0).first);
 console.log('Mistakes, hints, reload, early attempts and the 72-hour boundary passed.')
}


{
 assert.equal(secondLook.length,60);
 for(let n=0;n<60;n++){
  let w=Math.floor(n/5);state.passed={};state.due={};state.dueTime={};state.quests={};
  for(let k=0;k<n;k++)state.passed[k]=true;
  for(let k=0;k<w;k++){
    state.labStars[2*k]=state.labStars[2*k+1]=1;state.defended[k]=1;state.quests[proofKey(k)]={solved:true,n:2,first:1,learned:true,time:1}
  }
  followPath();assert.equal(id,n);let basePrompt=q[1],bad=node();bad.valueAsNumber=-1;
  assert.ok(!main.innerHTML.includes('undefined'));
  typeCard({value:'123'});
  answer(1,bad);assert.equal(result,false);assert.ok(!state.inputDraft[n]);assert.ok(state.due[n].alternate);
  assert.equal(firstCard(w),n);
  let again=reconcile({},validSave(capture()));
  assert.equal(drillCard(n,again)[1],secondLook[n][0]);
  pathHome();followPath();assert.equal(id,n);assert.ok(q[1]!==basePrompt);
  assert.ok(!main.innerHTML.includes('undefined'));assert.ok(main.innerHTML.includes(esc(q[1])));
  if(q[5]==='number')assert.ok(Number.isInteger(Number(answers[0])));
  else assert.ok(answers.length>=2);
  let badAgain=node();badAgain.valueAsNumber=-1;answer(1,badAgain);assert.equal(result,false);
  traceCard(n,2);assert.ok($('#traceTutor').innerHTML.includes(esc(q[4])));
  advance();assert.equal(q[1],basePrompt);let third=node();third.valueAsNumber=-1;answer(1,third);advance();
  assert.ok(q[1]!==basePrompt);
  if(q[5]==='order')answers.forEach((v,j)=>answer(j,node()));
  else {let entry=node();entry.valueAsNumber=Number(answers[0]);answer(0,entry)}
  assert.equal(result,true);assert.equal(state.passed[n],true);assert.ok(!state.due[n]?.alternate);assert.ok(!proof(w).learned)
 }
 console.log('All 60 guided cards rotated on misses, resumed, explained and granted solve-only credit.')
}


{
 let before=JSON.stringify(capture()),disk=JSON.stringify(storage);
 let expected=["b'hello'","b'ker'",'4095)','14 0x800','r0 = 2','34 bytes: action 1','calls: 3','16 20 12 10','data_end','DOWN','{0}','block 1 baseline'];
 for(let i=0;i<12;i++){
  let t=labConsole(i),s=terminalRun(t,labs[i][3]);
  if(i===11)s=terminalRun(t,'head experiment.txt');
  assert.ok(s.includes(expected[i]),'Transcript mismatch '+i+' '+s);
  assert.ok(!s.includes('unsupported')&&!s.includes('undefined')&&!s.includes('Practice build')&&!t.pending);
  for(let cmd of t.prompts){
   let fresh=labConsole(i),reply=terminalRun(fresh,cmd);
   assert.ok(!reply.includes('unsupported')&&!reply.includes('undefined')&&!reply.includes('Practice Python')&&!reply.includes('Practice build')&&!fresh.pending,'Sample failed '+i+' '+reply)
  }
  openTerminal(i);assert.ok(modal.innerHTML.includes('Terminal command'));assert.ok(modal.innerHTML.includes('Focus'));
  shellInsert(activeTerm.prompts.indexOf(t.prompts[0]));shellSubmit();shellHistory(-1);assert.equal($('#shellBox').value,t.prompts[0]);
  shellSubmit('clear');assert.equal($('#shellLog').textContent,'');modal.close();closeTerminal();assert.equal(activeTerm,null)
 }
 let paired=labConsole(11);
 for(let line of paired.sample.split(String.fromCharCode(10)))assert.equal(terminalRun(paired,line),'');
 assert.ok(terminalRun(paired,'tail experiment.txt').includes('block 12 counter'));
 let udp=labConsole(0),sample=udp.prompts[1];
 assert.ok(terminalRun(udp,sample.replace('32','3')).includes("b'hel'"));assert.ok(udp.note.includes('discarded 2'));
 assert.ok(terminalRun(udp,sample.replace('hello','HELLO').replace('0))','9000))')).includes('9000'));
 assert.ok(terminalRun(udp,sample.replace('s.getsockname()', '("127.0.0.1", 8000)')).includes('timed out'));
 let stream=labConsole(1),trace=terminalRun(stream,stream.sample.replace('kernel','KERNEL').replace('recv(3)','recv(2)').replaceAll('recv(3)','recv(6)'));
 for(let s of ["b'KE'","b'RNEL'","b''",'= 0'])assert.ok(trace.includes(s));
 assert.ok(terminalRun(stream,'python3').includes('Python'));
 for(let line of ['import socket','left, right = socket.socketpair()','left.sendall(b"DATA")'])assert.equal(terminalRun(stream,line),'');
 assert.equal(terminalRun(stream,'right.recv(2)'),"b'DA'");assert.equal(terminalRun(stream,'right.recv(7)'),"b'TA'");
 assert.ok(terminalRun(stream,'right.recv(2)').includes('block'));terminalRun(stream,'left.close()');assert.equal(terminalRun(stream,'right.recv(1)'),"b''");
 terminalRun(stream,'exit()');assert.ok(terminalRun(stream,'ip -br addr').includes('127.0.0.1/8'));
 let chunk=labConsole(0),reply='';
 for(let line of chunk.sample.split(String.fromCharCode(10)))reply+=terminalRun(chunk,line);
 assert.ok(reply.includes("b'hello'")&&!chunk.pending);
 assert.ok(terminalRun(labConsole(3),labs[3][3].replace('0800','86dd')).includes('0x86dd'));
 assert.ok(terminalRun(labConsole(5),labs[5][3].replace('34 >','34 >=')).includes('34 bytes: action 2'));
 assert.ok(terminalRun(labConsole(5),labs[5][3].replace('frame[33] = 7','frame[33] = 8')).includes('35 bytes: action 2'));
 assert.ok(terminalRun(labConsole(6),labs[6][3].replace('.repeat = 1','.repeat = 10')).includes('calls: 30'));
 assert.ok(terminalRun(labConsole(7),labs[7][3].replace('min(used, 4)','min(used, 8)')).includes('64 30 12 0'));
 assert.ok(terminalRun(labConsole(10),'./frames 1 tx').includes('AssertionError'));
 for(let i=0;i<24;i++)for(let b of [0,1]){
  let t=labConsole(i,'rig',b);
  assert.ok(terminalRun(t,'./experiment --help').includes('usage'));
  let result=terminalRun(t,'./experiment '+strategies[i].split(' ')[b].split('').join(' '));
  assert.ok(result.includes('[ok]')&&!result.includes('[miss]')&&!result.includes('undefined'),result)
 }
 assert.ok(terminalRun(labConsole(11,'study'),'./compare 2').includes('95% CI'));
 for(let cmd of ['not-a-command','<img src=x>','alert(1)','echo $HOME','sudo reboot'])assert.ok(terminalRun(labConsole(0),cmd).includes('unsupported'));
 assert.equal(JSON.stringify(capture()),before);assert.equal(JSON.stringify(storage),disk);
 console.log('Terminal passed all 12 lab transcripts, editable inputs, stream/UDP edge cases, 48 experiment runs, study, history and unchanged storage.')
}


{
 pathHome();state.labStars={};state.labSteps={3:{time:101,taps:[1]}};state.quests={};save();
 let original=JSON.stringify(state.labSteps[3]);
 visitLab(1,1);assert.equal(JSON.stringify(state.labSteps[3]),original);
 let newer={labSteps:{3:{time:102,taps:[1,3]}}};
 for(let m of [reconcile(capture(),newer),reconcile(newer,capture())])assert.equal(m.labSteps[3].taps.join(),'1,3');
 Object.assign(state,reconcile(capture(),newer));labAct(0);
 assert.ok(!state.labStars[3]);assert.equal(labTaps.join(),'1,3');assert.ok(main.innerHTML.includes('Read once more'));
 labAct(3);assert.ok(state.labStars[3]);
 let solved=JSON.stringify(state.labSteps[3]);visitLab(1,1);assert.equal(labTaps.length,0);assert.equal(JSON.stringify(state.labSteps[3]),solved);
 labAct(1);assert.equal(state.labSteps[3].taps.join(),'1');labUndo();assert.equal(state.labSteps[3].taps.length,0);
 let other=JSON.parse(storage[key]);other.labSteps[3]={time:state.labSteps[3].time+5,taps:[1,3]};storage[key]=JSON.stringify(other);
 labReset();assert.equal(labTaps.join(),'1,3');assert.equal(JSON.parse(storage[key]).labSteps[3].taps.join(),'1,3');
 labReset();assert.equal(labTaps.length,0);assert.equal(state.labSteps[3].taps.length,0);
 let advanced={study:{phase:3,time:300,locked:'plan',margin:2,batch:4,real:0}},older={study:{phase:1,time:301,locked:'plan'}};
 for(let m of [reconcile(advanced,older),reconcile(older,advanced)])assert.equal(validSave(m).study.phase,3);
 console.log('Passive reads preserved the latest lab checkpoint. Stale cloud taps, tab resets, replays and study continuity passed.')
}


{
 let data=JSON.stringify(capture()),local=JSON.stringify(storage);
 for(let [j,taps,result] of [[0,[],'timed out'],[0,[1],"b'PING'"],[1,[],"b'HEL'"],[1,[1],"b'HELLO'"]]){
  let m=labEngine(0,j,taps).model;
  openTerminal(0,'lab',j,m.dest,m.cap);let session=activeTerm;
  let response=terminalRun(session,session.prompts[0]);
  assert.ok(response.includes(result),response);assert.ok(modal.innerHTML.includes('Trace this challenge'));
  if(!j&&!taps.length)assert.ok(terminalRun(session,session.prompts[0].replace('8000','9000')).includes("b'PING'"));
  if(j&&!taps.length)assert.ok(session.note.includes('discarded 2'));
  modal.close();closeTerminal()
 }
 for(let j of [0,1]){
  openTerminal(1,'lab',j);let session=activeTerm,cmd=session.prompts[0],out=terminalRun(session,cmd);
  assert.ok(out.includes(j?"b'KE'":"b'KER'"));assert.ok(out.includes(j?"b'RNEL'":"b'NEL'"));
  assert.equal(out.includes("b''"),!!j);
  if(j){
   assert.ok(session.note.includes('EOF'));
   let short=cmd.split(String.fromCharCode(10));short.splice(-2,1);
   assert.ok(!terminalRun(session,short.join(String.fromCharCode(10))).includes("b''"));assert.ok(session.note.includes('one more read'))
  }
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),data);assert.equal(JSON.stringify(storage),local);
 console.log('Challenge-specific shell samples mirrored both UDP ports, both buffer widths and both stream splits without changing progress.')
}


{
 pathHome();state.quests={};let now=Date.now();
 for(let w=0;w<12;w++){
  for(let n=1;n<=30;n++){
   let [question,answer,hint]=transferCheck(w,n);
   assert.ok(question!==challengeFor(w,n)[0]&&question!==transferCheck(w,n+1)[0]);
   assert.ok(hint.length>20&&Number.isSafeInteger(answer)&&answer>=0)
  }
  trail=pathJob(w,4);openProof(now);judgeProof(liveCheck.answer,now);
  openProof(now+delayPath-1);assert.ok(!liveCheck.delayed);
  judgeProof(liveCheck.answer,now+delayPath+1);assert.ok(!proof(w).learned);
  openProof(now+delayPath+2);assert.ok(liveCheck.delayed);assert.equal(liveCheck.prompt,transferCheck(w,2)[0]);
  hintProof(node());assert.ok(!proof(w).first);openProof(now+delayPath+3);
  assert.ok(!liveCheck.delayed);judgeProof(liveCheck.answer,now+delayPath+4);assert.ok(!proof(w).learned);
  openProof(now+2*delayPath+5);assert.ok(liveCheck.delayed);judgeProof(liveCheck.answer,now+2*delayPath+6);assert.ok(proof(w).learned)
 }
 console.log('360 transfer examples, early open, late submit, revealed hint, relaunch and fresh delayed recall passed.')
}


{
 for(let w=12;w<24;w++)for(let n=0;n<56;n++){
  let a=3+(n*5+w)%13,b=2+(n*3+w)%7,c=a+b;
  let [q,value,why]=transferCheck(w,n);
  assert.ok(q!==transferCheck(w,n+1)[0]&&q!==challengeFor(w,n)[0]&&!q.includes('undefined')&&why.length>20);
  let stride=[2,4,8][n%3],rate=[10,25,40,100][n%4],bytes=[64,128,256,512][Math.floor(n/2)%4];
  let and=[3,5,6,9,10,12,7,11][n%8],or=[8,4,2,1][Math.floor(n/2)%4];
  let expected=[Math.floor(((a+1)*stride-1)/stride)-1,Math.max(...Array.from({length:16},(_,x)=>(x&and)|or)),8-[b,b+1,0,a,c,n%4].filter(v=>v<=b).length,c-a,c*b+a-c*b,Math.max(c,a+b+1),Math.floor((a+2*b+5-a-4)/2),Math.ceil(rate*1e9/(bytes+20)/8/(b*1e6)),Math.max(c,c+2)+1,(c-a)*8*Math.ceil((8*b+1)/8),c-b,c-a];
  assert.equal(value,expected[w-12],'Recall '+[w,n]);
 }
 for(let x=0;x<4;x++)for(let y=0;y<4;y++){
  let z=rig(1,0,x,y);assert.equal(z.readings[1][1],parseInt(z.opts[x],2)|parseInt(z.alts[y],2));
  let rate=rig(7,0,3,y);assert.equal(rate.readings[0][1],10000/(8*84))
 }
 console.log('672 advanced recall fixtures, four-bit enumeration, line-rate and mask model comparisons passed.')
}


{
 for(let w=24;w<36;w++)for(let n=0;n<56;n++){
  let a=3+(n*5+w)%13,b=2+(n*3+w)%7,c=a+b;
  let [prompt,value,why]=transferCheck(w,n);
  assert.ok(!prompt.includes('undefined')&&why.length>20&&Number.isInteger(value)&&value>=0);
  assert.ok(prompt!==transferCheck(w,n+1)[0]);
  let queue=c;for(let j=0;j<b;j++)queue=queue-a+c;
  let phases=new Set();for(let j=0;j<a*b;j+=a)phases.add(j);
  let pairs=3+n%5,zeros=1+n%3,hits=0;
  for(let mask=0;mask<2**(pairs+zeros);mask++){
   let total=0;for(let j=0;j<pairs;j++)total+=(mask>>j)&1?1:-1;
   if(Math.abs(total)===pairs)hits++
  }
  let sample=Array.from({length:a*100},(_,k)=>k<95*a-[1,-1,0,2][n%4]?1:c);
  let latency=[];
  if(w===26){
   let nums=prompt.match(/[0-9]+/g).map(Number);
   for(let [amount,limit] of [[nums[1],nums[2]],[nums[3],nums[5]],[nums[6],nums[8]]])latency.push(...Array(amount).fill(limit));
   assert.equal(latency.length,nums[0])
  }
  let expected=[a-1,queue,latency[Math.ceil(a*10*.8)-1],phases.size,((c+b)+(c-b))/2,Math.ceil((a*b+1+n%b)/b),Math.abs((4*c-12*b)/4),sample[Math.ceil(sample.length*.95)-1]-1,a,2*b+c,hits,c-(a-1)];
  assert.equal(value,expected[w-24],'Investigation '+[w,n]);
 }
 console.log('672 observation and statistics cases passed, including enumerated sign flips and reconstructed latency distributions.')
}


{
 for(let w=36;w<52;w++)for(let n=0;n<56;n++){
  let a=3+(n*5+w)%13,b=2+(n*3+w)%7,c=a+b;
  let [question,answer,reason]=transferCheck(w,n);
  assert.ok(question!==transferCheck(w,n+1)[0]&&!question.includes('undefined')&&reason.length>20);
  let outputs=Array.from({length:256},(_,x)=>x&((1<<(2+n%5))-1));
  let small=0;while(small*b<(c*(2+n%3)-small)*a)small++;
  let expected=[c+b-a-b-Math.floor(b/2),Math.floor((a*b-1)/b),c-(a+1+n%b),c+1+n%b-c,outputs.filter(x=>x===2).length,c+b-(a+b-Math.min(a,b)+1),(n%2?a+1+n%5:1+n%(a-1)),1+c-a,(Math.ceil((8*b-n%4+1+n%11)/8)*8-8*b)*a,c+a-c,a+b-1-(n*3)%c,small,c-a,c-(a-b),2**(1+n%Math.min(6,a-1)),Math.max(a,c+b,c-1)-c];
  assert.equal(answer,expected[w-36],'Project '+[w,n])
 }
 console.log('896 project recall cases checked including byte masks, overlapping failures and break-even workloads.')
}


{
 const again=node();again.dataset={response:'1'};
 main.querySelectorAll=sel=>sel==='[data-response]'?[mockBtn,again]:[];
 for(let j=0;j<12;j++){
  for(let n=1;n<=35;n++){
   let a=3+n%7,b=2+n%5,evidence=caseEvidence(j,n);
   assert.equal(evidence[3],[a,b,a+2,36+4*a,5*a,a,a,a,6*a-b-2,a,a,a][j]);
   assert.ok(evidence[1]!==caseEvidence(j,n-1)[1]&&new Set(evidence[6]).size===3)
  }
  state.passed={};state.labStars={};state.quests={};state.defended={};state.defenseDraft={};
  for(let i=0;i<=j;i++){
   for(let k=0;k<5;k++)state.passed[i*5+k]=true;
   state.labStars[2*i]=state.labStars[2*i+1]=1;
   if(i<j){state.defended[i]=1;state.quests[proofKey(i)]={first:1,learned:true,solved:true,time:1,n:2}}
  }
  save();followPath();mockInput.valueAsNumber=-1;$('#math').onsubmit({preventDefault(){}});
  assert.ok(!state.defended[j]&&main.innerHTML.includes('Next →'));
  assert.equal(validSave(reconcile({},capture())).defenseDraft[j].attempt,1);
  pathHome();followPath();assert.ok(main.innerHTML.includes(esc(caseEvidence(j,1)[1])));
  let submit=n=>{mockInput.valueAsNumber=caseEvidence(j,n)[3];mockInput.value=String(mockInput.valueAsNumber);$('#math').onsubmit({preventDefault(){}})};
  submit(1);assert.ok(!state.defended[j]);again.onclick();assert.ok(!state.defended[j]);assert.equal(state.defenseDraft[j].attempt,2);
  followPath();submit(2);mockBtn.onclick();assert.ok(state.defended[j]);assert.equal(nextPath().j,4);assert.ok(!proof(j).learned)
 }
 console.log('420 case variants, all 12 wrong calculations and claims, saved retries, solve-only credit and Next passed.')
}


{
 const before=JSON.stringify(capture()),disk=JSON.stringify(storage);
 let count=0;
 for(let i=0;i<12;i++)for(let t=0;t<2;t++){
  let path=solutions[i][t],job=pathJob(i,t+1);
  assert.equal(labResumeLine(i,t,[]),'');assert.equal(labResumeLine(i,t,path),'');
  for(let n=1;n<path.length;n++){
   let taps=path.slice(0,n),line=resumeReason(job,{labSteps:{[2*i+t]:{taps}}});
   assert.ok(line.length>10&&!line.includes('undefined')&&!line.includes('null')&&line!==job.why,'Resume '+[i,t,n]+' '+line);count++
  }
 }
 assert.ok(labResumeLine(0,1,[2,3]).includes('Only HEL'));assert.ok(labResumeLine(0,1,[2]).includes('queued'));
 assert.ok(labResumeLine(1,1,[1,3]).includes('One more read'));
 assert.ok(resumeReason(pathJob(0,3),{defenseDraft:{0:{correct:true}}}).includes('verified'));
 assert.equal(before,JSON.stringify(capture()));assert.equal(disk,JSON.stringify(storage));
 console.log(count+' partial lab checkpoints across 24 challenges produced contextual resume text without save writes.')
}


{
 let savedSnapshot=JSON.stringify(capture());
 let setups=0;
 for(let w=12;w<52;w++)for(let j=1;j<=3;j++){
  let job=pathJob(w,j);
  if(job.kind!=='rig'||job.part>1)continue;
  let i=job.index,b=job.part,fixture=rig(i,b),x=fixture.opts.length-1,y=fixture.alts.length-1;
  let draft={research:{[i]:{['draft'+b]:w<36?[x,y]:[0,0]}},quests:{['draft'+receipt(w,j)]:{values:w>=36?[x,y]:[0,0]}}};
  let msg=resumeReason(job,draft);
  assert.ok(msg.includes(fixture.one+' '+fixture.opts[x])&&msg.includes(fixture.two+' '+fixture.alts[y]));
  assert.ok(!msg.includes('undefined'));setups++;
 }
 for(let phase=0;phase<4;phase++){
  let job=pathJob(48+phase,3);
  let line=resumeReason(job,{study:{phase,hyp:'private text',claim:'private text'}});
  assert.ok(line&&!line.includes('private text')&&!line.includes('undefined'))
 }
 assert.equal(JSON.stringify(capture()),savedSnapshot);assert.equal(setups,80);
 let job=trail=pathJob(36,2),i=job.index,k='draft'+receipt(36,2);
 let first=strategies[i].split(' ')[0].split('').map(Number),second=strategies[i].split(' ')[1].split('').map(Number);
 state.research[i]={level:3,v0:first,v1:second,draft0:[0,0],time:80};
 state.quests[k]={time:100,values:[1,0]};save();
 let original=JSON.stringify(state.research[i]);
 openRig(i,0);assert.equal(rx,1);assert.equal(ry,0);assert.equal(state.quests[k].time,100);
 let other={quests:{[k]:{time:101,values:[0,1]}}};Object.assign(state,reconcile(capture(),other));
 rigChoice(0,1);assert.equal(rx,0);assert.equal(ry,1);assert.equal(state.quests[k].time,101);
 rigChoice(0,1);assert.equal(rx,1);assert.equal(ry,1);
 assert.equal(JSON.stringify(state.research[i]),original);validSave(capture());
 console.log('80 experiment resumes, four study phases, independent project settings, and stale control recovery passed.')
}


{
 let oldMotion=state.motion,oldDevice=motionQuery.matches;
 for(let movement of [true,false]){
  state.motion=true;motionQuery.matches=!movement;
  for(let [t,steps,status,label] of [[0,[],'Reader ready','6 bytes queued'],[0,[2,2],'Label complete','NEL'],[1,[1],'Reader ready','4 bytes queued'],[1,[1,3],'Check EOF next','6 → 4 B'],[1,[1,3,3],'EOF confirmed','6 → 0 B'],[1,[1,3,0],'EOF confirmed','1 → 0 B'],[1,[0],'Undo last read','1 → 1 B']]){
   let r=labEngine(1,t,steps),art=plotLab(1,t,r,'scan');
   assert.ok(art.includes(label)&&art.includes(status)&&!art.includes('undefined'));
   assert.equal(art.includes('scopeFX moving'),movement);
   assert.ok(!plotLab(1,t,r,'idle').includes('transitFX'));
   assert.equal(r.model.requests.length,steps.length)
  }
 }
 state.motion=oldMotion;motionQuery.matches=oldDevice;
 console.log('Stream board distinguishes a drained queue from EOF, with accurate request widths, recovery and reduced motion.')
}


{
 let closed=labEngine(0,0,[2]),pic=showUDP(closed.model,'idle');
 assert.ok(pic.includes('REFUSED')&&!pic.includes('gateHit')&&!pic.includes('class="bump"'));
 assert.ok(!showUDP(labEngine(0,0,[2,1]).model,'idle').includes('REFUSED'));
 let queued=labEngine(0,0,[1,2,0]);
 assert.equal(queued.model.dest,8000);assert.equal(queued.model.queuedAt,9000);
 assert.ok(showUDP(queued.model,'idle').includes('loopback to port 9000'));
 let received=labEngine(0,0,[1,2,0,3]);
 assert.ok(received.ok&&showUDP(received.model,'delivered').includes('loopback to port 9000'));
 let cut=labEngine(0,1,[2,3,1]);assert.equal(cut.model.cap,5);assert.equal(cut.model.readCap,3);
 let after=showUDP(cut.model,'idle');
 assert.ok(after.includes('Last read · 3 B')&&after.includes('2 discarded')&&after.includes('App got HEL'));
 assert.ok(!after.includes('lostByte'));
 let resend=labEngine(0,1,[2,3,1,2]);assert.ok(showUDP(resend.model,'idle').includes('Read buffer · 5 B'));
 assert.ok(!resend.model.lost);assert.equal(resend.model.pending,'HELLO');
 let s=JSON.stringify(capture());
 drawSceneLab(0,1,cut,true,false,false);assert.ok(main.innerHTML.includes('Send HELLO again'));
 drawSceneLab(0,0,queued,true,false,false);assert.ok(main.innerHTML.includes('queued at 9000'));
 assert.equal(JSON.stringify(capture()),s);
 console.log('Restored refusal, queued destination, read-time capacity, static replay and successful UDP resend passed.')
}


{
 let history=JSON.stringify(storage),prior=JSON.stringify(state),cursor=null,focusCount=0,prev=modal.contains;
 function editor(){return {tagName:'TEXTAREA',isConnected:true,selectionStart:4,selectionEnd:8,selectionDirection:'backward',scrollTop:110,scrollLeft:8,focus(){focusCount++},setSelectionRange(...v){cursor=v.join(',')},get value(){throw Error('Break read editor text')}}}
 modal.close();let box=editor();
 rememberEditor(box);focusMode();assert.ok(!pendingEditor&&pausedEditor?.el===box);box.scrollTop=0;box.scrollLeft=0;
 puzzleStart();parkFX();closeRide();assert.equal(cursor,'4,8,backward');assert.equal(box.scrollTop,110);assert.equal(box.scrollLeft,8);assert.equal(focusCount,1);
 assert.ok(!pendingEditor&&!pausedEditor);
 rememberEditor(box);focusMode();box.isConnected=false;closeRide();assert.equal(focusCount,1);
 box=editor();modal.contains=x=>x===box;modal.showModal();rememberEditor(box);focusMode();closeRide();assert.equal(focusCount,2);assert.ok(modal.open);
 rememberEditor(box);focusMode();closeRide(false);assert.equal(focusCount,2);
 modal.close();modal.contains=prev;
 rememberEditor({tagName:'INPUT',type:'password',isConnected:true});assert.ok(!pendingEditor);
 rememberEditor({tagName:'INPUT',type:'number',isConnected:true,focus(){focusCount++}});focusMode();closeRide();assert.equal(focusCount,3);
 assert.equal(JSON.stringify(storage),history);assert.equal(JSON.stringify(state),prior);
 console.log('Focus preserved selection, scroll, nested editor and number input without reading text, changing storage or reviving removed controls.')
}


 {
  assert.ok(followsExample('print(b.recv(2))','print(b.recv(6))'));assert.ok(!followsExample('a.close()','b.close()'));let before=JSON.stringify([state,storage]);
  for(let i=0;i<12;i++){
   openTerminal(i,'lab',1);
   let t=activeTerm,run=s=>{$('#shellBox').value=s;shellSubmit()};
   run('python3');assert.ok(shellGuide(t).includes('Exit Python'));
   for(let line of t.steps){assert.ok(shellGuide(t).includes('Insert '));shellWrite(line);shellSubmit()}
   assert.equal(t.step,t.steps.length);
   if(i===0)assert.ok($('#shellLog').textContent.includes("b'HEL'"));
   if(i===1)assert.ok(t.note.includes('EOF'));
   shellSubmit('exit()');assert.equal(t.python,null);assert.equal(shellGuide(t),t.shellMenu);
   run("python3 - <<'PY'");assert.ok(shellGuide(t).includes('Cancel block'));shellSubmit('help');assert.equal(t.pending.body,'');
   shellCancel();assert.equal(t.pending,null);run('ip -br addr');assert.ok($('#shellLog').textContent.includes('127.0.0.1'));
   modal.close();closeTerminal()
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Python prompt, editable guided lines, block cancellation and shell return passed in all 12 labs.')
 }


 {
  let before=JSON.stringify([state,storage]),old=trail;
  let d={...state,labStars:{},defended:{}};
  for(let w of weeks)for(let j of slots){
   let job=pathJob(w,j),card=bridgeTask(job,d);
   assert.equal(card.length,4);
   if(w<12)assert.ok(card[0]!==incidentFX[w][9]);
   if(job.kind==='rig')assert.ok(card[0]!==rig(job.index).question);
   if(job.kind==='lab')assert.ok(card[0]!==incidentFX[job.index][9])
  }
  trail=pathJob(0,0);focusMode();bridgeFX();assert.equal(bridgeCard[1],'8 bits');
  trail=pathJob(17,3);recallFX(true);assert.ok($('#breather').innerHTML.includes('eight bits'));closeRide();trail=old;
  assert.equal(bridgeCard,null);assert.equal(before,JSON.stringify([state,storage]));
  console.log('Optional recall stays separate from active questions in 260 steps and clears on return.')
 }


 {
  for(let n=0;n<91;n++)for(let w of [0,1])for(let fn of [challengeFor,transferCheck]){
   let [q,a,h,t]=fn(w,n),art=readReplay(t),nums=q.match(/[0-9]+/g).map(Number);
   assert.ok(!art.includes('NaN')&&art.includes('role="img"'));assert.equal(nums[0],t[1]+t[2]);
   if(!w&&fn===transferCheck){assert.equal(a,nums[1]);assert.ok(a!==nums[0]-nums[2]);assert.ok(art.includes('Datagram 2'))}
   else if(w&&a===0)assert.ok(art.includes('EOF'));
   else assert.equal(a,t[2])
  }
  assert.equal(readReplay(undefined),'');
  trail=pathJob(0,4);openProof();assert.ok(!main.innerHTML.includes('Datagram 1'));judgeProof(-1);assert.ok(main.innerHTML.includes('Datagram 1')&&main.innerHTML.includes('You entered -1')&&main.innerHTML.includes('Next'));
  console.log('364 byte replays checked for accurate counts, distinct datagrams, queued stream data and EOF.')
 }


 {
  let before=JSON.stringify([state,storage]);
  openTerminal(0,'lab',0,8000,4);let t=activeTerm;
  shellSubmit('python3');
  shellSubmit(t.steps.slice(0,5).join(String.fromCharCode(10)));assert.equal(t.step,5);
  shellSubmit(t.steps[5].replace('PING','PONG'));assert.equal(t.step,6);
  shellSubmit(t.steps[6]);assert.equal(t.step,5);
  assert.ok(t.note.includes('9000')&&shellGuide(t).includes('PONG'));
  shellSubmit('t.sendtoo()');assert.equal(t.step,5);
  shellSubmit(t.retrySend.replace('8000','9000'));assert.equal(t.step,6);
  shellSubmit(t.steps[6]);assert.equal(t.step,7);assert.ok($('#shellLog').textContent.includes("b'PONG'"));
  shellSubmit('exit()');assert.equal(t.retrySend,null);
  modal.close();closeTerminal();
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('An edited UDP payload survived timeout, typo, destination correction and successful receive without progress changes.')
 }


 {
  let snapshot=JSON.stringify([state,storage]);
  for(let j of [0,1])for(let tap of [0,1,2]){
   let m=labEngine(2,j,[tap]).model;
   openTerminal(2,'lab',j,m.off,m.frame);
   let t=activeTerm,cmd=t.prompts[0],rows=terminalRun(t,cmd).split(String.fromCharCode(10));
   assert.equal(rows.length,5);
   for(let k=0;k<4;k++)assert.equal(+rows[k+1].split(' ')[3],m.physical[k]);
   assert.ok(terminalRun(t,cmd.replace('start = '+m.off,'start = 8189')).includes('Practice range'));
   assert.ok(terminalRun(t,cmd.replace('start = '+m.off,'start = 4094').replace('frames = [5, '+m.frame+']','frames = [5, 3]')).includes('4096 1 0 12288'));
   assert.ok(terminalRun(t,t.prompts[2]).includes('4096 0x'));
   modal.close();closeTerminal()
  }
  assert.equal(snapshot,JSON.stringify([state,storage]));
  console.log('Six Lab 03 memory configurations match every byte in Python, including edits and bounds.')
 }


 {
  let before=JSON.stringify([state,storage]);
  for(let j of [0,1])for(let tap of [0,1])for(let order of [2,3]){
   let m=labEngine(3,j,[tap,order]).model;
   openTerminal(3,'lab',j,j?m.off:m.n,+m.little);
   let t=activeTerm,cmd=t.prompts[0],out=terminalRun(t,cmd);
   assert.equal(out,m.value==null?'short 13 need 14':'0x'+m.value.toString(16));
   if(j)assert.equal(terminalRun(t,cmd.replace('offset = 12','offset = 16').replace('<H','!H')),'0x86dd');
   else assert.equal(terminalRun(t,cmd.replace('[:13]','[:14]').replace('<H','!H')),'0x800');
   assert.equal(terminalRun(t,cmd.replace(/offset = [0-9]+/,'offset = 63')),'short '+m.n+' need 65');
   assert.ok(terminalRun(t,t.prompts[1]).includes('12 short'));
   modal.close();closeTerminal()
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Eight Lab 04 captures matched Python, including clipped frames, VLAN offsets, endian swaps and out-of-bounds slices.')
 }


 {
  let before=JSON.stringify([state,storage]);
  for(let part of [0,1])for(let taps of [[],[0],[1]]){
   let code=labEngine(4,part,taps).model.imm;
   openTerminal(4,'lab',part,code||0);
   let t=activeTerm,reply=terminalRun(t,t.prompts[0]);
   assert.ok(code?reply.includes('35 bytes: action '+code):reply.includes('R0 !read_ok')&&!reply.includes('bytes:'));
   assert.ok(terminalRun(t,'./check-r0 2').includes('Load accepted'));
   assert.ok(terminalRun(t,'llvm-objdump -d gate.o').includes('r0 = '+(code||2)));
   assert.ok(terminalRun(t,'sudo ./run').includes('34 bytes: action '+(code||2)));
   let drop=labs[4][3].replace('return XDP_PASS','return XDP_DROP');
   assert.ok(terminalRun(t,drop.split('cat > run.c')[0])==='');
   assert.ok(terminalRun(t,'cat gate.c').includes('XDP_DROP'));
   assert.ok(terminalRun(t,'sudo ./run').includes('34 bytes: action '+(code||2)));
   assert.ok(terminalRun(t,drop).includes('r0 = 1'));
   assert.ok(terminalRun(t,'sudo ./run').includes('35 bytes: action 1'));
   assert.ok(terminalRun(t,labs[4][3]).includes('r0 = 2'));
   modal.close();closeTerminal()
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Lab 05 distinguishes missing R0, valid DROP and PASS, source edits, compiled objects and isolated checks.')
 }


 {
  let before=JSON.stringify([state,storage]);
  for(let j of [0,1])for(let tap of [0,1]){
   let m=labEngine(5,j,[tap]).model;
   openTerminal(5,'lab',j,...labTermArgs(5,j,m));
   let t=activeTerm,output=terminalRun(t,t.prompts[0]);
   assert.ok(output.includes('34 B · marker 8 → PASS'));
   assert.ok(output.includes('34 B · marker 7 → '+m.out[1].actual));
   let run=terminalRun(t,'sudo ./run');
   if(m.bound===33)assert.ok(run.includes('rejected')&&!run.includes('action'));
   else assert.ok(run.includes('34 bytes: action '+(m.eq?2:1)));
   assert.ok(terminalRun(t,'./check-bounds 34 gt').includes('4/4 passed'));
   assert.equal(terminalRun(t,'sudo ./run'),run);
   assert.ok(terminalRun(t,labs[5][3]).includes('34 bytes: action 1'));
   modal.close();closeTerminal()
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Lab 06 separates a blocked load from an exact-fit policy miss and tests both markers without mutating the compiled fixture.')
 }


 {
  let before=JSON.stringify([state,storage]);
  for(let [j,seq] of [[0,[0,1,2,3]],[0,[0,2,1,3]],[0,[2]],[1,[0,1,0,1,1,2]],[1,[0,1,1,1,1,2]]]){
   let r=labEngine(6,j,seq,true);
   openTerminal(6,'lab',j,...labTermArgs(6,j,r.model,seq));
   let t=activeTerm,out=terminalRun(t,t.prompts[0]);
   assert.ok(out.includes(r.trace.at(-1)));
   assert.ok(out.includes(j?'slots = ['+r.model.slots.join(', ')+']':'shared = '+r.model.shared));
   assert.ok(terminalRun(t,'./counter shared r0 r1 w0 w1').includes('lost = 1'));
   assert.ok(terminalRun(t,'./counter shared r0 w0 r1 w1').includes('lost = 0'));
   assert.ok(terminalRun(t,'./counter slots 2').includes('usage'));
   assert.ok(terminalRun(t,'sudo ./run').includes('calls: 3'));
   modal.close();closeTerminal()
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Lab 07 terminal replays partial and invalid schedules, lost and serialized increments and equal totals with different slots.')
 }


 {
  let before=JSON.stringify([state,storage]);
  for(let j of [0,1])for(let tap of [0,1,2,3]){
   let m=labEngine(7,j,[tap]).model,r=m.r;
   openTerminal(7,'lab',j,...labTermArgs(7,j,m));
   let t=activeTerm,cmd=t.prompts[0],out=terminalRun(t,cmd),rows=out.split(String.fromCharCode(10)).slice(1);
   assert.equal(rows.length,5);
   rows.forEach((row,k)=>assert.equal(+row.split(' ')[2],r.series[k]));
   assert.ok(out.endsWith([r.read,r.queued,r.lost].join(' ')));
   assert.ok(t.note.includes(j?'34 attempted':'42 attempted'));
   assert.ok(terminalRun(t,cmd.replace('cap = '+r.cap,'cap = 0')).endsWith(j?'0 0 34':'0 0 42'));
   assert.ok(terminalRun(t,cmd.replace('cap = '+r.cap,'cap = 100000')).includes('Practice Python'));
   modal.close();closeTerminal()
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Lab 08 Python matched every queue depth in eight runs and verified event conservation with a zero-capacity edit.')
 }


 {
  let before=JSON.stringify([state,storage]);
  for(let part of [0,1])for(let tap of [0,1,2,3]){
   let m=labEngine(8,part,[tap]).model;openTerminal(8,'lab',part,...labTermArgs(8,part,m));
   let t=activeTerm,out=terminalRun(t,t.prompts[0]);
   if(!part&&tap===3)assert.ok(out.includes('count;   /* 4'));
   else m.values.forEach(([off,val],k)=>assert.ok(out.split(String.fromCharCode(10))[k+1].endsWith(' '+val)));
   assert.ok(terminalRun(t,'pahole -C stats build-b.o').includes(part?'count;   /* 8':'No such file'));
   assert.ok(terminalRun(t,'./read-field 12').includes('usage'));
   if(part)assert.equal(terminalRun(t,'./read-field count').split('42').length,3);
   modal.close();closeTerminal()
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Lab 09 matched fixed and by-name field reads across two layouts, including type-only inspection and invalid offsets.')
 }


 {
  let before=JSON.stringify([state,storage]);
  for(let j of [0,1])for(let seq of [[],[1],[1,2],[0],[0,1],[0,2],[0,1,2]]){
   let m=labEngine(9,j,seq).model;openTerminal(9,'lab',j,...labTermArgs(9,j,m));
   let t=activeTerm,host=terminalRun(t,'ip -br addr'),trace=terminalRun(t,t.prompts[0]);
   assert.equal(trace.includes('1 received'),j?m.left&&m.right:m.left);
   if(j){
    if(!m.pair)assert.ok(terminalRun(t,t.prompts[2]).includes('Cannot find'));
    terminalRun(t,pairCmd);terminalRun(t,t.prompts[2]);terminalRun(t,t.prompts[3]);
    assert.ok(terminalRun(t,t.prompts[4]).includes('1 received'))
   }else{
    terminalRun(t,t.prompts[1]);assert.ok(terminalRun(t,t.prompts[2]).includes('1 received'))
   }
   assert.equal(terminalRun(t,'ip -br addr'),host);terminalRun(t,'reset');
   assert.equal(terminalRun(t,t.prompts[0]),trace);
   modal.close();closeTerminal()
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Lab 10 loopback, absent links, one-sided carrier, delivery, reset and host isolation passed for 14 snapshots.')
 }


 {
  let before=JSON.stringify([state,storage]);
  for(let j of [0,1]){
   let seq=j?[0,1,2,3,4,7,0,1,6,4,5]:[0,1,2,3,5,4,5];
   for(let n=1;n<=seq.length;n++){
    let taps=seq.slice(0,n),r=labEngine(10,j,taps);
    openTerminal(10,'lab',j,...labTermArgs(10,j,r.model,taps));
    let t=activeTerm,out=terminalRun(t,t.prompts[0]);
    assert.ok(out.includes(r.trace.at(-1)));assert.ok(out.includes('A = free'));
    if(n===seq.length)assert.ok(out.endsWith(j?'A = free   B = rx':'A = free'));
    assert.ok(terminalRun(t,'./handoff bad').includes('usage'));
    modal.close();closeTerminal()
   }
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Lab 11 mirrored 18 partial and complete handoffs, premature reuse and the dual-frame overlap exercise.')
 }


 {
  let before=JSON.stringify([state,storage]);
  for(let mask=0;mask<16;mask++){
   let seq=[0,1,2,3].map(i=>mask>>i&1),m=labEngine(11,0,seq).model;
   openTerminal(11,'lab',0,...labTermArgs(11,0,m));
   let t=activeTerm,out=terminalRun(t,t.prompts[0]);
   assert.ok(out.endsWith('= '+m.rows.reduce((s,[x,y])=>s+y-x,0)/4+' ns'));
   assert.ok(terminalRun(t,'./pairs AB BA AB BA AB').includes('usage'));
   modal.close();closeTerminal()
  }
  for(let j of [1,2]){
   let m=labEngine(11,1,[0,j]).model;openTerminal(11,'lab',1,...labTermArgs(11,1,m));
   let t=activeTerm,out=terminalRun(t,t.prompts[0]);
   assert.ok(out.includes('[4, 5, 3, 40, 4]')&&out.endsWith(String(m.metric)));
   assert.ok(terminalRun(t,statsExample([4,8],[1,5],'median')).endsWith('-3.0'));
   assert.ok(terminalRun(t,statsExample([4,8],[1],'mean')).includes('AssertionError'));
   assert.ok(!t.files.has('experiment.txt'));modal.close();closeTerminal()
  }
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Lab 12 verified 16 orders, paired mean and median, edited negative differences, bad lengths and experiment isolation.')
 }

 {
  for(let i=0;i<12;i++)for(let j=0;j<2;j++){
   openLab(i,j,[]);
   let prefix="openTerminal("+i+",'lab',"+j+",...",args=JSON.parse(main.innerHTML.split(prefix)[1].split(')')[0]);
   let before=JSON.stringify([state,storage]);
   openTerminal(i,'lab',j,...args);
   assert.ok(modal.innerHTML.includes('Trace this challenge'));
   shellInsert(0);shellSubmit();
   let out=$('#shellLog').textContent;
   assert.ok(!out.includes('undefined')&&!out.includes('command not found')&&!out.includes('Practice Python:')&&!activeTerm.pending);
   assert.equal(before,JSON.stringify([state,storage]));modal.close();closeTerminal()
  }
  console.log('All 24 rendered terminal buttons passed their challenge data and ran the first sample without changing progress.')
 }


 {
  for(let height of [320,375,460,568,610,844,1024]){
   let b=shellBounds(height,94);assert.ok(b.center-b.limit/2>=94&&b.center+b.limit/2<=94+height);
   if(b.compact)assert.ok(b.log+b.editor+170<=b.limit)
  }
  openTerminal(0);
  let t=activeTerm,props={},handlers={},host={open:true,dataset:{},style:{setProperty:(k,v)=>props[k]=v,removeProperty:k=>delete props[k]}},v={height:460,offsetTop:100,scale:1,addEventListener:(k,f)=>handlers[k]=f,removeEventListener:k=>delete handlers[k]};
  watchShell(t,host,v);assert.equal(host.dataset.shellFit,'short');assert.equal(props['--shell-center'],'330px');
  assert.equal(Object.keys(handlers).length,2);modal.close();closeTerminal();
  assert.equal(Object.keys(handlers).length,0);assert.equal(Object.keys(props).length,0);assert.equal(host.dataset.shellFit,undefined);
  console.log('Terminal viewport fit, keyboard offset, compact control budget and listener cleanup passed.')
 }


 {
  openTerminal(0);
  let t=activeTerm,log={clientHeight:100,scrollTop:200,scrollHeight:300},host={open:true,dataset:{},style:{setProperty(){},removeProperty(){}}},v={height:450,offsetTop:0,scale:1,addEventListener(){},removeEventListener(){}};
  watchShell(t,host,v,log);
  assert.ok(t.followLog);log.scrollHeight=400;t.fitShell();assert.equal(log.scrollTop,400);
  log.scrollTop=58;log.onscroll();assert.equal(t.followLog,false);
  log.scrollHeight=600;t.fitShell();assert.equal(log.scrollTop,58);
  log.scrollTop=499;log.onscroll();assert.equal(t.followLog,true);
  log.scrollHeight=700;t.fitShell();assert.equal(log.scrollTop,700);
  modal.close();closeTerminal();assert.equal(log.onscroll,null);
  console.log('Shell output follows the latest result across resizes and respects manual scrollback.')
 }


 {
  let before=JSON.stringify([state,storage]);
  openTerminal(1);let t=activeTerm,box=$('#shellBox'),draft='print(b.recv(6))'+String.fromCharCode(10)+'print(b.recv(';
  box.value='ip -br addr';shellSubmit();box.value='pwd';shellSubmit();
  box.value=draft;box.scrollTop=29;box.selectionStart=5;box.selectionEnd=7;
  box.setSelectionRange=(a,b)=>{box.selectionStart=a;box.selectionEnd=b};
  shellHistory(-1);assert.equal(box.value,'pwd');box.value='uname -r';shellHistory(-1);shellSubmit('help');shellSubmit('clear');
  shellHistory(1);assert.equal(box.value,'uname -r');shellHistory(1);assert.equal(box.value,draft);
  assert.equal(box.selectionStart,5);assert.equal(box.selectionEnd,7);assert.equal(box.scrollTop,29);
  shellHistory(-1);shellSubmit();assert.equal(box.value,draft);assert.equal(t.history.at(-1),'uname -r');
  box.value='reset';shellSubmit();assert.equal(t.history.length,0);assert.equal(t.cursor,0);assert.equal(t.edits.size,0);
  for(let n=0;n<24;n++){box.value='pwd';shellSubmit()}
  assert.equal(t.history.length,20);box.value=draft;shellHistory(-1);shellSubmit();assert.equal(box.value,draft);
  delete box.setSelectionRange;modal.close();closeTerminal();assert.equal(t.edits.size,0);assert.equal(t.history.length,0);
  assert.equal(before,JSON.stringify([state,storage]));
  console.log('Draft, selection and scroll survive history navigation, Help, Clear and recalled runs. Reset and close discard session edits.')
 }


 {
  pathHome();state.quests={};let now=Date.now();
  trail=pathJob(0,4);openProof(now);judgeProof(liveCheck.answer,now);
  openProof(now+delayPath+10);judgeProof(liveCheck.answer,now+delayPath+10);
  let prior=capture(),count=pathStats().solved,earned=proof(0).first;
  assert.ok(proof(0).learned);
  openProof();let q=liveCheck.prompt;judgeProof(-9999);
  let miss=capture();
  assert.equal(pathStats().solved,count);assert.ok(proof(0).learned&&pathStats().weak.includes(0));
  for(let m of [reconcile(prior,miss),reconcile(miss,prior)]){
   let a=nextPath(validSave(m));assert.ok(a.review&&a.w===0&&a.j===4)
  }
  pathHome();assert.ok(main.innerHTML.includes('fresh example'));followPath();assert.ok(liveCheck.prompt!==q);
  hintProof(node());judgeProof(liveCheck.answer);assert.ok(nextPath().review);
  assert.ok(!main.innerHTML.includes('Topic learned'));
  followPath();judgeProof(liveCheck.answer);
  assert.equal(proof(0).first,earned);assert.equal(pathStats().solved,count);assert.ok(!pathStats().weak.includes(0));
  assert.ok(!nextPath()?.review);
  for(let m of [reconcile(miss,capture()),reconcile(capture(),miss)]){
   assert.ok(proof(0,4,m).learned&&!proof(0,4,m).missed&&!proof(0,4,m).repair)
  }
  console.log('A miss on a previously learned topic triggers an unhinted retry, preserves earned work and survives merging either way.')
 }


 {
  for(let w of [2,3])for(let n=0;n<91;n++)for(let fn of [challengeFor,transferCheck]){
   let [q,answer,h,trace]=fn(w,n),{a,b,reverse}=trace,art=readReplay(trace);
   assert.ok(art.includes('role="img"')&&!art.includes('NaN')&&!art.includes('undefined'));
   assert.equal(reverse,fn===transferCheck);
   if(w===2){
    assert.equal(answer,reverse?b-1:b);assert.ok(art.includes('0 … '+(b-1)));
    assert.ok(art.includes(String(4096-a)+' … 4095'))
   }else{
    assert.equal(answer,reverse?a:b*256+a);assert.ok(art.includes(String(b*256+a)));
    assert.equal(art.split('<rect ').length-1,18)
   }
  }
  for(let w of [2,3]){
   state.quests={};trail=pathJob(w,4);openProof();assert.ok(!main.innerHTML.includes('role="img"'));
   judgeProof(liveCheck.answer);assert.ok(main.innerHTML.includes('role="img"')&&main.innerHTML.includes('Next'));
   assert.ok(!main.innerHTML.includes('Answer in bytes'))
  }
  console.log('364 page and byte-order replays checked for offset zero, bit counts, both directions, units and post-submit visibility.')
 }


 {
  for(let w of [4,5])for(let n=0;n<119;n++)for(let fn of [challengeFor,transferCheck]){
   let [q,answer,why,t]=fn(w,n),art=readReplay(t),[x,y,z]=q.match(/[0-9]+/g).map(Number);
   assert.ok(q!==fn(w,n+1)[0]&&art.includes('role="img"')&&!art.includes('NaN'));
   if(w===4){
    assert.equal(answer,fn===challengeFor?x*(y+z):y+z);assert.ok(answer>y&&answer>z);
    if(fn===transferCheck)assert.ok(answer!==x)
   }else if(fn===challengeFor)assert.equal(answer,x-y);
   else{assert.equal(answer,x+y-z);assert.ok(answer>0&&answer<x)}
  }
  console.log('476 checks distinguish program invocation from delivery and test partially available packet reads with accessible replays.')
 }


 {
  for(let w of [6,7])for(let fn of [challengeFor,transferCheck]){
   let exact=0;
   for(let n=0;n<119;n++){
    let [q,a,h,t]=fn(w,n),art=readReplay(t);
    assert.ok(q!==fn(w,n+1)[0]&&art.includes('role="img"')&&!art.includes('NaN'));
    if(w===7){
     assert.equal(a,Math.max(0,t.held-t.drained+t.burst-t.cap));assert.ok(a!==t.cap);
     if(a===0)exact++
    }else assert.equal(a,t.last==null?t.a*t.b:(t.a+t.b+t.last)-(t.a+t.last))
   }
   if(w===7)assert.ok(exact>0&&exact<119)
  }
  console.log('476 counter and queue cases checked against event totals, lost writes, drain order and exact fits.')
 }


 {
  let aligned=0,padded=0;
  for(let w of [8,9])for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
   let [q,a,h,t]=fn(w,n),art=readReplay(t);
   assert.ok(q!==fn(w,n+1)[0]&&art.includes('role="img"')&&!art.includes('NaN'));
   if(w===8){
    if(t.align){assert.equal(a,Math.ceil((t.a+t.b)/t.align)*t.align);if(t.pad)padded++;else aligned++}
    else assert.equal(a,t.a+t.b)
   }else{
    assert.equal(a,t.target==='cross'?0:t.target==='A'?t.localA:t.localB);
    assert.ok(art.includes('Namespace A')&&art.includes('Namespace B'))
   }
  }
  assert.ok(aligned>0&&padded>0);
  console.log('476 record-layout and namespace replays cover packed records, padding, already aligned fields and isolated local delivery.')
 }


 {
  let positions=new Set();
  for(let w of [10,11])for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
   let [q,a,h,t]=fn(w,n),art=readReplay(t),nums=q.match(/[0-9]+/g).map(Number);
   assert.ok(art.includes('role="img"')&&!art.includes('NaN')&&q!==fn(w,n+1)[0]);
   if(w===10){
    assert.equal(a,fn===challengeFor?nums[0]-nums[1]-nums[2]:nums[0]+nums[2]);assert.ok(a!==nums[1]||fn===challengeFor)
   }else if(fn===transferCheck){
    positions.add(nums.indexOf(a));assert.equal(a,nums.sort((x,y)=>x-y)[2])
   }else assert.equal(a,nums[0]-nums[1])
  }
  assert.equal(positions.size,5);
  for(let w=0;w<12;w++)for(let fn of [challengeFor,transferCheck]){
   let art=readReplay(fn(w,5)[3]);assert.ok(art.includes('aria-label=')&&art.includes('</svg>'))
  }
  console.log('476 ownership and timing checks cover retained frames and all five median positions. All 12 foundation topics have accessible replays.')
 }


 {
  for(let w of [12,13])for(let n=0;n<96;n++)for(let fn of [challengeFor,transferCheck]){
   let [q,val,h,t]=fn(w,n),svg=readReplay(t);
   assert.ok(svg.includes('role="img"')&&!svg.includes('undefined')&&!svg.includes('NaN'));
   if(w===12)assert.equal(val,t.tail?t.count-1:t.prefix+t.width*t.count);
   else{
    let possible=new Set(Array.from({length:32},(_,i)=>(i&t.mask)|t.force));
    assert.equal(val,t.mode==='count'?possible.size:Math.max(...possible))
   }
  }
  for(let w of [12,13]){
   state.quests={};trail=pathJob(w,0);openProof();assert.ok(!main.innerHTML.includes('role="img"'));
   judgeProof(liveCheck.answer);assert.ok(main.innerHTML.includes('role="img"')&&main.innerHTML.includes('Next'))
  }
  console.log('384 verifier examples and two first predictions checked for complete records, tail exclusion and independently enumerated bit outputs.')
 }


 {
  for(let w of [14,15])for(let n=0;n<85;n++)for(let fn of [challengeFor,transferCheck]){
   let [q,v,h,t]=fn(w,n),svg=readReplay(t),[total,sub,drop]=q.match(/[0-9]+/g).map(Number);
   assert.ok(svg.includes('role="img"')&&!svg.includes('undefined'));
   if(w===15){assert.equal(v,total-sub-drop);if(fn===transferCheck)assert.ok(v!==sub)}
   else if(t.list){assert.ok(t.list.includes(0));assert.equal(v,t.list.filter(x=>x==null||x>t.cap).length)}
   else assert.equal(v,total-sub)
  }
  assert.ok(readReplay(initialTrace(14)).includes('1 read · 3 skipped'));
  assert.ok(readReplay(initialTrace(15)).includes('1 open'));
  console.log('340 pointer and reservation checks distinguish slot zero from NULL and failed attempts from outstanding records.')
 }


 {
  let peaks=new Set(),tails=new Set();
  for(let w of [16,17])for(let n=0;n<119;n++)for(let fn of [challengeFor,transferCheck]){
   let [q,a,h,t]=fn(w,n),svg=readReplay(t);
   assert.ok(q!==fn(w,n+1)[0]&&svg.includes('role="img"')&&!svg.includes('NaN'));
   if(w===16){
    let k=t.packets,count=0;
    while(k>0&&count<(t.rounds||Infinity)){k-=Math.min(k,t.budget);count++}
    assert.equal(a,t.rounds?k:count);if(!t.rounds)tails.add(t.packets%t.budget)
   }else if(t.cap){
    assert.equal(a,t.list.reduce((s,v)=>s+Math.max(v-t.cap,0),0));assert.ok(a!==t.cap)
   }else{
    let [zero,bucket,one]=q.match(/of ([0-9]+) and ([0-9]+) frames. Queue 1 holds ([0-9]+)/).slice(1).map(Number);
    assert.equal(a,Math.max(zero,bucket+one));peaks.add(t.list.indexOf(a))
   }
  }
  assert.equal(peaks.size,2);assert.ok(tails.has(0)&&tails.size>=4);
  console.log('476 NAPI and RSS replays cover exact and partial batches, stranded queue capacity and both possible peak queues.')
 }


 {
  let parity=new Set();
  for(let w of [18,19])for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
   let [q,val,h,t]=fn(w,n),art=readReplay(t);
   assert.ok(art.includes('role="img"')&&!art.includes('NaN')&&!art.includes('undefined'));
   if(t.kind==='shared'){
    let free=t.total-t.app-t.minimum;
    parity.add(free%2);assert.ok(2*val<=free&&2*(val+1)>free)
   }
   if(t.speed){
    let capacity=(t.width+20)*8*t.rate;
    assert.ok(capacity*val>=1000*t.speed&&capacity*(val-1)<1000*t.speed)
   }else if(t.count)assert.equal(val,t.count*(8+t.width+12))
  }
  assert.equal(parity.size,2);
  for(let w=12;w<20;w++)for(let [step,n] of [[0,0],[0,1],[4,0]]){
   let [q,a,h,t]=proofTask(w,step,n);assert.ok(readReplay(t).includes('aria-label='))
  }
  console.log('476 pool and line-rate replays cover minimum worker counts and even and odd splits. Prediction, retry and memory graphics verified through Week 20.')
 }


 {
  for(let w of [20,21])for(let n=0;n<119;n++)for(let fn of [challengeFor,transferCheck]){
   let [q,a,h,t]=fn(w,n),art=readReplay(t);
   assert.ok(art.includes('role="img"')&&!art.includes('NaN')&&!art.includes('undefined'));
   if(w===20)assert.equal(a,t.inclusive?Math.max(...t.ends)+1:t.ends[0]-t.start);
   else {let stride=t.size;while(stride%8)stride++;assert.equal(a,stride*(t.slots-(t.online||0)))}
  }
  assert.ok(readReplay(initialTrace(20)).includes('Safe at tick 6'));
  assert.ok(readReplay(initialTrace(21)).includes('96 bytes'));
  console.log('476 grace period and slot replays distinguish exit from active-through ticks and round individual CPU values before multiplying.')
 }


 {
  for(let w of [22,23])for(let n=0;n<119;n++)for(let fn of [challengeFor,transferCheck]){
   let [q,val,h,t]=fn(w,n),art=readReplay(t);
   assert.ok(art.includes('role="img"')&&!art.includes('undefined')&&!art.includes('NaN'));
   if(w===22)assert.equal(val,t.commit?t.release-t.commit:t.total-t.ready-1);
   else {
    let x=t.total,y=0,first=t.reverse?y:x;x-=t.moved;y+=t.moved;
    let sum=first+(t.reverse?x:y);
    assert.equal(val,t.reverse?sum:sum-t.total);assert.equal(x+y,t.total)
   }
  }
  assert.ok(readReplay(initialTrace(22)).includes('0 readable'));
  assert.ok(readReplay(initialTrace(23)).includes('40 + 40 = 80'));
  console.log('476 reservation ordering and split snapshot replays verified for blocked records, waits and both directions of counting error.')
 }


 {
  for(let w of [24,25])for(let n=0;n<119;n++){
   let [q,val,h,t]=transferCheck(w,n),art=readReplay(t);
   assert.ok(art.includes('role="img"')&&!art.includes('NaN'));
   if(w===24){
    let hits=0;for(let i=t.start-t.early;i<t.start-t.early+t.length;i++)if(i>=t.start)hits++;
    assert.equal(val,hits)
   }else{
    let depth=t.burst;for(let i=0;i<t.turns;i++)depth=depth-t.drain+t.burst;assert.equal(val,depth)
   }
  }
  assert.ok(readReplay(initialTrace(24)).includes('16 bytes'));
  assert.ok(readReplay(initialTrace(25)).includes('4 lost'));
  console.log('238 field and backlog replays verified against direct byte counts and turn-by-turn queue depth.')
 }


 {
  let buckets=new Set();
  for(let n=0;n<273;n++){
   let [q,val,h,t]=transferCheck(26,n),list=t.counts.flatMap((size,j)=>Array(size).fill(t.edges[j]));
   assert.ok(t.counts.every(size=>size>0));assert.equal(list.length,t.total);
   assert.equal(list[Math.ceil(list.length*.8)-1],val);
   buckets.add(t.edges.indexOf(val));assert.ok(readReplay(t).includes('Upper edge · '+val+' ms'));
   let [prompt,answer,why,p]=challengeFor(26,n);
   assert.equal(Math.ceil(p.total*95/100),answer);
   for(let fn of [transferCheck,challengeFor]){
    let [question,a,hint,t]=fn(27,n),visited=new Set();
    for(let k=0;k<t.period;k++)visited.add(k*t.step%t.period);
    assert.equal(a,fn===transferCheck?visited.size:t.period-visited.size);
    assert.ok(readReplay(t).includes(visited.size+' seen'))
   }
  }
  assert.equal(buckets.size,3);
  console.log('273 histogram variants account for every observation and span all three p80 buckets. Sampling checked against explicit phase enumeration.')
 }


 {
  let remainders=new Set();
  for(let w of [28,29])for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
   let [q,v,h,t]=fn(w,n),art=readReplay(t),nums=q.match(/[0-9]+/g).map(Number);
   assert.ok(art.includes('role="img"')&&!art.includes('NaN')&&!art.includes('undefined'));
   if(w===28)assert.equal(v,t.balanced?(nums[1]+nums[2])/2:nums[0]-nums[1]);
   else if(t.limit){assert.ok((v-1)*nums[1]<nums[0]&&nums[0]<=v*nums[1]);remainders.add(nums[0]%nums[1])}
   else assert.equal(v,(nums[1]-nums[2])/nums[0])
  }
  assert.ok(remainders.has(0)&&remainders.size>2);
  assert.ok(readReplay(initialTrace(28)).includes('3 ns slower'));
  assert.ok(readReplay(initialTrace(29)).includes('10 ns per item'));
  console.log('476 order and harness cases verified for signed differences, fixed cost, exact divisions and minimum batch sizes.')
 }


 {
  let winners=new Set(),bands=new Set();
  for(let w of [30,31])for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
   let [q,v,h,t]=fn(w,n),svg=readReplay(t);
   assert.ok(svg.includes('role="img"')&&!svg.includes('NaN')&&!svg.includes('undefined'));
   if(w===30){
    let mean=[t.small,t.large,t.large,t.large].reduce((s,x)=>s+x,0)/4;
    assert.equal(v,Math.abs(mean));if(t.absolute)winners.add(Math.sign(mean))
   }else if(t.compare){
    let [total,slow,high]=q.match(/[0-9]+/g).map(Number),sorted=Array(total-slow).fill(1).concat(Array(slow).fill(high));
    assert.equal(v,sorted[Math.ceil(total*.95)-1]-1);bands.add(Math.sign(slow-total*.05))
   }else assert.equal(v,t.slow-t.total/20)
  }
  assert.equal(winners.size,3);assert.equal(bands.size,3);
  assert.ok(readReplay(initialTrace(30)).includes('80 ns mean time'));
  assert.ok(readReplay(initialTrace(31)).includes('p95 = 20 ms'));
  console.log('476 workload and latency variants cover both winners, ties and all three sides of the p95 boundary.')
 }


 {
  for(let w of [32,33])for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
   let [q,val,h,t]=fn(w,n),art=readReplay(t),nums=q.match(/[0-9]+/g).map(Number);
   assert.ok(art.includes('role="img"')&&!art.includes('NaN')&&!art.includes('undefined'));
   if(w===32){
    assert.equal(val,nums[0]/nums[1]);assert.ok(art.includes((t.doubled?2:1)*nums[0]+' observations'))
   }else if(t.kind==='stderr')assert.equal(val,nums[1]/Math.sqrt(nums[0]));
   else assert.equal(val,nums[0]+nums[1]*nums[2])
  }
  assert.ok(readReplay(initialTrace(32)).includes('400 observations'));
  assert.ok(readReplay(initialTrace(33)).includes('6 ÷ 3 = 2 ns'));
  console.log('476 replication and uncertainty cases verified for independent units, repeated measurements, standard errors and upper endpoints.')
 }


 {
  for(let w of [34,35])for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
   let [q,v,h,t]=fn(w,n),svg=readReplay(t);
   assert.ok(svg.includes('role="img"')&&!svg.includes('NaN')&&!svg.includes('undefined'));
   if(w===34){
    let rows=1;for(let i=0;i<(t.zeros||t.pairs);i++)rows*=2;
    assert.equal(v,t.zeros?2*rows:rows)
   }else if(t.strict){
    assert.ok(t.upper-v<t.limit&&t.upper-(v-1)>=t.limit)
   }else assert.equal(t.upper+v,t.limit)
  }
  for(let w=0;w<36;w++){
   let tasks=[challengeFor(w,1),transferCheck(w,2)];
   if(w>=12)tasks.push(proofTask(w,0,0),proofTask(w,0,1));
   for(let [q,v,h,t] of tasks){
    let svg=readReplay(t);assert.ok(svg.includes('aria-label=')&&!svg.includes('NaN')&&!svg.includes('undefined'),'Replay missing '+w)
   }
  }
  console.log('476 sign-flip and release checks plus replay coverage for every prediction, retry and recall type through Week 36.')
 }


 {
  let fit=new Set(),cross=new Set();
  for(let w=36;w<=39;w++)for(let n=0;n<119;n++){
   let [q,v,h,t]=transferCheck(w,n),art=readReplay(t),nums=q.match(/[0-9]+/g).map(Number);
   assert.ok(art.includes('role="img"')&&!art.includes('NaN')&&!art.includes('undefined'));
   if(w===36)assert.equal(v,nums[2]-nums[0]-nums[1]-nums[3]);
   if(w===37){assert.equal(v,Math.floor(nums[1]/nums[0]));assert.ok(art.includes(v+' complete'))}
   if(w===38){assert.equal(v,Math.max(0,nums[0]-nums[1]));cross.add(v)}
   if(w===39){assert.equal(v,Math.min(nums[0],nums[3]-nums[2]));fit.add(v===nums[0])}
  }
  assert.ok(cross.has(0)&&cross.size>2);assert.equal(fit.size,2);
  console.log('476 project reads checked for unexplained loss, complete stream events, page crossings and moved fields.')
 }


 {
  for(let w=40;w<44;w++)for(let n=0;n<119;n++){
   let [q,v,h,t]=transferCheck(w,n),svg=readReplay(t),nums=q.match(/[0-9]+/g).map(Number);
   assert.ok(svg.includes('role="img"')&&!svg.includes('NaN')&&!svg.includes('undefined'));
   if(w===40)assert.equal(v,Array.from({length:256},(_,i)=>i%(2**nums[0])).filter(x=>x===2).length);
   if(w===41)assert.equal(v,nums[0]-nums[1]-nums[2]+nums[3]);
   if(w===42){assert.equal(v,(nums[0]-nums[1])/nums[2]);assert.ok(v!==nums[2])}
   if(w===43)assert.equal(v,1+nums[0]-nums[1])
  }
  for(let [w,word] of [[40,'1 free bit'],[41,'2 safe'],[42,'True total 15'],[43,'2 lost']])assert.ok(readReplay(initialTrace(w)).includes(word));
  console.log('476 audit examples checked across 8-bit inputs, overlapping failures, average counter loss and ring draining.')
 }


 {
  let shifts=new Set(),hot=new Set();
  for(let w=44;w<=47;w++)for(let n=0;n<119;n++){
   let [q,v,h,t]=transferCheck(w,n),art=readReplay(t),nums=q.match(/[0-9]+/g).map(Number);
   assert.ok(art.includes('role="img"')&&!art.includes('NaN')&&!art.includes('undefined'));
   if(w===44){
    let [old,size,align,cpu]=nums;let bytes=x=>Math.ceil(x/align)*align;
    assert.equal(v,(bytes(size)-bytes(old))*cpu);shifts.add(v/cpu)
   }
   if(w===45){assert.equal(v,Math.max(nums[1],nums[2])-nums[0]);hot.add(nums[1]>nums[2])}
   if(w===46)assert.equal(v,nums[0]+nums[1]-nums[2]);
   if(w===47){assert.equal(v*nums[0],(nums[2]-v)*nums[1]);assert.ok(v!==nums[1])}
  }
  assert.ok(shifts.has(0)&&shifts.has(8)&&shifts.has(16));assert.equal(hot.size,2);
  console.log('476 project comparisons verified from the questions for slot growth, queue transfers, free frames and balanced mixes.')
 }


 {
  let positions=new Set(),patterns=new Set();
  for(let w=48;w<52;w++)for(let n=0;n<119;n++){
   let [q,v,h,t]=transferCheck(w,n),nums=q.match(/-?[0-9]+/g).map(Number);
   if(w===48){assert.equal(v,nums[0]-nums[1]);assert.ok(v!==nums[2])}
   if(w===49)assert.equal(v,nums[0]-nums[1]);
   if(w===50){assert.equal(v,2**(nums[0]-nums[1]));patterns.add(v)}
   if(w===51){let worst=Math.max(...nums.slice(1));assert.equal(v,worst-nums[0]);positions.add(nums.indexOf(worst))}
  }
  assert.equal(positions.size,3);assert.equal(patterns.size,6);
  for(let w=0;w<52;w++){
   for(let n=0;n<14;n++)for(let fn of [challengeFor,transferCheck]){
    let [q,v,h,t]=fn(w,n),svg=readReplay(t);
    assert.ok(svg.includes('role="img"')&&svg.includes('aria-label=')&&!svg.includes('NaN')&&!svg.includes('undefined'),'Missing replay '+[w,n])
   }
   for(let j of w<12?[4]:[0,4]){
    state.quests={};trail=pathJob(w,j);openProof();
    let old=liveCheck.prompt;assert.ok(!main.innerHTML.includes('role="img"'));
    judgeProof(-999999);assert.ok(main.innerHTML.includes('role="img"')&&main.innerHTML.includes('Next'));
    openProof();assert.ok(liveCheck.prompt!==old,'same retry '+[w,j])
   }
  }
  console.log('All 52 weeks checked for accessible graphics, hidden answers, fresh retries and Next. Final projects tested with 476 generated examples.')
 }


 {
  for(let [w,j] of [[0,4],[17,0],[51,4]])for(let action of ['hint','answer','after hint','synced']){
   state.quests={};save();trail=pathJob(w,j);openProof();
   if(action==='after hint')hintProof(node());
   let k=proofKey(w,j),old=proof(w,j),later={...old,time:(old.time||Date.now())+50,n:1,first:Date.now(),solved:true,hinted:false,missed:false};
   if(action==='synced')state.quests[k]=later;
   else {let external=JSON.parse(storage[key]);external.quests[k]=later;storage[key]=JSON.stringify(external)}
   let log=JSON.stringify(state.sessionLog);
   if(action==='hint')hintProof(node());else judgeProof(-999);
   assert.equal(liveCheck,null);assert.ok(main.innerHTML.includes('Newer progress restored')&&main.innerHTML.includes('Next'));
   assert.equal(proof(w,j).time,later.time);assert.equal(proof(w,j).first,later.first);
   assert.ok(!proof(w,j).missed&&!proof(w,j).hinted);assert.equal(JSON.stringify(state.sessionLog),log);
   if(action!=='synced')assert.equal(JSON.parse(storage[key]).quests[k].first,later.first)
  }
  state.quests={};save();trail=pathJob(1,4);openProof();
  let external=JSON.parse(storage[key]);external.quests[proofKey(0,4)]={time:Date.now(),n:1,solved:true,first:Date.now()};storage[key]=JSON.stringify(external);
  judgeProof(liveCheck.answer);assert.ok(proof(1).first&&proof(0).first);
  console.log('Older tabs cannot grade a stale prediction, hint or recall over a newer save. Unrelated progress merges without cancelling the current answer.')
 }


 {
  for(let j=0;j<12;j++){
   let draft={value:'99',attempt:0,correct:false,time:900},verified={value:'1',attempt:0,correct:true,time:200},retry={value:'',attempt:1,correct:false,time:100};
   for(let [a,b,want,won] of [[draft,verified,verified,false],[verified,retry,retry,false],[verified,retry,verified,true]]){
    let x={defenseDraft:{[j]:a},defended:won?{[j]:100}:{}},y={defenseDraft:{[j]:b}};
    for(let m of [reconcile(x,y),reconcile(y,x)])assert.equal(JSON.stringify(m.defenseDraft[j]),JSON.stringify(want))
   }
   state.defended={};state.defenseDraft={};save();trail=pathJob(j,3);defend(j);
   let incoming=JSON.parse(storage[key]);incoming.defenseDraft[j]=retry;storage[key]=JSON.stringify(incoming);
   mockInput.value='8';mockInput.oninput();assert.equal(state.defenseDraft[j].attempt,1);assert.equal(state.defenseDraft[j].value,'');
   assert.ok(main.innerHTML.includes('Newer case')&&main.innerHTML.includes('Next'));
   defend(j);mockInput.valueAsNumber=caseEvidence(j,1)[3];mockInput.value=String(mockInput.valueAsNumber);mockInput.oninput();$('#math').onsubmit({preventDefault(){}});
   assert.ok(state.defenseDraft[j].correct);
   let other=JSON.parse(storage[key]);other.defenseDraft[j]={...retry,attempt:2};storage[key]=JSON.stringify(other);
   mockBtn.onclick();assert.ok(!state.defended[j]);assert.equal(state.defenseDraft[j].attempt,2)
  }
  console.log('All 12 guided cases keep verified calculations and newer retries across stale input, stale claims, clock differences and both sync directions.')
 }


 {
  for(let n=0;n<60;n++){
   trail={kind:'card',w:Math.floor(n/5),i:n};start(n);
   let other=JSON.parse(storage[key]);other.passed[n]=true;
   other.dueTime[n]=(other.dueTime[n]||0)+10;delete other.due[n];storage[key]=JSON.stringify(other);
   let field=node();field.valueAsNumber=-1;answer(1,field);
   assert.ok(state.passed[n]&&!state.due[n]&&main.innerHTML.includes('Newer card')&&main.innerHTML.includes('Next'))
  }
  trail={kind:'card',w:0,i:4};start(4);answer(0,node());assert.equal(chosen.length,1);
  let newer=JSON.parse(storage[key]);newer.resume.orderCount=2;newer.cursorTime+=50;storage[key]=JSON.stringify(newer);
  answer(1,node());assert.equal(chosen.length,1);assert.equal(state.resume.orderCount,2);
  assert.ok(main.innerHTML.includes('Newer card'));
  let n=Array.from({length:60},(_,k)=>k).find(k=>drillCard(k)[5]==='number');
  trail={kind:'card',i:n};start(n);typeCard({value:'2'});typeCard({value:'25'});assert.equal(state.inputDraft[n],'25');
  let alt=JSON.parse(storage[key]);alt.inputDraft[n]='42';alt.cursorTime+=100;storage[key]=JSON.stringify(alt);
  typeCard({value:'255'});assert.equal(state.inputDraft[n],'42');assert.ok(main.innerHTML.includes('Newer card'));
  console.log('60 stale card submissions, partial sequences and newer numeric drafts protected.')
 }


 {
  let t=labConsole(1),run=line=>terminalRun(t,line),view=()=>socketQueue(t);
  run('python3');run('a,b=socket.socketpair()');run('a.sendall(b"KERNEL")');
  assert.ok(view().includes('6 B queued')&&view().includes('<b>K</b>'));run('a.close()');run('b.recv(2)');
  assert.ok(view().includes('4 B queued')&&!view().includes('<b>K</b>'));run('b.recv(6)');
  assert.ok(view().includes('Drained'));run('b.recv(0)');assert.ok(view().includes('Drained'));run('b.recv(1)');assert.ok(view().includes('EOF observed'));
  run('exit()');assert.equal(view(),'');run('python3');run('s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)');run('s.bind(("localhost",9000))');
  assert.ok(view().includes('No datagrams'));
  run('s.sendto(b"<img>",s.getsockname())');run('s.sendto(b"",s.getsockname())');
  assert.ok(view().includes('2 queued')&&view().includes('&lt;')&&!view().includes('<img>'));
  run('s.recvfrom(2)');assert.ok(view().includes('1 queued · first 0 B'));run('s.recvfrom(2)');assert.ok(view().includes('No datagrams'));
  run('reset');assert.equal(view(),'');
  console.log('Python live queue shows UDP message boundaries, escaped bytes and the difference between drained streams and EOF.')
 }


 {
  let t=labConsole(0),run=cmd=>terminalRun(t,cmd);
  t.launchNote=t.note='Original challenge';
  run('import socket;s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);s.bind(("localhost",9000));s.sendto(b"HELLO",s.getsockname())');
  assert.ok(t.note.includes('9000')&&!t.note.includes('8000')&&t.note.includes('5 bytes'));
  run('s.sendto(b"X",("localhost",8000))');assert.ok(t.note.includes('8000')&&t.note.includes('No listener'));
  run('s.recvfrom(3)');assert.ok(t.note.includes('discarded 2'));
  run('exit()');assert.equal(t.note,'Original challenge');
  run('import socket;a,b=socket.socketpair();a.sendall(b"KERNEL")');assert.ok(t.note.includes('6 bytes'));
  run('a.close()');assert.ok(t.note.includes('Drain'));run('b.recv(8)');assert.ok(t.note.includes('one more read'));
  run('reset');assert.equal(t.note,'Original challenge');assert.equal(t.python,null);
  console.log('Custom socket scripts replace the starting scenario with actual port and stream feedback. Exit and reset recover the challenge.')
 }


 {
  for(let udp of [true,false]){
   let t=labConsole(+!udp),run=line=>terminalRun(t,line);
   run('import socket');run(udp?'b=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);b.bind(("localhost",9000))':'a,b=socket.socketpair()');
   assert.equal(run('b.gettimeout()'),'None');
   for(let cmd of ['b.settimeout(0)','b.setblocking(False)']){
    run(cmd);assert.equal(run('b.getblocking()'),'False');assert.equal(run('b.gettimeout()'),'0.0');
    assert.ok(run('b.recv(5)').includes('BlockingIOError'));assert.ok(t.note.includes('EAGAIN'));
    run('b.settimeout(.2)');assert.equal(run('b.getblocking()'),'True');assert.ok(run('b.recv(5)').includes('TimeoutError'));
    run('b.setblocking(True)');assert.ok(run('b.recv(5)').includes('[simulation]'));
   }
   run('b.setblocking(False)');run(udp?'b.sendto(b"Z",b.getsockname())':'a.sendall(b"Z");a.shutdown(socket.SHUT_WR)');
   assert.equal(run('b.recv(5)'),"b'Z'");
   if(udp)assert.ok(run('b.recv(5)').includes('BlockingIOError'));else assert.equal(run('b.recv(5)'),"b''");
   assert.ok(run('b.settimeout(-1)').includes('ValueError'));assert.equal(run('b.getblocking()'),'False')
  }
  console.log('UDP and stream reads distinguish EAGAIN, timeout, waiting, available data and EOF.')
 }


 {
  for(let udp of [false,true]){
   let t=labConsole(udp?0:1),run=line=>terminalRun(t,line);
   t.steps=['b.recv(2)'];t.step=0;run('import socket');
   run(udp?'b=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);b.bind(("localhost",9000));b.sendto(b"HELLO",b.getsockname())':'a,b=socket.socketpair();a.sendall(b"HELLO");a.close()');
   let before=socketQueue(t),peek=peekExample(t);
   assert.ok(queuePanel(t).includes('Peek')&&peek.includes('socket.MSG_PEEK'));
   let out=run(peek);socketGuide(t,peek,out);
   assert.ok(out.includes("b'HE'"));assert.equal(t.step,0);assert.equal(before,socketQueue(t));
   assert.equal(run('b.recv(2, MSG_PEEK)'),"b'HE'");assert.equal(run('b.recv(2)'),"b'HE'");
   if(udp){
    assert.ok(t.note.includes('discarded 3'));assert.equal(peekExample(t),'');
    run('b.setblocking(False)');assert.ok(run(peek).includes('BlockingIOError'));
    run('b.sendto(b"",b.getsockname())');run(peek);assert.ok(socketQueue(t).includes('1 queued'));
   }else{
    assert.equal(run(peek),"b'LL'");assert.equal(run('b.recv(3)'),"b'LLO'");
    assert.equal(peekExample(t),'');assert.equal(run(peek),"b''");assert.ok(t.note.includes('EOF'))
   }
  }
  console.log('Peek preserves stream and UDP queues, including empty messages, without advancing the guided read.')
 }


 {
  state.audio=true;state.motion=true;state.haptics=true;state.effectLevel=62;storeState();
  let other=JSON.parse(storage[key]);other.audio=false;other.motion=false;other.effectLevel=25;
  storage[key]=JSON.stringify(other);state.haptics=false;storeState();
  assert.ok(!state.audio&&!state.motion&&!state.haptics&&state.effectLevel===25);
  assert.ok(deviceFields.every(k=>!(k in capture())));
  let old=storage[key];other=JSON.parse(old);other.effectLevel=0;other.motion=true;other.audio='bad';
  storage[key]=JSON.stringify(other);receiveDeviceEvent({key,newValue:storage[key]});
  assert.ok(state.motion&&!state.audio&&state.effectLevel===0);
  receiveDeviceEvent({key,newValue:old});assert.equal(state.effectLevel,0);
  receiveDeviceSettings({effectLevel:-1,motion:'false',passed:{}});
  assert.equal(state.effectLevel,0);assert.equal(state.motion,true);
  assert.equal(storage[key],JSON.stringify(other));
  console.log('Device settings survive unrelated saves in older tabs. Live preference events neither write progress nor enter sync.')
 }


 {
  for(let t of [0,1]){
   let right=t?[1,3,3]:[2,2];
   for(let prefix of [[],right.slice(0,1)])for(let wrong of [0,1,2,3]){
    let inputs=prefix.concat(wrong),r=labEngine(1,t,inputs);
    if(!r.problem)continue;
    let fix=streamRetry(t,r);assert.equal(fix.keep,prefix.length);
    assert.ok(labResumeLine(1,t,inputs).includes(fix.message));
    let data={labSteps:{[2+t]:{taps:inputs}}};
    assert.ok(pathStats(data).weak.includes(1));data.labStars={[2+t]:1};assert.ok(!pathStats(data).weak.includes(1))
   }
   delete storage[key];lastLocal=null;state.labSteps={};state.labStars={};state.quests={};save();trail=pathJob(1,t+1);openLab(1,t,[]);
   labAct(right[0]);labAct(0);assert.ok(main.innerHTML.includes(t?'Keep KE · retry RNEL':'Keep KER · retry NEL'));
   retryStream();assert.equal(labTaps.length,1);assert.equal(state.labSteps[2+t].taps.length,1);assert.ok(!state.labStars[2+t]);
   labAct(right[1]);if(t){assert.ok(eofReady(fieldResult)&&!state.labStars[3]);labAct(3)}
   assert.ok(state.labStars[2+t]&&main.innerHTML.includes('Next'))
  }
  assert.ok(!pathStats({labSteps:{0:{taps:[2]},1:{taps:[2,3]}}}).weak.length);
  console.log('Lab 02 retries keep the correct prefix and still require EOF. Scripted UDP losses do not mark the learner weak.')
 }


 {
  let count=0;
  for(let w=12;w<52;w++)for(let j=1;j<=3;j++){
   let job=pathJob(w,j);if(job.kind!=='rig')continue;
   let {index:i,part:b}=job;
   delete storage[key];lastLocal=null;let d={level:w>=36?3:b,time:1};for(let p=0;p<Math.min(2,d.level);p++)d['v'+p]=strategies[i].split(' ')[p].split('').map(Number);state.research={[i]:d};state.quests={};save();
   trail=job;openRig(i,b);
   if(b<2){
    let r=rig(i,b),bad=r.opts.flatMap((v,x)=>r.alts.map((a,y)=>[x,y])).find(pair=>!rig(i,b,...pair).ok);
    assert.ok(bad);rigChoice(0,bad[0]);rigChoice(1,bad[1])
   }
   assert.ok(!pathStats().weak.includes(w));assessRig(2);assert.ok(pathStats().weak.includes(w));
   let savedCopy=validSave(capture());assert.equal(retryRigStep(w,savedCopy),j);
   assert.ok(resumeReason(job,savedCopy).includes(b===2?'both runs':'Retry'));
   openRig(i,b);
   if(b<2){
    assert.ok(main.innerHTML.includes('Check these constraints'));
    let [x,y]=strategies[i].split(' ')[b].split('').map(Number);rigChoice(0,x);rigChoice(1,y);
    assert.ok(resumeReason(job).includes('Test settings'))
   }
   assessRig(0);assert.ok(yearDone(w,j)&&!pathStats().weak.includes(w));
   assert.ok(!retryRigStep(w,reconcile(savedCopy,capture())));count++
  }
  assert.equal(count,104);
  console.log('All 104 advanced experiment steps flag failed tests only after submission and clear them after verification.')
 }


 {
  delete storage[key];lastLocal=null;
  state.quests={};state.due={};state.dueTime={};state.passed={};state.labStars={};state.defended={};state.inputDraft={};
  for(let i=0;i<60;i++)state.passed[i]=true;
  for(let w=0;w<12;w++){
   state.labStars[2*w]=state.labStars[2*w+1]=1;state.defended[w]=1;
   state.quests[proofKey(w)]={solved:true,n:2,first:1,learned:true,time:1}
  }
  save();let total=pathStats().solved;
  for(let n=0;n<60;n++){
   let w=Math.floor(n/5);
   assert.equal(nextPath().w,12);runPath(w,0);assert.equal(id,n);
   let initial=q[1],bad=node();bad.valueAsNumber=-1;answer(1,bad);
   assert.ok(!result&&state.passed[n]);pathHome();
   assert.ok(main.innerHTML.includes('Retry')&&main.innerHTML.includes('earlier solve'));
   let again=validSave(capture());assert.equal(pathStats(again).solved,total);
   assert.ok(pathStats(again).weak.includes(w));assert.equal(nextPath(again).j,0);
   followPath();assert.equal(id,n);assert.ok(initial!==q[1]);
   let input=node();input.valueAsNumber=Number(answers[0]);
   if(q[5]==='order')answers.forEach((v,i)=>answer(i,node()));else answer(0,input);
   assert.ok(result);assert.equal(nextPath().w,12);assert.ok(pathStats().learned.includes(w));
   assert.equal(pathStats().solved,total)
  }
  assert.equal(retryCard(0,{passed:{0:true},due:{0:{step:-1}}}),undefined);
  console.log('All 60 solved cards rotate on replay. Misses resume on a new example without losing completed steps or changing legacy routing.')
 }


 {
  delete storage[key];lastLocal=null;state.quests={};state.passed={};state.due={};state.dueTime={};state.labStars={};state.labSteps={};state.defended={};save();pathHome();
  let push=data=>{let raw=JSON.stringify(data);storage[key]=raw;receiveDeviceEvent({key,newValue:raw});assert.equal(storage[key],raw)};
  let next=JSON.parse(storage[key]);for(let i=0;i<5;i++)next.passed[i]=true;
  push(next);assert.ok(main.innerHTML.includes('Step 2 of 5'));
  let before=main.innerHTML;$('#breather').open=true;next.labStars[0]=100;push(next);assert.equal(main.innerHTML,before);
  $('#breather').open=false;refreshPath();assert.ok(main.innerHTML.includes('Step 3 of 5'));
  followPath();before=main.innerHTML;next.labStars[1]=200;push(next);assert.equal(main.innerHTML,before);
  pathHome();assert.ok(main.innerHTML.includes('Step 4 of 5'));
  console.log('Home follows newer steps without writing back or displacing the active lab or private break.')
 }


 {
  assert.equal(new Set(cardReasons).size,60);
  for(let i=0;i<60;i++){
   let w=Math.floor(i/5),d={passed:{},due:{}};
   for(let k=5*w;k<i;k++)d.passed[k]=true;
   let job=pathJob(w,0,d);assert.equal(job.index,i);assert.equal(job.why,cardReasons[i]);
   assert.ok(resumeReason(job,d).length<145&&job.why!==incidentFX[w][1]);
   d.due[i]={step:-1,alternate:true};assert.equal(pathJob(w,0,d).why,secondLook[i][0])
  }
  console.log('All 60 original cards have distinct short reasons on Continue. Alternate examples retain their own scenario.')
 }


 {
  delete storage[key];lastLocal=null;state.quests={};state.defended={};state.research={};state.study={};state.due={};state.dueTime={};state.labStars={};state.passed={};save();
  for(let w=0;w<12;w++)for(let mask=0;mask<32;mask++){
   let d={passed:{}},count=0;
   for(let j=0;j<5;j++)if(mask&(1<<j)){d.passed[5*w+j]=true;count++}
   assert.ok(cardProgress(w,d).startsWith(count?count+' of 5 cards':'Solve 5'));
   assert.equal(yearDone(w,0,d),count===5)
  }
  pathHome();assert.ok(main.innerHTML.includes('Solve 5 cards'));
  for(let i=0;i<5;i++){
   followPath();let entry=node();entry.valueAsNumber=Number(answers[0]);
   if(q[5]==='order')answers.forEach((v,j)=>answer(j,node()));else answer(0,entry);
   assert.ok($('#feedback').innerHTML.includes((i+1)+' of 5 cards solved'));
   pathHome();assert.ok(main.innerHTML.includes(i===4?'1 / 260 steps':(i+1)+' of 5 cards solved'));
   if(i<4){pathExplore();assert.ok(main.innerHTML.includes((i+1)+' of 5 cards solved'))}
  }
  assert.equal(nextPath().j,1);
  console.log('Partial card credit reflects all 384 sector save patterns. Only five solved cards count as a completed path step.')
 }


 {
  let html=fs.readFileSync(process.argv[2]||'index.html','utf8');
  assert.ok(!html.includes('rideButton')&&html.includes('header{position:sticky;top:0'));
  assert.ok(html.includes('scroll-padding-top:calc(var(--topbar)')&&html.includes('top:calc(var(--topbar) + 5px)')&&html.includes('top:calc(var(--topbar) + 18px)'));
  pathHome();assert.ok($('nav').innerHTML.includes('focusNav'));
  followPath();assert.ok($('nav').innerHTML.includes('focusNav'));
  console.log('Sticky Focus navigation reserves space above labs, experiments and keyboard targets without a button over the answers.')
 }


 {
  assert.equal(new Set(terms.map(r=>r[0])).size,terms.length);
  let before=JSON.stringify(capture());
  for(let i=0;i<12;i++){
   let html=labDictionary(i);assert.ok(html.includes('Lab terms')&&!html.includes('undefined'));
   for(let name of labWords[i])assert.ok(html.includes('<dt>'+esc(name)+'</dt>'));
   if(i<2)assert.ok(!html.includes('AF_XDP'))
  }
  for(let word of ['port','buffer','EOF','MSG_PEEK','recvfrom()']){findTerms(word);assert.ok($('#terms').innerHTML.toLowerCase().includes('<summary>'+word.toLowerCase()+'</summary>'))}
  assert.equal(JSON.stringify(capture()),before);
  console.log('Every lab guide defines its own terms. Glossary search finds socket calls and EOF without changing progress.')
 }


 {
  for(let i=0;i<12;i++){
   let t=labConsole(i),cmd=s=>terminalRun(t,s);
   assert.equal(cmd('ip a'),cmd('ip   address show'));assert.ok(cmd('ip addr show dev lo').includes('scope host lo'));
   assert.ok(!cmd('ip -br a show lo').includes('eth0'));
   assert.ok(!cmd('ip -4 -br addr').includes('::1'));assert.ok(!cmd('ip -br -6 addr').includes('127.0.0.1'));
   assert.ok(cmd('ip -6 addr').includes('::1/128'));assert.ok(cmd('ip link show dev eth0').includes('link/ether'));
   assert.ok(cmd('ip addr show dev eth7').includes('does not exist'));
   let guest={...t,ns:true,up:false};assert.ok(!terminalLine(guest,'ip addr').includes('127.0.0.1'));assert.equal(terminalLine(guest,'ip addr show up'),'');
   terminalLine(guest,'ip link set lo up');assert.ok(terminalLine(guest,'ip a').includes('127.0.0.1')&&!terminalLine(guest,'ip a').includes('eth0'));
  }
  let t=labConsole(0);terminalRun(t,t.sample);let stats=terminalRun(t,'ip -s link show dev lo');
  assert.ok(stats.includes('5153   65')&&stats.includes('RX:')&&stats.includes('TX:'));
  console.log('Brief and detailed ip output stays consistent across 12 labs, family filters, interface names, counters and isolated namespaces.')
 }


 {
  for(let count=1;count<=5;count++)for(let size of [0,8,16,32,56,1400]){
   let t=labConsole(0),cmd=s=>terminalRun(t,s);
   assert.ok(cmd('ip route get 127.0.0.1').includes('dev lo'));
   let out=cmd('ping -c '+count+' -s '+size+' localhost');
   assert.equal(out.split('icmp_seq=').length-1,count);
   assert.equal(out.includes('rtt min'),size>=16);assert.ok(t.note.includes('UDP port'));
   let stats=cmd('ip -s link show lo');assert.ok(stats.includes((5120+count*2*(size+28))+'   '+(64+count*2)));
   assert.ok(cmd('ping -c 6 localhost').includes('Practice ping'));
   assert.ok(cmd('ping example.invalid').includes('loopback only'));
   assert.equal(cmd('ip -s link show lo'),stats);cmd('reset');assert.equal(t.packets,0)
  }
  openTerminal(0,'lab',0,8000,4);let t=activeTerm;
  assert.ok(terminalRun(t,'ping -c1 127.0.0.1').includes('56(84)'));assert.ok(terminalRun(t,t.prompts[0]).includes('TimeoutError'));closeTerminal();
  console.log('Loopback echo and UDP delivery remain distinct across 30 count and size combinations. Counters reset and no external host is contacted.')
 }


 {
  openTerminal(0,'lab',0,8000,4);let t=activeTerm,script=t.prompts[0];
  assert.ok(terminalRun(t,script).includes('TimeoutError'));
  assert.ok(t.note.includes('8000')&&t.note.includes('9000')&&t.note.includes('script ended')&&!t.note.includes('still open'));
  assert.ok(terminalRun(t,script.replace('8000','9000')).includes("b'PING'"));assert.ok(!t.note.includes('8000'));
  terminalRun(t,'import socket;s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);s.bind(("localhost",1234));s.settimeout(1);s.sendto(b"x",("localhost",4567));s.recv(1)');
  assert.ok(t.note.includes('1234')&&t.note.includes('4567')&&t.note.includes('still open'));
  assert.equal(terminalRun(t,'s.sendto(b"Y",s.getsockname());s.recv(1)').split(String.fromCharCode(10)).pop(),"b'Y'");
  assert.ok(!socketPython(t,'import socket;a,b=socket.socketpair();b.recv(1)',true).includes('exited'));
  closeTerminal();console.log('Timeout advice distinguishes a finished script from a live interpreter and shows actual UDP ports.')
 }


 {
  let before=JSON.stringify(capture());openTerminal(0,'lab',0,9000,4);
  let t=activeTerm,run=s=>terminalRun(t,s);
  assert.ok(!run('ss -lun').includes('UNCONN'));
  shellSubmit('python3');shellSubmit('import socket');shellSubmit('s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)');shellSubmit('s.bind(("localhost",9000))');
  let step=t.step,py=t.python;assert.ok(shellGuide(t).includes('Second shell'));
  let box=$('#shellBox');box.value='s.recv(3)';shellSubmit('ss -lun');
  assert.equal(box.value,'s.recv(3)');assert.equal(t.step,step);assert.equal(t.python,py);
  assert.ok($('#shellLog').textContent.includes('[second shell] $ ss -lun'));assert.equal($('#shellPS').textContent,'>>>');
  assert.ok(run('ss -uln').includes('127.0.0.1:9000'));
  run('t=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);t.sendto(b"HELLO",s.getsockname())');
  assert.ok(run('t.getsockname()').includes('0.0.0.0'));assert.ok(run('s.recvfrom(5, socket.MSG_PEEK)').includes('127.0.0.1'));
  let report=run('ss -u -a -n');
  assert.ok(report.includes('960')&&report.includes('0.0.0.0:41000'));
  assert.ok(!run('ss -lun sport = :9000').includes('41000'));
  assert.equal(run('ss -Hlun sport = :8000'),'');
  assert.equal(run('s.recv(3)'),"b'HEL'");assert.ok(!run('ss -lun').includes('960'));
  run('s.close()');assert.ok(!run('ss -lun').includes(':9000'));run('exit()');assert.ok(!run('ss -lun').includes('UNCONN'));
  closeTerminal();assert.equal(JSON.stringify(capture()),before);
  console.log('Second-shell UDP inspection follows bind, ephemeral ports, queued data and close without consuming bytes, drafts or progress.')
 }


 {
  for(let part of [0,1]){
   openTerminal(1,'lab',part);let t=activeTerm,run=line=>terminalRun(t,line);
   assert.ok(t.prompts.includes('ss -xan'));run('import socket;a,b=socket.socketpair()');
   assert.ok(shellGuide(t).includes('ss -xan')&&!shellGuide(t).includes('ss -lun'));
   assert.equal(run('ss -Hxan').split('u_str').length,3);assert.ok(t.note.includes('would wait'));
   run('a.sendall(b"KERNEL")');assert.ok(run('ss -xan').includes('ESTAB 6'));
   run('a.close()');let step=t.step;assert.equal(run('ss -x -a -n').split('u_str').length,2);
   run('b.recv(2)');shellSubmit('ss -xan');assert.ok($('#shellLog').textContent.includes('ESTAB 4'));assert.equal(step,t.step);
   assert.equal(run('b.recv(6)'),"b'RNEL'");assert.ok(run('ss -xan').includes('ESTAB 0')&&t.note.includes('positive-size'));
   assert.equal(run('b.recv(1)'),"b''");run('ss -xan');assert.ok(t.note.includes('confirmed EOF'));
   run('b.close()');assert.equal(run('ss -Hxan'),'');assert.ok(!shellGuide(t).includes('ss -xan'));closeTerminal()
  }
  console.log('Unix stream inspection shows six, four and zero queued bytes without treating an empty queue as proof of EOF.')
 }


 {
  openTerminal(0,'lab',0,8000,4);
  let t=activeTerm;
  shellSubmit('import socket;s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);s.bind(("localhost",9000));s.settimeout(2);t=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);t.sendto(b"PING",("localhost",8000));s.recvfrom(4);s.close()');
  assert.equal(t.step,5);assert.ok(t.note.includes('9000'));assert.ok(!t.python.names.get('s').closed);
  shellSubmit('ss -lun');assert.equal(t.step,5);
  shellSubmit('t.sendto(b"PING",("localhost",9000))');assert.equal(t.step,6);
  shellSubmit('s.recvfrom(4,socket.MSG_PEEK)');assert.equal(t.step,6);
  shellSubmit('s.recvfrom(4)');assert.equal(t.step,7);
  closeTerminal();openTerminal(1,'lab',1);t=activeTerm;
  shellSubmit('import socket;a,b=socket.socketpair();a.sendall(b"KERNEL");a.close();b.recv(2);b.recv(6)');
  assert.equal(t.step,6);shellSubmit('b.recv(0)');assert.equal(t.step,6);shellSubmit('b.recv(6)');assert.equal(t.step,7);
  closeTerminal();console.log('Guided Python tracks successful pasted lines, localhost aliases and direct reads while ignoring peeks and zero-size stream reads.')
 }


 {
  let before=JSON.stringify(capture());
  for(let part of [0,1])for(let size of [1,2,3,4,5,6,10]){
   openTerminal(1,'lab',part);let t=activeTerm;
   shellSubmit('python3');for(let line of t.steps.slice(0,4))shellSubmit(line);
   let reader=t.python.names.get('b'),reads=0;
   while(reader.buf.length&&reads++<8){
    assert.ok(shellExample(t).includes('recv('));
    shellSubmit('b.recv('+size+')');
    if(reader.buf.length){assert.equal(t.step,5);assert.ok(shellGuide(t).includes('Insert 6/'))}
   }
   assert.equal(reader.buf,'');assert.equal(t.step,6);assert.ok(!reader.eof);
   shellSubmit('b.recv(0)');assert.equal(t.step,6);assert.ok(!reader.eof);
   if(part)assert.ok(shellGuide(t).includes('Insert 7/7'));else assert.ok(shellGuide(t).includes('Check EOF'));
   shellSubmit('b.recv(1)');assert.equal(t.step,t.steps.length);assert.ok(reader.eof);
   assert.ok(!shellGuide(t).includes('Check EOF'));closeTerminal()
  }
  assert.equal(JSON.stringify(capture()),before);
  console.log('Both stream guides follow bytes left after custom reads, including one-byte reads, and require positive-size EOF confirmation when prompted.')
 }


 {
  let before=JSON.stringify(capture());
  openTerminal(0,'lab',1,9000,3);let t=activeTerm;
  shellSubmit('python3');for(let line of t.steps.slice(0,7))shellSubmit(line);
  assert.ok(t.note.includes('discarded 2')&&shellGuide(t).includes('fit all 5 bytes'));
  let sample=resendExample(t);assert.ok(sample.includes('b"HELLO"')&&sample.includes('recvfrom(5)'));
  assert.equal(t.packets,1);assert.ok(terminalRun(t,'s.recvfrom(5)').includes('TimeoutError'));assert.equal(t.packets,1);
  shellWrite(sample);shellSubmit();assert.equal(t.packets,2);assert.ok($('#shellLog').textContent.includes("b'HELLO'"));
  assert.equal(resendExample(t),'');assert.equal(t.step,7);
  shellSubmit('t.sendto(b"book",s.getsockname());s.recvfrom(2)');assert.ok(resendExample(t).includes('recvfrom(4)'));
  shellSubmit('t.close()');assert.equal(resendExample(t),'');closeTerminal();
  let u=labConsole(0);terminalRun(u,'import socket;s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);s.bind(("localhost",7000));s.sendto(b"old",s.getsockname());s.sendto(b"new",s.getsockname());s.recv(1)');
  assert.equal(resendExample(u),'');assert.equal(terminalRun(u,'s.recv(3)'),"b'new'");
  assert.equal(JSON.stringify(capture()),before);
  console.log('UDP retry sends a fresh datagram with the right buffer. A second receive alone cannot recover discarded bytes or displace another queued message.')
 }


 {
  let t=labConsole(0),run=line=>terminalRun(t,line);
  run('import socket;r=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);r.bind(("localhost",7777));r.sendto(b"SCAN-42",r.getsockname());r.recvfrom(4)');
  run(resendExample(t));assert.ok(t.note.includes('itself on port 7777'));
  run('t=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)');assert.equal(run('t.getsockname()'),"('0.0.0.0', 0)");
  run('t.sendto(b"AB",r.getsockname());t.close();r.recv(2)');assert.ok(t.note.includes('41000')&&t.note.includes('7777'));
  run('r.sendto(b"",r.getsockname());r.recvfrom(3)');assert.ok(t.note.includes('empty UDP')&&t.note.includes('EOF'));
  run('exit()');run(t.sample);assert.ok(t.note.includes('41001')&&t.note.includes('41000'));
  console.log('UDP feedback identifies self-delivery, distinct sender and receiver ports, and empty datagrams even after the sender closes.')
 }


 {
  let t=labConsole(2),before=JSON.stringify(capture());
  for(let n=1;n<=8;n++)for(let start of [0,4092,4095,4096,8192-n])for(let frame of [0,5,6,8,65535]){
   let rows=terminalRun(t,pageExample(start,frame,n)).split(String.fromCharCode(10));
   assert.equal(rows.length,n+1);assert.equal(t.memory.length,start<4096&&start+n>4096?2:1);
   assert.equal(t.memory.flatMap(g=>g.bytes).length,n);
   for(let g of t.memory){
    assert.ok(memoryTiles(t).includes('Physical '+g.first));
    for(let b of g.bytes)assert.equal(+rows[b-start+1].split(' ')[3],g.frame*4096+b%4096)
   }
  }
  openTerminal(2,'lab',1);shellSubmit(activeTerm.prompts[0]);assert.ok($('#shellNote').innerHTML.includes('Page 1 → Frame 8'));
  shellSubmit('getconf PAGESIZE');assert.ok(!$('#shellNote').innerHTML.includes('memRead'));closeTerminal();
  for(let n of [0,9,100])assert.ok(terminalRun(t,pageExample(0,4,n)).includes('Practice range')&&!memoryTiles(t));
  assert.equal(JSON.stringify(capture()),before);
  console.log('200 page traces match byte-for-byte physical addresses for boundary splits, adjacent and shared frames, and edited read lengths.')
 }


 {
  let t=labConsole(3),base='000102030405060708090a0b',run=(hex,n,off,order)=>terminalRun(t,frameExample(hex,n,off,order));
  for(let order of ['!','>','<'])for(let n=0;n<=18;n++)for(let off of [0,12,14,16,18]){
   let frame=base+'8100000786dd',result=run(frame,n,off,order),tiles=decodeTiles(t);
   if(n<off+2){assert.ok(tiles.includes('missing')&&tiles.includes('Read stopped')&&result.startsWith('short'))}
   else{
    let hex=frame.slice(off*2,off*2+4);if(order==='<')hex=hex.slice(2)+hex.slice(0,2);
    assert.ok(tiles.includes('0x'+hex));assert.equal(+result,parseInt(hex,16))
   }
  }
  run('0800',2,0,'!');assert.ok(!t.note.includes('IPv4')&&t.note.includes('offset'));
  run(base+'0800',14,12,'!');assert.ok(t.note.includes('IPv4'));
  run(base+'8100000786dd',18,16,'!');assert.ok(t.note.includes('IPv6'));
  run(base+'0800000786dd',18,16,'!');assert.ok(!t.note.includes('IPv6'));
  run(base+'0800',14,16,'!');assert.ok(t.note.includes('source frame'));
  terminalRun(t,'clear');assert.equal(decodeTiles(t),'');
  console.log('285 capture, offset and byte order combinations show the correct wire bytes and never label an unrelated field as a protocol.')
 }


 {
  let old=modal.dataset;
  for(let mode of ['full','short']){
   openTerminal(3,'lab',0);let t=activeTerm;
   modal.dataset={shellFit:mode};modal.scrollTop=215;
   shellWrite(t.prompts[0]);assert.equal(modal.scrollTop,mode==='full'?215:0);
   modal.scrollTop=240;shellSubmit();assert.equal(modal.scrollTop,0);
   assert.ok($('#shellNote').innerHTML.includes('Read stopped'));
   modal.scrollTop=140;shellWrite(t.prompts[0].replace('[:13]','[:14]').replace('<H','!H'));shellSubmit();
   assert.equal(modal.scrollTop,0);assert.ok($('#shellNote').innerHTML.includes('0x0800'));
   closeTerminal()
  }
  modal.dataset=old;
  console.log('Successive runs reveal fresh diagrams in full and keyboard layouts while editing retains its own scroll position.')
 }


 {
  let before=JSON.stringify(capture());
  for(let code of [0,1,2]){
   openTerminal(4,'lab',0,code);let t=activeTerm;
   shellSubmit('./check-r0 '+(code||'unset'));
   let html=$('#shellNote').innerHTML;
   assert.ok(html.includes(code===0?'Rejected':code===1?'3 × DROP':'3 × PASS'));
   assert.ok(html.includes(code?'R0 '+code:'R0 unset'));
   assert.ok(shellGuide(t).includes('./check-r0 '+(code===2?1:2)));
   let original=t.action;terminalRun(t,'./check-r0 '+(original===1?2:1));
   assert.equal(t.action,original);shellSubmit('sudo ./run');
   assert.ok(programTiles(t).includes('gate.o')&&programTiles(t).includes('R0 '+original));
   shellSubmit('cat gate.c');assert.equal(programTiles(t),'');
   shellSubmit(t.sample.replace('return XDP_PASS','return XDP_DROP'));assert.ok(programTiles(t).includes('3 × DROP'));
   closeTerminal()
  }
  assert.equal(before,JSON.stringify(capture()));
  console.log('Lab 05 distinguishes missing R0, accepted DROP and accepted PASS. Helper comparisons never modify the compiled object.')
 }


 {
  let before=JSON.stringify(capture());
  for(let bound of [33,34])for(let ge of [false,true])for(let marker of [7,8]){
   let t=labConsole(5),op=ge?'>=':'>',guard=bound+' '+op+' end';
   let test=terminalRun(t,'./check-bounds '+bound+(ge?' ge':' gt'));
   assert.ok(test.includes(bound===33&&!ge?'0 frames tested':(bound===33?ge:!ge)?'4/4 passed':'3/4 passed'));
   assert.ok(boundaryTiles(t).includes('Model')&&boundaryCompare(t).includes('Compare'));
   let output=terminalRun(t,t.sample.replace('34 > end',guard).replace('frame[33] = 7','frame[33] = '+marker));
   assert.equal(t.boundary.marker,marker);assert.equal(t.boundary.bound,bound);assert.equal(t.boundary.ge,ge);
   if(bound===33&&!ge){assert.ok(output.includes('rejected')&&boundaryTiles(t).includes('UNSAFE'));continue}
   for(let n of [33,34,35]){
    let read=ge?n>bound:n>=bound,drop=read&&marker===7;
    assert.ok(output.includes(n+' bytes: action '+(drop?1:2)))
   }
   assert.equal(boundaryTiles(t).includes('Need DROP'),ge&&bound===34&&marker===7);
   terminalRun(t,'clear');assert.equal(boundaryTiles(t),'')
  }
  assert.equal(JSON.stringify(capture()),before);
  console.log('Lab 06 shows blocked reads and policy misses separately for both markers, four guards and three frame lengths.')
 }


 {
  let before=JSON.stringify(capture());
  openTerminal(6,'lab',0);let t=activeTerm;
  for(let seq of ['shared r0 r1 w0 w1','shared r0 w0 r1 w1','shared w1 r1 w1','slots 0 0 1 1 1 sum','slots 1 0 0 0 0 sum']){
   shellSubmit('./counter '+seq);
   let r=t.replay,log=$('#shellLog').textContent;assert.ok(!$('#shellReplay').hidden);
   for(let k=r.count;k>=0;k--){
    replayMoment(k);let m=labEngine(6,r.part,r.taps.slice(0,k)).model;
    assert.equal(counterMoment(r,k).cells[2][1],r.part?m.slots[0]+m.slots[1]:m.shared);
    assert.equal($('#traceEarlier').disabled,k===0);assert.equal($('#traceLater').disabled,k===r.count)
   }
   replayMoment(999);assert.equal(r.at,r.count);assert.equal(log,$('#shellLog').textContent);
   if(seq==='shared r0 r1 w0 w1')assert.ok($('#traceValues').innerHTML.includes('increment was lost'))
  }
  shellSubmit('pwd');assert.ok($('#shellReplay').hidden);closeTerminal();
  assert.equal(before,JSON.stringify(capture()));
  console.log('Lab 07 replay follows every CPU register and counter update in either direction without changing log or progress.')
 }


 {
  let before=JSON.stringify(capture());openTerminal(7,'lab',0);let t=activeTerm;
  for(let cap of [0,1,4,16,64,99999])for(let budget of [0,2,4,8,99999]){
   let inputs=[8,8,2,4,20],total=0;
   shellSubmit(burstScript(cap,budget,inputs));
   for(let j=0;j<=5;j++){
    let f=t.replay.frames[j];replayMoment(j);
    total+=inputs[j-1]||0;assert.equal(f.read+f.used+f.lost,total);assert.ok(f.used<=cap&&f.take<=budget);
    assert.ok($('#traceValues').innerHTML.includes('burstBar')&&!$('#traceValues').innerHTML.includes('NaN'));
    assert.equal(f.accepted+f.drop,f.n)
   }
  }
  for(let budget of [4,8]){
   shellSubmit(t.sample.replace('min(used, 4)','min(used, '+budget+')'));
   assert.ok(t.replay.compare);assert.equal(t.replay.count,2);
   for(let j=0;j<3;j++){replayMoment(j);assert.equal($('#tracePosition').textContent,'Run '+(j+1)+' / 3');assert.ok($('#traceValues').innerHTML.includes('Capacity '+[4,16,64][j]+' '))}
  }
  assert.ok(terminalRun(t,t.sample.replace('(4, 16, 64)','(4)')).includes('TypeError'));
  shellSubmit(t.sample.replace('(4, 16, 64)','(4,)'));assert.equal(t.replay.count,0);assert.ok($('#traceRange').disabled);
  closeTerminal();assert.equal(before,JSON.stringify(capture()));
  console.log('Lab 08 replays all 180 queue checkpoints and both capacity comparisons, including zero capacity, zero reads and event conservation.')
 }


 {
  let before=JSON.stringify(capture());
  for(let part of [0,1]){
   openTerminal(8,'lab',part);let t=activeTerm;
   for(let build of ['a','b']){
    shellSubmit('pahole -C stats build-'+build+'.o');
    if(!part&&build==='b'){assert.equal(layoutTiles(t),'');continue}
    assert.ok(layoutTiles(t).includes('Build '+build.toUpperCase())&&!layoutTiles(t).includes(' = '))
   }
   for(let arg of ['0','4','8','count']){
    shellSubmit('./read-field  '+arg);let html=layoutTiles(t);
    assert.ok(html.includes('0–3')&&html.includes('4–7')&&html.includes('8–11'));
    assert.equal(html.split('count = 42').length-1,arg==='count'?1+part:arg==='4'||part&&arg==='8'?1:0);
    if(part&&arg==='4')assert.ok(html.includes('flags = 1')&&shellGuide(t).includes('./read-field count'));
    if(arg==='count')assert.ok(shellGuide(t).includes('./read-field 4'));
    assert.ok($('#shellNote').innerHTML.includes(html))
   }
   shellSubmit('uname -r');assert.equal(layoutTiles(t),'');closeTerminal()
  }
  assert.equal(JSON.stringify(capture()),before);
  console.log('Lab 09 highlights the bytes selected in each build and separates field metadata from values returned by a read.')
 }


 {
  let before=JSON.stringify(capture());
  openTerminal(9,'lab',0);let t=activeTerm,run=s=>terminalRun(t,s);
  let host=run('ip -br addr');shellSubmit('ip netns exec guest ip -br addr');
  assert.ok($('#shellNote').innerHTML.includes('Guest lo<strong>Down'));
  run('ip netns exec guest ip link set dev lo up');
  assert.ok(networkTiles(t).includes('Guest lo<strong>Up'));assert.equal(run('ip -br addr'),host);
  assert.equal(run('ip -n guest -br a show dev lo'),run('ip netns exec guest ip -br address show lo'));
  assert.ok(run('ip -n guest -br link dev eth0').includes('does not exist'));closeTerminal();
  openTerminal(9,'lab',1);t=activeTerm;run('ip netns list');assert.ok(networkTiles(t).includes('Absent'));
  run(pairCmd);
  for(let a of ['up','down'])for(let b of ['down','up']){
   run('ip -n A link set va '+a);run('ip netns exec B ip link set dev vb '+b);
   let both=a==='up'&&b==='up';
   assert.equal(networkTiles(t).includes('Carrier<strong>Yes'),both);
   assert.equal(run('ip -n A -br link show dev va').includes('LOWER_UP'),both);
   assert.ok(run('ip -n A -br addr show dev vb').includes('does not exist'));
   assert.equal(run('ip netns exec B ping -c 1 10.0.0.1').includes('1 received'),both)
  }
  assert.equal(run('ip -br addr'),host);assert.equal(networkTiles(t),'');closeTerminal();assert.equal(before,JSON.stringify(capture()));
  console.log('Namespace views separate host and guest loopback and show both veth ends, carrier and ping results across all link states.')
 }


 {
 let before=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(10,'lab',part);let t=activeTerm;
  shellSubmit('./handoff fill rx app tx free');replayMoment(5);
  assert.ok($('#traceValues').innerHTML.includes('Invalid handoff'));
  assert.equal(handoffMoment(t.replay,5).cells[part?0:1][1],'TX');
  shellSubmit(part?'./handoff fill rx app tx B fill rx A done free':'./handoff fill rx app tx done free');
  for(let j=0;j<=t.replay.count;j++){
   replayMoment(j);let stage=handoffMoment(t.replay,j).cells;
   assert.equal(stage[part?0:1][1],['Free','FILL','RX','App','TX','TX','TX','TX','TX','Completion','Free'][part||j<5?j:j+4]);
   if(part)assert.equal(stage[1][1],j<6?'Free':j===6?'FILL':'RX')
  }
  shellSubmit('./frames 3 fill tx free');assert.equal(t.replay.count,2);
  assert.ok($('#traceValues').innerHTML.includes('Frame 3 is at FILL'));
  shellSubmit(t.prompts[1]);assert.equal(t.replay.count,6);replayMoment(5);
  assert.ok($('#traceValues').innerHTML.includes('Frame 0 moved to Completion'));
  shellSubmit('reset');assert.ok($('#shellReplay').hidden);closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('Frame replay covers both handoff paths, rejected reuse, numbered frames and the Python ownership model.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(11,'lab',0);let t=activeTerm;
 for(let n=1;n<=4;n++)for(let mask=0;mask<2**n;mask++){
  let order=Array.from({length:n},(_,i)=>mask>>i&1?'BA':'AB');
  shellSubmit('./pairs '+order.join(' '));
  for(let j=1;j<=n;j++){
   let m=pairMoment(t.replay,j),ab=order.slice(0,j).filter(x=>x==='AB').length;
   assert.equal(+m.cells[1][1],Number(((12*ab-2*j)/j).toFixed(2)));
   assert.equal(m.caption.includes('cancel'),2*ab===j)
  }
 }
 closeTerminal();openTerminal(11,'lab',1);t=activeTerm;
 shellSubmit(t.prompts[0]);
 for(let [i,expected] of [[0,'— — —'],[3,'3 4 4'],[4,'40 13 4.5'],[5,'4 11.2 4']]){
  replayMoment(i);assert.equal(pairMoment(t.replay,i).cells.map(c=>c[1]).join(' '),expected)
 }
 shellSubmit(statsExample([9,8],[0,4],'median'));assert.equal(pairMoment(t.replay,2).cells[2][1],'-6.5');
 shellSubmit(statsExample([1],[0,1],'mean'));assert.ok($('#shellReplay').hidden);
 closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Timing replay checks all 30 order patterns, moving averages and medians, outliers, negative gaps and unequal lists.')
 }


 {
 let before=JSON.stringify(capture()),runs=0;
 for(let i=0;i<24;i++)for(let part of [0,1]){
  openTerminal(i,'rig',part);let t=activeTerm,base=rig(i,part);
  shellSubmit('./experiment');assert.ok(shellGuide(t).includes('Try '));
  for(let a=0;a<base.opts.length;a++)for(let b=0;b<base.alts.length;b++){
   let prev=t.lastTrial;
   shellSubmit('./experiment '+a+' '+b);let run=t.replay,m=experimentMoment(run,run.count),r=rig(i,part,a,b);
   assert.equal(m.cells.length,3);assert.equal(m.caption.includes('All model checks pass'),r.ok);
   assert.equal(m.caption.includes('Both controls changed'),prev.a!==a&&prev.b!==b);
   if(run.count){replayMoment(0);assert.equal(run.trials[0],prev);assert.equal(t.lastTrial,run.trials[1]);replayMoment(run.count)}
   runs++
  }
  shellSubmit('./experiment --help');assert.ok($('#shellReplay').hidden);
  shellSubmit('reset');assert.ok(!t.lastTrial);closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log(runs+' advanced trials match their models, compare recent settings and leave progress unchanged.')
 }


 {
 let original=state.study,before=JSON.stringify(capture());
 for(let batch of [4,8,16])for(let margin of [2,5,10])for(let phase of [0,1,2,3,4]){
  state.study={batch,margin,phase};openTerminal(11,'study');let t=activeTerm;
  assert.ok(terminalRun(t,'./compare --help').includes('Eight matched'));
  for(let work of [0,1]){
   let out=terminalRun(t,'./compare '+(work+1));
   if(phase<=work){assert.ok(!out.includes('95% CI'));assert.ok(!t.replay);continue}
   let z=studyResult(work,state.study);
   assert.ok(out.includes(z.stats.hi.toFixed(3)+']'));assert.ok(out.includes('−'+margin+' ns'));
   for(let n=0;n<=8;n++)assert.ok(!pairMoment(t.replay,n).caption.includes('00000000'))
  }
  shellSubmit('reset');assert.equal(terminalRun(t,'./compare').includes('95% CI'),phase>0);
  closeTerminal()
 }
 state.study={phase:2,real:1,externalA:'private-marker',margin:5};
 openTerminal(11,'study');assert.ok(!JSON.stringify(activeTerm).includes('private-marker'));
 assert.ok(terminalRun(activeTerm,'./compare').includes('Simulation 2'));closeTerminal();
 state.study=original;assert.equal(before,JSON.stringify(capture()));
 console.log('Study terminals honor plan stages, batch and margin in 45 scenarios with synthetic-only practice and no save mutation.')
 }


 {
 let original=state.study;
 for(let n of [0,1]){
  let key=n?'externalB':'externalA',data=Array(8).fill('100 90').join(' ');
  let d=state.study={phase:n+1,real:1,batch:4,margin:5,[key]:data,verdict:1};
  project();assert.ok(main.innerHTML.includes('studyEvidence'));
  studySet(key,data);assert.equal(d.verdict,1);
  studySet(key,'100 90');assert.equal(d.verdict,undefined);
  assert.ok($('#studyEvidence').innerHTML.includes('disabled'));
  studySet(key,Array(8).fill('100 101').join(' '));
  assert.ok(!$('#studyEvidence').innerHTML.includes('disabled'));assert.ok($('#studyEvidence').innerHTML.includes('Upper endpoint 1.000000'));
  studyNext();assert.equal(d.phase,n+1);assert.ok($('#studyWarn').textContent.includes('Choose'));
  studySet('verdict',0);studySet(key,data);assert.equal(d.verdict,undefined);
  assert.ok($('#studyEvidence').innerHTML.includes('Upper endpoint -10.00000'));
  studyNext();assert.equal(d.phase,n+1)
 }
 state.study=original;save();
 console.log('Editing either personal workload refreshes the chart and clears the old verdict before grading.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(0,'lab',0);let t=activeTerm,run=c=>shellSubmit(c);
 run('python3');t.steps.slice(0,6).forEach(c=>run(c));
 let old=t.python.names.get('s');assert.equal(old.queue.length,1);
 run(t.steps[1]);assert.ok(old.closed);assert.equal(old.queue.length,0);
 assert.equal(t.step,2);assert.ok(!terminalRun(t,'ss -lun').includes(':9000'));
 run(t.steps[2]);assert.equal(t.step,3);assert.equal(t.python.ports.get(9000),t.python.names.get('s'));
 run('t.bind(("127.0.0.1", 9000))');assert.ok(t.note.includes('already bound'));
 run('r = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)');run('r.bind(("127.0.0.1", 9000))');
 assert.ok(t.note.includes('s already uses port 9000'));
 run('s.close()');assert.equal(terminalRun(t,'s.close()'),'');
 assert.equal(terminalRun(t,'r.bind(("127.0.0.1", 9000))'),'');
 run('s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)');
 assert.equal(t.python.ports.get(9000),t.python.names.get('r'));closeTerminal();
 openTerminal(1,'lab',1);t=activeTerm;run('python3');t.steps.slice(0,5).forEach(c=>run(c));
 run(t.steps[1]);assert.equal(t.step,2);assert.equal(t.python.names.get('b').buf.length,0);
 run('a.sendall(b"KE")');run('a = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)');
 assert.equal(terminalRun(t,'b.recv(6)'),"b'KE'");assert.equal(terminalRun(t,'b.recv(6)'),"b''");
 closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Recreating socket variables releases old ports, restarts the guide and preserves peer data through EOF.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(0,'lab',0);
 let t=activeTerm,run=c=>shellSubmit(c);run('python3');t.steps.slice(0,6).forEach(c=>run(c));
 for(let typo of ['recfrom','recvfrrom','recvfrm','recvform','recvfroM']){
  run('print(s.'+typo+'(2))');assert.equal(t.repair.code,'print(s.recvfrom(2))');assert.ok(t.note.includes('recvfrom'));
  assert.equal(t.python.names.get('s').queue.length,1);assert.equal(t.step,6)
 }
 shellWrite(t.repair.code);assert.equal($('#shellBox').value,'print(s.recvfrom(2))');
 run(t.repair.code);assert.equal(t.python.names.get('s').queue.length,0);assert.ok(!t.repair);
 run('x.recv(3)');assert.ok(t.note.includes('Open sockets'));assert.ok(!t.repair);
 run('t.sento(b"<tag>", s.getsockname())');assert.ok(!shellGuide(t).includes('<tag>'));run('exit()');assert.ok(!t.repair);closeTerminal();
 openTerminal(1,'lab',1);t=activeTerm;run('import socket;a,b=socket.socketpair();a.sendall(b"KE");b.revc(2)');
 assert.equal(t.repair.code,'b.recv(2)');assert.equal(t.python.names.get('b').buf,'KE');
 run(t.repair.code);assert.equal(t.python.names.get('b').buf,'');
 assert.equal(nearMethod('ettimeout',true),'');assert.equal(nearMethod('recv',true),'');
 closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Socket typo hints repair one statement without execution, duplicate sends or queue loss and skip ambiguous guesses.')
 }


 {
 let before=JSON.stringify(capture());
 for(let timeout of [true,false])for(let method of ['recv','recvfrom']){
  openTerminal(0,'lab',0);let t=activeTerm;
  let setup=t.steps.slice(0,5).filter((_,k)=>timeout||k!==3);
  shellSubmit(setup.join(';')+';t.sendto(b"PING",s.getsockname());s.recfrom(4)');
  assert.equal(t.step,6);assert.equal(t.repair.code,'s.recvfrom(4)');
  shellSubmit('s.'+method+'(2, socket.MSG_PEEK)');assert.equal(t.step,6);
  shellSubmit('print(s.'+method+'(4,0))');assert.equal(t.step,7);
  assert.equal(shellExample(t),'s.close()');assert.ok(!t.python.names.get('s').queue.length);
  shellSubmit('s.close();t.close()');assert.equal(t.step,9);closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('The UDP guide follows optional timeout, dynamic listener address and direct reads without treating peeks as delivery.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 openTerminal(1,'lab',1);let t=activeTerm;
 shellSubmit(['import socket # notes; a.close()','a,b=socket.socketpair()','a.sendall(b"A;B#()") # keep; b.close()'].join(nl));
 assert.equal(t.python.names.get('b').buf,'A;B#()');
 assert.equal(terminalRun(t,'b.recv(9)'),"b'A;B#()'");
 assert.ok(terminalRun(t,'a.sendall(b"BAD");a.close(').includes('SyntaxError'));
 assert.equal(t.python.names.get('b').buf,'');
 assert.ok(terminalRun(t,'a.sendall(b"bad)').includes('unterminated'));
 assert.ok(terminalRun(t,'b.recv(4))').includes('unmatched'));
 assert.ok(terminalRun(t,'b.recv(4;0)').includes('SyntaxError'));
 assert.equal(terminalRun(t,'a.sendall(b"OK");b.recv(2) # a.close()'),"b'OK'");
 closeTerminal();openTerminal(0,'lab',0);t=activeTerm;
 let sample=['# lab practice','import socket',t.steps[1],t.steps[2],t.steps[4],'t.sendto(',' b"#; ()", # bytes',' ("localhost", 9000)',' ) # address','print(s.recvfrom(9))'].join(nl);
 for(let cmd of [sample,['python3 - <<PY',sample,'PY'].join(nl)]){
  shellSubmit('reset');let out=terminalRun(t,cmd);assert.ok(out.includes("b'#; ()'"),out)
 }
 closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Socket input preserves quoted delimiters, ignores comments, accepts wrapped calls and catches unbalanced syntax before changing queues.')
 }


 {
 let before=JSON.stringify(capture()),slash=String.fromCharCode(92);
 let all=Array.from({length:256},(_,i)=>String.fromCharCode(i)).join('');
 for(let q of [String.fromCharCode(39),'"'])assert.equal(packetBytes(byteLiteral(all,q).slice(1,-1),q),all);
 openTerminal(0,'lab',0);let t=activeTerm; shellSubmit(t.steps.slice(0,5).join(';'));
 let send='t.sendto(b'+byteLiteral(all)+',s.getsockname())';
 shellSubmit(send);assert.equal(t.python.watch.queue[0][0],all);assert.ok(socketQueue(t).includes(slash+'x00'));
 assert.equal(terminalRun(t,'s.recv(3)'),"b'"+slash+'x00'+slash+'x01'+slash+"x02'");
 let retry=resendExample(t);assert.ok(retry.includes(slash+'xff'));assert.ok(terminalRun(t,retry).includes(slash+'xff'));
 for(let bad of ['x','x7','xZZ','q']){
  let out=terminalRun(t,'t.sendto(b"'+slash+bad+'",s.getsockname())');assert.ok(out.includes('two hex digits'));assert.equal(t.python.watch.queue.length,0)
 }
 closeTerminal();openTerminal(1,'lab',1);t=activeTerm;
 shellSubmit('import socket;a,b=socket.socketpair();a.sendall(b"A'+slash+'n'+slash+'x00B")');
 assert.equal(t.python.watch.buf.length,4);assert.equal(terminalRun(t,'b.recv(2)'),"b'A"+slash+"n'");
 assert.equal(terminalRun(t,'b.recv(2)'),"b'"+slash+"x00B'");
 closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('All 256 byte values survive quoting, UDP resend and display. Stream reads count decoded bytes and reject bad escapes.')
 }


 {
 let before=JSON.stringify(capture());
 for(let lab of [0,1]){
  openTerminal(lab,'lab',0);let t=activeTerm,read=lab?'b.recv':'s.recvfrom',pick=lab?'':'[0]';
  let payload=String.fromCharCode(8,0,255);
  let setup=lab?'import socket;a,b=socket.socketpair();a.sendall(b'+byteLiteral(payload)+')':t.steps.slice(0,5).join(';')+';t.sendto(b'+byteLiteral(payload)+',s.getsockname())';
  shellSubmit(setup);
  let queue=socketQueue(t);
  assert.equal(terminalRun(t,'print('+read+'(2, socket.MSG_PEEK)'+pick+'.hex())'),'0800');
  assert.equal(terminalRun(t,'len('+read+'(9, socket.MSG_PEEK)'+pick+')'),'3');
  assert.equal(socketQueue(t),queue);
  if(!lab){assert.ok(terminalRun(t,'s.recvfrom(4).hex()').includes('[0]'));assert.equal(socketQueue(t),queue)}
  shellSubmit(read+'(9)'+pick+'.hex()');assert.ok($('#shellLog').textContent.includes("'0800ff'"));
  if(!lab)assert.equal(t.step,7);
  else {shellSubmit('a.close()');assert.equal(terminalRun(t,'len(b.recv(1))'),'0');assert.ok(t.note.includes('EOF'))}
  closeTerminal()
 }
 openTerminal(1,'lab',1);let u=activeTerm;shellSubmit(u.steps.slice(0,4).join(';'));
 shellSubmit('b.recv(2).hex()');assert.equal(u.step,5);
 shellSubmit('print(len(b.recv(6)))');assert.equal(u.step,6);
 shellSubmit('len(b.recv(1))');assert.equal(u.step,7);closeTerminal();
 assert.equal(before,JSON.stringify(capture()));
 console.log('Hex and length reads preserve peeked queues, distinguish the address tuple and observe stream EOF without credit.')
 }


 {
 let before=JSON.stringify(capture());
 for(let lab of [0,1])for(let payload of ['A','PING','0123456789']){
  openTerminal(lab,'lab',0);let t=activeTerm;
  shellSubmit(lab?'import socket;a,b=socket.socketpair();a.sendall(b"'+payload+'")':t.steps.slice(0,5).join(';')+';t.sendto(b"'+payload+'",s.getsockname())');
  let step=t.step,q=socketQueue(t);
  for(let label of ['Peek without removing','Peek · show hex','Peek · count bytes']){
   let [name,code]=peekPrompt(t);assert.equal(name,label);assert.ok(queuePanel(t).includes(name));
   shellWrite(code);assert.ok($('#shellBox').value.includes('MSG_PEEK'));
   shellSubmit(code);assert.equal(t.step,step);assert.equal(socketQueue(t),q);
   if(label.includes('count'))assert.ok(t.note.includes(Math.min(2,payload.length)+' of '+payload.length))
  }
  assert.ok($('#shellLog').textContent.endsWith(String(Math.min(2,payload.length))));
  shellSubmit(lab?'b.recv(16)':'s.recvfrom(16)');assert.equal(peekPrompt(t),null);closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Byte, hex and length peek prompts leave UDP and stream queues and guide positions unchanged.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(0,'lab',0);let t=activeTerm;
 shellSubmit(t.steps.slice(0,6).join(';'));
 for(let label of ['Peek','Peek hex','Peek size']){
  let view=$('#shellNote').innerHTML;
  assert.ok(view.includes('queuePanel')&&view.includes('>'+label+'</button>'));
  assert.ok(!$('#shellChoices').innerHTML.includes('peekPrompt'));
  shellSubmit(peekPrompt(t)[1])
 }
 shellSubmit('s.recvfrom(4)');assert.ok(!$('#shellNote').innerHTML.includes('queuePanel'));
 closeTerminal();assert.equal(before,JSON.stringify(capture()));console.log('The queue owns a single contextual Peek control that disappears when drained.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(0,'lab',0);
 let t=activeTerm,box=$('#shellBox');shellSubmit(t.steps.slice(0,6).join(';'));
 let saved=box.setSelectionRange;box.setSelectionRange=(a,b)=>{box.selectionStart=a;box.selectionEnd=b};
 box.value='s.recvfrom(4)';box.selectionStart=11;box.selectionEnd=12;
 box.scrollTop=21;insertPeek();assert.ok(!$('#peekRestore').hidden);
 insertPeek();restorePeek();assert.equal(box.value,'s.recvfrom(4)');assert.equal(box.selectionStart,11);assert.equal(box.scrollTop,21);
 for(let n=0;n<3;n++){
  insertPeek();assert.ok(box.value.includes('MSG_PEEK'));
  shellSubmit();assert.equal(box.value,'s.recvfrom(4)');assert.equal(box.selectionEnd,12);assert.equal(t.python.watch.queue.length,1);
  assert.ok($('#peekRestore').hidden);assert.ok(!t.peekDraft)
 }
 insertPeek();shellSubmit('clear');restorePeek();assert.equal(box.value,'s.recvfrom(4)');
 shellHistory(-1);box.value='b';insertPeek();shellSubmit();assert.equal(box.value,'s.recvfrom(4)');
 insertPeek();box.value='reset';shellSubmit();assert.equal(box.value,'');assert.ok(!t.peekDraft);
 box.setSelectionRange=saved;closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Peek preserves typed drafts, selection and scroll across inspection and cancellation, and discards them on reset.')
 }


 {
 let before=JSON.stringify(capture());
 for(let lab of [0,1]){
  openTerminal(lab,'lab',0);let t=activeTerm;
  let setup=lab?'import socket;a,b=socket.socketpair();a.sendall(b"HELLO");a.close()':t.steps.slice(0,5).join(';')+';t.sendto(b"HELLO",s.getsockname())';
  let read=lab?'b.recv':'s.recvfrom';
  for(let size=1;size<=6;size++){
   shellSubmit('reset');shellSubmit(setup);shellSubmit(read+'(1, socket.MSG_PEEK)');assert.equal(splitTiles(t),'');
   shellSubmit(read+'('+size+')');let view=$('#shellNote').innerHTML;
   if(size<5){
    assert.ok(view.includes((lab?'Left to read':'Discarded')+' · '+(5-size)+' B'));
    assert.equal(t.readSplit.chunk.preview,'HELLO'.slice(0,size));
    assert.equal(t.readSplit.rest.preview,'HELLO'.slice(size));
    assert.equal(!!peekPrompt(t),!!lab)
   }else assert.equal(splitTiles(t),'');
   shellSubmit('help');assert.equal(splitTiles(t),'')
  }
  closeTerminal()
 }
 let view=splitTiles({readSplit:readSplit(true,'<x>','<script>')});
 assert.ok(!view.includes('<x>')&&!view.includes('<script>')&&view.includes('…'));
 assert.equal(before,JSON.stringify(capture()));
 console.log('Partial reads show actual returned and discarded or remaining bytes across both protocols without altering queues or progress.')
 }


 {
 let before=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(1,'lab',part);let t=activeTerm;
  shellSubmit(t.prompts[0]);let run=t.replay;
  assert.equal(run.reads.length,part?3:2);assert.equal(run.reads[0].cells[1][1],part?'KE':'KER');
  assert.equal(run.reads[0].cells[2][1],part?'RNEL':'NEL');
  let log=$('#shellLog').textContent;
  for(let j=0;j<run.reads.length;j++){replayMoment(j);assert.equal($('#tracePosition').textContent,'Read '+(j+1)+' / '+run.reads.length)}
  assert.equal($('#shellLog').textContent,log);
  if(part)assert.ok($('#traceValues').innerHTML.includes('This is EOF'));
  shellSubmit('pwd');assert.ok($('#shellReplay').hidden);closeTerminal()
 }
 openTerminal(0,'lab',0);let t=activeTerm;
 shellSubmit(t.steps.slice(0,6).join(';')+';s.recv(1,socket.MSG_PEEK);s.recv(2)');
 let reads=t.replay.reads;assert.equal(reads[0].cells[2][1],'PING');assert.equal(reads[1].cells[2][1],'NG');
 assert.equal(t.python.watch.queue.length,0);replayMoment(0);assert.equal(t.python.watch.queue.length,0);closeTerminal();
 openTerminal(1,'lab',1);t=activeTerm;
 shellSubmit('import socket;a,b=socket.socketpair();a.close();b.recv(0);b.recv(1)');
 assert.ok(t.replay.reads[0].caption.includes('cannot confirm EOF'));assert.ok(t.replay.reads[1].caption.includes('This is EOF'));
 closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Multi-read replays separate stream draining and EOF, retain peeked datagrams and never rerun commands.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(0,'lab',0);let t=activeTerm,box=$('#shellBox');
 assert.ok(modal.innerHTML.includes('id="peekRestore" hidden'));
 shellSubmit(t.steps.slice(0,6).join(';'));box.value='s.recv(3)';insertPeek();assert.equal($('#peekRestore').hidden,false);shellSubmit();
 assert.equal($('#peekRestore').hidden,true);assert.equal(box.value,'s.recv(3)');closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log('Restore control starts hidden and returns to hidden after a temporary peek.')
 }


 {

 for(let i=0;i<12;i++)for(let p of [0,1]){
  openLab(i,p,[]);let before=JSON.stringify(capture());
  openTerminal(i,'lab',p,...labTermArgs(i,p,fieldResult.model,labTaps));
  assert.ok(modal.innerHTML.includes('Back to lab')&&modal.innerHTML.includes('Focus')&&modal.innerHTML.includes('Earn stars in the lab'));
  assert.ok(modal.innerHTML.includes(esc(fieldResult.title)));
  modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()))
 }
 openLab(1,1,[1,3]);let before=JSON.stringify(capture());openTerminal(1,'lab',1);
 shellSubmit(activeTerm.prompts[0]);assert.ok(modal.innerHTML.includes('Read once more for EOF'));
 assert.equal(before,JSON.stringify(capture()));modal.close();closeTerminal();
 openLab(0,0,[1,2]);assert.ok(terminalReturn(labConsole(0)).includes('Receive the waiting message'));
 openLab(1,1,[1,3,3]);assert.ok(terminalReturn(labConsole(1,'lab',1)).includes('Continue after the fix'));
 console.log('Terminal return labels match all 24 lab challenges, waiting packets and EOF checkpoints without granting progress.')
 }


 {
 let checked=0,before=JSON.stringify(capture());
 for(let part of [0,1])for(let length of [1,2,3])for(let code=0;code<4**length;code++){
  let taps=Array.from({length},(_,j)=>code>>(2*j)&3);
  let r=labEngine(1,part,taps),message=labResumeLine(1,part,taps);
  let wait=part===1&&length===2&&taps[0]===1&&taps[1]===3;
  assert.equal(eofReady(r),wait);assert.equal(message.includes('One more read'),wait);
  if(r.problem)assert.ok(message.includes('Retry')||message.includes('retry')||message.includes('Undo'));
  if(r.ok)assert.equal(message,'');
  checked++
 }
 assert.ok(labResumeLine(1,0,[1,3]).includes('Aim for KER'));
 assert.ok(labResumeLine(1,1,[1,3]).includes('One more read'));
 assert.equal(before,JSON.stringify(capture()));
 console.log(checked+' stream sequences distinguish a wrong first split from a pending EOF check on resume.')
 }


 {
 let before=JSON.stringify(capture()),checks=0;
 for(let p of [0,1])for(let n=1;n<=4;n++)for(let code=0;code<4**n;code++){
  let taps=Array.from({length:n},(_,j)=>code>>(2*j)&3),r=labEngine(0,p,taps),m=r.model;
  if(r.ok)continue;
  let goal=udpObjective(p,m);
  if(m.pending){
   assert.ok(goal.includes(m.cap<m.pending.length?'5 bytes':'Receive'));
   assert.ok(!goal.includes('resend'))
  }else if(p&&m.lost)assert.ok(goal.includes('new message'));
  else if(!p)assert.ok(goal.includes(m.dest===9000?'Send':'9000'));
  checks++
 }
 assert.equal(before,JSON.stringify(capture()));
 for(let [taps,phrase] of [[[2],'5 bytes'],[[2,1],'Receive'],[[2,3],'5 bytes'],[[2,3,1],'Send HELLO again']]){
  openLab(0,1,taps);let msg=terminalReturn(labConsole(0,'lab',1));
  assert.ok(msg.includes(phrase),msg);assert.ok(main.innerHTML.includes(phrase))
 }
 console.log(checks+' UDP checkpoints keep queued and discarded message guidance distinct across buffer and port changes.')
 }


 {
 let questions=new Set(),answers=new Set();
 for(let n=0;n<120;n++){
  let [q,v,h,t]=challengeFor(40,n),outputs=new Set(Array.from({length:64},(_,i)=>(i&t.mask)|t.force));
  let bad=[...outputs].filter(x=>x>3).length;
  assert.equal(v,bad);assert.ok(bad>0&&bad<outputs.size);
  assert.ok(readReplay(t).includes('outside = '+bad));
  assert.ok(q!==challengeFor(13,n)[0]&&q!==challengeFor(40,n+1)[0]&&q!==transferCheck(40,n)[0]);
  questions.add(q);answers.add(v)
 }
 assert.ok(questions.size>=60&&answers.size>=6);
 console.log('Week 41 return audit agrees with exhaustive six-bit results for 120 trials, including forced bits.')
 }


 {
 let variants=new Set(),counts=new Set();
 for(let i=0;i<160;i++){
  let [q,v,h,t]=challengeFor(50,i),[a,b,c,d]=t.values,total=a+b+c+d;
  assert.ok(total>0);assert.equal(total,t.limit);
  let hits=0,ties=0;
  for(let x of [-a,a])for(let y of [-b,b])for(let z of [-c,c])for(let w of [-d,d]){
   let sum=Math.abs(x+y+z+w);if(sum>=total)hits++;if(sum===total)ties++
  }
  assert.ok(ties>=2);assert.equal(hits,v);assert.ok(readReplay(t).includes('p = '+hits+'/16'));
  assert.ok(q!==challengeFor(34,i)[0]&&q!==challengeFor(50,i+1)[0]&&q!==transferCheck(50,i)[0]);
  counts.add(v);variants.add(q)
 }
 assert.ok(counts.size>=5&&variants.size>=60);
 console.log('Week 51 exact paired tests enumerate both tails and retain ties across 160 trials.')
 }


 {
 let ties=0,sets=new Set();
 for(let n=0;n<238;n++){
  let [q,v,h,t]=challengeFor(51,n),best=-1;
  for(let k=0;k<=30;k++)if(t.rows.every(row=>row[1]< -k))best=k;
  assert.equal(v,best);assert.ok(t.rows.every(row=>row[0]<row[1]));
  if(t.rows.some(row=>row[1]===-v-1))ties++;
  assert.ok(q!==challengeFor(35,n)[0]&&q!==challengeFor(51,n+1)[0]&&q!==transferCheck(51,n)[0]);
  let svg=readReplay(t);assert.ok(svg.includes('Largest whole margin '+best)&&!svg.includes('NaN'));sets.add(q)
 }
 assert.ok(sets.size>100&&ties>50);console.log('Week 52 report margins verified by direct comparison across 238 scenarios with strict ties and fractional endpoints.')
 }


 {
 let slotsSeen=new Set(),signs=new Set();
 for(let i=0;i<238;i++){
  let [q,v,h,t]=challengeFor(49,i),rows=t.rows,sums=rows.map((_,k)=>rows.filter((x,j)=>k!==j).reduce((a,b)=>a+b,0)/4);
  let original=rows.reduce((a,b)=>a+b,0)/5,other=Math.max(...sums);
  assert.equal(other-original,v);assert.ok(v>0&&Number.isInteger(v));assert.equal(sums.filter(x=>x===other).length,1);
  assert.ok(readReplay(t).includes('Mean rises by '+v+' ns'));assert.ok(q!==challengeFor(49,i+1)[0]&&q!==transferCheck(49,i)[0]);
  slotsSeen.add(sums.indexOf(other));signs.add(Math.sign(other))
 }
 assert.equal(slotsSeen.size,5);assert.equal(signs.size,3);
 console.log('Week 50 checks all five leave-one-host-out estimates per scenario, including reversals and ties at zero.')
 }


 {
 let odd=0,over=0;
 for(let n=0;n<238;n++){
  let [q,v,h,t]=challengeFor(48,n);
  let best=Infinity;
  for(let i=0;i<=40;i++)for(let j=0;j<=40;j++)if(t.ab+i===t.ba+j&&t.ab+t.ba+i+j>=t.minimum)best=Math.min(best,i+j);
  assert.equal(v,best);if(t.minimum%2)odd++;if(t.ab+t.ba>=t.minimum&&v)over++;
  assert.ok(q!==challengeFor(48,n+1)[0]&&q!==transferCheck(48,n)[0]);
  assert.ok(readReplay(t).includes('= '+v+' more hosts'))
 }
 assert.ok(odd&&over);console.log('Week 49 scenarios find the smallest balanced host allocation even with odd targets or excess assignments.')
 }


 {
 let variants=new Set();
 for(let n=0;n<238;n++){
  let [q,v,h,t]=challengeFor(47,n);
  let packets=(large,win)=>Array.from({length:4},(_,i)=>(i<large?t.large:t.small)-win).reduce((a,b)=>a+b,0)/4;
  assert.equal(packets(t.y,t.b)-packets(t.x,0),v);assert.ok(v>0);
  for(let i=0;i<=4;i++)assert.equal(packets(i,t.b)-packets(i,0),-t.b);
  let html=readReplay(t);assert.ok(html.includes('+'+v+' ns')&&html.includes('−'+t.b+' ns'));
  assert.ok(q!==challengeFor(30,n)[0]&&q!==challengeFor(47,n+1)[0]&&q!==transferCheck(47,n)[0]);variants.add(q)
 }
 assert.ok(variants.size>=119);
 console.log('Week 48 compares mismatched packet workloads against all five common mixes for 238 benchmark scenarios.')
 }


 {
 let exact=false,partial=false,variants=new Set();
 for(let n=0;n<238;n++){
  let [q,v,h,t]=challengeFor(46,n),free=t.free,count=0;
  while(free-t.rate>=t.keep){free-=t.rate;count++}
  assert.equal(v,count);assert.ok(free>=t.keep&&free<t.keep+t.rate);
  if(free===t.keep)exact=true;else partial=true;
  assert.ok(readReplay(t).includes('Next refill short by '+(t.keep+t.rate-free)));
  assert.ok(q!==challengeFor(46,n+1)[0]&&q!==transferCheck(46,n)[0]);variants.add(q)
 }
 assert.ok(exact&&partial&&variants.size>=119);
 console.log('Week 47 refill budgets agree with poll-by-poll depletion and protect the reserved frames on exact and partial final batches.')
 }


 {
 let hot=new Set(),wrong=new Set();
 for(let n=0;n<238;n++){
  let [q,v,h,t]=challengeFor(45,n);
  let totals=t.rows.map(([lo,hi,pending])=>{
   for(let j=lo;j<hi;j++)pending++;
   for(let j=0;j<t.cap&&pending;j++)pending--;
   return pending
  });
  assert.equal(v,Math.max(...totals));assert.equal(Math.min(...totals),0);
  hot.add(totals.indexOf(v));wrong.add(t.rows[0][1]>t.rows[1][1]&&totals[0]===0);
  assert.ok(q!==challengeFor(45,n+1)[0]&&q!==transferCheck(45,n)[0]);
  assert.ok(readReplay(t).includes(v+' left.'))
 }
 assert.equal(hot.size,2);assert.equal(wrong.size,2);
 console.log('Week 46 derives backlog from NIC counter changes, including misleading lifetime totals and independent guest traffic.')
 }


 {
 let padding=new Set();
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(44,n),width=t.bytes;while(width%8)width++;
  let start=0;for(let j=0;j<t.cpu;j++)start+=width;
  assert.equal(v,start+t.field);assert.ok(v+4<=start+t.bytes&&v!==start+t.old);
  assert.ok(readReplay(t).includes('= '+v));padding.add(width-t.bytes);
  assert.ok(q!==challengeFor(44,n+1)[0]&&q!==transferCheck(44,n)[0])
 }
 assert.equal(padding.size,8);
 console.log('Week 45 relocated field checks cover every padding length from zero to seven and all reads stay inside the chosen value.')
 }


 {
 let outcomes=new Set(),values=new Set();
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(43,n);
  let fails=cap=>{let slots=t.used,miss=0;for(let j=0;j<t.attempts;j++)if(slots<cap)slots++;else miss++;return miss};
  assert.equal(v,fails(t.old)-fails(t.large));assert.ok(readReplay(t).includes(v+' prevented'));
  assert.ok(q!==challengeFor(43,n+1)[0]&&q!==transferCheck(43,n)[0]);
  outcomes.add(Math.sign(t.large-t.used-t.attempts));values.add(v)
 }
 assert.equal(outcomes.size,3);assert.ok(values.size>=6);
 console.log('Week 44 compares reservation failures with spare, exactly full and overloaded rings under the same head stall.')
 }


 {
 let counts=new Set();
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(42,n);
  let before=t.late+t.moved+t.early,after=t.early+t.moved+t.late;
  assert.equal(before,after);assert.equal(v,t.reference-after);assert.ok(v>=0);
  assert.ok(t.reference-t.early-t.late>v&&readReplay(t).includes('Both snapshots sum to '+after));
  assert.ok(q!==challengeFor(42,n+1)[0]&&q!==transferCheck(42,n)[0]);counts.add(v)
 }
 assert.equal(counts.size,9);
 console.log('Week 43 distinguishes mixed-time observations from actual losses across 476 transfers, including intact counts.')
 }


 {
 let tags=new Set(),seen=new Set();
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(39,n),last=13+t.tags*4;
  let missed=t.lengths.filter(x=>x>13&&x<=last);
  assert.equal(v,missed.length);assert.ok(t.lengths.includes(last+1)&&t.lengths.includes(last));
  assert.ok(readReplay(t).includes(v+' missed'));assert.ok(q!==challengeFor(39,n+1)[0]&&q!==transferCheck(39,n)[0]);
  tags.add(t.tags);seen.add(v)
 }
 assert.equal(tags.size,3);assert.ok(seen.size>=3);
 console.log('Week 40 audits six captured lengths per tagged frame scenario, separating exact fits and previously rejected captures.')
 }


 {
 let widths=new Set(),answers=new Set();
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(41,n),fits=0;
  for(let [off,size] of t.rows)if(off!==null&&Array.from({length:t.width},(_,i)=>off+i).every(i=>i<size))fits++;
  assert.equal(v,fits);let view=readReplay(t);
  assert.ok(view.includes('No offset: Skip')&&view.includes('Short')&&view.includes('Fits'));
  assert.ok(q!==challengeFor(41,n+1)[0]&&q!==transferCheck(41,n)[0]);widths.add(t.width);answers.add(v)
 }
 assert.equal(widths.size,3);assert.ok(answers.size>=3);
 console.log('Week 42 requires both lookup and full-field checks on six rows per trial at three different read widths.')
 }


 {
 let exact=0,short=0;
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(38,n),off=t.start+t.header,last=-1;
  while(off+t.width<=4096){last++;off+=t.width}
  assert.equal(v,last);if(off===4096)exact++;else short++;
  assert.ok(readReplay(t).includes('Index '+last+' · bytes '+(off-t.width)+' to '+(off-1)));
  assert.ok(q!==challengeFor(38,n+1)[0]&&q!==transferCheck(38,n)[0])
 }
 assert.ok(exact&&short);
 console.log('Week 39 last-safe-index checks agree with stepped reads for 476 page layouts, including exact page ends.')
 }


 {
 let counts=new Set();
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(36,n),held=t.held-t.drain,misses=0,first=null;
  let ids=q.split(" — ")[1].split(".")[0].split(", ").map(Number);
  for(let i=0;i<t.route.length;i++){
   assert.equal(ids.includes(t.start+i),t.route[i]);
   if(t.route[i]){misses++;continue}
   if(held===t.cap){first=t.start+i;break}
   held++
  }
  assert.equal(v,first);assert.ok(first>t.start+t.cap-t.held+t.drain);
  assert.ok(readReplay(t).includes('First overflow · '+v));
  assert.ok(q!==challengeFor(36,n+1)[0]&&q!==transferCheck(36,n)[0]);
  counts.add(misses)
 }
 assert.equal(counts.size,3);
 console.log('Week 37 first-overflow IDs match 476 queue simulations with interleaved closed-port traffic.')
 }


 {
 let stops=new Set(),skips=new Set();
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(37,n),sum=0;
  let rows=q.split('states are ')[1].split('.')[0].split(', ');
  assert.equal(rows.length,6);
  for(let row of rows){if(row==='busy')break;if(row.endsWith(' ready'))sum+=parseInt(row)}
  assert.equal(v,sum);stops.add(t.batch.indexOf(null));skips.add(t.states.indexOf('discarded'));
  assert.ok(readReplay(t).includes(v+' B delivered'));
  assert.ok(q!==challengeFor(37,n+1)[0]&&q!==transferCheck(37,n)[0])
 }
 assert.equal(stops.size,3);assert.ok(skips.size>=3);
 console.log('Week 38 publication checks exclude discard bytes and stop on the first busy record in 476 ordered traces.')
 }


 {
 let separated=0;
 for(let w=0;w<52;w++)for(let n=0;n<24;n++)for(let task of [proofTask(w,0,n),challengeFor(w,n),transferCheck(w,n)]){
  let q=task[0],html=proofPrompt(q);
  assert.equal(html.replace(/<[^>]+>/g,''),esc(q));
  assert.ok(html.includes('id="proofQuestion"')&&!html.includes('role="img"'));
  if(html.includes('proofFacts'))separated++;
  if(w>=36&&q===challengeFor(w,n)[0])assert.ok(html.includes('proofFacts'))
 }
 assert.ok(separated>1000);
 state.quests={};save();trail=pathJob(45,4);openProof();
 assert.ok(main.innerHTML.includes('aria-describedby="proofQuestion"')&&main.innerHTML.includes('proofEntry'));
 let q=liveCheck.prompt;judgeProof(-1);assert.ok(main.innerHTML.includes('Next →'));
 openProof();assert.ok(q!==liveCheck.prompt);
 console.log('Research questions separate setup from the decision and preserve every word across 3744 prompt checks.')
 }


 {
 let leftover=new Set(),losses=new Set(),seen=new Set();
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(25,n),used=0,drops=0;
  for(let i=0;i<t.first;i++)used+=t.width;
  assert.ok(used<=t.capacity);
  for(let i=0;i<t.drain;i++)used-=t.width;
  for(let i=0;i<t.arrivals;i++)if(used+t.next<=t.capacity)used+=t.next;else drops++;
  assert.equal(v,drops);losses.add(v);leftover.add(t.capacity-used);seen.add(q);
  assert.ok(q!==challengeFor(7,n)[0]&&q!==challengeFor(25,n+1)[0]&&q!==transferCheck(25,n)[0]);
  assert.ok(readReplay(t).includes('= '+v+' dropped'))
 }
 assert.ok(losses.has(0)&&leftover.size>=5&&seen.size>200);
 console.log('Week 26 mixed record sizes checked against 476 individual arrival and removal simulations.')
 }


 {
 let coincident=0,positions=new Set(),results=new Set();
 for(let n=0;n<476;n++){
  let [q,v,h,t]=challengeFor(24,n);
  let bytes=q.split('offset 0, are ')[1].split('.')[0].split(' ').map(x=>parseInt(x,16));
  let data=new DataView(Uint8Array.from(bytes).buffer);
  assert.equal(data.getUint16(4,true),v);if(data.getUint16(t.position,true)===v){coincident++;assert.ok(readReplay(t).includes('Same value'))}
  assert.ok(readReplay(t).includes('= '+v));positions.add(t.position);results.add(v);
  assert.ok(q!==challengeFor(24,n+1)[0]&&q!==transferCheck(24,n)[0]);
  assert.ok(!challengeFor(25,n)[0].includes('Next, 1 records'))
 }
 assert.ok(coincident>0&&coincident<476);assert.equal(positions.size,2);assert.ok(results.size>40);
 console.log('Week 25 compares two stale offsets against independent little-endian reads of the displayed bytes.')
 }


 {
 let zero=false,positive=false;
 for(let n=0;n<4760;n++){
  let [q,v,h,t]=challengeFor(18,n),free=t.pool-t.held-t.fill-t.tx;
  let possible=Array.from({length:t.tx+1},(_,i)=>i).filter(k=>free+k-t.post>=t.reserve);
  assert.ok(v<=t.tx);assert.equal(v,possible[0]);assert.ok(readReplay(t).includes('reclaim '+v));
  assert.ok(q!==challengeFor(18,n+1)[0]&&q!==transferCheck(18,n)[0]);if(v===0)zero=true;else positive=true
 }
 assert.ok(zero&&positive);
 for(let n=0;n<12;n++){
  let shapes=new Set();
  for(let w=0;w<52;w++)shapes.add(challengeFor(w,n)[0].replace(/[0-9]+/g,'#'));
  assert.equal(shapes.size,52)
 }
 console.log('Week 19 reclaim targets verified against all possible completions. All 52 main checks have distinct prompts after number removal.')
 }


 {
 let before=JSON.stringify(capture());
 for(let n=0;n<119;n++)for(let w=0;w<=3;w++)for(let fn of [challengeFor,transferCheck]){
  let [,answer,,t]=fn(w,n),wrong=w===0?t[3]!=null?t[2]:t[1]:w===1?0:w===2?t.reverse?t.b:t.b-1:t.reverse?t.b:t.a*256+t.b;
  assert.equal(proofFeedback(t,answer,answer),'');
  if(wrong!==answer)assert.ok(proofFeedback(t,wrong,answer).length>16);
  assert.equal(proofFeedback(t,-99999,answer),'')
 }
 assert.equal(before,JSON.stringify(capture()));
 state.quests={};save();trail=pathJob(0,4);openProof();
 assert.ok(!main.innerHTML.includes('Count the bytes that did not fit'));
 let prior=liveCheck.prompt;judgeProof(liveCheck.trace[1]);
 assert.ok(main.innerHTML.includes('Count the bytes that did not fit')&&main.innerHTML.includes('Next →'));
 assert.ok(!proof(0).first&&!proof(0).learned);
 openProof();assert.ok(liveCheck.prompt!==prior);
 console.log('Specific feedback appears after grading on 952 networking and memory examples and never grants credit for a miss.')
 }


 {
 let tested=0;
 for(let n=0;n<119;n++)for(let w=4;w<=7;w++)for(let f of [challengeFor,transferCheck]){
  let [,answer,,t]=f(w,n);
  let wrong=w===4?t.groups>1?t.passed+t.dropped:t.early+t.passed+t.dropped:w===5?t.available===t.a+t.b?t.a+1:t.a+t.b:w===6?t.last==null?t.a:t.a+t.last:t.burst;
  assert.equal(proofFeedback(t,answer,answer),'');
  if(wrong!==answer){assert.ok(proofFeedback(t,wrong,answer).length>20);tested++}
  assert.equal(proofFeedback(t,123456,answer),'')
 }
 assert.ok(tested>900);
 state.quests={};save();trail=pathJob(5,4);openProof();
 assert.ok(!main.innerHTML.includes('one position beyond'));judgeProof(liveCheck.answer+1);
 assert.ok(main.innerHTML.includes('one position beyond')&&!proof(5).learned);
 console.log('Execution feedback checks batch counts, exact boundaries, lost CPU increments and queue capacity after grading.')
 }


 {
 let tested=0;
 for(let w=8;w<12;w++)for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,answer,,t]=fn(w,n),before=JSON.stringify(t);
  let wrong=w===8?t.a:w===9?t.localA+t.localB:w===10?t.busy!=null?t.a+t.busy:2*t.a+t.b:t.values?Math.max(...t.values):-t.a;
  assert.ok(wrong!==answer);assert.ok(proofFeedback(t,wrong,answer).length>16);tested++;
  assert.equal(proofFeedback(t,answer,answer),'');assert.equal(proofFeedback(t,123456,answer),'');
  assert.equal(JSON.stringify(t),before)
 }
 state.quests={};save();trail=pathJob(9,4);openProof();let t=liveCheck.trace;
 judgeProof(t.localA+t.localB);assert.ok(main.innerHTML.includes('separate loopback interfaces')&&!proof(9).first);
 console.log(tested+' layout, namespace, frame pool and timing checks offer corrective feedback without modifying the original question.')
 }


 {
 let tested=0;
 for(let w=12;w<16;w++)for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,a,,t]=fn(w,n),wrong;
  if(w===12)wrong=t.tail==null?t.count*t.width:t.count;
  if(w===13)wrong=t.mode==='max'?t.force:a-1;
  if(w===14)wrong=t.list?t.list.filter(x=>x===null).length:t.issued+t.failed;
  if(w===15)wrong=t.failed?t.issued+t.failed-t.submitted:t.issued-t.submitted;
  assert.equal(proofFeedback(t,a,a),'');assert.equal(proofFeedback(t,-9999,a),'');
  if(wrong!==a){assert.ok(proofFeedback(t,wrong,a).length>20);tested++}
 }
 assert.ok(tested>900);
 state.quests={};save();trail=pathJob(14,4);openProof();
 judgeProof(liveCheck.trace.failed+liveCheck.trace.issued);assert.ok(main.innerHTML.includes('Exclude null results'));
 assert.ok(!proof(14).learned&&!proof(14).first);
 console.log('Verifier feedback distinguishes record limits, unknown bits, null lookups and unresolved reservations across both practice stages.')
 }


 {
 let hits=0;
 for(let w=16;w<=19;w++)for(let fn of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,a,,t]=fn(w,n),wrong;
  if(w===16)wrong=t.rounds?t.rounds*t.budget:t.packets;
  if(w===17)wrong=t.move?Math.min(...t.list):Math.max(...t.list);
  if(w===18)wrong=t.minimum?t.total-t.app-t.minimum:t.reserve+t.post;
  if(w===19)wrong=t.count?t.width*t.count:Math.floor(t.speed*1000/(8*(t.width+20)*t.rate));
  assert.equal(proofFeedback(t,a,a),'');assert.equal(proofFeedback(t,-9999,a),'');
  if(wrong!==a){assert.ok(proofFeedback(t,wrong,a).length>20);hits++}
 }
 assert.ok(hits>900);
 state.quests={};save();trail=pathJob(17,4);openProof();judgeProof(0);
 assert.ok(main.innerHTML.includes('pools the two budgets')&&!proof(17).learned);
 console.log('Weeks 17–20 explain packet budgets, bucket moves, TX reclamation and wire-rate rounding after a miss.')
 }


 {
 let checked=0;
 for(let w=20;w<=23;w++)for(let f of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,answer,,t]=f(w,n);
  let wrong=w===20?Math.max(...t.ends):w===21?t.online!=null?t.slots-t.online:t.size*t.slots:w===22?t.commit!=null?t.release:t.total-t.ready:t.total;
  assert.ok(wrong!==answer);assert.ok(proofFeedback(t,wrong,answer).length>20);checked++;
  assert.equal(proofFeedback(t,answer,answer),'');assert.equal(proofFeedback(t,98765,answer),'')
 }
 state.quests={};save();trail=pathJob(23,4);openProof();let initial=liveCheck.prompt;
 judgeProof(liveCheck.trace.total+liveCheck.trace.moved);
 assert.ok(main.innerHTML.includes('combined reading')&&!proof(23).first);
 openProof();assert.ok(liveCheck.prompt!==initial);
 console.log(checked+' grace period, padded allocation, reservation order and snapshot mistakes checked without changing recall rules.')
 }


 {
 let checked=0;
 for(let w=24;w<=27;w++)for(let f of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,answer,,t]=f(w,n);
  let wrong=w===24?t.data?t.data[t.position]+256*t.data[t.position+1]:t.length:w===25?t.burst?(t.burst-t.drain)*t.turns:Math.min(t.arrivals,Math.floor((t.capacity-(t.first-t.drain)*t.width)/t.next)):w===26?t.counts?Math.ceil(t.total*t.percent/100):answer-1:t.period-answer;
  if(wrong!==answer){assert.ok(proofFeedback(t,wrong,answer).length>20);checked++}
  assert.equal(proofFeedback(t,answer,answer),'');assert.equal(proofFeedback(t,98765,answer),'')
 }
 assert.ok(checked>870);
 state.quests={};save();trail=pathJob(24,4);openProof();let initial=liveCheck.prompt,t=liveCheck.trace;
 judgeProof(t.data[t.position]+256*t.data[t.position+1]);
 assert.ok(main.innerHTML.includes('old offset')&&!proof(24).first);
 openProof();assert.ok(liveCheck.prompt!==initial);
 console.log(checked+' field relocation, queue loss, rank and periodic sampling mistakes checked.')
 }


 {
 let checked=0;
 for(let w=28;w<=31;w++)for(let f of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,answer,,t]=f(w,n);
  let wrong=w===28?t.balanced?t.base+t.penalty:-t.base:w===29?t.items?t.net:answer-1:w===30?Math.abs(t.small+3*t.large):t.compare?t.high:t.slow;
  if(wrong!==answer){assert.ok(proofFeedback(t,wrong,answer).length>20);checked++}
  assert.equal(proofFeedback(t,answer,answer),'');assert.equal(proofFeedback(t,98765,answer),'')
 }
 assert.ok(checked>890);
 state.quests={};save();trail=pathJob(29,4);openProof();let initial=liveCheck.prompt;
 judgeProof(liveCheck.trace.net);
 assert.ok(main.innerHTML.includes('entire batch')&&!proof(29).first);
 openProof();assert.ok(liveCheck.prompt!==initial);
 console.log(checked+' run order, amortization, weighted mix and omitted probe errors checked.')
 }


 {
 let checked=0;
 for(let w=32;w<=35;w++)for(let f of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,answer,,t]=f(w,n);
  let wrong=w===32?t.hosts*t.reps:w===33?t.sd||t.se*t.mult:w===34?t.zeros?2:2*t.pairs:answer-1;
  assert.ok(wrong!==answer);assert.ok(proofFeedback(t,wrong,answer).length>20);checked++;
  assert.equal(proofFeedback(t,answer,answer),'');assert.equal(proofFeedback(t,98765,answer),'')
 }
 state.quests={};save();trail=pathJob(32,4);openProof();let initial=liveCheck.prompt;
 judgeProof(liveCheck.trace.hosts*liveCheck.trace.reps);
 assert.ok(main.innerHTML.includes('counts observations')&&!proof(32).first);
 openProof();assert.ok(liveCheck.prompt!==initial);
 console.log(checked+' independent host, uncertainty, sign and release threshold mistakes checked.')
 }


 {
 let checked=0;
 for(let w=36;w<40;w++)for(let f of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,answer,,t]=f(w,n);
  let wrong=w===36?t.route?t.cap-t.held+t.drain:t.sent-t.received:w===37?t.events?t.count+1:t.batch.slice(0,t.states.indexOf("busy")).reduce((a,b)=>a+b,0):w===38?t.header?answer+1:t.prefix+t.width:t.tags?14+4*t.tags:t.offset+t.available;
  assert.ok(wrong!==answer);assert.ok(proofFeedback(t,wrong,answer).length>20);checked++;
  assert.equal(proofFeedback(t,answer,answer),'');assert.equal(proofFeedback(t,98765,answer),'')
 }
 state.quests={};save();trail=pathJob(36,4);openProof();let initial=liveCheck.prompt,t=liveCheck.trace,w=36,answer=liveCheck.answer;
 judgeProof(w===36?t.route?t.cap-t.held+t.drain:t.sent-t.received:w===37?t.events?t.count+1:t.batch.slice(0,t.states.indexOf("busy")).reduce((a,b)=>a+b,0):w===38?t.header?answer+1:t.prefix+t.width:t.tags?14+4*t.tags:t.offset+t.available);
 assert.ok(main.innerHTML.includes('available queue slots')&&!proof(36).first);
 openProof();assert.ok(liveCheck.prompt!==initial);
 console.log(checked+' queue overflow, publication, page split and parser mistakes checked.')
 }

 {
 let checked=0;
 for(let w=40;w<44;w++)for(let f of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,answer,,t]=f(w,n);
  let wrong=w===40?t.mode?64:256:w===41?t.rows?t.rows.filter(([p])=>p!=null).length:t.all:w===42?t.workers?t.expected-t.actual:t.reference-t.early-t.late:t.used?t.used+t.attempts:t.total;
  assert.ok(wrong!==answer);assert.ok(proofFeedback(t,wrong,answer).length>20);checked++;
  assert.equal(proofFeedback(t,answer,answer),'');assert.equal(proofFeedback(t,98765,answer),'')
 }
 state.quests={};save();trail=pathJob(40,4);openProof();let initial=liveCheck.prompt,t=liveCheck.trace,w=40,answer=liveCheck.answer;
 judgeProof(w===40?t.mode?64:256:w===41?t.rows?t.rows.filter(([p])=>p!=null).length:t.all:w===42?t.workers?t.expected-t.actual:t.reference-t.early-t.late:t.used?t.used+t.attempts:t.total);
 assert.ok(main.innerHTML.includes('six-bit inputs')&&!proof(40).first);
 openProof();assert.ok(liveCheck.prompt!==initial);
 console.log(checked+' bit mask, bounds, split read and stalled ring mistakes checked.')
 }

 {
 let checked=0;
 for(let w=44;w<48;w++)for(let f of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,answer,,t]=f(w,n);
  let wrong=w===44?t.metric?Math.ceil(t.size/8)*8*t.cpus:Math.ceil(t.bytes/8)*8*t.cpu+t.old:w===45?t.metric?Math.max(...t.loads):Math.max(...t.rows.map(([a,b,q])=>b-a+q)):w===46?t.metric?t.initial+t.recovered:t.free-t.keep:t.metric?t.total:(t.large-t.small)*(t.y-t.x)/4;
  assert.ok(wrong!==answer);assert.ok(proofFeedback(t,wrong,answer).length>20);checked++;
  assert.equal(proofFeedback(t,answer,answer),'');assert.equal(proofFeedback(t,98765,answer),'')
 }
 state.quests={};save();trail=pathJob(44,4);openProof();let initial=liveCheck.prompt,t=liveCheck.trace,w=44,answer=liveCheck.answer;
 judgeProof(w===44?t.metric?Math.ceil(t.size/8)*8*t.cpus:Math.ceil(t.bytes/8)*8*t.cpu+t.old:w===45?t.metric?Math.max(...t.loads):Math.max(...t.rows.map(([a,b,q])=>b-a+q)):w===46?t.metric?t.initial+t.recovered:t.free-t.keep:t.metric?t.total:(t.large-t.small)*(t.y-t.x)/4);
 assert.ok(main.innerHTML.includes('old field location')&&!proof(44).first);
 openProof();assert.ok(liveCheck.prompt!==initial);
 console.log(checked+' aligned growth, queue service, FILL and traffic mix mistakes checked.')
 }

 {
 let checked=0;
 for(let w=48;w<52;w++)for(let f of [challengeFor,transferCheck])for(let n=0;n<119;n++){
  let [,answer,,t]=f(w,n);
  let wrong=w===48?t.metric?t.needed:2*t.each:w===49?t.rows?Math.abs(Math.min(...t.rows)):(t.hi-t.lo)/2:w===50?t.values?16:2**(t.live+t.zero):t.list?Math.max(...t.list):t.margin+1;
  assert.ok(wrong!==answer);assert.ok(proofFeedback(t,wrong,answer).length>20);checked++;
  assert.equal(proofFeedback(t,answer,answer),'');assert.equal(proofFeedback(t,98765,answer),'')
 }
 state.quests={};save();trail=pathJob(48,4);openProof();let initial=liveCheck.prompt,t=liveCheck.trace,w=48,answer=liveCheck.answer;
 judgeProof(w===48?t.metric?t.needed:2*t.each:w===49?t.rows?Math.abs(Math.min(...t.rows)):(t.hi-t.lo)/2:w===50?t.values?16:2**(t.live+t.zero):t.list?Math.max(...t.list):t.margin+1);
 assert.ok(main.innerHTML.includes('final balanced total')&&!proof(48).first);
 openProof();assert.ok(liveCheck.prompt!==initial);
 console.log(checked+' replication, sensitivity, sign permutation and margin mistakes checked.')
 }

 {
 openTerminal(0,'lab',0);
 let t=activeTerm,box=$('#shellBox');
 shellSubmit('python3');
 for(let line of t.steps.slice(0,6))shellSubmit(line);
 let py=t.python,s=py.names.get('s'),step=t.step;
 assert.ok(s.queue.length===1&&shellGuide(t).includes('ip -s link show lo'));
 box.value='s.recvfrom(3)';
 for(let cmd of ['ip -br addr','ip -s link show lo','ip route get 127.0.0.1','ip addr show dev missing']){
  shellSubmit(cmd);
  assert.ok($('#shellLog').textContent.includes('[second shell] $ '+cmd));
  assert.equal($('#shellPS').textContent,'>>>');assert.equal(t.step,step);
  assert.equal(box.value,'s.recvfrom(3)');assert.equal(t.python,py);assert.equal(s.queue.length,1)
 }
 assert.ok($('#shellLog').textContent.includes('5152   65'));
 assert.ok(!secondShell('ip link set lo up')&&!secondShell('ip -br addr'+String.fromCharCode(10)+'s.close()'));
 shellSubmit();assert.equal(s.queue.length,0);assert.ok($('#shellLog').textContent.includes("b'PIN'"));
 modal.close();closeTerminal();
 console.log('Live ip inspection preserves Python sockets, pending datagram, input and guide position.')
 }


 {
 openTerminal(0,"lab",0);let t=activeTerm,run=cmd=>terminalRun(t,cmd),read=()=>run('ip -s link show lo');
 read();assert.ok(t.note.includes('session start'));
 run('ping -c 2 -s 32 localhost');read();assert.ok(t.note.includes('+4 packets')&&t.note.includes('+240 bytes'));
 run('ip -s link show eth0');run(labConsole(0).prompts[1]);read();assert.ok(t.note.includes('+1 packet ')&&t.note.includes('+33 bytes')&&t.note.includes('5 payload'));
 read();assert.ok(t.note.includes('No new'));
 run('reset');read();assert.ok(t.note.includes('session start'));
 run('python3');for(let line of t.steps.slice(0,6))run(line);
 read();assert.ok(t.note.includes('4 payload')&&t.note.includes('+32 bytes'));
 run('s.recv(2)');read();assert.ok(t.note.includes('No new'));
 modal.close();closeTerminal();console.log('Loopback counter deltas distinguish header bytes, multiple pings, reads, resets and unrelated interfaces.')
 }


 {
 let t=labConsole(0);
 for(let i=0;i<6;i++){
  let report=terminalRun(t,'ip -s link show lo').split(String.fromCharCode(10));
  for(let j of [2,4]){
   let heading=report[j],values=report[j+1];
   assert.ok(heading.length<=24&&heading.length===values.length);
   assert.ok(heading.endsWith('pkts err drop'));
   assert.equal(Number(values.slice(0,9)),5120+14280*i);
   assert.equal(Number(values.slice(10,14)),64+i*10);
   assert.equal(values.slice(14).trim(),'0    0')
  }
  terminalRun(t,'ping -c 5 -s 1400 localhost')
 }
 console.log('Loopback RX and TX columns fit in 24 characters and stay aligned across changing digit widths.')
 }


 {
 for(let i=0;i<12;i++){
  openTerminal(i,'lab',0);
  let t=activeTerm,box=$('#shellBox');
  box.value='ip -br addr';box.selectionStart=3;box.selectionEnd=6;box.scrollTop=9;
  shellInsert(0);assert.ok(t.peekDraft);shellInsert(1);
  assert.equal(t.peekDraft.entry.text,'ip -br addr');
  restorePeek();assert.equal(box.value,'ip -br addr');assert.equal(box.selectionStart,3);assert.equal(box.selectionEnd,6);assert.equal(box.scrollTop,9);
  shellInsert(0);shellSubmit();assert.equal(box.value,'ip -br addr');assert.ok(!t.peekDraft);
  shellSubmit();assert.equal(box.value,'');
  shellInsert(0);shellInsert(1);assert.ok(!t.peekDraft);
  box.value='ip -6 addr';shellInsert(0);assert.ok(t.peekDraft);
  modal.close();closeTerminal();assert.equal(activeTerm,null)
 }
 console.log('All 12 labs protect typed drafts when inserting examples and restore selection before or after running.')
 }


 {
 for(let i of [0,1])for(let part of [0,1]){
  openTerminal(i,'lab',part);
  let t=activeTerm,correct=t.prompts[0],method=i?'recv':'recvfrom',bad=correct.replace(method+'(',i?'rcv(':'recfrom(');
  shellWrite(bad);shellSubmit();assert.equal(t.repair.method,method);
  assert.equal(t.repair.code,correct);assert.ok(shellGuide(t).includes('Insert fix'));
  shellWrite(t.repair.code);shellSubmit();assert.ok(!t.repair&&!t.python);
  assert.ok($('#shellLog').textContent.includes(i?'+++ exited with 0 +++':part?'HEL':'PING'));
  modal.close();closeTerminal()
 }
 let t=labConsole(1),lines=['import socket','a,b=socket.socketpair()','a.sendall(b"kernel")','print(b.rcv(2))','a.close()','print(b.recv(6))','print(b.recv(6))'];
 let result=terminalRun(t,lines.join(';'));assert.ok(result.includes('AttributeError'));
 assert.ok(!t.repair.code.includes('sendall'));assert.ok(t.repair.code.includes('a.close()'));
 assert.equal(terminalRun(t,t.repair.code),["b'ke'","b'rnel'","b''"].join(String.fromCharCode(10)));
 console.log('Python typo recovery reruns complete standalone labs and only the unexecuted tail in interactive mode.')
 }


 {
 for(let i of [0,1]){
  openTerminal(i,'lab',0);let t=activeTerm;
  let editor=$('#shellBox'),before=editor.setSelectionRange;
  editor.setSelectionRange=(a,b)=>{editor.selectionStart=a;editor.selectionEnd=b};
  let original=t.prompts[0],lines=original.split(String.fromCharCode(10));
  let j=lines.findIndex(l=>l.startsWith('print('));
  for(let broken of [lines[j].slice(0,-1),lines[j]+')',lines[j]+' "']){
   let source=original.replace(lines[j],broken);
   shellWrite(source);shellSubmit();
   assert.equal(t.repair.line,j+1);assert.ok(shellGuide(t).includes('Edit line '+(j+1)));
   editSocketLine();let box=$('#shellBox');assert.equal(box.value,source);
   assert.equal(box.selectionStart,source.indexOf(broken)+broken.length);
   assert.equal(t.packets,0);
   box.value='';box.selectionStart=0
  }
  editor.setSelectionRange=before;shellWrite(original);shellSubmit();assert.ok(!t.repair);modal.close();closeTerminal()
 }
 let t=labConsole(1);terminalRun(t,'python3');
 let message=terminalRun(t,['import socket','a,b=socket.socketpair()','a.sendall(b"hi")','print(b.recv(2)'].join(String.fromCharCode(10)));
 assert.ok(message.includes('SyntaxError'));assert.equal(t.repair.line,4);assert.equal(t.python.names.size,0);
 console.log('Socket syntax errors locate the editable line in interactive, traced and standalone blocks without running a partial send.')
 }


 {
 let saved=JSON.stringify(capture());
 for(let [part,x,y,val,label] of [[0,8000,4,'8000','destination port'],[1,9000,3,'3','receive size'],[1,9000,1,'1','receive size']]){
  openTerminal(0,'lab',part,x,y);let t=activeTerm,box=$('#shellBox'),before=box.setSelectionRange;
  box.setSelectionRange=(a,b)=>{box.selectionStart=a;box.selectionEnd=b};
  shellWrite(t.prompts[0]);shellSubmit();assert.ok(shellGuide(t).includes('Edit '+label));
  editSocketLine();assert.equal(box.value.slice(box.selectionStart,box.selectionEnd),val);
  assert.equal(box.value,t.prompts[0]);assert.equal(t.packets,1);
  box.value=box.value.slice(0,box.selectionStart)+(part?'5':'9000')+box.value.slice(box.selectionEnd);
  shellSubmit();assert.equal(t.packets,2);assert.ok(!t.repair&&!t.udpPrompt);assert.ok(t.note.includes('entire'));
  assert.ok($('#shellLog').textContent.includes(part?"b'HELLO'":"b'PING'"));
  box.setSelectionRange=before;modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),saved);
 console.log('Lab 01 selects only the wrong destination or short receive size. Editing and rerunning sends one fresh packet without credit.')
 }


 {
 let saved=JSON.stringify(capture());
 openTerminal(1,'lab',0);
 let t=activeTerm,box=$('#shellBox');
 shellWrite(t.prompts[0]);shellSubmit();assert.ok(t.streamPrompt.label.includes('EOF'));
 editSocketLine();assert.ok(box.value.endsWith('print(b.recv(1))'+String.fromCharCode(10)+'PY'));
 shellSubmit();assert.equal(t.replay.reads.length,3);assert.equal(t.replay.reads[2].cells[1][0],'EOF');
 assert.equal(t.streamPrompt.label,'Edit first read size');
 assert.equal(t.streamPrompt.code.slice(t.streamPrompt.from,t.streamPrompt.to),'3');
 shellWrite(t.prompts[0].replace('b.recv(3)','b.recv(1)'));shellSubmit();assert.equal(t.streamPrompt.label,'Edit first read size');
 shellWrite(t.prompts[0].replace('b.recv(3)','b.recv(0)'));shellSubmit();assert.ok(!t.streamPrompt);
 modal.close();closeTerminal();
 openTerminal(1,'lab',1);t=activeTerm;shellWrite(t.prompts[0]);shellSubmit();
 assert.equal(t.streamPrompt.code.slice(t.streamPrompt.from,t.streamPrompt.to),'2');
 assert.equal(t.streamPrompt.label,'Edit first read size');
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log('Stream traces offer one extra EOF read only after draining a closed stream. Completed traces let learners vary the split.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(2,'lab',0);let t=activeTerm;
 for(let [start,frame,width,expected,label] of [[4092,8,4,4092,'starting byte'],[4095,8,4,4095,'starting byte'],[4095,6,4,4095,'starting byte'],[4095,5,4,4095,'starting byte'],[4094,8,4,8,'second frame'],[8191,6,4,8191,'starting byte'],[1,2,9,9,'read length'],[4095,50,1,1,'read length'],[0,65536,4,65536,'second frame']]){
  let code="python3 - <<'PY'"+String.fromCharCode(10)+pageExample(start,frame,width)+String.fromCharCode(10)+'PY';
  shellWrite(code);shellSubmit();
  let r=t.fieldPrompt;assert.equal(r.code,code);assert.equal(r.code.slice(r.from,r.to),String(expected));
  assert.ok(shellGuide(t).includes('Edit '+label));
  editSocketLine();assert.equal($('#shellBox').value,code);
  $('#shellBox').value='';
  if(start===4095&&width===4)assert.equal(t.memory[1].first,4096*frame)
 }
 shellSubmit('clear');assert.ok(!t.fieldPrompt);
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Lab 03 keeps the current script and selects the relevant byte, length or frame for the next experiment.')
 }


 {
 let saved=JSON.stringify(capture()),hex='000102030405060708090a0b8100000786dd';
 openTerminal(3,'lab',1);let t=activeTerm;
 for(let [n,off,order,label,pick,out] of [[13,12,'<','capture length','13','short 13 need 14'],[14,12,'<','byte order','<','0x81'],[14,12,'!','field offset','12','0x8100'],[17,16,'!','capture length','17','short 17 need 18'],[18,16,'!','byte order','!','0x86dd'],[18,16,'<','byte order','<','0xdd86'],[18,26,'!','field offset','26','short 18 need 28']]){
  let code=frameExample(hex,n,off,order);
  assert.equal(terminalRun(t,code),out);
  let r=t.fieldPrompt;assert.equal(r.code.slice(r.from,r.to),pick);
  assert.ok(shellGuide(t).includes('Edit '+label));editSocketLine();assert.equal($('#shellBox').value,r.code);
  assert.equal(terminalRun(t,r.code),out);$('#shellBox').value=''
 }
 terminalRun(t,frameExample(hex.slice(0,26),14,12,'!'));assert.equal(t.fieldPrompt.label,'Edit source bytes');
 terminalRun(t,'clear');assert.ok(!t.fieldPrompt);
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log('Lab 04 selects the capture length, offset, source bytes or endian flag without changing other fields.')
 }


 {
 let saveBefore=JSON.stringify(capture()),t=labConsole(6);
 for(let start of [0,1]){
  let other=1-start;
  terminalRun(t,'./counter shared r'+start+' r'+other+' w'+start+' w'+other);
  assert.ok(shellGuide(t).includes('finish one CPU first'));
  assert.ok(terminalRun(t,t.replay.compareCommand).includes('11 → 12'));
  assert.ok(terminalRun(t,t.replay.compareCommand).includes('12 → 11'))
 }
 for(let n=1;n<=79;n++){
  let events=Array.from({length:n},(_,i)=>i%2).join(' ');
  terminalRun(t,'./counter slots '+events+' sum');
  assert.ok(shellGuide(t).includes('move one event'));
  assert.ok(terminalRun(t,t.replay.compareCommand).includes('Same total '+n+':'))
 }
 terminalRun(t,'./counter shared r1');assert.equal(counterCompare(t),'');
 terminalRun(t,'reset');assert.ok(!t.previousCounter);
 assert.equal(JSON.stringify(capture()),saveBefore);
 console.log('Lab 07 compares serialized and overlapping increments plus 79 equal-total per-CPU distributions.')
 }


 {
 let saved=JSON.stringify(capture());openTerminal(7,'lab',0);
 let t=activeTerm,run=(a,b,list)=>terminalRun(t,burstScript(a,b,list));
 let inputs=[8,8,2,4,12];
 run(4,2,inputs);assert.equal(t.fieldPrompt.label,'Edit queue capacity');assert.ok(t.note.includes('empty queue'));
 run(16,2,inputs);assert.equal(t.fieldPrompt.label,'Edit read budget');assert.ok(t.note.includes('14 slots were still occupied'));
 assert.ok(t.note.includes('Capacity 4 → 16'));
 assert.equal(t.fieldPrompt.code.slice(t.fieldPrompt.from,t.fieldPrompt.to),'2');
 run(16,8,inputs);assert.ok(t.note.includes('Lost 10 → 0'));assert.ok(t.note.includes('Queued 14 → 4'));
 run(16,12,inputs);assert.equal(t.fieldPrompt.label,'Edit queue capacity');
 run(20,8,inputs);assert.ok(!t.note.includes('→'));
 run(24,8,[0,22]);assert.ok(!t.note.includes('→'));
 terminalRun(t,'reset');assert.ok(!t.previousBurst&&!t.fieldPrompt);
 modal.close();closeTerminal();assert.equal(JSON.stringify(capture()),saved);
 console.log('Lab 08 distinguishes oversized bursts from previous backlog and compares only one-variable reruns.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(8,'lab',1);
 let t=activeTerm;
 for(let [arg,expected,next] of [['0','Both reads found id','4'],['4','count = 42 in A and flags = 1 in B','count'],['8','flags = 1 in A and count = 42 in B','count'],['count','byte 4 in A and byte 8 in B','4']]){
  shellSubmit('./read-field '+arg);
  assert.ok(t.note.includes(expected));assert.ok(layoutCompare(t).includes('./read-field '+next))
 }
 modal.close();closeTerminal();assert.equal(JSON.stringify(capture()),before);
 console.log('Lab 09 distinguishes a stable ID from a moved count, then compares field-name resolution.')
 }


 {
 let snapshot=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(9,'lab',part);let t=activeTerm;
  shellSubmit(t.prompts[0]);
  for(let i=1;i<=(part?4:2);i++){
   let menu=shellGuide(t);
   assert.ok(menu.startsWith('<button onclick="shellInsert('+i+')">Next'));
   assert.equal(menu.split('Next ·').length,2);
   if(i>1)assert.ok(!menu.includes('Create pair'));
   shellInsert(i);assert.equal($('#shellBox').value,t.prompts[i]);
   shellSubmit()
  }
  assert.ok($('#shellLog').textContent.includes('1 received'));
  assert.ok(shellGuide(t).includes('Return to challenge')&&!shellGuide(t).includes('Next · Ping'));
  if(part){
   shellSubmit('ip -n A link set va down');assert.ok(shellGuide(t).includes('Next · Enable A'));
   shellSubmit('ip -n B link set vb down');shellSubmit('ip -n A link set va up');
   assert.ok(shellGuide(t).includes('Next · Enable B'))
  }else{
   shellSubmit('ip -n guest link set lo down');assert.ok(shellGuide(t).includes('Next · Enable guest lo'))
  }
  shellSubmit('reset');assert.equal(shellGuide(t),t.shellMenu);modal.close();closeTerminal()
 }
 assert.equal(snapshot,JSON.stringify(capture()));
 console.log('Both Lab 10 namespace traces offer the next applicable command and recover after either link goes down.')
 }


 {
 let before=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(10,'lab',part);let t=activeTerm;
  let cmd='./handoff fill  rx app tx '+(part?'done free':'free done free');
  shellSubmit(cmd);let r=t.fieldPrompt;
  assert.equal(t.replay.at,5);assert.equal(r.code.slice(r.from,r.to),part?'done':'free');
  assert.ok(t.note.includes('Step 5 rejected'));assert.ok(shellGuide(t).includes('Edit step 5'));
  editSocketLine();assert.equal($('#shellBox').value,cmd);
  $('#shellBox').value='';shellSubmit(t.prompts[0]);assert.equal(t.fieldPrompt.label,'Append a move');
  editSocketLine();assert.equal($('#shellBox').value,t.prompts[0]+' ');$('#shellBox').value='';
  shellSubmit(part?'./handoff fill rx app tx B fill rx A done free':'./handoff fill rx app tx done free');
  assert.ok(!t.fieldPrompt);assert.equal(t.replay.at,t.replay.count);
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('Lab 11 highlights the first invalid ownership handoff even after later moves and appends to partial traces.')
 }


 {
 let saved=JSON.stringify(capture());openTerminal(11,'lab',0);let t=activeTerm;
 for(let n=1;n<=4;n++)for(let mask=0;mask<2**n;mask++){
  let orders=Array.from({length:n},(_,i)=>mask>>i&1?'BA':'AB'),cmd='./pairs '+orders.join(' ');
  terminalRun(t,cmd);let r=t.fieldPrompt;
  let wrong=orders.findIndex((x,i)=>x!==(i%2?'BA':'AB'));
  assert.equal(!!r.timingGoal,wrong<0&&n===4);
  if(wrong>=0)assert.equal(r.from,8+wrong*3);
  if(wrong<0&&n<4)assert.equal(r.code,cmd+' ');
  else{
   let balanced=orders.filter(o=>o==='AB').length===n/2;
   assert.equal(t.note.includes('Equal counts'),balanced);
   assert.equal(r.code.slice(r.from,r.to),orders[r.code.slice(0,r.from).trim().split(' ').length-1])
  }
 }
 modal.close();closeTerminal();openTerminal(11,'lab',1);t=activeTerm;
 let first=t.prompts[0];terminalRun(t,first);
 assert.equal(t.fieldPrompt.code.slice(t.fieldPrompt.from,t.fieldPrompt.to),'mean');
 terminalRun(t,first.replace('statistics.mean','statistics.median'));
 assert.ok(t.note.includes('mean 11.2 ns, median 4 ns'));
 terminalRun(t,first.replace('151','115'));assert.ok(!t.note.includes('Same pairs'));
 terminalRun(t,'reset');assert.ok(!t.previousMetric);
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log('All 30 timing orders guide the next edit. Metric comparisons require identical paired inputs.')
 }


 {
 let nl=String.fromCharCode(10),prompt='student@ring0:~/ring0$ ',t=labConsole(0);
 assert.equal(terminalRun(t,prompt+'ip -br addr'),terminalRun(t,'ip -br addr'));
 assert.ok(terminalRun(t,prompt+'pwd'+nl+'$ whoami').endsWith(nl+'student'));
 assert.ok(terminalRun(t,prompt+t.prompts[1]).includes("b'hello'"));
 let script=['>>> import socket','>>> a,b=socket.socketpair()',">>> a.sendall(b'>>> $')",'>>> b.recv(','...     3)','>>> b.recv(2)'];
 assert.equal(terminalRun(t,script.join(nl)),["b'>>>'","b' $'"].join(nl));
 assert.ok(terminalRun(t,'>>> a.close()'+nl+"b'output'").includes('without output'));
 assert.ok(!t.python.names.get('a').closed);
 openTerminal(1,'lab',0);t=activeTerm;
 shellWrite('>>> import socket'+nl+'>>> a,b=socket.socketpair()');shellSubmit();
 assert.ok(t.python&&t.python.names.has('a'));
 shellWrite('[second shell] $ ss -xan');shellSubmit();
 assert.ok(!$('#shellLog').textContent.includes('[second shell] $ [second shell]'));
 assert.equal($('#shellPS').textContent,'>>>');
 shellWrite('>>> a.close()'+nl+'some result');shellSubmit();assert.ok(!t.python.names.get('a').closed);
 assert.ok($('#shellBox').value.includes('some result'));
 modal.close();closeTerminal();
 console.log('Copied shell and Python prompts work, quoted prompt text survives and mixed Python output stays editable.')
 }


 {
 let before=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(0,'lab',part,part?9000:8000,part?3:4);let t=activeTerm;
  shellSubmit(t.prompts[0]);assert.ok(t.udpPrompt);
  shellSubmit('pwd');assert.ok(!t.udpPrompt);assert.equal(t.note,t.launchNote);
  shellSubmit(t.prompts[0]);shellSubmit('clear');assert.equal(t.note,t.launchNote);
  shellSubmit('python3');shellSubmit(t.steps.slice(0,6).join(';').replace('8000','9000'));
  let py=t.python,step=t.step,box=$('#shellBox');box.value='s.recv(2)';
  shellSubmit('clear');assert.equal(t.python,py);assert.equal(t.step,step);
  assert.equal(py.names.get('s').queue.length,1);assert.equal(box.value,'s.recv(2)');
  assert.ok(t.note.includes('still open'));assert.equal($('#shellLog').textContent,'');
  shellSubmit();assert.equal(py.names.get('s').queue.length,0);
  shellSubmit('exit()');shellSubmit("python3 - <<'PY'");shellSubmit('import socket');
  let pending=t.pending.body;shellSubmit('clear');assert.equal(t.pending.body,pending);
  shellCancel();modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('Clear removes stale feedback and leaves Python state, draft, queue and open block intact.')
 }


 {
 openTerminal(0,'lab',0);let t=activeTerm;
 shellSubmit('python');assert.ok(t.python);
 shellSubmit(t.steps.slice(0,6).join(';'));
 let py=t.python,step=t.step,queue=py.names.get('s').queue;
 for(let cmd of ['pwd','whoami','ls','uname -r','getconf PAGESIZE','ping -c 1 localhost','python3 --version']){
  shellSubmit(cmd);assert.ok($('#shellLog').textContent.includes('[second shell] $ '+cmd));
  assert.equal(t.python,py);assert.equal(t.step,step);assert.equal(queue.length,1)
 }
 assert.equal(t.packets,3);
 for(let cmd of ['python','python3','exit','quit','sudo ./run','ip link set lo up']){
  let out=terminalRun(t,cmd);assert.ok(out.includes('exit()'));
  assert.equal(t.python,py);assert.equal(queue.length,1)
 }
 assert.ok(!secondShell('pwd'+String.fromCharCode(10)+'s.close()'));
 shellSubmit('s.recv(4)');assert.ok($('#shellLog').textContent.includes("b'PING'"));
 shellSubmit('exit()');assert.ok(!t.python);
 modal.close();closeTerminal();
 console.log('Python preserves the socket queue during second-shell diagnostics and explains how to return to the shell.')
 }


 {
 let saved=JSON.stringify(capture());
 openTerminal(0,'lab',0);let t=activeTerm;
 shellSubmit('ip -br addr');assert.ok(shellGuide(t).includes('ip route get 127.0.0.1'));
 for(let [address,dev,hop] of [['127.0.0.1','lo','Local'],['192.0.2.10','lo','Local'],['192.0.2.20','eth0','Direct'],['198.51.100.7','eth0','Gateway']]){
  assert.equal(t.nextRoute,address);let out=terminalRun(t,'ip route get '+address);
  assert.ok(out.includes('dev '+dev));assert.equal(out.includes(' via '),hop==='Gateway');
  assert.ok(routeTiles(t).includes(hop));assert.equal(t.packets,0)
 }
 assert.equal(routeButton(t),'');assert.ok(terminalRun(t,'ip r get 192.0.2.999').includes('Practice routes'));assert.ok(!routeTiles(t));
 shellSubmit('python3');shellSubmit(t.steps.slice(0,6).join(';'));shellSubmit('ip -4 route get 192.0.2.10');
 assert.equal(t.python.names.get('s').queue.length,1);assert.equal(t.packets,1);assert.ok(routeTiles(t).includes('Local'));
 shellSubmit('clear');assert.equal(routeTiles(t),'');assert.equal(routeButton(t),'');
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log('Lab 01 compares four simulated routes without sending traffic or disturbing the live Python queue.')
 }


 {
 let t=labConsole(0),run=x=>terminalRun(t,x),main=run('ip route');
 for(let cmd of ['ip r show','ip route list table main','ip -4 route show table 254','ip r ls']){
  assert.equal(run(cmd),main);assert.ok(routeButton(t).includes('show table local'))
 }
 for(let cmd of ['ip route show table local','ip r table local','ip -4 route list table 255']){
  let table=run(cmd);assert.ok(table.includes('local 192.0.2.10 dev eth0'));
  assert.ok(!table.includes('default via'));assert.ok(routeButton(t).includes('get 192.0.2.10'))
 }
 assert.ok(run('ip route get 192.0.2.10').includes('dev lo'));assert.equal(t.packets,0);
 t.ns=true;t.up=false;assert.equal(run('ip r table local'),'');
 t.up=true;let isolated=run('ip r table local');assert.ok(isolated.includes('127.0.0.1')&&!isolated.includes('eth0'));
 assert.equal(run('ip route show'),'');assert.equal(routeButton(t),'');
 console.log('Local and main IPv4 route tables explain host delivery and stay isolated in an empty network namespace.')
 }


 {
 let saved=JSON.stringify(capture());openTerminal(9,'lab',1);
 let t=activeTerm,run=c=>terminalRun(t,c);
 assert.equal(run('ip -n A route'),'');run(t.prompts[1]);
 for(let left of ['up','down'])for(let right of ['up','down']){
  run('ip -n A link set va '+left);run('ip -n B link set vb '+right);
  for(let [ns,dev,src,dst,up,peer] of [['A','va',1,2,left,right],['B','vb',2,1,right,left]]){
   let cmd='ip -n '+ns+' ',table=run(cmd+'route show');
   assert.equal(table.includes('dev '+dev),up==='up');
   assert.equal(table.includes('linkdown'),up==='up'&&peer==='down');
   let path=run('ip netns exec '+ns+' ip route get 10.0.0.'+dst);
   assert.equal(path.includes('src 10.0.0.'+src),up==='up');
   assert.ok(run(cmd+'r get 198.51.100.7').includes('unreachable'));
   assert.ok(!table.includes('eth0'))
  }
 }
 assert.equal(t.packets,0);modal.close();closeTerminal();
 openTerminal(9,'lab',0);t=activeTerm;
 assert.ok(run('ip -n guest route get 127.0.0.1').includes('unreachable'));
 run('ip -n guest link set lo up');assert.ok(run('ip -n guest route get 127.0.0.1').includes('dev lo'));
 assert.equal(run('ip -n guest route'),'');modal.close();closeTerminal();
 assert.equal(saved,JSON.stringify(capture()));
 console.log('Namespace routing follows both veth endpoints independently and never inherits the host gateway.')
 }


 {
 let before=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(0,'lab',part,9000,part?3:4);let t=activeTerm;
  shellSubmit('python3');for(let line of t.steps.slice(0,6))shellSubmit(line);
  for(let body of ['HELLO','','ABC','FOUR'])shellSubmit('t.sendto(b"'+body+'",s.getsockname())');
  assert.ok(socketQueue(t).includes('Then 5 B → 0 B → 3 B · +1 more'));
  shellSubmit('s.recv(2, socket.MSG_PEEK)');assert.equal(t.python.watch.queue.length,5);
  for(let count of [4,3,2,1,0]){
   shellSubmit(count===4?'s.recv(2)':'s.recvfrom(20)');
   assert.equal(t.python.watch.queue.length,count);
   if(count){
    assert.equal(t.step,6);assert.ok(shellExample(t).includes('recvfrom'));
    assert.ok(t.note.includes('next datagram'));
   }else assert.equal(shellExample(t),'s.close()')
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('UDP queue preview separates datagrams, including empty messages, and guides reads before closing the receiver.')
 }


 {
 let saved=JSON.stringify(capture());
 openTerminal(0,'lab',0,8000,4);let t=activeTerm,box=$('#shellBox'),old=box.setSelectionRange;
 box.setSelectionRange=(a,b)=>{box.selectionStart=a;box.selectionEnd=b};
 shellSubmit('python3');for(let c of t.steps.slice(0,5))shellSubmit(c);
 let cmd='t.sendto(b"8000", ("127.0.0.1", 8000))';
 shellSubmit(cmd);assert.equal(retryDestination(t),null);
 shellSubmit('s.recv(4)');assert.ok(shellGuide(t).includes('Edit port'));
 shellSubmit('ss -lun');assert.ok(shellGuide(t).includes('Edit port'));
 editSocketLine();assert.equal(box.selectionStart,cmd.lastIndexOf('8000'));
 assert.equal(box.value.slice(box.selectionStart,box.selectionEnd),'8000');
 box.value=box.value.slice(0,box.selectionStart)+'9000'+box.value.slice(box.selectionEnd);
 shellSubmit();assert.ok(!retryDestination(t));shellSubmit('s.recv(4)');
 assert.ok($('#shellLog').textContent.includes("b'8000'"));assert.equal(t.packets,2);
 box.setSelectionRange=old;modal.close();closeTerminal();assert.equal(JSON.stringify(capture()),saved);
 console.log('Interactive timeout recovery selects only the UDP destination, even with a matching number in the payload.')
 }


 {
 let before=JSON.stringify(capture());
 for(let port of [8000,9000]){
  openTerminal(0,'lab',0,port,4);let t=activeTerm;
  shellSubmit(t.prompts[0]);
  if(port===8000)assert.ok(udpSendTiles(t).includes('Port 9000')&&udpSendTiles(t).includes('8000'));
  else assert.equal(udpSendTiles(t),'');
  shellSubmit('python3');for(let line of t.steps.slice(0,6))shellSubmit(line);
  let view=udpSendTiles(t);assert.ok(view.includes('4 B')&&view.includes(port===8000?'No listener':'Queued'));
  assert.ok($('#shellNote').innerHTML.includes(view));
  shellSubmit('s.recvfrom(4)');
  if(port===8000)assert.ok(udpSendTiles(t).includes('Port 9000'));else assert.equal(udpSendTiles(t),'');
  shellSubmit('t.sendto(b"",s.getsockname())');assert.ok(udpSendTiles(t).includes('0 B')&&udpSendTiles(t).includes('Queued'));
  shellSubmit('ss -lun');assert.equal(udpSendTiles(t),'');
  shellSubmit('s.recvfrom(1)');assert.equal(udpSendTiles(t),'');
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('UDP send tiles distinguish accepted byte counts, listener state, mismatched receive ports and empty datagrams.')
 }


 {
 let saved=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(1,'lab',part);let t=activeTerm;
  shellSubmit('python3');for(let line of t.steps.slice(0,3))shellSubmit(line);
  shellSubmit('a.shutdown(socket.SHUT_WR)');assert.equal(t.step,4);
  assert.ok(socketQueue(t).includes('write side closed'));assert.ok(!t.python.names.get('a').closed);
  shellSubmit('b.recv(0)');shellSubmit('b.recv(1,socket.MSG_PEEK)');assert.equal(t.step,4);
  shellSubmit('b.recv(2)');assert.equal(t.step,5);
  shellSubmit('b.recv(6)');assert.equal(t.step,6);assert.ok(!t.python.names.get('b').eof);
  shellSubmit('b.recv(0)');assert.ok(!t.python.names.get('b').eof);
  shellSubmit('b.recv(1)');assert.equal(t.step,t.steps.length);assert.ok(t.python.names.get('b').eof);
  assert.ok(!shellGuide(t).includes('a.close()'));
  shellSubmit('a.sendall(b"X")');assert.ok($('#shellLog').textContent.includes('BrokenPipeError'));
  shellSubmit('b.sendall(b"ACK")');shellSubmit('a.recv(3)');assert.ok($('#shellLog').textContent.includes("b'ACK'"));
  assert.equal(t.step,t.steps.length);modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log('Half-closed streams guide reads through EOF and still carry replies in the reverse direction.')
 }


 {
 let saved=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(1,'lab',part);let t=activeTerm;
  shellSubmit('python3');for(let cmd of t.steps.slice(0,3))shellSubmit(cmd);
  assert.ok(shellGuide(t).includes('only the write side'));
  shellWrite(duplexExample(t)[1]);shellSubmit();assert.ok(!duplexExample(t));
  shellSubmit('b.recv(10)');assert.ok(!duplexExample(t));
  shellSubmit('b.recv(1)');assert.ok(shellGuide(t).includes('reply after EOF'));
  shellWrite(duplexExample(t)[1]);shellSubmit();
  assert.ok($('#shellLog').textContent.includes("b'ACK'"));assert.ok(t.note.includes('opposite direction'));
  assert.ok(!duplexExample(t));assert.ok(shellGuide(t).includes('Return to challenge'));
  modal.close();closeTerminal()
 }
 openTerminal(1,'lab',1);let t=activeTerm;
 shellSubmit('python3');for(let cmd of t.steps)shellSubmit(cmd);
 assert.ok(!duplexExample(t)&&shellGuide(t).includes('Return to challenge'));
 modal.close();closeTerminal();assert.equal(JSON.stringify(capture()),saved);

 console.log('Lab 02 offers an editable reverse reply after a write shutdown and a clear return after both stream paths.')
 }


 {
 let saved=JSON.stringify(capture());
 for(let sender of ['a','b']){
  openTerminal(1,'lab',1);let t=activeTerm,peer=sender==='a'?'b':'a';
  shellSubmit('import socket;a,b=socket.socketpair()');assert.equal(duplexTiles(t),'');
  shellSubmit(sender+'.sendall(b"OK")');shellSubmit(sender+'.shutdown(socket.SHUT_WR)');
  let path=sender+' → '+peer+'<strong>';
  assert.ok(duplexTiles(t).includes(path+'Draining'));assert.ok(duplexTiles(t).includes('Open'));
  shellSubmit(peer+'.recv(2)');assert.ok(duplexTiles(t).includes(path+'Check EOF'));
  shellSubmit(peer+'.recv(0)');assert.ok(!duplexTiles(t).includes('EOF seen'));
  shellSubmit(peer+'.recv(1)');assert.ok(duplexTiles(t).includes(path+'EOF seen'));
  shellSubmit(peer+'.shutdown(socket.SHUT_WR)');assert.ok(!duplexTiles(t).includes('Open'));
  shellSubmit(sender+'.recv(1)');assert.equal(duplexTiles(t).split('EOF seen').length,3);
  shellSubmit(sender+'.close()');assert.equal(duplexTiles(t),'');
  modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log('The duplex display tracks each direction independently through draining, zero-length reads and confirmed EOF.')
 }


 {
 for(let remote of [false,true])for(let finished of [false,true]){
  pathHome();state.labStars={};state.labSteps={3:{time:101,taps:[1]}};state.quests={};save();
  visitLab(1,1);openTerminal(1,'lab',1);
  let t=activeTerm; shellWrite('b.recv(6)');
  let other=JSON.parse(storage[key]);other.labSteps[3]={time:102,taps:finished?[1,3,3]:[1,3]};
  if(finished)other.labStars[3]=102;
  if(remote){Object.assign(state,reconcile(capture(),other));storeState()}
  else{storage[key]=JSON.stringify(other);receiveDeviceEvent({key,newValue:storage[key]})}
  let disk=storage[key];
  assert.equal($('#shellBox').value,'b.recv(6)');assert.equal(activeTerm,t);
  assert.equal(labTaps.join(),'1');
  modal.close();modal.onclose();
  assert.equal(activeTerm,null);assert.equal(storage[key],disk);
  assert.equal(labTaps.join(),other.labSteps[3].taps.join());assert.equal(fieldResult.ok,finished);
  assert.equal(!!state.labStars[3],finished);assert.equal(restoring,false);
  if(!finished){assert.ok(eofReady(fieldResult));labAct(3);assert.ok(state.labStars[3])}
 }
 console.log('Terminal Back passively restores a newer lab read or solve without consuming a tap, changing the draft early or writing a save.')
 }


 {
 let tested=0;
 for(let w=12;w<52;w++)for(let j=1;j<=3;j++){
  let job=pathJob(w,j);
  if(job.kind!=='rig'||job.part>1)continue;
  let i=job.index,b=job.part,k='draft'+receipt(w,j),draft='draft'+b;
  trail=job;
  let first=strategies[i].split(' ')[0].split('').map(Number);
  state.research=b?{[i]:{level:1,time:80,v0:first}}:{};state.quests={};save();
  openRig(i,b);openTerminal(i,'rig',b,rx,ry);shellWrite('./experiment 1 1');
  let other=JSON.parse(storage[key]);
  if(w>=36)other.quests[k]={time:Date.now()+100,values:[1,1]};
  else other.research[i]={level:0,...other.research[i],time:Date.now()+100,[draft]:[1,1]};
  if((w+b)%2){Object.assign(state,reconcile(capture(),other));storeState()}
  else{storage[key]=JSON.stringify(other);receiveDeviceEvent({key,newValue:storage[key]})}
  assert.equal($('#shellBox').value,'./experiment 1 1');
  assert.equal(rx,0);assert.equal(ry,0);
  let disk=storage[key];modal.close();modal.onclose();
  assert.equal(rx,1);assert.equal(ry,1);assert.equal(storage[key],disk);
  assert.ok(main.innerHTML.includes('Newer settings restored'));tested++
 }
 assert.equal(tested,80);pathHome();
 console.log('All 80 guided experiment controls refresh on terminal return without rewriting a newer checkpoint.')
 }


 {
 pathHome();state.study={phase:0,time:100,batch:4,margin:2,real:0,hyp:'First hypothesis',setup:'Same machine'};save();
 trail=pathJob(48,3);project();
 openTerminal(11,'study');shellWrite('./compare --help');
 let other=JSON.parse(storage[key]);other.study.hyp='Updated prediction';other.study.time=101;
 let raw=JSON.stringify(other);storage[key]=raw;receiveDeviceEvent({key,newValue:raw});
 assert.equal($('#shellBox').value,'./compare --help');
 modal.close();modal.onclose();
 assert.ok(main.innerHTML.includes('Updated prediction'));assert.equal(storage[key],raw);
 assert.ok($('#studyWarn').textContent.includes('Newer notebook'));
 openTerminal(11,'study');shellWrite('./compare --help');
 let next={study:{...state.study,phase:1,time:102,locked:new Date().toISOString()}};
 Object.assign(state,reconcile(capture(),next));storeState();raw=storage[key];
 assert.equal(activeTerm.plan.phase,0);assert.equal($('#shellBox').value,'./compare --help');
 modal.close();modal.onclose();assert.equal(screen,'outcome');
 assert.ok(main.innerHTML.includes('Study checkpoint passed')&&main.innerHTML.includes('Next'));
 assert.equal(storage[key],raw);assert.equal(state.study.phase,1);pathHome();
 console.log('Study return refreshes updated notebook text and respects a newly locked plan without advancing a second phase.')
 }


 {
 pathHome();state.study={time:101,phase:0,hyp:'Original',setup:'Inputs fixed',batch:4,margin:2,real:0};
 trail=pathJob(48,3);project();
 let other=JSON.parse(storage[key]);other.study.hyp='Different prediction';other.study.time=102;
 let raw=storage[key]=JSON.stringify(other);studyNext();
 assert.equal(state.study.phase,0);assert.equal(state.study.hyp,'Different prediction');
 assert.ok($('#studyWarn').textContent.includes('Newer notebook'));assert.equal(storage[key],raw);
 studyNext();assert.equal(state.study.phase,1);
 trail=pathJob(49,3);project();let d={...state.study,time:state.study.time+1,verdict:0};
 Object.assign(state,reconcile(capture(),{study:d}));storeState();raw=storage[key];
 studySet('verdict',1,true);assert.equal(state.study.verdict,0);assert.equal(raw,storage[key]);
 let next={...d,time:d.time+1,phase:2};delete next.verdict;
 Object.assign(state,reconcile(capture(),{study:next}));storeState();raw=storage[key];
 studyNext();assert.equal(state.study.phase,2);assert.equal(screen,'outcome');assert.equal(storage[key],raw);
 assert.ok(main.innerHTML.includes('Next'));pathHome();
 console.log('A stale notebook cannot lock an unseen plan or grade an answer against the wrong workload.')
 }


 {
 pathHome();state.study={phase:0,time:101,hyp:'Original',setup:'Controls',real:0,margin:2,batch:4};
 trail=pathJob(48,3);project();
 let other=JSON.parse(storage[key]);other.study.hyp='Updated elsewhere';other.study.time=102;
 storage[key]=JSON.stringify(other);studySet('setup','New controls');
 assert.equal(state.study.hyp,'Updated elsewhere');assert.equal(state.study.setup,'New controls');
 assert.ok(main.innerHTML.includes('Updated elsewhere')&&main.innerHTML.includes('New controls'));
 let next={...state.study,time:state.study.time+1,setup:'Other controls'};
 Object.assign(state,reconcile(capture(),{study:next}));storeState();
 let raw=storage[key];studySet('setup','<unsaved>');
 assert.equal(state.study.setup,'Other controls');assert.equal(storage[key],raw);
 assert.ok(modal.open&&modal.innerHTML.includes('&lt;unsaved&gt;')&&!modal.innerHTML.includes('<unsaved>'));
 assert.ok(!JSON.stringify(capture()).includes('unsaved'));modal.close();modal.onclose();pathHome();
 console.log('Separate notebook text fields merge, while conflicting edits remain available locally without overwriting the save.')
 }


 {
 let comparisons=0;
 for(let p=1;p<=4;p++)for(let q=0;q<p;q++)for(let skew of [-100,0,100]){
  let achieved={study:{phase:p,time:200,batch:4,margin:2,real:0,hyp:'Verified',setup:'Controlled',locked:'one'}};
  let older={study:{phase:q,time:200+skew,batch:4,margin:2,real:0,hyp:'Earlier',setup:'Different',locked:q?'two':undefined}};
  for(let result of [reconcile(achieved,older),reconcile(older,achieved)]){
   assert.equal(validSave(result).study.phase,p);assert.equal(result.study.hyp,'Verified');
   assert.equal(result.study.setup,'Controlled');assert.equal(result.study.locked,'one');
   for(let w=48;w<52;w++)assert.equal(yearDone(w,3,result),w-47<=p);
   comparisons++
  }
 }
 let same={study:{phase:1,time:303,locked:'same',verdict:1}},changed={study:{phase:1,time:305,locked:'same',verdict:0}};
 assert.equal(reconcile(same,changed).study.verdict,0);assert.equal(reconcile(changed,same).study.verdict,0);
 console.log(comparisons+' notebook merges retain completed stages across clock skew without splicing two plans together.')
 }


 {
 openTerminal(0,'lab',0);
 let box=$('#shellBox'),nl=String.fromCharCode(10);
 for(let n of [1,2,3,7,8,90,2,1]){
  box.value=Array(n).fill('import socket').join(nl);
  shellSize(box);assert.equal(box.rows,Math.min(n+1,8));assert.equal(box.value.split(nl).length,n)
 }
 box.value='ip -br addr'+nl+'ip -br addr'+nl+'ip -br addr';
 shellSize(box);shellSubmit();assert.equal(box.rows,2);
 shellHistory(-1);assert.equal(box.rows,4);shellHistory(1);assert.equal(box.rows,2);
 closeTerminal();modal.close();
 console.log('Multiline input expands, shrinks and restores with shell history.')
 }


 {
 for(let part of [0,1]){
  openTerminal(1,'lab',part);
  let t=activeTerm;
  for(let x of t.steps.slice(0,4))shellSubmit(x);
  assert.ok(shellGuide(t).includes('First read · 6 B queued'));
  shellSubmit('b.recv(1, socket.MSG_PEEK)');
  assert.ok(shellGuide(t).includes('6 B queued'));
  shellSubmit('b.recv(1)');
  assert.ok(shellGuide(t).includes('Read more · 5 B queued'));
  shellSubmit('b.recv(5)');
  assert.ok(shellGuide(t).includes(part?'Check EOF · queue drained':'Check EOF'));
  shellSubmit('b.recv(1)');
  assert.ok(!shellGuide(t).includes('Check EOF'));
  assert.ok(shellGuide(t).includes('Return to challenge'));
  modal.close();closeTerminal()
 }
 console.log('Both stream challenges label queued reads and the distinct EOF check after custom splits.')
 }


 {
 for(let part of [0,1]){
  openTerminal(0,'lab',part);
  let t=activeTerm;
  shellSubmit('import socket');assert.ok(shellGuide(t).includes('Insert 2/9'));
  shellSubmit('left,right=socket.socketpair()');
  assert.ok(!shellGuide(t).includes('Insert 2/9'));assert.ok(shellGuide(t).includes('ss -xan'));
  shellSubmit('left.sendall(b"ABC")');shellSubmit('left.close()');
  assert.equal(alternateQueue(t)[1],'right.recv(2)');
  for(let i=0;i<2;i++)shellSubmit(alternateQueue(t)[1]);
  assert.equal(alternateQueue(t)[1],'right.recv(1)');
  shellSubmit(alternateQueue(t)[1]);assert.ok(shellGuide(t).includes('Stream EOF observed'));
  shellSubmit('exit()');assert.ok(!alternateQueue(t));
  modal.close();closeTerminal();
  openTerminal(1,'lab',part);t=activeTerm;
  for(let x of ['import socket','srv=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)','srv.bind(("127.0.0.1",9000))','tx=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)','tx.sendto(b"ABC",srv.getsockname())'])shellSubmit(x);
  assert.ok(!shellGuide(t).includes('socketpair()'));
  assert.equal(alternateQueue(t)[1],'srv.recvfrom(3)');
  shellSubmit(alternateQueue(t)[1]);assert.equal(t.python.watch.queue.length,0);
  shellSubmit('reset');assert.ok(!alternateQueue(t));
  modal.close();closeTerminal()
 }
 console.log('Alternate socket practice follows active variable names, queued data, EOF and reset in Labs 01 and 02.')
 }


 {
 for(let i of [0,1]){
  openTerminal(i,'lab',1);let t=activeTerm;
  shellSubmit('import socket');shellSubmit('writer,reader=socket.socketpair()');
  assert.equal(alternateQueue(t)[1],'writer.sendall(b"KERNEL")');
  shellSubmit(alternateQueue(t)[1]);shellSubmit('writer.close()');
  assert.ok(shellGuide(t).includes('reader.recv(2)'));
  shellSubmit('reader.recv(6)');assert.ok(shellGuide(t).includes('reader.recv(1)'));
  shellSubmit('reader.recv(1)');assert.ok(shellGuide(t).includes('Return to challenge'));
  shellSubmit('reset');shellSubmit('import socket');
  shellSubmit('receiver=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)');
  shellSubmit('receiver.bind(("127.0.0.1",9000))');
  shellSubmit('client=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)');
  shellSubmit('client.sendto(b"FIVE!",receiver.getsockname())');
  assert.ok(shellGuide(t).includes('receiver.recvfrom(5)'));
  modal.close();closeTerminal()
 }
 console.log('Custom socket names keep working within the original lab as well as across transport types.')
 }


 {
 for(let option of ['','read.setblocking(False)','read.settimeout(1)']){
  openTerminal(1,'lab',1);
  let t=activeTerm;
  for(let line of ['import socket','write,read=socket.socketpair()','write.sendall(b"AB")','read.recv(2)'])shellSubmit(line);
  assert.equal(alternateQueue(t)[1],'write.shutdown(socket.SHUT_WR)');
  if(option)shellSubmit(option);
  shellSubmit('read.recv(1)');
  assert.ok(!t.python.watch.eof);
  assert.ok(shellGuide(t).includes('End writes'));
  shellSubmit(alternateQueue(t)[1]);assert.equal(alternateQueue(t)[1],'read.recv(1)');
  shellSubmit(alternateQueue(t)[1]);assert.ok(t.python.watch.eof);
  shellSubmit('read.sendall(b"ACK")');assert.equal(t.python.watch.buf,'ACK');
  modal.close();closeTerminal()
 }
 console.log('Custom streams can reach EOF after draining an open writer across blocking, timed and nonblocking reads.')
 }


 {
 let before=JSON.stringify(capture());
 for(let i of [0,1]){
  openTerminal(i,'lab',0);
  let t=activeTerm,create='=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)';
  for(let line of ['import socket','inbox'+create,'inbox.bind(("localhost",9100))','courier'+create])shellSubmit(line);
  let send='courier.sendto(b"8000", ("localhost", 8000))';
  shellSubmit(send);assert.ok(!customPortRetry(t));
  shellSubmit('inbox.recvfrom(4)');shellSubmit('ss -lun');
  let r=customPortRetry(t);
  assert.equal(r.code,send);assert.equal(r.from,send.lastIndexOf('8000'));
  assert.ok(shellGuide(t).includes('Edit port'));
  shellSubmit(send.slice(0,r.from)+'9100'+send.slice(r.to));
  assert.ok(!customPortRetry(t));assert.equal(t.python.watch.queue[0][0],'8000');
  shellSubmit('inbox.recvfrom(4)');shellSubmit(send);shellSubmit('inbox.recvfrom(4)');
  assert.ok(customPortRetry(t));shellSubmit('courier'+create);assert.ok(!customPortRetry(t));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('Wrong-port edits select only the destination on custom UDP sends and expire on socket replacement.')
 }


 {
 for(let op of ['send','sendall']){
  openTerminal(0,'lab',1);
  let t=activeTerm;
  for(let x of t.steps.slice(0,5))shellSubmit(x);
  let rx=t.python.names.get('s'),tx=t.python.names.get('t'),nl=String.fromCharCode(10);
  shellSubmit('t.'+op+'(b"A,B", s.getsockname())'+nl+'s.recvfrom(3)');
  assert.equal(rx.queue.length,0);assert.ok(!tx.port);
  assert.ok($('#shellLog').textContent.includes('TypeError'));
  assert.equal(t.repair.method,'sendto');
  assert.ok(t.repair.code.includes('s.recvfrom(3)'));
  shellSubmit(t.repair.code);assert.ok($('#shellLog').textContent.includes("b'A,B'"));assert.equal(rx.queue.length,0);
  shellSubmit('t.'+op+'(b"B")');assert.ok($('#shellLog').textContent.includes('Destination address required'));
  shellSubmit('t.'+op+'(b"B", ("127.0.0.1", 9000))');assert.equal(t.repair.method,'sendto');assert.equal(rx.queue.length,0);
  modal.close();closeTerminal()
 }
 console.log('UDP send and sendall reject address tuples before delivery and offer a runnable sendto correction.')
 }


 {
 openTerminal(1,'lab',1);let t=activeTerm;
 shellSubmit('import socket;a,b=socket.socketpair();a.sendall(b"KE")');
 let peer=t.python.names.get('b');
 for(let line of ['a.send(b"A,B",("localhost",9000))','a.sendall(b"A,B",("127.0.0.1",9000))','a.sendto(b"A,B")','a.sendto(b"A,B",("127.0.0.1",9000))']){
  shellSubmit('print('+line+')');
  assert.equal(peer.buf,'KE');assert.ok(t.note.includes('already has a peer'));
  assert.equal(t.repair.code,line.includes('sendall')?'print(a.sendall(b"A,B"))':'print(a.send(b"A,B"))')
 }
 shellSubmit(t.repair.code);assert.equal(peer.buf,'KEA,B');
 shellSubmit('a.send(b"X",9999)');assert.equal(peer.buf,'KEA,B');assert.ok(t.note.includes('flags'));
 shellSubmit('a.send(b"Y",0)');assert.equal(peer.buf,'KEA,BY');
 modal.close();closeTerminal();
 console.log('Stream send errors retain queued bytes and preserve payload commas and print wrappers in corrections.')
 }


 {
 for(let lab of [0,1]){
  openTerminal(lab,'lab',0);let t=activeTerm;
  for(let x of t.steps.slice(0,lab?3:6))shellSubmit(x);
  let name=lab?'a':'s',s=t.python.names.get(name);
  for(let method of ['gettimeout','getblocking',...(lab?[]:['getsockname']),'close']){
   shellSubmit(name+'.'+method+'(1)');
   assert.ok($('#shellLog').textContent.includes('TypeError'));
   assert.equal(t.repair.code,name+'.'+method+'()');
   assert.ok(!s.closed);assert.ok(!s.shut);
   if(lab)assert.equal(s.peer.buf,'KERNEL');else assert.equal(s.queue.length,1)
  }
  shellSubmit(t.repair.code);assert.ok(s.closed);
  if(lab){shellSubmit('b.recv(6)');assert.ok(!s.peer.eof);shellSubmit('b.recv(1)');assert.ok(s.peer.eof)}
  else assert.ok(!t.python.ports.has(9000));
  modal.close();closeTerminal()
 }
 console.log('An invalid close or getter leaves the socket open, preserving both UDP and stream data until correction.')
 }


 {
 openTerminal(0,'lab',1);let t=activeTerm;
 for(let x of t.steps.slice(0,5))shellSubmit(x);
 let send=msg=>'t.sendto(b"'+msg+'",s.getsockname())';
 shellSubmit([send('HELLO'),send('<NEXT>'),send(''),'s.recvfrom(2,socket.MSG_PEEK)','s.recvfrom(3)','s.recvfrom(8)','s.recvfrom(2)'].join(';'));
 let r=t.replay.reads;
 assert.ok(r[0].caption.includes('Still first · 5 B · HELLO')&&r[0].caption.includes('2 more'));
 assert.equal(r[1].cells[2][1],'LO');
 assert.ok(r[1].caption.includes('Next message · 6 B · <NEXT>'));
 replayMoment(1);let view=$('#traceValues').innerHTML;
 assert.ok(view.includes('&lt;NEXT&gt;')&&!view.includes('<NEXT>'));
 assert.ok(r[2].caption.includes("Next message · 0 B · b''"));
 assert.ok(!r[3].caption.includes('Next message'));assert.equal(t.python.watch.queue.length,0);
 modal.close();closeTerminal();
 console.log('UDP replay distinguishes a discarded suffix from the next independent message, including peek and empty packets.')
 }


 {
 let before=JSON.stringify(capture());
 for(let lab of [0,1])for(let [mode,result] of [['None','Would block'],['0','EAGAIN'],['2','Timeout']]){
  openTerminal(lab,'lab',1);let t=activeTerm;
  let setup=t.steps.slice(0,lab?3:6),receiver=lab?'b':'s',read=receiver+'.recv(8)';
  let script=setup.concat(receiver+'.settimeout('+mode+')',read,read).join(';');
  shellSubmit(script);
  assert.equal(t.replay.count,1);assert.equal(t.replay.at,1);
  assert.equal(t.replay.reads[1].cells[1][1],result);
  assert.ok(t.replay.reads[1].caption.includes(lab?'not EOF':'No datagram'));
  replayMoment(0);assert.ok($('#traceValues').innerHTML.includes(lab?'KERNEL':'HELLO'));
  replayMoment(1);assert.ok($('#traceValues').innerHTML.includes(result));
  shellSubmit(lab?'a.close()':'t.sendto(b"",s.getsockname())');shellSubmit(read);
  assert.ok(!t.replay);assert.ok(t.note.includes(lab?'stream EOF':'empty UDP'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('Multi-read replay retains successful bytes and distinguishes timeout, EAGAIN and blocking from EOF or empty UDP.')
 }


 {
 openTerminal(1,'lab',1);
 let t=activeTerm;
 shellSubmit('import socket;a,b=socket.socketpair();a.sendall(b"ABC");print(b.recv(1,socket.MSG_PEEK));b.recv(3);b.recv(1)');
 for(let [j,call] of ['b.recv(1,socket.MSG_PEEK)','b.recv(3)','b.recv(1)'].entries()){
  replayMoment(j);
  assert.ok($('#traceValues').innerHTML.includes('Statement '+(j+4)+' · '+call));
  assert.equal($('#tracePosition').textContent,'Read '+(j+1)+' / 3')
 }
 shellSubmit('a.close();b.recv(1);b.recv(1)');replayMoment(0);
 assert.ok($('#traceValues').innerHTML.includes('Statement 2 · b.recv(1)'));
 modal.close();closeTerminal();
 console.log('Each read replay maps the event to its Python statement, including peek, repeated EOF checks and blocking reads.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(2,'lab',1);let t=activeTerm;
 let count=0;
 for(let frame of [0,5,6,8,65535])for(let start of [0,4092,4095,4096,8184]){
  shellSubmit(pageExample(start,frame,8));
  let html=memoryTiles(t);
  assert.equal(html.split('aria-pressed="true"').length,2);
  for(let v=start;v<start+8;v++){
   let page=Math.floor(v/4096),f=page?frame:5,offset=v%4096;
   inspectByte(v);let math=$('#memMath').innerHTML;
   assert.ok(math.includes('Virtual '+v+' = page '+page+' × 4096 + '+offset));
   assert.ok(math.includes('Physical '+(4096*f+offset)+' = frame '+f+' × 4096 + '+offset));
   count++
  }
 }
 let previous=$('#memMath').innerHTML;inspectByte(-1);assert.equal($('#memMath').innerHTML,previous);
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(count+' selectable virtual bytes translate across adjacent, aliased, distant and edge frames without save writes.')
 }


 {
 let rect=(top,bottom)=>({getBoundingClientRect:()=>({top,bottom})});
 let panel=rect(10,550);panel.scrollTop=0;
 revealMath(panel,rect(345,389),rect(566,646));assert.equal(panel.scrollTop,104);
 revealMath(panel,rect(241,285),rect(462,542));assert.equal(panel.scrollTop,104);
 revealMath(panel,rect(82,126),rect(533,613));assert.equal(panel.scrollTop,116);
 revealMath(panel,rect(48,92),rect(567,647));assert.equal(panel.scrollTop,116);
 console.log('Byte selection reveals offscreen math within the terminal while keeping the chosen byte below the sticky header.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(3,'lab',1);let t=activeTerm,count=0;
 for(let order of ['!','>','<'])for(let bytes of ['0800','8100','86dd','0000','ffff','00ff','ff00','1212']){
  shellSubmit(frameExample('000102030405060708090a0b'+bytes,14,12,order));
  let html=decodeTiles(t),log=$('#shellLog').textContent;
  assert.equal(html.split('aria-pressed="true"').length,2);
  for(let high of [0,1]){
   compareHigh(high);let math=$('#wireMath').innerHTML;
   let hex=high?bytes.slice(2)+bytes.slice(0,2):bytes;
   assert.ok(math.includes('0x'+hex));assert.ok(math.endsWith(' = '+parseInt(hex,16)));
   assert.equal($('#shellLog').textContent,log);assert.equal(t.decoded.order,order);count++
  }
 }
 shellSubmit(frameExample('000102030405060708090a0b0800',13,12,'!'));
 assert.ok(!decodeTiles(t).includes('compareHigh'));
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(count+' high-byte comparisons leave the original script output intact and disable comparison on short captures.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 openTerminal(5,'lab',1);let t=activeTerm;
 for(let bound of [33,34])for(let ge of [true,false])for(let marker of [0,7,8,255]){
  boundaryTrace(t,bound,ge,marker,true);
  let html=boundaryTiles(t);
  assert.equal(html.split('aria-pressed="true"').length,2);
  for(let j=0;j<3;j++){
   let n=33+j;
   inspectGuard(j);let message=$('#guardMath').innerHTML;
   assert.ok(message.includes('0–'+(n-1)));
   if(n<bound+Number(ge))assert.ok(message.includes('before reading'));
   else if(n===33)assert.ok(message.includes('rejects'));
   else assert.ok(message.includes(marker===7?'→ DROP':'→ PASS'));
   count++
  }
 }
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(count+' guard explanations distinguish rejected reads, early returns and marker verdicts across 33–35 bytes.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(4,'lab',0);let t=activeTerm;
 for(let cmd of ['./check-r0 unset','./check-r0 1','./check-r0 2','sudo ./run']){
  shellSubmit(cmd);let code=t.program.code,log=$('#shellLog').textContent;
  assert.equal(programTiles(t).split('aria-pressed="true"').length,2);
  inspectRegister(0);assert.ok($('#registerMath').textContent.includes(code?'r0 = '+code:'writing 0'));
  inspectRegister(1);assert.ok($('#registerMath').textContent.includes(code?'load time':'R0 !read_ok'));
  inspectRegister(2);assert.ok($('#registerMath').textContent.includes(code===1?'XDP_DROP':code===2?'XDP_PASS':'No program ran'));
  assert.equal($('#shellLog').textContent,log)
 }
 assert.equal(t.program.origin,'gate.o');modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('R0, load and frame inspections distinguish unset from numeric zero and verification from delivery.')
 }


 {
 openTerminal(6,'lab',0);let t=activeTerm;
 for(let i of [0,1]){
  let j=1-i;
  shellSubmit('./counter shared r'+i+' r'+j+' w'+i+' w'+j);
  let r=t.replay,stale=counterMoment(r,3),loss=counterMoment(r,4);
  assert.equal(stale.cells[j][1],'Stale 10');assert.ok(stale.cells[j][2]);assert.equal(stale.cells[2][1],11);
  assert.ok(loss.caption.includes('CPU '+j+' overwrote 11 with 11'));
  assert.ok(loss.sourceCall.endsWith('w'+j));
  shellSubmit('./counter shared r'+i+' w'+i+' r'+j+' w'+j);
  assert.ok(counterMoment(t.replay,4).caption.includes('Both increments survived'));
  assert.ok(!$('#shellLog').textContent.split('./counter shared').pop().includes('Reset'));
  assert.ok(labEngine(6,0,[i,i+2,j,j+2]).problem)
 }
 for(let events of ['','0','1 1 0','0 0 1 1 1']){
  let out=terminalRun(t,'./counter slots '+events+' sum');
  assert.ok(!out.includes('Check both slots'));
  assert.ok(!counterMoment(t.replay,t.replay.count).cells[2][2])
 }
 modal.close();closeTerminal();
 console.log('Counter replay marks the stale CPU before a lost write and keeps free-form sums separate from mission grading.')
 }


 {
 let saved=JSON.stringify(capture()),checks=0;
 openTerminal(7,'lab',1);let t=activeTerm;
 for(let cap of [0,1,4,16,99999])for(let budget of [0,2,18]){
  let frames=burstSeries(cap,budget,[0,8,4,20,0]);
  t.replay={frames,unit:'Burst',count:frames.length-1};
  for(let k=1;k<frames.length;k++){
   replayMoment(k);
   let f=frames[k],start=frames[k-1].used,fill=Math.min(cap,start+f.n);
   for(let j=0;j<3;j++){
    inspectBurst(j);let output=$('#burstState').innerHTML;
    assert.ok(output.includes('Queue '+[start,fill,Math.max(0,fill-budget)][j]+'/'+cap+' ·'));
    assert.ok(!output.includes('NaN')&&!output.includes('Infinity'));
    assert.equal(t.replay.at,k);checks++
   }
  }
  replayMoment(0);assert.ok(!$('#traceValues').innerHTML.includes('inspectBurst'));
  t.replay.compare=true;replayMoment(1);assert.ok(!$('#traceValues').innerHTML.includes('inspectBurst'))
 }
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log(checks+' queue phases show occupancy before arrival, at admission and after draining, including zero capacity.')
 }


 {
 let saved=JSON.stringify(capture()),checks=0;
 for(let part of [0,1]){
  openTerminal(8,'lab',part);let t=activeTerm;
  for(let cmd of ['pahole -C stats build-a.o',...(part?['pahole -C stats build-b.o']:[]),'./read-field 0','./read-field 4','./read-field 8','./read-field count']){
   shellSubmit(cmd);
   let log=$('#shellLog').textContent,original=JSON.stringify(t.layoutView);
   for(let [row,r] of t.layoutView.rows.entries())for(let [i,name] of r.layout.entries()){
    inspectField(row,i);
    let view=$('#fieldMatch').innerHTML;
    for(let b of t.layoutView.rows)assert.ok(view.includes('Build '+b.build+' · '+name+' at byte '+(4*b.layout.indexOf(name))));
    if(t.layoutView.rows.length===2)assert.ok(view.includes('points to '+t.layoutView.rows[1-row].layout[i]));
    else assert.ok(view.includes('bytes '+4*i+'–'+(4*i+3)));
    assert.equal($('#shellLog').textContent,log);assert.equal(JSON.stringify(t.layoutView),original);
    checks++
   }
  }
  modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(checks+' field inspections follow names across layouts without changing original reads or inventing metadata values.')
 }


 {
 let before=JSON.stringify(capture()),checks=0;
 for(let part of [0,1]){
  openTerminal(9,'lab',part);let t=activeTerm;
  let sequence=part?['ip netns list',pairCmd,'ip -n A link set va up','ip -n B link set vb up','ip -n A link set va down']:['ip netns list','ip -n guest link set lo up','ip -n guest link set lo down'];
  for(let cmd of sequence){
   shellSubmit(cmd);let initial=JSON.stringify(t.net);
   for(let i=0;i<3;i++){
    inspectLink(i);let [line,note]=linkEvidence(t,i);
    assert.ok($('#linkInfo').innerHTML.includes('Insert · '+line));
    assert.equal(JSON.stringify(t.net),initial);
    let result=terminalRun(t,line);
    assert.ok(!result.includes('command not found')&&!result.includes('Practice command'));
    if(note.includes('NO-CARRIER'))assert.ok(result.includes('NO-CARRIER'));
    if(note.includes('LOWER_UP'))assert.ok(result.includes('LOWER_UP'));
    assert.equal(JSON.stringify(t.net),initial);shellSubmit('ip netns list');checks++
   }
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log(checks+' namespace inspections offer read-only evidence for isolated loopback and virtual link carrier states.')
 }


 {
 let saved=JSON.stringify(capture());
 openTerminal(10,'lab',1);let t=activeTerm;
 for(let token of ['free','done','fill','rx','app','tx']){
  shellSubmit('./handoff fill rx app tx '+token);
  assert.ok(t.note.includes('Hold A in TX')&&!t.note.includes('Completion next'));
  assert.equal(handoffMoment(t.replay,5).cells[2][1],'Use B');
  assert.ok($('#traceValues').innerHTML.includes('TX pending'))
 }
 shellSubmit('./handoff fill rx app tx B fill rx A done free');
 let r=t.replay;
 for(let [at,name] of ['Free pool','Kernel can fill','Ready for app','App holds it','TX pending'].entries()){
  assert.ok(handoffMoment(r,at).bar.includes('<b>A</b>'+name))
 }
 assert.ok(handoffMoment(r,7).bar.includes('<b>B</b>Ready for app'));
 assert.ok(handoffMoment(r,9).bar.includes('Ready to reclaim'));
 assert.ok(handoffMoment(r,10).bar.includes('<b>A</b>Free pool'));
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log('AF_XDP replay identifies ownership at each stage and consistently directs premature A handoffs to B during overlap practice.')
 }


 {
 let saved=JSON.stringify(capture()),checks=0;
 openTerminal(11,'lab',1);let t=activeTerm;
 shellSubmit(statsExample([100,120,90,111,105],[104,125,93,151,109],'median'));
 let log=$('#shellLog').textContent;
 for(let n=1;n<=5;n++){
  replayMoment(n);
  let values=$('#traceValues').innerHTML;
  assert.equal(values.split('class="midGap"').length-1,n%2?1:2);
  let expected=[2,0,4,1,3].filter(i=>i<n);
  for(let j=0;j<n;j++){
   inspectGap(j);assert.ok($('#gapDetail').textContent.startsWith('Pair '+(expected[j]+1)+' ·'));
   assert.equal(t.replay.at,n);checks++
  }
 }
 assert.equal(log,$('#shellLog').textContent);
 shellSubmit('./pairs AB BA');inspectGap(0);assert.ok($('#gapDetail').textContent.includes('Pair 2 · BA'));
 shellSubmit(statsExample([9,8],[0,4],'median'));inspectGap(0);assert.ok($('#gapDetail').textContent.includes('= -9 ns'));
 replayMoment(0);assert.ok(!$('#traceValues').innerHTML.includes('inspectGap'));
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log(checks+' sorted gap selections preserve pair identity through tied values, reversed order and negative differences.')
 }


 {
 let before=JSON.stringify(capture()),menus=0;
 for(let lab=0;lab<12;lab++)for(let part of [0,1]){
  openTerminal(lab,'lab',part);
  let t=activeTerm;
  let check=menu=>{
   let top=menu.split('<details')[0];assert.equal(top.split('<button').length,2);
   assert.ok(menu.includes('<summary>More commands</summary>'));assert.ok(menu.includes('help'));
   menus++
  };
  check(t.shellMenu);
  for(let b of t.menuButtons)assert.ok(t.shellMenu.includes(b));
  shellInsert(0);shellSubmit();
  if(!t.python)check(shellGuide(t));
  shellSubmit('reset');assert.equal(shellGuide(t),t.shellMenu);
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),before);
 console.log(menus+' terminal menus present one suggested action and keep all original samples available under More commands.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 for(let lab of [0,1])for(let part of [0,1]){
  openTerminal(lab,'lab',part);let t=activeTerm;
  shellSubmit('python3');
  for(let line of t.steps){
   let menu=shellGuide(t),main=menu.split('<details')[0];
   assert.equal(main.split('<button').length,2);
   assert.ok(menu.includes('Exit Python')&&menu.includes('help'));
   if(!lab&&part&&line==='s.close()'){
    assert.ok(main.includes('Insert resend'));
    shellSubmit(resendExample(t));assert.ok(shellGuide(t).split('<details')[0].includes('s.close()'))
   }
   shellSubmit(line);count++
  }
  if(lab&&!part){assert.ok(shellGuide(t).split('<details')[0].includes('Return to challenge')&&shellGuide(t).split('<details')[1].includes('Check EOF'));shellSubmit('b.recv(1)')}
  assert.ok(shellGuide(t).split('<details')[0].includes('Return to challenge'));
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),before);
 console.log(count+' Python guide steps prioritize recovery and return to the challenge with one primary choice.')
 }


 {
 let count=0;
 for(let lab of [0,1])for(let part of [0,1]){
  openTerminal(lab,'lab',part);let t=activeTerm;shellSubmit('python3');
  for(let line of t.steps){
   let label=pythonPurpose(t,t.python.names.get('b')),menu=shellGuide(t);
   assert.ok(label&&menu.includes(label)&&menu.includes('<code>'+esc(line)+'</code>'));
   if(line.includes('bind('))assert.ok(label.includes('local port'));
   if(line.includes('sendto('))assert.ok(label.includes('datagram'));
   if(line==='a.close()')assert.ok(label.includes('queued'));
   shellSubmit(line);count++
  }
  modal.close();closeTerminal()
 }
 console.log(count+' Python suggestions explain the next operation above the exact editable statement.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let [mode,timeout] of [['setblocking(False)',0],['setblocking(True)',null],['settimeout(0.125)',0.125],['settimeout(None)',null],['settimeout(0)',0],['settimeout(3)',3]]){
  openTerminal(0,'lab',0,8000,4);
  let t=activeTerm;
  for(let x of t.steps.slice(0,3))shellSubmit(x);
  shellSubmit('s.settimeout(-1)');assert.equal(t.step,3);
  shellSubmit('s.'+mode);
  assert.equal(t.step,4);assert.equal(shellExample(t),t.steps[4]);
  for(let x of t.steps.slice(4,7))shellSubmit(x);
  assert.equal(t.python.names.get('s').timeout??null,timeout);
  let out=$('#shellLog').textContent;
  assert.ok(out.includes(timeout===null?'Waiting for a datagram':timeout===0?'BlockingIOError':'TimeoutError'));
  assert.ok(shellGuide(t).includes('Edit port'));
  modal.close();closeTerminal();count++
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' custom receive modes advance the UDP guide without replacing the chosen timeout or blocking behavior.')
 }


 {
 let saved=JSON.stringify(capture()),checks=0;
 for(let port of [9000,9200])for(let width of [1,3,8]){
  openTerminal(0,'lab',1,9000,width);let t=activeTerm;
  for(let x of t.steps.slice(0,5))shellSubmit(x.replace('9000',String(port)));
  assert.ok(pythonPurpose(t).includes('listener on '+port));
  shellSubmit('t.sendto(b"ALERT",s.getsockname())');
  shellSubmit('t.sendto(b"",s.getsockname())');
  assert.ok(pythonPurpose(t).includes('5 B message · '+width+' B buffer'));
  shellSubmit('s.recvfrom(1,socket.MSG_PEEK)');
  assert.ok(pythonPurpose(t).includes('5 B message'));
  shellSubmit('s.recvfrom(4)');
  assert.ok(pythonPurpose(t).includes('0 B message'));
  assert.equal(t.python.names.get('s').queue.length,1);checks++;
  modal.close();closeTerminal()
 }
 for(let [command,mode] of [['setblocking(False)','nonblocking'],['settimeout(None)','blocking'],['settimeout(0.5)','0.5 s timeout']]){
  openTerminal(0,'lab',0,8000,4);let t=activeTerm;
  for(let x of [...t.steps.slice(0,3),'s.'+command,...t.steps.slice(4,6)])shellSubmit(x);
  assert.equal(pythonPurpose(t),'Read empty queue · '+mode);
  modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(checks+' port and buffer combinations distinguish an empty UDP message from an empty queue in the next-read prompt.')
 }


 {
 let saved=JSON.stringify(capture()),checks=0;
 for(let i=0;i<24;i++)for(let p of [0,1]){
  let a=0,b=0,r=rig(i,p,0,0),seen=new Set();
  for(let k=0;k<r.opts.length*r.alts.length;k++){
   assert.ok(a>=0&&a<r.opts.length&&b>=0&&b<r.alts.length);
   assert.ok(!seen.has(a+','+b));seen.add(a+','+b);
   let [x,y]=nextSetting({a,b,r});assert.ok((x===a)!==(y===b));a=x;b=y;checks++
  }
  assert.equal(a,0);assert.equal(b,0);
  openTerminal(i,'rig',p,0,0);let t=activeTerm;
  shellSubmit('./experiment 0 0');let menu=shellGuide(t);
  assert.equal(menu.split('<details')[0].split('<button').length,2);
  assert.equal(menu.split('Try ').length,3);
  modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(checks+' experiment settings form single-control comparisons, with one recommendation and a secondary option.')
 }


 {
 let before=JSON.stringify(capture()),checks=0;
 for(let i=0;i<24;i++)for(let part of [0,1]){
  let a=0,b=0,r=rig(i,part,0,0);
  for(let k=0;k<r.opts.length*r.alts.length;k++){
   let [x,y]=nextSetting({a,b,r}),q=rig(i,part,x,y);
   let run={trials:[{a,b,r},{a:x,b:y,r:q}]};
   let previous=experimentMoment(run,0),current=experimentMoment(run,1);
   for(let j=0;j<3;j++){
    assert.ok(!previous.cells[j][3]);
    let change=current.cells[j][3],diff=q.readings[j][1]-r.readings[j][1];
    assert.equal(q.readings[j][0],r.readings[j][0]);
    assert.ok(diff===0?change==='Same':Math.abs(Number(change)-diff)<0.00051);
    if(diff>0)assert.ok(change.startsWith('+'));checks++
   }
   a=x;b=y;r=q
  }
 }
 openTerminal(0,'rig',0,0,0);let t=activeTerm;
 shellSubmit('./experiment 0 0');shellSubmit('./experiment 0 1');
 assert.ok($('#traceValues').innerHTML.includes('+6')&&$('#traceValues').innerHTML.includes('Same'));
 replayMoment(0);assert.ok(!$('#traceValues').innerHTML.includes('trialChange'));
 shellSubmit('./experiment 2 2');assert.ok($('#traceValues').innerHTML.includes('Both controls changed'));
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(checks+' signed reading differences match the underlying experiment models and stay off baseline replays.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 for(let i=0;i<24;i++)for(let p of [0,1]){
  openTerminal(i,'rig',p,0,0);let t=activeTerm;
  shellSubmit('./experiment 0 0');let first=t.lastTrial;
  shellSubmit('./experiment 1 1');let second=t.lastTrial;
  replayMoment(0);assert.equal(t.lastTrial,second);
  assert.ok($('#traceValues').innerHTML.includes('Baseline'));
  let [x,y]=nextSetting(first);
  assert.ok($('#shellChoices').innerHTML.includes('./experiment '+x+' '+y));
  shellSubmit('./experiment '+x+' '+y);
  assert.equal(t.replay.trials[0],first);
  assert.ok(!experimentMoment(t.replay,1).caption.includes('Both controls changed'));
  let latest=t.lastTrial;
  replayMoment(0);replayMoment(1);shellSubmit('./experiment 1 1');
  assert.equal(t.replay.trials[0],latest);
  replayMoment(0);shellSubmit('reset');assert.ok(!t.selectedTrial&&!t.lastTrial);
  modal.close();closeTerminal();count++
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log(count+' experiment replays use the displayed settings for recommendations and the next comparison, including rewind and reset.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let i=0;i<24;i++)for(let part of [0,1]){
  openTerminal(i,'rig',part,0,0);let t=activeTerm,r=rig(i,part,0,0);
  let a=r.opts.length-1,b=r.alts.length-1;
  shellSubmit('./experiment 0 0');shellSubmit('./experiment '+a+' '+b);
  let menu=shellGuide(t);
  assert.ok(menu.includes('Restore '+esc(r.one)+' to '+esc(String(r.opts[0]))));
  assert.ok(menu.includes('Restore '+esc(r.two)+' to '+esc(String(r.alts[0]))));
  assert.ok(menu.includes('./experiment 0 '+b)&&menu.includes('./experiment '+a+' 0'));
  replayMoment(0);assert.ok(!shellGuide(t).includes('Restore '));
  replayMoment(1);shellSubmit('./experiment 0 '+b);
  assert.ok(!shellGuide(t).includes('Restore '));
  assert.ok(!experimentMoment(t.replay,1).caption.includes('Both controls changed'));
  modal.close();closeTerminal();count++
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' mixed comparisons offer both controlled reruns, each restoring exactly one prior setting.')
 }


 {
 let count=0;
 for(let w=12;w<52;w++)for(let j=1;j<=3;j++){
  let job=pathJob(w,j);if(job.kind!=='rig'||job.part>1)continue;
  let i=job.index,p=job.part;
  trail=job;state.research=p?{[i]:{level:1,time:80,v0:[0,0]}}:{};state.quests={};save();
  openRig(i,p);
  let r=rig(i,p,0,0),good;
  for(let a=0;a<r.opts.length;a++)for(let b=0;b<r.alts.length;b++)if(rig(i,p,a,b).ok)good=[a,b];
  let disk=storage[key];
  openTerminal(i,'rig',p,rx,ry);shellSubmit('./experiment '+good.join(' '));modal.close();modal.onclose();
  assert.equal(storage[key],disk);assert.equal(rx,0);assert.equal(ry,0);
  assert.ok(main.innerHTML.includes('Passing terminal trial'));
  rigChoice(0,good[0]);rigChoice(1,good[1]);
  assert.ok(main.innerHTML.includes('Settings match. Tap Test settings'));
  assert.equal(stageOf(i),p);assert.ok(!yearDone(w,j));
  if(w===12&&j===1){
   assessRig();assert.ok(yearDone(w,j));assert.ok(!rigTarget)
  }else{
   openTerminal(i,'rig',p,rx,ry);shellSubmit('reset');modal.close();modal.onclose();
   assert.ok(!main.innerHTML.includes('Passing terminal trial'))
  }
  count++
 }
 assert.equal(count,80);pathHome();
 console.log(count+' guided experiments return to the unchanged controls and require a real lab submission after terminal practice.')
 }


 {
 let original=state.research,count=0;
 for(let i=0;i<24;i++){
  let [v0,v1]=strategies[i].split(' ').slice(0,2).map(v=>v.split('').map(Number));
  state.research={[i]:{level:2,v0,v1,time:90}};
  let before=JSON.stringify(capture());
  openTerminal(i,'rig',2,0,0);let t=activeTerm;
  assert.equal(t.prompts[0],'./experiment --saved');
  shellInsert(0);shellSubmit();assert.ok(t.replay.saved);assert.equal(t.replay.at,0);
  for(let j of [0,1]){
   replayMoment(j);let html=$('#traceValues').innerHTML;
   let r=rig(i,j,...(j?v1:v0));
   assert.ok(html.includes(j?'Replication':'First run'));
   assert.ok(!html.includes('trialChange'));assert.ok($('#shellLog').textContent.includes(r.trace));
   assert.ok(!html.includes(r.choices[0]));
   assert.ok(shellGuide(t).includes(j?'Return to':'Show replication'));count++
  }
  shellSubmit('./experiment 0 0');assert.ok(!t.replay.saved);
  assert.ok(t.replay.trials.length===1);
  modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
  openTerminal(i,'rig',1,0,0);assert.ok(!activeTerm.shellMenu.includes('--saved'));modal.close();closeTerminal()
 }
 state.research={0:{level:2,v0:[2,1],v1:[102,7]}};
 openTerminal(0,'rig',2);assert.ok(!activeTerm.shellMenu.includes('--saved'));modal.close();closeTerminal();
 state.research=original;
 console.log(count+' saved experiment runs replay their own inputs before claim defense without changing scores or exposing answer choices.')
 }


 {
 let original=state.study,count=0;
 for(let batch of [4,8,16])for(let margin of [2,5,10])for(let work of [0,1]){
  state.study={phase:2,batch,margin};
  openTerminal(11,'study');let t=activeTerm;shellSubmit('./compare '+(work+1));
  let z=studyResult(work,state.study);
  for(let k=0;k<8;k++){
   let m=pairMoment(t.replay,k);assert.equal(m.cells[2][1],8-k);assert.ok(!m.bar);
   if(k)assert.equal(m.cells[1][1],fmtR(avgR(z.delta.slice(0,k))))
  }
  let view=pairMoment(t.replay,8);
  assert.equal(view.cells[2][1],fmtR(z.stats.hi));assert.ok($('#shellLog').textContent.includes(z.stats.hi.toFixed(3)+']'));
  assert.equal(+view.cells[2][1]< -margin,z.pass);
  assert.ok(view.caption.includes('strictly below -'+margin));
  assert.ok(view.bar.includes('intervalPlot')&&!view.bar.includes('NaN'));
  assert.ok(!$('#traceValues').innerHTML.includes('Median'));
  if(batch===8&&margin===10&&!work)assert.equal(view.cells[2][1],'-10.004');
  count++;modal.close();closeTerminal()
 }
 state.study=original;
 console.log(count+' paired study diagrams match the notebook decision boundary and suppress incomplete intervals until pair eight.')
 }


 {
 let original=state.study,count=0;
 for(let margin of [2,5,10])for(let offset of [-0.00001,-0.00000001,0,0.00000001,0.00001]){
  let data=Array(8).fill('15 '+(15-margin+offset)).join(' ');
  let d=state.study={phase:4,real:1,batch:4,margin,externalA:data,externalB:data};
  let z=studyResult(0,d),table=studyTable(0,d),report=reportText();
  let text=studyNumber(z.stats.hi,margin);
  assert.equal(z.pass,offset<0);
  assert.equal(Math.sign(Number(text)+margin),Math.sign(offset));
  assert.ok(table.includes('<strong>'+text+'</strong><small>High'));
  assert.ok(report.includes(', '+text+'] ns.'));
  assert.equal(Math.sign(Number(studyNumber(z.stats.hi,margin,true))+margin),Math.sign(offset));
  count++
 }
 state.study=original;
 console.log(count+' near-threshold notebook and text reports distinguish strict improvement from exact ties and small misses.')
 }


 {
 let old=state.study,nl=String.fromCharCode(10),checks=0;
 for(let n of [0,1]){
  let key=n?'externalB':'externalA',good=Array(8).fill('100 90'),d=state.study={phase:n+1,real:1,margin:5,batch:4,externalA:good.join(' '),verdict:1};
  for(let sep of [' ',nl,', ',String.fromCharCode(9)]){
   d[key]=good.join(sep);assert.ok(!pairIssue(n,d));assert.ok(!studyEvidence(n,d).includes('disabled'))
  }
  for(let i=0;i<8;i++)for(let bad of ['100','100 90 20','100 oops','100 -2','100 0','100,,90','100 1000000000']){
   let list=good.slice();list[i]=bad;d[key]=list.join(nl);
   let issue=pairIssue(n,d);
   assert.ok(issue&&issue.message.includes('Line '+(i+1)+' '));
   assert.ok(studyEvidence(n,d).includes('focusPairIssue'));assert.ok(!studyEvidence(n,d).includes('oops'));
   assert.ok(issue.start<=issue.end&&issue.end<=d[key].length);checks++
  }
  d[key]=['100','90 100 90',...good.slice(2)].join(nl);
  assert.ok(studyResult(n,d));assert.ok(pairIssue(n,d));project();studyNext();assert.equal(d.phase,n+1);
  d[key]=good.join(nl);assert.ok(!pairIssue(n,d));
  let oldQuery=main.querySelector,range=[];
  d[key]=['100 invalid',...good.slice(1)].join(nl);project();
  let box={focus(){},setSelectionRange(a,b){range=[a,b]}};
  main.querySelector=sel=>sel.includes('data-study-field')?box:oldQuery.call(main,sel);
  focusPairIssue();main.querySelector=oldQuery;assert.equal(d[key].slice(...range),'invalid')
 }
 state.study=old;pathHome();
 console.log(checks+' personal data entry errors identify the affected line without echoing measurements or shifting pair boundaries.')
 }


 {
 let original=state.study,count=0;
 for(let real of [0,1])for(let phase of [1,2,3,4]){
  state.study={phase,real,margin:5,batch:8,externalA:'local-marker',externalB:'other-marker'};
  openTerminal(11,'study');let t=activeTerm;
  shellSubmit(t.prompts[0]);
  let first=shellGuide(t).split('<details')[0];
  if(real){
   assert.ok(t.note.includes('own measurements'));
   assert.ok($('#traceValues').innerHTML.includes('Practice example'));
   assert.ok(!JSON.stringify(t).includes('-marker'));
   assert.ok(first.includes('Return to'))
  }else if(phase>=3){
   assert.ok(first.includes('Compare workload 1'));
   shellSubmit('./compare 1');
   assert.ok(studyReturn(t).includes(phase===4?'report':'interpretation'))
  }else{
   assert.ok(first.includes('workload '+phase+' verdict'));
   if(phase===2){shellSubmit('./compare 1');assert.ok(studyReturn(t).includes('Inspect workload 2'))}
  }
  shellSubmit('reset');assert.ok(!t.seenWorks);assert.equal(studyReturn(t),'');
  modal.close();closeTerminal();count++
 }
 state.study=original;
 console.log(count+' research terminal handoffs distinguish synthetic practice from notebook measurements and return to the current task.')
 }


 {
 let now=Date.now(),data={passed:[true,true,true,true,true],labStars:[1,1],defended:[1],quests:{proof4:{solved:true,first:now-delayPath+100}}};
 let notice=(d,n)=>recallStatus(nextPath(d,n),pathStats(d),'10 AM',n,d);
 assert.equal(notice({},now),'');assert.equal(notice(data,now),'Next recall · 10 AM');
 assert.equal(notice(data,now+100),'Recall ready · Saved place — Week 2, step 1');
 data.labStars[2]=1;data.passed.push(true,true,true,true,true);
 assert.ok(notice(data,now+101).includes('Week 2, step 3'));
 assert.equal(nextPath(data,now+101).w,0);
 data.quests.proof4.learned=true;assert.equal(nextPath(data,now+101).j,2);
 console.log('Due recall surfaces the saved step at the three-day boundary and releases it after success.')
 }


 {
 let t=labConsole(0),run=x=>terminalRun(t,x),total=0;
 for(let size of [0,12,56,1400])for(let count of [1,3,5]){
  let cmd='ping -c '+count+' -s '+size+' localhost',out=run(cmd);
  assert.ok(out.includes((size+8)+' bytes from'));
  for(let alt of ['ping -s'+size+' -4 -c'+count+' localhost','ping localhost -s '+size+' -c '+count]){
   let bytes=t.wire;assert.equal(run(alt),out);assert.equal(t.wire-bytes,count*2*(size+28));
   assert.ok(pingTiles(t).includes((size+28)+' B'));total++
  }
 }
 let bytes=t.wire;
 for(let bad of ['-c 0','-s 1401','-s','-6 -4','-c9','localhost','-s -1']){
  assert.ok(run('ping '+bad+' localhost').includes('Practice ping'));assert.equal(pingTiles(t),'')
 }
 assert.equal(bytes,t.wire);run('python3');run('ping -s 32 -c 2 localhost');
 assert.ok(t.python&&pingTiles(t).includes('60 B'));run('ip -s link show lo');assert.equal(pingTiles(t),'');
 console.log(total+' reordered ping commands match packet totals and show each layer of the echo.')
 }


 {
 let t=labConsole(0),run=x=>terminalRun(t,x);
 let check=(sent,missed,read)=>{
  let out=run('nstat -az');
  for(let [key,n] of [['UdpOutDatagrams',sent],['UdpNoPorts',missed],['UdpInDatagrams',read]]){
   let line=run('nstat -za '+key).split(String.fromCharCode(10))[1];
   assert.ok(out.includes(line)&&line.startsWith(key)&&line.trim().endsWith(n+'   0.0'))
  }
 };
 check(0,0,0);run('python3');run('import socket');run('s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)');run('s.bind(("127.0.0.1",9000))');
 assert.equal(run('s.sendto(b"HELLO", ("127.0.0.1",8000))'),'5');check(1,1,0);
 assert.equal(run('s.sendto(b"HELLO", s.getsockname())'),'5');check(2,1,0);
 run('s.recvfrom(3, socket.MSG_PEEK)');check(2,1,0);run('s.recvfrom(2)');check(2,1,1);
 run('exit()');run('ping -c 3 localhost');check(2,1,1);run(t.prompts[1]);check(3,1,2);
 run('reset');check(0,0,0);assert.ok(run('nstat -az constructor').includes('Practice counters'));
 console.log('UDP statistics separate a closed port from a queued datagram, peek and short read across Python sessions.')
 }


 {
 openTerminal(0,'lab');let t=activeTerm,code=t.prompts[0],run=cmd=>shellSubmit(cmd);
 let delta=(sent,miss,read)=>{
  run('nstat -az');assert.equal(t.udpView.sent,sent);assert.equal(t.udpView.miss,miss);assert.equal(t.udpView.read,read);
  assert.ok($('#shellNote').innerHTML.includes('No port<strong>+'+miss))
 };
 let wrong=code.split('sendto');wrong[1]=wrong[1].replace('9000','8000');
 delta(0,0,0);run(wrong.join('sendto'));delta(1,1,0);run(code);run('nstat -az UdpNoPorts');
 assert.equal(udpDeltaTiles(t),'');delta(1,0,1);assert.equal(t.udpStats.UdpNoPorts,1);delta(0,0,0);
 run('reset');delta(0,0,0);assert.ok(t.note.includes('Since terminal reset'));modal.close();closeTerminal();
 console.log('Lab 01 wrong-port trace, correction and reset show UDP differences without filtered reads moving the baseline.')
 }


 {
 let checks=0;
 for(let i of [0,1])for(let part of [0,1]){
  openTerminal(i,'lab',part);
  let t=activeTerm,code=t.prompts[0],box=$('#shellBox');
  if(!i&&!part){
   let pair=code.split('sendto');pair[1]=pair[1].replace('9000','8123').replace('PING','TEST');code=pair.join('sendto')
  }
  shellSubmit(code);let repair=t.udpPrompt||t.streamPrompt;
  assert.ok(repair);
  for(let cmd of ['ip -br addr','ss -lun','nstat -az','ip -s link show lo','help']){
   shellSubmit(cmd);assert.equal(t.udpPrompt||t.streamPrompt,repair);assert.ok(shellGuide(t).includes(repair.label));checks++
  }
  editSocketLine();assert.equal(box.value,repair.code);
  if(!i&&!part){
   assert.equal(box.value.slice(repair.from,repair.to),'8123');
   box.value=box.value.slice(0,repair.from)+'9000'+box.value.slice(repair.to);
   shellSubmit();assert.ok($('#shellLog').textContent.includes("b'TEST'"));assert.ok(!t.udpPrompt)
  }
  shellSubmit('reset');assert.ok(!t.udpPrompt&&!t.streamPrompt);modal.close();closeTerminal()
 }
 console.log(checks+' read-only shell checks preserve exact UDP and stream correction buttons through diagnostics.')
 }


 {
 let bottom=701.5,host={scrollTop:30,clientHeight:620,clientTop:1,getBoundingClientRect:()=>({top:14}),querySelector:()=>({getBoundingClientRect:()=>({bottom})})};
 revealRun(host);assert.equal(host.scrollTop,105);bottom=627;revealRun(host);assert.equal(host.scrollTop,105);
 bottom=480;revealRun(host);assert.equal(host.scrollTop,105);
 console.log('Tall terminal corrections reveal Run with minimal scrolling while visible controls stay still.')
 }


 {
 let orig=[currentLab,currentTrial,fieldResult],before=JSON.stringify(state.labStars);
 currentLab=currentTrial=1;
 for(let [taps,label] of [[[],'Read KE first'],[[1],'Read RNEL next'],[[1,3],'Read once more for EOF'],[[1,3,0],'Continue'],[[2],'Retry the missed read']]){
  fieldResult=labEngine(1,1,taps);
  openTerminal(1,'lab',1);let t=activeTerm;
  shellSubmit(t.prompts[0]);assert.ok(shellGuide(t).split('<details')[0].includes(label));assert.ok($('#shellReturn').hidden);
  assert.ok(shellGuide(t).includes('Edit first read size'));
  shellSubmit('ss -xan');assert.ok(streamHandoff(t).includes(label));
  shellSubmit(t.prompts[0].replace('recv(2)','recv(3)'));assert.equal(streamHandoff(t),'');assert.ok(!$('#shellReturn').hidden);
  shellSubmit(t.prompts[0].replace('KERNEL','ABCDEF'));assert.equal(streamHandoff(t),'');
  modal.close();closeTerminal()
 }
 ;[currentLab,currentTrial,fieldResult]=orig;
 assert.equal(JSON.stringify(state.labStars),before);
 console.log('A matching KE, RNEL and EOF trace leads to the current Lab 02 action without granting a star.')
 }


 {
 let orig=[currentLab,currentTrial,fieldResult],count=0;
 for(let [i,p,taps,msg] of [[1,1,[],'Read KE first'],[1,1,[1],'Read RNEL next'],[1,1,[1,3],'Read once more for EOF'],[0,0,[1,2],'Receive the waiting message']]){
  currentLab=i;currentTrial=p;fieldResult=labEngine(i,p,taps);openTerminal(i,'lab',p);let t=activeTerm;
  shellSubmit('python3');for(let l of t.steps)shellSubmit(l);
  let first=shellGuide(t).split('<details')[0];
  assert.ok(first.includes(msg));assert.ok($('#shellReturn').hidden);
  shellSubmit('exit()');assert.ok(!$('#shellReturn').hidden);
  modal.close();closeTerminal();count++
 }
 ;[currentLab,currentTrial,fieldResult]=orig;
 console.log(count+' interactive Python walkthroughs show a single contextual challenge return and restore the footer on exit.')
 }


 {
 let before=JSON.stringify(capture()),n=0;
 for(let part of [0,1]){
  openTerminal(2,'lab',part);let t=activeTerm;
  for(let start of [4092,4093,4094,4095,4096])for(let frame of [2,3,6,8]){
   shellSubmit(t.prompts[0].replace('start = '+(part?4094:4092),'start = '+start).replace('[5, 8]','[5, '+frame+']'));
   let primary=shellGuide(t).split('<details')[0];
   if(start!==4094){
    assert.ok(primary.includes('Edit starting byte'));assert.ok(t.note.includes(start>4094?'earlier':'later'))
   }else if(part&&frame!==3){
    assert.ok(primary.includes('Edit second frame')&&t.note.includes(String(frame*4096))&&t.note.includes('12288'))
   }else assert.ok(primary.includes('Back to Lab 03')&&$('#shellReturn').hidden&&t.note.includes('2 + 2'));
   n++
  }
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),before);
 console.log(n+' four-byte traces target the actual page split and physical address, with no terminal credit.')
 }


 {
 let count=0,old=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(3,'lab',part);let t=activeTerm;
  for(let order of ['<','!','>'])for(let off of [12,14,16])for(let n of [13,14,17,18]){
   let code=t.prompts[0].replace('offset = 12','offset = '+off).replace(part?'[:18]':'[:13]','[:'+n+']').replace(part?'!H':'<H',order+'H');
   shellSubmit(code);let ok=order!=='<'&&off===(part?16:12)&&n>=off+2;
   assert.equal(shellGuide(t).split('<details')[0].includes('Back to Lab 04'),ok);
   assert.equal($('#shellReturn').hidden,ok);
   if(ok){assert.ok(t.note.includes(part?'IPv6':'IPv4')&&!t.note.includes('Try <H'));assert.ok(shellGuide(t).includes('Edit byte order'))}
   count++
  }
  let edited=t.prompts[0].replace('[:13]','[:14]').replace('<H','!H').replace('offset = 12','offset = '+(part?16:12)).replace(part?'86dd':'0800','0806');
  shellSubmit(edited);assert.ok(!$('#shellReturn').hidden);
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),old);
 console.log(count+' Ethernet trace variations reserve the lab return for complete, correctly ordered IPv4 or tagged IPv6 fields.')
 }


 {
 let orig=[currentLab,currentTrial,fieldResult],before=JSON.stringify(capture()),n=0;
 for(let i of [4,5])for(let p of [0,1]){
  for(let taps of i===4?[[],[1],[1,2],[1,2,3]]:[[],[1],[1,2]]){
   currentLab=i;currentTrial=p;let r=fieldResult=labEngine(i,p,taps);
   openTerminal(i,'lab',p,...labTermArgs(i,p,r.model,taps));let t=activeTerm;
   let start=t.prompts[0];shellSubmit(start);
   if(!taps.length)assert.ok(!gateHandoff(t)&&shellGuide(t).startsWith('<button onclick="shellWrite'));
   let good=i===4?'./check-r0 2':'./check-bounds 34 gt';
   shellSubmit(good);let mainAction=shellGuide(t).split('<details')[0];
   let label=r.ok?'Continue':i===4?['Set R0 to PASS','Load the edit','Test run'][taps.length]:taps.length?'Run tests':p?'Check the comparison':'Check the length';
   assert.ok(mainAction.includes(label)&&$('#shellReturn').hidden);
   assert.ok(shellGuide(t).includes('Compare'));
   shellSubmit(i===4?'./check-r0 1':'./check-bounds 34 ge');
   assert.ok(!$('#shellReturn').hidden&&!gateHandoff(t));n++;
   modal.close();closeTerminal()
  }
 }
 ;[currentLab,currentTrial,fieldResult]=orig;
 assert.equal(JSON.stringify(capture()),before);
 console.log(n+' verifier and boundary checkpoints distinguish a passing terminal model from editing, loading and testing the actual challenge.')
 }


 {
 let saved=JSON.stringify(capture());
 openTerminal(6,'lab',1,[]);let t=activeTerm;
 for(let seq of ['0 1 sum','0 0 0 1 1 sum','1 1','sum','0 1 sum 1','0 0 1 1 1']){
  shellSubmit('./counter slots '+seq);
  let edit=t.fieldPrompt;assert.ok(edit.code.endsWith(' sum'));
  let ready=seq==='0 0 1 1 1';assert.equal(edit.label,ready?'Append sum':'Edit CPU events');
  editSocketLine();let box=$('#shellBox');assert.equal(box.value,edit.code);
  if(!ready)box.value=edit.code.slice(0,edit.from)+'0 0 1 1 1'+edit.code.slice(edit.to);
  shellSubmit();assert.ok(shellGuide(t).startsWith('<button onclick="modal.close()">Back to Lab 07'));
  assert.ok(shellGuide(t).includes('Compare · move one event'))
 }
 shellSubmit('./counter shared r0 r1 w0 w1');assert.ok(!$('#shellReturn').hidden);
 modal.close();closeTerminal();openTerminal(6,'lab',0,[]);shellSubmit('./counter shared r1 r0 w1 w0');
 assert.ok($('#shellReturn').hidden);modal.close();closeTerminal();assert.equal(JSON.stringify(capture()),saved);
 console.log('Counter commands distinguish matching totals from matching CPU assignments and preserve the shared-counter comparison.')
 }


 {
 let before=JSON.stringify(capture()),n=0;
 for(let part of [0,1]){
  openTerminal(7,'lab',part);let t=activeTerm,list=[8,8,2,4,part?12:20];
  for(let x of (part?[2,4,6,8,12]:[4,16,28,32,64])){
   shellSubmit(burstScript(part?16:x,part?x:4,list));
   let ok=x===(part?8:32);
   assert.equal(!!t.fieldPrompt.burstGoal,ok);assert.equal($('#shellReturn').hidden,ok);
   assert.equal(t.fieldPrompt.label,part?'Edit read budget':'Edit queue capacity');
   assert.equal(t.fieldPrompt.code.slice(t.fieldPrompt.from,t.fieldPrompt.to),String(x));
   if(ok){assert.ok(t.note.includes('smallest offered')&&t.note.includes(part?'loses 2 events':'loses 10 events'))}
   if(x===(part?12:64))assert.ok(t.note.includes('next smaller setting'));
   n++
  }
  shellSubmit(burstScript(32,8,list));assert.ok(!t.fieldPrompt.burstGoal&&!$('#shellReturn').hidden);
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),before);
 console.log(n+' queue settings check the smallest lossless option without changing the fixed parameter or granting progress.')
 }


 {
 let prior=[currentLab,currentTrial,fieldResult],saved=JSON.stringify(capture()),n=0;
 for(let p of [0,1])for(let stage of [0,1,2]){
  currentLab=8;currentTrial=p;fieldResult=labEngine(8,p,[p?3:1,4].slice(0,stage));
  openTerminal(8,'lab',p);let t=activeTerm;
  for(let arg of ['0','4','8','count']){
   shellSubmit('./read-field '+arg);
   let head=shellGuide(t).split('<details')[0],ok=arg===(p?'count':'4');
   assert.equal(head.includes('Back to Lab 09'),ok);assert.equal($('#shellReturn').hidden,ok);
   if(ok)assert.ok(head.includes(stage===2?'Continue':stage?'Read field':p?'Choose By name':'Select the offset'));
   n++
  }
  shellSubmit('pahole -C stats build-a.o');assert.ok(!$('#shellReturn').hidden);
  modal.close();closeTerminal()
 }
 ;[currentLab,currentTrial,fieldResult]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log(n+' field lookups distinguish fixed-offset practice from following count by name across builds.')
 }


 {
 let prior=[currentLab,currentTrial,fieldResult],saved=JSON.stringify(capture()),n=0;
 for(let p of [0,1]){
  let seq=p?[0,1,2,3]:[1,2,3],labels=p?['Create pair','Enable A','Enable B','Test A to B','Continue']:['Select Guest','Bring lo up','Test local','Continue'];
  for(let k=0;k<labels.length;k++){
   currentLab=9;currentTrial=p;fieldResult=labEngine(9,p,seq.slice(0,k));
   openTerminal(9,'lab',p,[0,0,0,0]);let t=activeTerm;
   for(let cmd of t.prompts.slice(1,p?4:2))shellSubmit(cmd);
   if(p){shellSubmit('ip netns exec B ping -c 1 10.0.0.1');assert.ok(shellGuide(t).startsWith('<button onclick="shellInsert(4)'))}
   shellSubmit(t.prompts[p?4:2]);shellSubmit(p?'ip -n A route':'ip -n guest -br addr');
   assert.ok(shellGuide(t).split('<details')[0].includes(labels[k])&&$('#shellReturn').hidden);
   shellSubmit(p?'ip -n B link set vb down':'ip -n guest link set lo down');assert.ok(!$('#shellReturn').hidden);
   shellSubmit(t.prompts[p?3:1]);assert.ok(shellGuide(t).includes('Next · Ping'));
   shellSubmit(t.prompts[p?4:2]);shellSubmit('reset');assert.ok(!t.netVerified);
   modal.close();closeTerminal();n++
  }
 }
 ;[currentLab,currentTrial,fieldResult]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log(n+' namespace checkpoints retain the requested ping across inspections and invalidate it after link changes.')
 }


 {
 let prior=[currentLab,currentTrial,fieldResult],saved=JSON.stringify(capture()),n=0;
 for(let p of [0,1]){
  let seq=p?[0,1,2,3,7,0,1,6,4,5]:[0,1,2,3,4,5];
  let cmd='./handoff '+seq.map(a=>frameSteps[a]).join(' ');
  currentLab=10;currentTrial=p;openTerminal(10,'lab',p,[]);let t=activeTerm;
  for(let k=0;k<=seq.length;k++){
   fieldResult=labEngine(10,p,seq.slice(0,k));shellSubmit(cmd);
   let target=k===seq.length?'Continue':fieldResult.actions[seq[k]][0];
   assert.ok(shellGuide(t).split('<details')[0].includes('Back to Lab 11 · '+target));n++;
   shellSubmit('./handoff '+seq.slice(0,k).map(a=>frameSteps[a]).join(' '));
   if(k&&k<seq.length)assert.ok(t.note.includes('Next move · '+frameSteps[seq[k]]))
  }
  shellSubmit(cmd.replace('fill rx','fill tx rx'));assert.ok(!frameHandoff(t)&&t.fieldPrompt.label==='Edit step 2');
  modal.close();closeTerminal()
 }
 ;[currentLab,currentTrial,fieldResult]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log(n+' AF_XDP handoff stages distinguish pending ownership moves from a clean rehearsal and a rejected step.')
 }


 {
 let old=JSON.stringify(capture()),prior=[currentLab,currentTrial,fieldResult];
 currentLab=11;currentTrial=0;fieldResult=labEngine(11,0,[0,0]);
 openTerminal(11,'lab',0);let t=activeTerm;
 shellSubmit('./pairs AB BA AB BA');assert.ok(timingHandoff(t).includes('Undo'));
 shellSubmit('./pairs AB BA BA AB');assert.ok(!timingHandoff(t)&&t.note.includes('pair 3'));
 modal.close();closeTerminal();
 currentTrial=1;openTerminal(11,'lab',1);t=activeTerm;
 let code=t.prompts[0].replace('statistics.mean','statistics.median');
 for(let a of [[],[0],[0,2],[0,2,3]]){
  fieldResult=labEngine(11,1,a);shellSubmit(code);
  assert.ok(timingHandoff(t).includes(['Pair times','Choose Median','Report','Continue'][a.length]));
  shellSubmit(code.replace('151','152'));assert.ok(!timingHandoff(t))
 }
 modal.close();closeTerminal();[currentLab,currentTrial,fieldResult]=prior;
 assert.equal(JSON.stringify(capture()),old);
 console.log('Timing handoffs recognize the alternating schedule and original paired data only, across selection and reporting stages.')
 }


 {
 let saved=JSON.stringify(capture());openTerminal(0,'lab');let t=activeTerm,box=$('#shellBox'),n=0;
 for(let [bad,good] of [['ip –br addr','ip -br addr'],['IP -br addr','ip -br addr'],['ip br addr','ip -br addr'],['ip -braddr','ip -br addr'],['ip -br adrd','ip -br addr'],['python3 —version','python3 --version'],['ss –lun','ss -lun'],['nstat –az','nstat -az'],['ping –c 1 localhost','ping -c 1 localhost']]){
  box.value=bad;shellSubmit();assert.equal(t.commandFix,good);assert.ok(shellGuide(t).startsWith('<button onclick="shellWrite(activeTerm.commandFix)'));
  assert.equal(t.packets,0);shellWrite(t.commandFix);assert.equal(box.value,good);shellSubmit();assert.ok(!t.commandFix);n++
 }
 assert.equal(t.packets,2);
 for(let raw of ['ping -c 6 localhost','ip -br addr;','IP -br addr'+String.fromCharCode(10)+'ls','ss -lnu','<img>','ip -br addr']){shellSubmit(raw);assert.ok(!t.commandFix)}
 shellSubmit('python3');shellSubmit('ip –br addr');assert.ok(t.python&&t.commandFix==='ip -br addr');
 shellSubmit('ss –lun');assert.equal(t.commandFix,'ss -lun');shellSubmit('ss -lun');assert.ok(t.python&&!t.commandFix);
 modal.close();closeTerminal();assert.equal(JSON.stringify(capture()),saved);
 console.log(n+' phone typing repairs insert reviewed commands without running them or changing numbers, scripts or progress.')
 }


 {
 openTerminal(0,'lab');let t=activeTerm,box=$('#shellBox');
 shellSubmit('clear');
 for(let code of ['ip –br addr','ip -br adrd','IP -br addr']){
  box.value=code;shellSubmit();
  assert.ok($('#shellChoices').innerHTML.includes('commandRepairButton'));
  assert.ok($('#shellLog').textContent.endsWith('Try ip -br addr'));
  assert.ok(!$('#shellLog').textContent.includes('Practice ip: try ip -br addr,'));
  shellWrite(t.commandFix);shellSubmit();assert.ok(!$('#shellChoices').innerHTML.includes('commandRepairButton'));
 }
 modal.close();closeTerminal();
 console.log('Compact corrections replace the generic option list with one command and clear on successful retry.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let i of [0,1]){
  openTerminal(i,'lab',0);let t=activeTerm,method=i?'socketpair':'socket';
  for(let typo of i?['soketpair','socketpiar','socketpaiR']:['soket','sockte','Socket']){
   let code=t.prompts[0].replace('socket.'+method+'(','socket.'+typo+'(');
   shellSubmit(code);assert.equal(t.repair.method,method);assert.ok(t.repair.code.includes('socket.'+method+'('));
   assert.ok($('#shellLog').textContent.includes('AttributeError: module'));shellSubmit(t.repair.code);assert.ok(!t.repair);count++
  }
  modal.close();closeTerminal()
 }
 openTerminal(0,'lab');let t=activeTerm;shellSubmit('python3');
 shellSubmit('import socket;s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);s.bind(("127.0.0.1",9000));s.sendto(b"test",s.getsockname());a,b=socket.soketpair();print(s.recvfrom(4))');
 assert.equal(t.packets,1);assert.ok(!t.repair.code.includes('sendto'));shellSubmit(t.repair.code);
 assert.equal(t.packets,1);assert.equal(t.udpStats.UdpInDatagrams,1);assert.ok(t.python.names.has('b'));
 shellSubmit('other=socket.unknown()');assert.ok(!t.repair);
 modal.close();closeTerminal();assert.equal(JSON.stringify(capture()),saved);
 console.log(count+' socket constructor spelling repairs retain trace mode and skip previously executed interactive sends.')
 }


 {
 let saved=JSON.stringify(capture()),n=0;openTerminal(0,'lab');let t=activeTerm;
 for(let [name,typo,valid] of [['AF_INET','AF_INTE',false],['AF_INET','af_inet',false],['AF_INET','AF_INET6',true],['AF_INET','AF_UNIX',true],['SOCK_DGRAM','SOCK_STREAM',true],['SOCK_DGRAM','SOCK_DGARM',false],['SOCK_DGRAM','sock_dgram',false]]){
  let code=t.prompts[0].replace(name,typo),packets=t.packets;
  shellSubmit(code);assert.equal(t.packets,packets);assert.equal(t.repair.constant,name);
  assert.ok(shellGuide(t).includes('Insert fix · '+name));
  assert.ok($('#shellLog').textContent.split(String.fromCharCode(10)).at(-1).includes(valid?'valid constant':'AttributeError'));
  assert.ok(t.note.includes(name==='AF_INET'?'IPv4':'UDP'));
  shellSubmit(t.repair.code);assert.equal(t.packets,packets+1);n++
 }
 shellSubmit('python3');shellSubmit('s=socket.socket(socket.AF_INET,socket.SOCK_STREAM)');
 assert.ok(t.repair&&!t.python.names.has('s'));shellSubmit(t.repair.code);assert.ok(t.python.names.get('s').udp);
 modal.close();closeTerminal();assert.equal(JSON.stringify(capture()),saved);
 console.log(n+' socket constant corrections distinguish spelling errors from valid alternatives outside the UDP simulation.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(0,'lab');let t=activeTerm;
 shellSubmit('python3');shellSubmit('import socket;s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);s.bind(("127.0.0.1",9000));s.sendto(b"ready",s.getsockname());c=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)');
 shellSubmit('c.bind(("127.0.0.1",9000));print(c.getsockname())');
 let repair=t.repair;assert.ok(repair.freePort&&repair.code.includes(', 0)')&&!repair.code.includes('sendto'));
 assert.ok(t.note.includes('already uses port 9000'));assert.equal(t.python.ports.size,1);
 shellSubmit('ss -lun');assert.equal(t.repair,repair);assert.ok(shellGuide(t).split('<details')[0].includes('free port'));
 shellWrite(t.repair.code);shellSubmit();assert.equal(t.python.ports.size,2);assert.equal(t.packets,1);
 assert.equal(t.python.ports.get(9000).queue.length,1);assert.equal(t.python.names.get('c').port,41000);
 shellSubmit('c.bind(("127.0.0.1",9000))');assert.ok(!t.repair&&t.note.includes('already bound'));
 shellSubmit('exit()');let script=t.prompts[0].replace('t.sendto','t.bind(("localhost", 9000))'+String.fromCharCode(10)+'t.sendto');
 shellSubmit(script);assert.ok(t.repair.code.includes('t.bind(("localhost", 0))')&&t.repair.code.includes('s.bind(("127.0.0.1", 9000))'));
 shellSubmit(t.repair.code);assert.ok(t.note.includes('entire'));modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));
 console.log('Port conflict repairs preserve the first binding, queued data and unsent statements while distinguishing a second bind.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(0,'lab');let t=activeTerm;
 shellSubmit('python3');shellSubmit('import socket;rx=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);rx.getsockname()');
 assert.ok(t.note.includes('unbound')&&t.python.ports.size===0);
 shellSubmit('rx.bind(("localhost",0))');
 assert.ok(shellGuide(t).split('<details')[0].includes('rx.getsockname()'));
 shellWrite(t.addressCheck);shellSubmit();assert.ok(t.note.includes('loopback')&&t.note.includes('41000')&&!t.addressCheck);
 shellSubmit('tx=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);tx.sendto(b"OK",rx.getsockname());tx.getsockname()');
 assert.ok(t.note.includes('0.0.0.0')&&t.note.includes('127.0.0.1')&&t.note.includes('41001'));
 assert.equal(t.packets,1);assert.equal(t.python.ports.get(41000).queue.length,1);
 shellSubmit('rx.recvfrom(2)');assert.ok(t.note.includes('41001'));
 shellSubmit('another=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);another.bind(("localhost",0));another.close()');
 assert.ok(!t.addressCheck);
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Local address inspection distinguishes unbound, explicit loopback and auto-bound UDP sockets without draining queues.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(1,'lab',1);let t=activeTerm;
 shellSubmit('python3');shellSubmit('import socket;a,b=socket.socketpair()');
 shellSubmit('b.recv(6)');assert.equal(readHistory(t),'');
 shellSubmit('b.settimeout(1);b.recv(6)');assert.ok(readHistory(t).includes('Wait')&&readHistory(t).includes('Timeout'));
 shellSubmit('b.setblocking(False);b.recv(6)');assert.ok(readHistory(t).includes('EAGAIN'));
 shellSubmit('a.sendall(b"KERNEL");b.recv(2,socket.MSG_PEEK)');assert.equal(t.python.names.get('b').buf,'KERNEL');
 assert.ok(readHistory(t).includes('Peek 2')&&!readHistory(t).includes('Wait'));
 shellSubmit('b.recv(2);b.recv(6);a.shutdown(socket.SHUT_WR);b.recv(6)');
 let hist=readHistory(t);assert.ok(hist.includes('2 B read')&&hist.includes('4 B read')&&hist.includes('EOF'));
 assert.ok(!hist.includes('KERNEL')&&t.python.names.get('b').recentReads.length===3);
 shellSubmit('b.recv(0)');assert.ok(readHistory(t).includes('No test'));
 shellSubmit('b.sendall(b"ACK");a.recv(3)');assert.equal(readHistory(t),'');
 shellSubmit('a,b=socket.socketpair();b.recv(0)');assert.equal(readHistory(t),'');
 shellSubmit('exit()');assert.equal(readHistory(t),'');
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Stream outcome tiles compare waits, peeks, partial reads and EOF without storing contents or mixing directions.')
 }


 {
 let saved=JSON.stringify(capture()),n=0;
 for(let i of [0,1]){
  openTerminal(i,'lab');let t=activeTerm,run=c=>terminalRun(t,c);
  run('python3');run('import socket');run(i?'a,b=socket.socketpair()':'b=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)');
  for(let [value,flag,out,detail] of [['None','True','None','would wait'],['0','False','0.0','BlockingIOError'],['1','True','1.0','1 second.'],['.25','True','0.25','0.25 seconds']]){
   run('b.settimeout('+value+')');assert.equal(run('b.getblocking()'),flag);assert.ok(t.note.includes(detail));
   assert.equal(run('b.gettimeout()'),out);assert.ok(t.note.includes(detail));n++
  }
  if(i){
   run('a.sendall(b"KE");a.close()');run('b.gettimeout()');assert.ok(t.note.includes('2 B available'));
   run('b.recv(2)');run('b.getblocking()');assert.ok(t.note.includes('EOF immediately'));assert.ok(!t.python.names.get('b').eof)
  }else{
   run('b.bind(("localhost",0));b.sendto(b"",b.getsockname())');run('b.getblocking()');
   assert.ok(t.note.includes('datagram is ready'));assert.equal(t.python.names.get('b').queue.length,1)
  }
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),saved);
 console.log(n+' UDP and stream timeout inspections explain Python blocking flags and predict the next read without consuming it.')
 }


 {
 assert.equal(new Set(repeatBrief).size,24);
 for(let i=0;i<24;i++){
  let w=12+i,job=pathJob(w,2),data={research:{[i]:{level:1,v0:[0,0]}}};
  assert.equal(resumeReason(job,data),repeatBrief[i]);assert.ok(job.why.length<130);
  assert.ok(pathJob(w,1).why!==job.why);assert.ok(!experimentDraft(job,data));
  data.research[i].draft1=[1,1];assert.ok(resumeReason(job,data).startsWith('Saved'));
  assert.ok(resumeReason(pathJob(w,3),data).includes('both traces'))
 }
 console.log('All 24 replication introductions name the changed input while preserving saved settings and the defense step.')
 }


 {
 let prior=state.research,old=state.quests;
 state.research={};state.quests={};
 assert.equal(new Set(defenseHints.flat()).size,48);
 for(let i=0;i<24;i++){
  trail=pathJob(i+12,3);openRig(i,2);
  for(let choice of [1,2]){
   assessRig(choice);assert.ok(main.innerHTML.includes(esc(defenseHints[i][choice-1])));
   assert.ok(!yearDone(i+12,3)&&pathStats().weak.includes(i+12));
   assert.ok(defenseHints[i][choice-1].length<155)
  }
  assessRig(0);assert.ok(yearDone(i+12,3))
 }
 state.research=prior;state.quests=old;trail=null;save();pathHome();
 console.log('All 48 unsupported research claims receive distinct feedback and only the supported claim advances the path.')
 }


 {
 let old=state.research,quests=state.quests;state.research={};state.quests={};
 for(let i=0;i<24;i++){
  let [v0,v1]=strategies[i].split(' ').map(v=>v.split('').map(Number)),choice=1+i%2;
  state.research[i]={level:2,time:100,v0,v1};save();
  trail=pathJob(12+i,3);openRig(i,2);assessRig(choice);
  let miss=validSave(capture());assert.equal(miss.research[i].claimMiss,choice);
  pathHome();trail=pathJob(12+i,3);openRig(i,2);
  assert.equal(rWrong,choice);assert.ok(main.innerHTML.includes(esc(defenseHints[i][choice-1])));
  assessRig(0);let done=validSave(capture());
  assert.equal(done.research[i].level,3);assert.ok(!done.research[i].claimMiss);
  miss.research[i].time=done.research[i].time+100;
  for(let result of [reconcile(miss,done),reconcile(done,miss)]){
   assert.equal(result.research[i].level,3);assert.ok(!result.research[i].claimMiss)
  }
 }
 state.research=old;state.quests=quests;trail=null;save();pathHome();
 console.log('24 saved defense retries recover the chosen explanation. Successful answers survive a later stale miss in either merge order.')
 }


 {
 let old=state.research,quests=state.quests;state.research={};state.quests={};
 for(let i=0;i<24;i++){
  let [v0,v1]=strategies[i].split(' ').map(v=>v.split('').map(Number));
  state.research[i]={level:2,time:101,v0,v1};save();
  trail=pathJob(i+12,3);openRig(i,2);
  let remote=JSON.parse(localStorage.getItem(key));remote.research[i].claimMiss=1;remote.research[i].time=102;
  localStorage.setItem(key,JSON.stringify(remote));
  let logs=JSON.stringify(state.activity);assessRig(2);
  assert.equal(rWrong,1);assert.equal(JSON.stringify(state.activity),logs);
  remote.research[i]={level:3,time:103,v0,v1};localStorage.setItem(key,JSON.stringify(remote));
  if(i%2)assessRig(0);else resumeTerminalLab({kind:'rig',part:2,i});
  assert.equal(stageOf(i),3);assert.equal(screen,'outcome');assert.ok(main.innerHTML.includes('Claim already defended'));
  assert.equal(JSON.stringify(state.activity),logs);assert.ok(!state.research[i].claimMiss)
 }
 state.research=old;state.quests=quests;trail=null;save();pathHome();
 console.log('All 24 defense screens reject stale attempts and honor a remote solve on terminal return or submission.')
 }


 {
 let old=state.research,quests=state.quests,n=0;
 for(let w=12;w<52;w++)for(let j=1;j<=3;j++){
  let job=pathJob(w,j);if(job.kind!=='rig'||job.part>1)continue;
  let i=job.index,b=job.part,[v0,v1]=strategies[i].split(' ').map(v=>v.split('').map(Number)),v=b?v1:v0;
  state.research=b?{[i]:{level:1,time:80,v0}}:{};state.quests={};save();
  trail=job;openRig(i,b);
  let remote=JSON.parse(storage[key]),disk,logs=JSON.stringify(state.activity);
  if(w>=36)remote.quests[receipt(w,j)]=true;
  else remote.research[i]={level:b+1,time:Date.now()+300,v0,...(b?{v1}:{}),['draft'+b]:n%2?v:[0,0]};
  if(n%3===0)openTerminal(i,'rig',b,rx,ry);
  storage[key]=disk=JSON.stringify(remote);
  if(n%3===0){modal.close();modal.onclose()}
  else if(n%3===1)assessRig();
  else rigChoice(0,1);
  assert.equal(screen,'outcome');assert.ok(main.innerHTML.includes('Experiment already verified')&&main.innerHTML.includes('Next'));
  assert.ok(yearDone(w,j));assert.equal(JSON.stringify(state.activity),logs);assert.equal(storage[key],disk);
  openRig(i,b);rigChoice(0,1);assert.equal(screen,'labs');assert.equal(rx,1);n++
 }
 assert.equal(n,80);state.research=old;state.quests=quests;trail=null;save();pathHome();
 console.log('80 concurrent experiment solves advance stale tabs without recording attempts or blocking deliberate replays.')
 }


 {
 let n=0;
 for(let i=0;i<24;i++){
  let [v0,v1]=strategies[i].split(' ').map(v=>v.split('').map(Number));
  let older={research:{[i]:{level:1,time:110,v0,draft0:[0,0],draft1:[1,1]}}};
  let replay={research:{[i]:{level:0,time:120,draft0:[1,0]}}};
  let both={research:{[i]:{level:2,time:130,v0,v1,draft0:[0,1],draftAt0:101,draft1:[0,0],draftAt1:115}}};
  for(let [a,b] of [[older,replay],[replay,older]]){
   let merged=validSave(reconcile(a,b)),m=merged.research[i];
   assert.equal(m.level,1);assert.equal(m.draft0.join(),'1,0');assert.equal(m.draft1.join(),'1,1');assert.equal(m.draftAt1,110);
   for(let [x,y] of [[merged,both],[both,merged]]){
    let win=validSave(reconcile(x,y)).research[i];
    assert.equal(win.level,2);assert.equal(win.draft0.join(),'1,0');assert.equal(win.draft1.join(),'0,0');
    assert.equal(win.v0.join(),v0.join());assert.equal(win.v1.join(),v1.join());n++
   }
  }
 }
 console.log(n+' experiment merges keep the latest controls for each run independently, including older saves without draft timestamps.')
 }


 {
 let count=0;
 for(let w=36;w<52;w++)for(let j=1;j<=3;j++){
  let job=pathJob(w,j);if(job.kind!=='rig')continue;
  let step=receipt(w,j),k='draft'+step;
  let a={quests:{[k]:{time:100,values:[0,1]},[step]:true}},b={quests:{[k]:{time:100,values:[1,0]}}};
  let same=experimentDraft(job,validSave(reconcile(a,b))).join();
  assert.equal(experimentDraft(job,validSave(reconcile(b,a))).join(),same);
  for(let stamp of [99,101,undefined]){
   b.quests[k].time=stamp;
   for(let [left,right] of [[a,b],[b,a]]){
    let result=validSave(reconcile(left,right));
    assert.equal(experimentDraft(job,result).join(),stamp===101?'1,0':'0,1');
    assert.ok(yearDone(w,j,result));count++
   }
  }
 }
 assert.equal(count,192);
 console.log('All 32 later experiment drafts converge at matching times and retain newer and legacy saves in 192 ordered merges.')
 }


 {
 let count=0;
 for(let k=0;k<24;k++){
  let a={labSteps:{[k]:{taps:[0]}}},b={labSteps:{[k]:{time:50,taps:[0,1]}}},c={labSteps:{[k]:{time:50,taps:[1]}}},undo={labSteps:{[k]:{time:51,taps:[]}}};
  for(let [left,right,expected] of [[{},a,'0'],[a,b,'0,1'],[b,c,'0,1'],[b,undo,''],[c,{labSteps:{[k]:{time:50,taps:[0]}}},'1']]){
   for(let [x,y] of [[left,right],[right,left]]){
    let saveData=validSave(reconcile(x,y));assert.equal(saveData.labSteps[k].taps.join(),expected);count++
   }
  }
 }
 let restored=validSave(reconcile({},{labSteps:{3:{taps:[1,3]}}}));
 assert.ok(eofReady(labEngine(1,1,restored.labSteps[3].taps)));assert.ok(!restored.labStars[3]);
 console.log(count+' lab history merges retain untimed attempts, consistent ties and deliberate newer undos without manufacturing stars.')
 }


 {
 let count=0;
 for(let n=0;n<60;n++){
  let miss={dueTime:{[n]:100},due:{[n]:{step:-1,alternate:true,at:400}},cursorTime:100,inputDraft:{[n]:'12'},resume:{kind:'quiz',id:n,orderCount:1}};
  let win={dueTime:{[n]:100},due:{[n]:{step:0,at:900}},passed:{[n]:true},cursorTime:80};
  for(let [a,b] of [[miss,win],[win,miss]]){
   let result=reconcile(a,b);assert.equal(result.due[n].step,0);assert.ok(!result.inputDraft?.[n]);assert.equal(result.resume.orderCount,0);
   assert.equal(miss.inputDraft[n],'12');assert.equal(miss.resume.orderCount,1);count++
  }
  miss.dueTime[n]=101;win.cursorTime=120;
  for(let [a,b] of [[miss,win],[win,miss]]){
   let result=reconcile(a,b);assert.equal(result.due[n].step,-1);assert.equal(result.inputDraft[n],'12');
   assert.equal(retryCard(Math.floor(n/5),result),n);assert.equal(drillCard(n,result)[0],'New example');count++
  }
 }
 console.log(count+' card merges resolve exact ties, retain later misses and prevent stale drafts or order steps from crossing examples.')
 }


 {
 assert.equal(new Set(retryNames).size,60);
 for(let n=0;n<60;n++){
  let w=Math.floor(n/5),passed={};for(let i=w*5;i<n;i++)passed[i]=true;
  for(let replay of [false,true]){
   if(replay)passed[n]=true;
   let data={due:{[n]:{step:-1,alternate:true}},passed};
   let job=pathJob(w,0,data);assert.equal(job.index,n);assert.ok(job.name.includes(retryNames[n]));
   assert.equal(job.why,secondLook[n][0]);assert.ok(job.name.length<=50);
   assert.equal(drillCard(n,data)[1],secondLook[n][0])
  }
 }
 console.log('All 60 alternate cards name their topic on the path for new attempts and returning players without changing the question.')
 }


 {
 let first=levels[0].slice(3,8);
 assert.ok(first[0][1].includes('called a frame')&&first[3][1].includes('a function that reads'));
 assert.ok(secondLook[2][0].includes('adapter')&&first[4][1].includes('Native XDP'));
 assert.equal(first[4][2].split('|').length,4);
 console.log('First-sector questions introduce frames, interfaces, receive calls and native XDP before the ordering puzzle.')
 }


 {
 let original=state.due;state.due={};
 for(let k of [4,24])for(let alt of [false,true]){
  state.due[k]={step:-1,alternate:alt,at:1};trail=pathJob(Math.floor(k/5),0);
  trail.kind='card';start(k);let labels=k===4?['Adapter','XDP','Stack','Socket']:['Build','Open','Verify','Attach','Event'];
  assert.ok(main.innerHTML.includes('id="sequenceArt"'));
  for(let j=0;j<labels.length;j++){
   assert.ok(!sequenceArt(k,j).includes('>'+labels[j]+'<'));
   answer(j,node());if(j===1){restorePlace();assert.equal(chosen.length,2)}let art=$('#sequenceArt').innerHTML;
   assert.ok(art.includes('>'+labels[j]+'<')&&art.includes((j+1)+' of '+labels.length))
  }
  assert.ok(result)
 }
 state.due=original;trail=null;save();pathHome();
 console.log('Four receive and loader sequence puzzles reveal each confirmed stage without exposing future choices.')
 }


 {
 openTerminal(0,'lab');let t=activeTerm,save=JSON.stringify(state);
 shellSubmit('clear');shellSubmit('ip -br addr show scope host');let out=$('#shellLog').textContent;
 assert.ok(out.includes('127.0.0.1/8')&&out.includes('::1/128')&&!out.includes('192.0.2.10'));
 assert.ok(t.note.includes('host'));
 let net=interfaceReport(t,'ip -4 addr show scope global up dev eth0');
 assert.ok(net.includes('192.0.2.10/24')&&!net.includes('127.0.0.1'));
 for(let q of ['ip -6 addr scope global','ip addr show dev lo scope global','ip a scope link']){
  assert.equal(interfaceReport(t,q),'');assert.ok(t.note.includes('No matching'))
 }
 assert.ok(interfaceReport(t,'ip a scope garbage').includes('Try scope'));
 t.ns='blue';assert.equal(interfaceReport(t,'ip a up dev lo scope host'),'');
 t.up=true;assert.ok(interfaceReport(t,'ip -br -6 a scope host').includes('::1/128'));
 assert.equal(JSON.stringify(state),save);modal.close();activeTerm=null;
 console.log('Address scope, device and family filters passed.')
 }


 {
 openTerminal(0,'lab');let t=activeTerm,saved=JSON.stringify(state);
 let i=t.prompts.indexOf('ip -br addr scope host');assert.ok(i>0);
 shellInsert(i);shellSubmit();assert.ok(shellGuide(t).startsWith('<button')&&shellGuide(t).split('</button>')[0].includes('scope global'));
 shellSubmit('ip -br addr scope global');assert.ok(shellGuide(t).split('</button>')[0].includes('ip route get 192.0.2.10'));
 shellSubmit('ip route get 192.0.2.10');assert.equal(t.routeView.dev,'lo');
 shellSubmit('ip -6 addr scope global');assert.ok(shellGuide(t).split('</button>')[0].includes('Remove filters'));
 shellSubmit('ip -br addr');assert.ok(shellGuide(t).split('</button>')[0].includes('ip route get 127.0.0.1'));
 shellSubmit('ip -br addr scope host');shellSubmit('clear');assert.ok(!t.scopeNext);
 assert.equal(JSON.stringify(state),saved);modal.close();activeTerm=null;
 console.log('Guided address comparison leads to a local route for the host’s own Ethernet IP.')
 }


 {
 let log=$('#shellLog');log.dataset={};let snapshot=JSON.stringify([state,storage]);
 for(let i=0;i<12;i++){
  openTerminal(i,'lab');assert.equal(log.dataset.ran,undefined);
  shellSubmit(' ');assert.equal(log.dataset.ran,undefined);
  shellSubmit('help');assert.equal(log.dataset.ran,'');
  shellSubmit('reset');assert.equal(log.dataset.ran,undefined);
  modal.close();closeTerminal()
 }
 delete log.dataset;assert.equal(JSON.stringify([state,storage]),snapshot);
 console.log('Compact command priority starts on first run and resets across all twelve labs.')
 }


 {
 let t=labConsole(0),snapshot=JSON.stringify([state,storage]),run=x=>terminalRun(t,x);
 assert.ok(run('ip -6 addr').includes('::1/128'));assert.ok(routeButton(t).includes('ip route get ::1'));
 for(let cmd of ['ip route get ::1','ip -6 route get ::1','ip -6 r get ::1']){
  let out=run(cmd);assert.ok(out.includes('local ::1')&&out.includes('dev lo')&&out.includes('src ::1'));
  assert.ok(routeTiles(t).includes('::1')&&routeButton(t).includes('127.0.0.1'));assert.equal(t.packets,0)
 }
 assert.ok(!run('ip -4 route get ::1').includes('dev lo'));assert.equal(routeTiles(t),'');
 assert.ok(!run('ip -6 route get 127.0.0.1').includes('dev lo'));
 run('ip -6 addr scope global');assert.ok(routeButton(t).includes('Remove filters'));
 run('python3');let py=t.python;assert.ok(run('ip -6 r get ::1').includes('src ::1'));assert.ok(t.python===py);
 assert.equal(JSON.stringify([state,storage]),snapshot);
 console.log('IPv6 loopback routing compares families without sending traffic or exiting Python.')
 }


 {
 let t=labConsole(0),run=cmd=>terminalRun(t,cmd),saved=JSON.stringify([state,storage]);
 for(let size of [0,16,32,56,1400])for(let count of [1,2,5]){
  for(let target of ['::1','-6 localhost','-6 ::1']){
   run('ip -s link show lo');let p=t.packets,b=t.wire||0;
   let out=run('ping -s '+size+' -c'+count+' '+target);
   assert.ok(out.includes((size+8)+' bytes from ::1')&&out.includes('0% packet loss'));
   assert.ok(pingTiles(t).includes('IPv6')&&pingTiles(t).includes((size+48)+' B'));
   assert.equal(t.packets-p,count*2);assert.equal(t.wire-b,count*2*(size+48));
   run('ip -s link show lo');assert.ok(t.note.includes('+'+count*2*(size+48)+' bytes'))
  }
 }
 let b=t.wire;
 for(let bad of ['-4 ::1','-6 127.0.0.1','::2','-6 -4 localhost','-6 ::1 ::1']){
  assert.ok(run('ping '+bad).includes('Practice ping'));assert.equal(t.wire,b);assert.equal(pingTiles(t),'')
 }
 run('python3');let py=t.python;run('ping -6 -c1 localhost');assert.ok(t.python===py&&pingTiles(t).includes('104 B'));
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('45 simulated IPv6 ping variations match RX and TX byte deltas. Mixed families leave counters unchanged.')
 }


 {
 openTerminal(0,'lab');let t=activeTerm,saved=JSON.stringify([state,storage]);
 for(let v of [4,6])for(let n of [1,3])for(let size of [0,56,1200]){
  shellSubmit('reset');shellSubmit('ping -'+v+' -c '+n+' -s '+size+' localhost');
  let alt='ping -'+(10-v)+' -c '+n+' -s '+size+' localhost';
  assert.ok(shellGuide(t).split('</button>')[0].includes(alt));assert.ok(!t.pingView.paired);
  shellSubmit(alt);assert.ok(t.note.includes((40*n)+' bytes '+(v===4?'more':'less')));
  assert.ok(shellGuide(t).split('</button>')[0].includes('ip -s link show lo'));
  shellSubmit('ip -s link show lo');assert.equal(pingCompare(t),'');
 }
 shellSubmit('ping -4 -c 1 localhost');shellSubmit('ping -6 -c 2 localhost');assert.ok(!t.pingView.paired);
 shellSubmit('ping -4 -c 2 -s 0 localhost');assert.ok(!t.pingView.paired);
 shellSubmit('reset');shellSubmit('ping -6 -c 2 -s 0 localhost');assert.ok(!t.pingView.paired);
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Twelve matched echo pairs preserve count and payload. Unmatched runs never report a comparison.')
 }


 {
 let saved=JSON.stringify([state,storage]),nl=String.fromCharCode(10);
 openTerminal(1,'lab',1);let t=activeTerm;
 for(let pair of [['print( b.recv( 2 ) )','print( b.recv( 8 ) )'],['print(len(b.recv(2)))','print(len(b.recv(8)))'],['print(b.recv(2).hex())','print(b.recv(8).hex())'],['b.recv(2)','b.recv(8)'],['print(b.recv( 2, 0 ))','print(b.recv(8, 0))']]){
  let base=t.prompts[0].split(nl).slice(0,3).concat(['a.sendall(b"KERNEL")','a.close()',...pair]).join(nl);
  shellSubmit(base+nl+'PY');let p=t.streamPrompt;
  assert.ok(p&&p.label==='Insert EOF check'&&p.code.startsWith(base+nl));
  assert.equal(p.code.slice(p.from,p.to),'1');shellSubmit(p.code);
  let q=t.streamPrompt;assert.ok(q.matched);assert.equal(q.code.slice(q.from,q.to),'2');assert.equal(q.line,6);
  assert.equal(q.code,p.code)
 }
 assert.ok(!streamReadRange('print(b.recv(3, socket.MSG_PEEK))','b'));
 assert.ok(!streamReadRange('print(other.recv(3))','b'));
 assert.ok(!streamReadRange('b.recv(3); b.close()','b'));
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Five Lab 02 read styles preserve source and select the exact EOF and retry arguments.')
 }


 {
 let saved=JSON.stringify([state,storage]),t=labConsole(0),run=x=>terminalRun(t,x);
 run('python3');run('import socket');run('s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)');run('s.bind(("127.0.0.1",9000))');
 assert.equal(run('s.recv(0)'),"b''");assert.ok(t.note.includes('No datagram'));
 run('s.sendto(b"HELLO",s.getsockname())');let count=t.udpStats.UdpInDatagrams;
 for(let cmd of ['s.recv(0)','s.recv(0,socket.MSG_PEEK)','len(s.recv(0))']){
  assert.equal(run(cmd),cmd.startsWith('len')?'0':"b''");assert.equal(t.udpStats.UdpInDatagrams,count);
  assert.equal(t.python.names.get('s').queue.length,1)
 }
 assert.equal(run('s.recv(8)'),"b'HELLO'");assert.equal(t.udpStats.UdpInDatagrams,count+1);
 run('exit()');t=labConsole(1);let nl=String.fromCharCode(10);
 let code=t.prompts[0].split(nl).slice(0,3).concat(['a.close()','print(b.recv(0))','print(b.recv(1))','PY']).join(nl);
 let out=run(code);assert.equal(out.split('recvfrom(').length,2);assert.ok(out.includes("b''"+nl+"recvfrom("));
 assert.ok(t.replay.reads[0].caption.includes('without a system call'));assert.ok(t.replay.reads[1].caption.includes('This is EOF'));
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Zero-byte recv bypasses the simulated syscall, preserves datagrams and never proves EOF.')
 }


 {
 let original=[currentLab,currentTrial,fieldResult],nl=String.fromCharCode(10);
 currentLab=1;currentTrial=1;fieldResult=labEngine(1,1,[1,3]);
 let snap=JSON.stringify([state,storage,fieldResult]);
 openTerminal(1,'lab',1);let t=activeTerm;
 let base=t.prompts[0].split(nl).slice(0,3).concat(['a.sendall(b"KERNEL")','a.close()','print(b.recv(2))','print(b.recv(8))']).join(nl);
 for(let tail of ['print(b.recv(0))','print(len(b.recv( 0 )))','b.recv(0, 0)']){
  let code=base+nl+tail+nl+'PY';shellSubmit(code);
  let p=t.streamPrompt;assert.ok(p&&!p.matched&&p.label.includes('EOF'));assert.equal(streamHandoff(t),'');
  assert.equal(p.code,code.replace(tail,tail.replace('0','1')));assert.equal(p.code.slice(p.from,p.to),'1');
  shellSubmit('ss -xan');editSocketLine();assert.equal($('#shellBox').value,p.code);shellSubmit();
  assert.ok(streamHandoff(t).includes('Read once more for EOF'))
 }
 for(let changed of [base.replace('a.close()',''),base.replace('b.recv(8)','b.recv(1)'),base+nl+'print(b.recv(1))']){
  shellSubmit(changed+nl+'print(b.recv(0))'+nl+'PY');assert.ok(!t.streamPrompt)
 }
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage,fieldResult]),snap);
 ;[currentLab,currentTrial,fieldResult]=original;
 console.log('Zero-size EOF repair changes only the final argument on drained, closed streams and leaves lab progress untouched.')
 }


 {
 let nl=String.fromCharCode(10),saved=JSON.stringify([state,storage]);
 openTerminal(1,'lab',1);let t=activeTerm;
 for(let header of ['python3 - <<END','python3 <<"END"', "python3 - <<'END'"]){
  let body=[header,'import socket','src,dst=socket.socketpair()','src.sendall(b"KERNEL")','src.close()','print(dst.recv(2))','print(dst.recv(8))'];
  for(let zero of [false,true]){
   let code=body.concat(zero?['print(dst.recv(0))','END']:['END']).join(nl);
   let out=terminalRun(t,code),p=t.streamPrompt;
   assert.ok(!out.includes('recvfrom(')&&out.includes("b'RNEL'"));
   assert.equal(p.code,body.concat(['print(dst.recv(1))','END']).join(nl));assert.equal(p.code.slice(p.from,p.to),'1');
   let result=terminalRun(t,p.code);
   assert.equal(result,["b'KE'","b'RNEL'","b''"].join(nl));
   assert.ok(t.streamPrompt.matched);assert.equal(t.streamPrompt.code,p.code)
  }
 }
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Six plain Python EOF retries keep custom socket names, heredoc markers and clean output.')
 }


 {
 let snapshot=JSON.stringify([state,storage]);openTerminal(1,'lab',1);let t=activeTerm;
 for(let [idx,size] of [[0,1],[0,3],[0,6],[0,12],[1,1],[1,2],[1,3]]){
  let base=t.prompts[0],cmd=base.replace(idx?'recv(6)':'recv(2)','recv('+size+')');
  shellSubmit(cmd);let p=t.streamPrompt;
  assert.equal(t.replay.at,idx);assert.ok(t.replay.reads[idx].caption.includes(idx?'Keep KE':'Aim for KE'));
  assert.equal(p.line,6+idx);assert.equal(p.code.slice(p.from,p.to),String(size));assert.ok(!streamHandoff(t));
  assert.ok(!p.code.includes('recv(1))'+String.fromCharCode(10)+'PY'));
  editSocketLine();let box=$('#shellBox');box.value=box.value.slice(0,p.from)+(idx?'6':'2')+box.value.slice(p.to);
  assert.equal(box.value,base);shellSubmit();assert.ok(t.streamPrompt.matched)
 }
 for(let changed of ['ABCDEF','KERNELS','KE']){
  shellSubmit(t.prompts[0].replace('KERNEL',changed));assert.ok(!t.note.includes('Select Edit'))
 }
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),snapshot);
 console.log('Seven wrong KERNEL splits reopen the first mismatched read and keep earlier correct bytes intact.')
 }


 {
 let saved=JSON.stringify([state,storage]),nl=String.fromCharCode(10);
 openTerminal(2,'lab');let t=activeTerm,base=t.prompts.find(p=>p.includes('mmap.PAGESIZE'));
 let cmd=list=>base.replace('0, n-1, n, n+7',list);
 let src=cmd('n - 1, n, n + 1, 8191, 0,');shellSubmit(src);
 assert.equal(t.replay.reads.length,5);
 for(let [idx,d] of [4095,4096,4097,8191,0].entries()){
  replayMoment(idx);assert.equal(t.replay.reads[idx].cells[2][1],d%4096);
  assert.ok($('#traceValues').innerHTML.includes(d<4096?'First':'Second'));
  let addr=0x7f1020400000+d;assert.ok($('#shellLog').textContent.includes('4096 0x'+addr.toString(16)+' ('+Math.floor(addr/4096)+', '+d%4096+')'))
 }
 for(let expr of ['n+4096','0-1','n+bad','1,,2','01','0,'.repeat(13)]){
  assert.ok(terminalRun(t,cmd(expr)).includes('Practice mmap'));assert.ok(!t.replay)
 }
 assert.equal(terminalRun(t,base).split(nl).length,4);
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Editable mmap offsets and address replays cover both pages, boundary bytes and invalid input.')
 }


 {
 let saved=JSON.stringify([state,storage]),nl=String.fromCharCode(10);
 openTerminal(3,'lab');let t=activeTerm,base=t.prompts.find(p=>p.includes('for n in [12')),mac='00112233445566778899aabb';
 let cmd=(hex,list,order='!')=>base.replace(mac+'0800',hex).replace('12, 13, 14',list).replace('!H',order+'H');
 shellSubmit(cmd(mac+'86dd','0, 12, 13, 14, 64,'));
 assert.equal(t.replay.at,2);assert.ok($('#traceValues').innerHTML.includes('missing'));assert.ok($('#traceValues').innerHTML.includes('86'));
 replayMoment(3);assert.ok($('#traceValues').innerHTML.includes('IPv6'));
 for(let order of ['!','>','<'])for(let n of [12,13,14,18]){
  let out=terminalRun(t,cmd((mac+'8100000786dd').slice(0,n*2),'13,14,18',order));
  let result=n<14?'short':order==='<'?'0x81':'0x8100';
  assert.equal(out,['13 short','14 '+result,'18 '+result].join(nl));
  assert.ok(t.replay.reads[2].sourceCall.includes(n+' B available'))
 }
 for(let list of ['','00','1,,3','1000','2,'.repeat(13)]){
  assert.ok(terminalRun(t,cmd(mac,list)).includes('Practice frame'));assert.ok(!t.replay)
 }
 assert.ok(terminalRun(t,cmd(mac+'8','14')).includes('complete hex'));
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Lab 04 replays missing Ethernet bytes, source limits, VLAN tags and three byte-order formats.')
 }


 {
 let saved=JSON.stringify([state,storage]);
 for(let i of [2,3]){
  openTerminal(i,'lab');let t=activeTerm,box=$('#shellBox'),base=t.prompts.find(p=>p.includes(i===2?'mmap.PAGESIZE':'for n in [12')).replaceAll('PY','CUSTOM');
  let list=i===2?'0, n-1, n, n+7':'12, 13, 14';
  for(let value of [list,'',i===2?'n+4096':'1000',i===2?'n-1, n, n+1':'13,14,15']){
   let code=base.replace(list,value);shellSubmit(code);
   let p=t.fieldPrompt;assert.ok(p);assert.equal(p.code,code);assert.equal(p.code.slice(p.from,p.to),value);assert.ok(shellGuide(t).includes(p.label));
   editSocketLine();assert.equal(box.value,code)
  }
  if(i===3)for(let hex of ['','00112233445566778899aabb08','abc','00'.repeat(65)]){
   let code=base.replace('00112233445566778899aabb0800',hex);shellSubmit(code);
   let p=t.fieldPrompt;assert.equal(p.label,'Edit source bytes');assert.equal(p.code.slice(p.from,p.to),hex)
  }
  shellSubmit('reset');assert.ok(!t.fieldPrompt);modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Mobile list edits select the correct offsets, slice lengths or incomplete source with custom Python delimiters.')
 }


 {
 let saved=JSON.stringify([state,storage]);openTerminal(4,'lab',0);let t=activeTerm,base=t.sample.split('cat > run.c')[0].trim();
 for(let target of [1,2]){
  let old=t.action;
  shellSubmit(target===1?base.replace('XDP_PASS','XDP_DROP'):base);
  assert.equal(t.action,old);assert.ok(t.note.includes('still returns'));
  shellSubmit('llvm-objdump -d gate.o');assert.ok($('#shellLog').textContent.includes('r0 = '+old));
  shellSubmit('sudo ./run');assert.equal(t.program.code,old);assert.ok(shellGuide(t).split('</button>')[0].includes('Rebuild gate.o'));
  shellSubmit(t.objectStep[1]);assert.equal(t.action,target);assert.equal(t.objectStep[0],'Inspect R0');
  shellSubmit(t.objectStep[1]);assert.ok(t.note.includes('R0 holds '+target));assert.equal(t.objectStep[0],'Test gate.o');
  shellSubmit(t.objectStep[1]);assert.equal(t.program.code,target);assert.ok(!t.objectStep)
 }
 for(let line of base.replace('XDP_PASS','XDP_DROP').split(String.fromCharCode(10)))shellSubmit(line);
 assert.ok(t.note.includes('still returns'));shellSubmit('cat gate.c');shellSubmit('reset');assert.ok(!t.objectStep);
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Lab 05 preserves compiled behavior until rebuild, then guides disassembly and test runs in both directions.')
 }


 {
 let saved=JSON.stringify([state,storage]);
 for(let part of [0,1]){
  openTerminal(5,'lab',part);let t=activeTerm,src=t.sample.split('cat > run.c')[0].trim();
  for(let op of ['33 >','33 >=','34 >=','34 >']){
   let old=t.bound+(t.exact?' >':' >=');
   shellSubmit(src.replace('34 > end',op+' end'));
   assert.ok(t.note.includes('still uses '+old));assert.equal(t.objectStep[0],'Rebuild gate.o');
   shellSubmit('sudo ./run');assert.equal(t.boundary.bound+(t.boundary.ge?' >=':' >'),old);
   assert.ok(shellGuide(t).split('</button>')[0].includes('Rebuild gate.o'));
   shellSubmit(t.objectStep[1]);assert.equal(t.objectStep[0],'Load and test');assert.ok(!t.boundary);
   shellSubmit(t.objectStep[1]);assert.equal(t.boundary.blocked,op==='33 >');
   assert.equal(t.boundary.cases[1].actual,op==='34 >='?'PASS':'DROP');assert.ok(!t.objectStep);
   shellSubmit('./check-bounds 34 gt');assert.ok(!t.objectStep);assert.equal(t.bound+(t.exact?' >':' >='),op)
  }
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Eight Lab 06 guard rebuilds keep source, object, load rejection and exact-fit results distinct.')
 }


 {
 let saved=JSON.stringify([state,storage]);openTerminal(5,'lab');let t=activeTerm;
 shellSubmit('clear');shellSubmit('./check-bounds 33 gt');let out=$('#shellLog').textContent;
 assert.ok(out.includes('Load rejected')&&out.includes('0 frames tested')&&!out.includes('passed')&&!out.includes('[ok]'));
 assert.ok(out.includes('33 B')&&out.includes('UNSAFE'));
 let tiles=boundaryTiles(t);assert.ok(tiles.includes('Predictions only')&&!tiles.includes('✓'));
 for(let j=0;j<3;j++){inspectGuard(j);assert.ok($('#guardMath').innerHTML.includes('Prediction only'))}
 shellSubmit('clear');shellSubmit('./check-bounds 34 ge');
 assert.ok($('#shellLog').textContent.includes('3/4 passed')&&!t.boundary.blocked);assert.ok(boundaryTiles(t).includes('Need DROP'));
 shellSubmit('clear');shellSubmit('./check-bounds 34 gt');
 assert.ok($('#shellLog').textContent.includes('4/4 passed')&&!t.boundary.blocked);
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Blocked verifier examples show predictions without passing scores. Valid exact-fit errors still score separately.')
 }


 {
 let saved=JSON.stringify([state,storage]);openTerminal(6,'lab');let t=activeTerm;
 for(let repeat of [1,10,999])for(let marker of [7,8])for(let guard of ['>','>=']){
  let cmd=t.sample.replace('.repeat = 1','.repeat = '+repeat).replace('frame[33] = 7','frame[33] = '+marker).replace('34 > end','34 '+guard+' end');
  shellSubmit(cmd);assert.equal(t.replay.unit,'Batch');assert.ok(t.note.includes((repeat*3)+' calls'));
  let drop=0;
  for(let j=0;j<3;j++){
   replayMoment(j);if(marker===7&&j>=(guard==='>'?1:2))drop+=repeat;
   let cells=t.replay.reads[j].cells;
   assert.equal(cells[1][1],drop);assert.equal(cells[2][1],repeat*(j+1));assert.equal(cells[0][1]+drop,cells[2][1]);
   assert.ok($('#traceValues').innerHTML.includes((33+j)+' B'))
  }
  shellSubmit('sudo ./run');assert.equal(t.replay.reads[0].cells[2][1],repeat)
 }
 shellSubmit('./counter shared r0 w0 r1 w1');assert.equal(t.replay.unit,'Operation');
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Lab 07 batch replay reconciles PASS, DROP and total calls across 12 harness configurations and fresh runs.')
 }


 {
 let saved=JSON.stringify([state,storage]);openTerminal(6,'lab');let t=activeTerm;
 shellSubmit(t.sample.replace('frame[33] = 7','frame[33] = 8').replace('34 > end','34 >= end'));
 let p=t.fieldPrompt;assert.equal(p.code.slice(p.from,p.to),'1');assert.ok(p.code.includes('frame[33] = 8'));
 editSocketLine();let box=$('#shellBox');box.value=p.code.slice(0,p.from)+'17'+p.code.slice(p.to);shellSubmit();
 assert.equal(t.repeat,17);assert.equal(t.marker,8);assert.ok(!t.exact);assert.equal(t.replay.reads[2].cells[0][1],51);
 let cmd=t.fieldPrompt.code.split('EOF'+String.fromCharCode(10)+'cc -O2')[0]+'EOF';
 shellSubmit(cmd.replace('.repeat = 17','.repeat = 4'));assert.equal(t.objectStep[0],'Rebuild runner');
 shellSubmit('sudo ./run');assert.equal(t.repeat,17);assert.ok(t.note.includes('still uses repeat 17'));
 shellSubmit(t.objectStep[1]);assert.equal(t.repeat,4);assert.equal(t.objectStep[0],'Run three sizes');
 shellSubmit(t.objectStep[1]);assert.equal(t.replay.reads[2].cells[2][1],12);
 shellSubmit(t.sample.split('cat > run.c')[0].trim());assert.equal(t.objectStep[0],'Rebuild gate.o');
 shellSubmit(t.objectStep[1]);assert.ok(t.exact);assert.equal(t.objectStep[0],'Run three sizes');
 shellSubmit('reset');assert.ok(!t.fieldPrompt&&!t.objectStep);modal.close();closeTerminal();
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Lab 07 repeat editing preserves marker and guard, distinguishes stale runner and stale gate, and restores fresh totals.')
 }


 {
 let saved=JSON.stringify([state,storage]);openTerminal(7,'lab');let t=activeTerm,base=t.sample,nl=String.fromCharCode(10);
 let change=(list,total)=>base.replace('8, 8, 2, 4, 20',list).replace('== 42','== '+total);
 let cmd=change('20, 4, 2, 8, 8',42);let result=terminalRun(t,cmd);
 assert.equal(t.replay.frames.length,3);assert.ok(!result.includes('AssertionError'));assert.ok(t.note.includes('42 events'));
 assert.equal(terminalRun(t,change('8, 8',42)),['4 8 0 8','AssertionError'].join(nl));assert.equal(t.replay.frames.length,1);
 assert.equal(terminalRun(t,change('8, 8',16)),['4 8 0 8','16 8 8 0','64 8 8 0'].join(nl));
 for(let list of ['0,','4, 0, 9,','99999, 99999'])for(let budget of [0,4,99999]){
  let sum=list.split(',').reduce((a,b)=>a+Number(b),0);
  terminalRun(t,change(list,sum).replace('min(used, 4)','min(used, '+budget+')'));
  assert.equal(t.replay.frames.length,3);for(let f of t.replay.frames)assert.equal(f.read+f.used+f.lost,sum)
 }
 for(let list of ['02, 2','8,,8','100000,','1,'.repeat(21),'5']){
  let out=terminalRun(t,change(list,0));assert.ok(!t.replay&&(out.includes('Practice range')||out.includes('TypeError')))
 }
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Queue comparisons respect edited arrivals, stop on a failed assertion and reconcile every completed run.')
 }


 {
 let saved=JSON.stringify([state,storage]);openTerminal(7,'lab');let t=activeTerm,base=t.sample;
 shellSubmit(base);let p=t.fieldPrompt;assert.equal(p.code.slice(p.from,p.to),'8, 8, 2, 4, 20');
 let changed=base.replace('8, 8, 2, 4, 20','8, 8, 20, 2, 4');
 shellSubmit(changed);assert.equal(t.replay.at,1);assert.ok($('#traceValues').innerHTML.includes('Lost 10 → 12'));
 replayMoment(2);assert.ok($('#traceValues').innerHTML.includes('Lost 0 → 0'));
 shellSubmit(base.replace('min(used, 4)','min(used, 8)'));assert.ok(!t.replay.prior);
 shellSubmit(changed.replace('8, 8, 20, 2, 4','8, 8, 19, 3, 4'));assert.ok(!t.replay.prior);
 shellSubmit(base.replace('8, 8, 2, 4, 20','8, 8'));p=t.fieldPrompt;assert.equal(p.code.slice(p.from,p.to),'42');
 editSocketLine();let box=$('#shellBox');box.value=p.code.slice(0,p.from)+'16'+p.code.slice(p.to);shellSubmit();assert.equal(t.replay.frames.length,3);
 shellSubmit('reset');assert.ok(!t.queueTrial);modal.close();closeTerminal();
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Matched burst permutations expose per-capacity differences and failed assertions select the expected total.')
 }


 {
 let saved=JSON.stringify([state,storage]),commands=labs[8][3].split(String.fromCharCode(10));
 for(let part of [0,1]){
  openTerminal(8,'lab',part);let t=activeTerm;
  shellSubmit(commands[0]);assert.equal(t.replay.at,1);assert.ok(shellGuide(t).includes('Inspect BTF sections'));
  shellSubmit(commands[1]);assert.ok(!t.replay&&shellGuide(t).includes('Read raw field offsets'));
  shellSubmit(commands[2]);assert.ok(shellGuide(t).includes('Find count by name'));
  for(let i=0;i<6;i++){
   replayMoment(i);let cells=t.replay.reads[i].cells;
   assert.equal(cells[0][1],32*i);assert.equal(cells[1][1],4*i);assert.equal(cells[2][1],4*i+3);
   assert.ok($('#shellLog').textContent.includes('type_id=3 bits_offset='+32*i))
  }
  shellSubmit('./read-field count');assert.ok(!btfButton(t)&&t.layoutView);assert.equal(t.layoutView.rows.length,part+1);
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Both Lab 09 challenges map six BTF bit offsets to byte ranges and return to name-based field lookup.')
 }


 {
 let saved=JSON.stringify([state,storage]);
 for(let part of [0,1]){
  openTerminal(8,'lab',part);let t=activeTerm;
  for(let n of [-1,1,2,3,5,6,7,9,10,11,12,32,64]){
   shellSubmit('clear');shellSubmit('./read-field '+n);
   let out=$('#shellLog').textContent;
   assert.ok(out.includes('No read')&&out.includes('usage'));assert.equal(layoutHandoff(t),'');
   assert.ok(t.layoutView.invalid&&t.layoutView.rows.length===part+1);
   assert.ok(shellGuide(t).split('</button>')[0].includes('pahole'));
   if(n===32||n===64)assert.ok(t.note.includes('byte '+n/8));
   if(n>0&&n<8)assert.ok(out.includes('mix'));
   if(n>=9&&n<12)assert.ok(out.includes('extend past'));
   shellSubmit('./read-field 4');assert.ok(!t.layoutView.invalid)
  }
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Lab 09 explains 26 invalid offsets, mixed fields, partial reads and bit conversions without reporting a successful lookup.')
 }


 {
 let saved=JSON.stringify([state,storage]);
 for(let part of [0,1]){
  openTerminal(9,'lab',part);let t=activeTerm,run=x=>terminalRun(t,x);
  for(let ns of part?['A','B']:['guest']){
   let local='ip -n '+ns+' route show table local',ip=part?(ns==='A'?'10.0.0.1':'10.0.0.2'):'127.0.0.1';
   let dev=part?(ns==='A'?'va':'vb'):'lo',set='ip -n '+ns+' link set '+dev;
   assert.equal(run(local),'');if(part&&!t.net.pair)run(pairCmd);
   run(set+' up');let text=run(local);assert.ok(text.includes('local '+ip+' dev '+dev));
   assert.equal(text,run('ip netns exec '+ns+' ip -4 r list table 255'));
   assert.ok(!text.includes('eth0')&&!text.includes('192.0.2.10'));assert.ok(!t.netVerified);
   if(!part){shellSubmit('ip -n guest route');assert.ok(t.note.includes('ip -n guest route show table local'));assert.equal(run('ip -n guest route'),'')}
   run(set+' down');assert.equal(run(local),'');assert.ok(run('ip route show table local').includes('192.0.2.10'))
  }
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Local route tables follow guest and both veth namespaces without leaking host routes or passing a ping check.')
 }


 {
 let saved=JSON.stringify([state,storage]);
 for(let part of [0,1]){
  let t=labConsole(9,'lab',part),run=x=>terminalRun(t,x);
  let stat=part?'ip -n A -s link show dev va':'ip -n guest -s link show dev lo';
  let host=run('ip -s link show lo'),total=part?98:168;
  if(part){
   run(pairCmd);run(t.prompts[2]);assert.ok(run('ip -n A link show va').includes('NO-CARRIER'));
   assert.ok(run('ip -n A addr show va').includes('10.0.0.1/24'));
   assert.ok(!run('ip -n B addr show vb').includes('192.0.2.10'));run(t.prompts[4]);assert.ok(!t.nsEcho);
   run(t.prompts[3]);assert.ok(run('ip netns exec B ip link show dev vb').includes('LOWER_UP'));
   assert.equal(run('ip -n A -6 addr show dev va'),'')
  }else{
   assert.ok(run('ip -n guest addr show lo').includes('DOWN'));run(t.prompts[1]);
   assert.ok(run('ip -n guest -6 addr show dev lo').includes('::1/128'))
  }
  for(let count=1;count<=2;count++){
   run(t.prompts[part?4:2]);let out=run(stat);
   assert.equal(out.split(String(total*count)+' ').length,3);
   if(part)assert.ok(run('ip -n B -s link show vb').includes(String(total*count)));
   assert.equal(run('ip -s link show lo'),host)
  }
  run('reset');assert.ok(!t.nsEcho)
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Namespace detail and echo counters distinguish loopback, veth, missing carrier and host traffic.')
 }


 {
 let saved=JSON.stringify([state,storage]);openTerminal(10,'lab');let t=activeTerm;
 for(let id of [0,1,2,3]){
  let prefix='./frames '+id;
  for(let j=0;j<6;j++){
   let bad=frameSteps[(j+1)%6];shellSubmit(prefix+'  '+bad+' free');let r=t.fieldPrompt;
   assert.equal(r.code.slice(r.from,r.to),bad);assert.equal(t.replay.count,j+1);assert.ok(t.note.includes('Later moves did not run'));
   shellSubmit(prefix);assert.equal(t.fieldPrompt.code,prefix+' ');prefix+=' '+frameSteps[j]
  }
  shellSubmit(prefix);assert.ok(!t.fieldPrompt&&!t.replay.frameGoal);assert.ok(t.note.includes('free again'));
  assert.equal(handoffMoment(t.replay,6).cells[1][1],'Free')
 }
 shellSubmit('./frames 4 fill');assert.ok(!t.replay&&!t.fieldPrompt);assert.ok(t.note.includes('0 through 3'));
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Twenty-four numbered frame errors select the first invalid move and stop before later moves without awarding lab credit.')
 }


 {
 let saved=JSON.stringify([state,storage]);openTerminal(10,'lab',1);let t=activeTerm;
 let build=(n,id,e)=>t.sample.replace('range(4)','range('+n+')').replace('move(src,dst,0)','move(src,dst,'+id+')').replace('== 4','== '+e);
 for(let n of [1,4,16])for(let id of [0,n-1]){
  let src=build(n,id,n);shellSubmit(src);assert.equal(t.replay.id,id);assert.equal(t.replay.pool,n);
  assert.equal(t.fieldPrompt.code,src);assert.equal(src.slice(t.fieldPrompt.from,t.fieldPrompt.to),String(id));
  for(let k=0;k<=6;k++)assert.equal(handoffMoment(t.replay,k).cells[0][1],id);
  shellSubmit(build(n,n,n));assert.ok(!t.replay&&t.note.includes('outside'));assert.equal(t.fieldPrompt.label,'Edit frame ID');
  shellSubmit(build(n,id,n+1));assert.ok(!t.replay&&t.note.includes('assertion'));assert.equal(t.fieldPrompt.label,'Edit expected pool size');
  assert.equal(t.fieldPrompt.code.slice(t.fieldPrompt.from,t.fieldPrompt.to),String(n+1))
 }
 shellSubmit(build(17,1,17));assert.ok(!t.replay&&t.fieldPrompt.label==='Edit pool size');
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Python frame pools replay the chosen ID and isolate out-of-range IDs from ownership-count assertions.')
 }


 {
 let saved=JSON.stringify([state,storage]),t=labConsole(11);
 for(let n=1;n<=4;n++)for(let mask=0;mask<2**n;mask++){
  let seq=Array.from({length:n},(_,i)=>mask>>i&1?'BA':'AB');terminalRun(t,'./pairs '+seq.join(' '));
  assert.equal(timingBars(t.replay,0),'');
  for(let at=1;at<=n;at++){
   let order=seq[at-1],bar=pairMoment(t.replay,at).bar,base=100+4*(at-1);
   assert.ok(bar.indexOf('<b>'+order[0]+'</b>')<bar.indexOf('<b>'+order[1]+'</b>'));
   assert.ok(bar.includes('<strong>'+(base+(order==='AB'?4:0))+' + 6 ns</strong>'));
   assert.ok(bar.includes('<strong>'+(base+(order==='BA'?4:0))+' ns</strong>'));
   assert.ok(bar.includes('gapList')&&!bar.includes('NaN'))
  }
 }
 terminalRun(t,labConsole(11,'lab',1).prompts[0]);assert.ok(!pairMoment(t.replay,2).bar.includes('clockPair'));
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Thirty run schedules visualize the synthetic second-run cost without applying it to Python data.')
 }


 {
 let saved=JSON.stringify([state,storage]);openTerminal(11,'lab',1);let t=activeTerm,nl=String.fromCharCode(10);
 for(let side of ['A','B']){
  let a=side==='A'?[9]:[9,8],b=side==='B'?[4]:[4,2];
  let code=['python3 - <<TEST',statsExample(a,b,'median'),'TEST'].join(nl);
  shellSubmit(code);assert.ok(!t.replay&&t.note.includes('No statistic'));
  let p=t.fieldPrompt;assert.ok(p.label.endsWith(side));assert.equal(p.code,code);assert.equal(code.slice(p.from,p.to),side==='A'?'9':'4');
  editSocketLine();let box=$('#shellBox');assert.equal(box.value,code);
  let fixed=code.slice(0,p.to)+(side==='A'?', 8':', 2')+code.slice(p.to);box.value=fixed;shellSubmit();
  assert.equal(t.replay.pairs.length,2);assert.equal(pairMoment(t.replay,2).cells[2][1],'-5.5');
  assert.equal(t.fieldPrompt.code,fixed)
 }
 shellSubmit(statsExample([4,8],[5],'mean'));assert.ok(!t.replay&&t.fieldPrompt.label.endsWith('B'));
 modal.close();closeTerminal();assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Unequal timing lists highlight the shorter input, preserve custom script headers and calculate only after a valid retry.')
 }


 {
 let saved=JSON.stringify([state,storage]),prev=modal.contains,old=trail;
 let box=$('#shellBox'),cursor=null;
 let savedBox={tagName:box.tagName,setSelectionRange:box.setSelectionRange,selectionDirection:box.selectionDirection};
 modal.contains=el=>el===box;box.tagName='TEXTAREA';box.setSelectionRange=(a,b)=>{cursor=[a,b]};
 for(let i=0;i<12;i++)for(let p=0;p<2;p++){
  trail=pathJob(i,p+1);openTerminal(i,'lab',p);let t=activeTerm;
  shellSubmit(t.prompts[0]);let replay=t.replay,position=replay?.at,menu=shellGuide(t);
  let secret='private-draft-'+i;box.value=secret;box.selectionStart=2;box.selectionEnd=5;box.scrollTop=31;cursor=null;
  rememberEditor(box);focusMode();calmWin();
  let label='Resume Lab '+num(i+1)+' · '+(replay?'Replay':'Terminal');
  assert.ok($('#breather').innerHTML.includes(label));assert.ok(!$('#breather').innerHTML.includes(secret));
  bridgeFX();recallFX(true);assert.ok($('#breather').innerHTML.includes(label));box.scrollTop=0;closeRide();
  assert.ok(modal.open&&t===activeTerm&&t.replay===replay);assert.equal(t.replay?.at,position);assert.equal(shellGuide(t),menu);
  assert.equal(box.value,secret);assert.equal(cursor.join(','),'2,5');assert.equal(box.scrollTop,31);
  modal.close();closeTerminal()
 }
 trail=old;modal.contains=prev;Object.assign(box,savedBox);box.value='';
 assert.equal(focusReturn('Resume'),'Resume');assert.equal(JSON.stringify([state,storage]),saved);
 console.log('All 24 lab terminal breaks resume the same command draft, selection, replay and menu without copying private input or changing progress.')
 }


 {
 let saved=JSON.stringify([state,storage]);
 for(let part of [0,1])for(let choice=0;choice<4;choice++){
  let job=pathJob(7,part+1),key=14+part,taps=[choice,4],r=labEngine(7,part,taps);
  let data={labSteps:{[key]:{taps}}},before=JSON.stringify(data),why=resumeReason(job,data);
  if(r.ok)assert.equal(why,job.why);
  else{
   assert.ok(why.includes(r.model.r.lost?'lost '+r.model.r.lost+' events':'lost no events'));
   assert.ok(why.includes(r.model.r.lost?'larger':'next smaller'));assert.ok(why.includes('Run bursts'));
   assert.ok(why.includes(part?'Read budget':'Capacity'))
  }
  assert.equal(JSON.stringify(data),before);
  assert.ok(labResumeLine(7,part,[choice]).includes('selected'));
  assert.ok(labResumeLine(7,part,[3,4,choice]).includes('selected'))
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Returning queue challenges distinguish excess capacity from lost events without grading untested settings.')
 }


 {
 let saved=JSON.stringify([state,storage]);
 for(let p of [0,1]){
  let r=labEngine(5,p,[2]),art=plotLab(5,p,r,'idle'),line=labResumeLine(5,p,[2]);
  assert.ok(r.problem&&!r.ok);
  if(!p){
   assert.ok(r.model.blocked&&r.view.includes('0 frames tested')&&!r.view.includes('✓'));
   assert.ok(art.includes('UNSAFE')&&art.includes('Not run')&&!art.includes('>DROP<'));
   assert.ok(line.includes('Load rejected')&&line.includes('byte 33'))
  }else{
   assert.ok(!r.model.blocked&&r.view.includes('✓')&&art.includes('>DROP<'));
   assert.ok(line.includes('34-byte')&&line.includes('equality'))
  }
  let pending=labEngine(5,p,[2,1]),fixed=labEngine(5,p,[2,1,2]);
  assert.ok(!pending.model.blocked&&!pending.model.tested);assert.ok(labResumeLine(5,p,[2,1]).includes('Run tests'));
  assert.ok(fixed.ok&&!fixed.model.blocked&&fixed.view.includes('✓'));assert.equal(labResumeLine(5,p,[2,1,2]),'')
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('Lab 06 artwork, Continue and feedback distinguish a blocked load from one incorrect exact-fit decision.')
 }


 {
 let saved=JSON.stringify([state,storage]),total=0;
 for(let p of [0,1]){
  let queue=[[]],seen=new Set();
  while(queue.length){
   let taps=queue.shift(),r=labEngine(10,p,taps),m=r.model,k=JSON.stringify([m.positions,m.frame,m.observed]);
   if(r.ok||seen.has(k))continue;
   seen.add(k);total++;
   for(let i=0;i<r.actions.length;i++)queue.push(taps.concat(i));
   let path=taps.slice(),steps=0;
   while(!r.ok&&steps++<17){
    let i=frameNext(p,r.model);
    if(path.length)assert.ok(labResumeLine(10,p,path).includes('Tap '+r.actions[i][0]+'.'));
    let next=handoffMoment({part:p,handoffs:path},path.length).cells[2][1];
    assert.equal(next,i===6?'Use A':i===7?'Use B':frameSteps[i]);
    path.push(i);r=labEngine(10,p,path);assert.ok(!r.problem)
   }
   assert.ok(r.ok);assert.equal(handoffMoment({part:p,handoffs:path,count:path.length},path.length).cells[2][1],'Complete')
  }
 }
 assert.ok(total>60);assert.equal(JSON.stringify([state,storage]),saved);
 console.log(total+' reachable AF_XDP states converge on completion with matching home and terminal instructions.')
 }


 {
 let saved=JSON.stringify([state,storage]),count=0;
 for(let part of [0,1]){
  let choices=part?3:4;
  for(let n=0;n<choices**5;n++){
   let taps=[],id=n;
   for(let k=0;k<5;k++){taps.push(id%choices);id=Math.floor(id/choices);if(labEngine(6,part,taps).ok)break}
   for(let step=0;step<14;step++){
    let r=labEngine(6,part,taps);if(r.ok)break;
    let msg=counterDirection(part,r.model);
    if(taps.length)assert.equal(labResumeLine(6,part,taps),msg);
    if(msg.includes('Tap Undo')){assert.ok(taps.length);taps.pop()}
    else{let action=r.actions.findIndex(a=>msg.includes('Tap '+a[0]));assert.ok(action>=0);taps.push(action)}
   }
   assert.ok(labEngine(6,part,taps).ok);count++
  }
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log(count+' counter paths recover from early writes or over-counting using only visible actions and Undo.')
 }


 {
 let saved=JSON.stringify([state,storage]);
 for(let p of [0,1])for(let choice=0;choice<3;choice++){
  let key=4+p,taps=[choice],data={labSteps:{[key]:{taps}}},job=pathJob(2,p+1);
  assert.ok(resumeReason(job,data).includes('Tap Read 4 bytes'));taps.push(3);
  let r=labEngine(2,p,taps),msg=resumeReason(job,data);
  if(r.ok){assert.equal(msg,job.why);continue}
  assert.ok(msg.includes(p?(choice?'lower':'higher'):(choice?'earlier':'later')));
  assert.ok(msg.includes(p?String(r.model.physical[2]):choice?'1 + 3':'4 + 0'));
  taps.push(1);assert.ok(resumeReason(job,data).includes('Tap Read 4 bytes'));
  taps.push(3);assert.ok(labEngine(2,p,taps).ok)
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log('All six memory settings distinguish pending reads, split direction and frame mapping on resume.')
 }


 {
 let saved=JSON.stringify([state,storage]),count=0;
 for(let p of [0,1])for(let field of [0,1])for(let order of [2,3])for(let tested of [false,true]){
  let taps=[field,order];if(tested)taps.push(4);
  for(let j=0;j<3;j++){
   let r=labEngine(3,p,taps);if(r.ok)break;
   let line=labResumeLine(3,p,taps),next=r.actions.findIndex(a=>line.includes('Tap '+a[0]));
   assert.equal(next,!r.actions[1][1]?1:r.model.little?2:4);
   if(!tested)assert.ok(!line.includes('You decoded'));
   taps.push(next)
  }
  assert.ok(labEngine(3,p,taps).ok);assert.equal(labResumeLine(3,p,taps),'');count++
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log(count+' Ethernet resume paths fix missing bytes, field position and wire order one control at a time.')
 }


 {
 let saved=JSON.stringify([state,storage]),total=0;
 for(let p of [0,1])for(let n=0;n<256;n++){
  let taps=[],mask=n;
  for(let k=0;k<4;k++){
   taps.push(mask%4);mask=Math.floor(mask/4);
   if(labEngine(4,p,taps).ok)break
  }
  let job=pathJob(4,p+1),key=8+p,device={time:102,taps},other={time:101,taps:[0,2]},data={labSteps:{[key]:mergeLabSteps(device,other)}};
  assert.equal(mergeLabSteps(other,device),device);
  let path=taps.slice();for(let step=0;step<3;step++){
   let r=labEngine(4,p,path);if(r.ok)break;
   let line=labResumeLine(4,p,path);
   if(!step)assert.equal(resumeReason(job,data),line);
   let action=r.actions.findIndex(a=>line.includes('Tap '+a[0]));
   assert.equal(action,r.model.imm!==2?1:r.model.loaded!==2?2:3);
   if(r.model.runs.length)assert.ok(line.includes('three frames returned DROP'));
   path.push(action)
  }
  assert.ok(labEngine(4,p,path).ok);total++
 }
 assert.equal(JSON.stringify([state,storage]),saved);
 console.log(total+' saved Lab 05 action sequences restore the right R0 edit, verification or test step.')
 }


 {
 let before=JSON.stringify([state,storage]);
 for(let p of [0,1])for(let selection of [0,1,2,3])for(let read of [false,true]){
  let taps=read?[selection,4]:[selection],r=labEngine(8,p,taps);
  if(!p&&selection===3){
   assert.ok(!r.ok&&!r.model.tested&&!r.view.includes('value 42')&&!r.trace.join(' ').includes('returned 42'));
   assert.ok(!plotLab(8,p,r,'idle').includes('↑ 42'))
  }
  if(!read)assert.ok(!plotLab(8,p,r,'idle').includes('↑ '));
  for(let j=0;j<5&&!r.ok;j++){
   let message=labResumeLine(8,p,taps),action=r.actions.findIndex(a=>message.includes('Tap '+a[0]));
   assert.ok(action>=0);taps.push(action);r=labEngine(8,p,taps)
  }
  assert.ok(r.ok&&r.model.tested&&r.view.includes('value 42'));
  assert.ok(plotLab(8,p,r,'idle').includes('↑ 42'))
 }
 assert.equal(JSON.stringify([state,storage]),before);
 console.log('All sixteen Lab 09 resume states distinguish layout previews from real simulated field reads and reach the correct strategy.')
 }


 {
 let saved=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(9,'lab',p);let t=activeTerm,run=x=>terminalRun(t,x);
  for(let name of [p?'guest':'A','Guest','lab2']){
   for(let cmd of ['ip -n '+name+' -br link','ip netns exec '+name+' ping -c 1 127.0.0.1']){
    assert.ok(run(cmd).includes('Cannot open network namespace'));assert.ok(t.note.includes('ip netns list'))
   }
  }
  for(let j=1;j<=(p?3:1);j++)run(t.prompts[j]);
  for(let name of p?['A','B']:['guest']){
   let dst=p?'127.0.0.1':'10.0.0.2';
   assert.ok(run('ip netns exec '+name+' ping -c 1 '+dst).includes('Network is unreachable'));
   assert.ok(t.note.includes('ip -n '+name+' route'));assert.ok(!t.nsEcho&&!t.netVerified)
  }
  assert.ok(run(t.prompts[p?4:2]).includes('1 received'));assert.ok(t.netVerified&&t.nsEcho===1);
  modal.close()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log('Namespace typos and unreachable addresses give distinct diagnostics without credit or echo counts.')
 }


 {
 let before=JSON.stringify([state,storage]);
 for(let p of [0,1])for(let k=0;k<(p?256:729);k++){
  let taps=[],n=k,base=p?4:3,r=labEngine(11,p,taps);
  for(let j=0;j<(p?4:6)&&!r.ok;j++){
   taps.push(n%base);n=Math.floor(n/base);r=labEngine(11,p,taps)
  }
  for(let j=0;j<8&&!r.ok;j++){
   let msg=taps.length?labResumeLine(11,p,taps):pairDirection(p,r.model,taps),index=r.actions.findIndex(a=>msg.includes('Tap '+a[0]));
   if(msg.includes('Tap Undo')){
    let count=msg.includes('once')?1:Number(msg.split('Tap Undo ')[1].split(' ')[0]);
    let bad=r.model.orders.findIndex((v,i)=>v!==i%2);
    taps.splice(-count);assert.equal(labEngine(11,p,taps).model.orders.length,bad)
   }else{assert.ok(index>=0);taps.push(index)}
   r=labEngine(11,p,taps)
  }
  assert.ok(r.ok)
 }
 assert.equal(JSON.stringify([state,storage]),before);
 console.log('985 Lab 12 paths retain correct pairs through early comparisons and identify the next timing control.')
 }


 {
 let saved=JSON.stringify(capture()),prior=[currentLab,currentTrial,fieldResult,labTaps];
 currentLab=11;currentTrial=0;
 openTerminal(11,'lab',0);let t=activeTerm;
 for(let [taps,label] of [[[],'Run A/B'],[[0,2],'Run B/A'],[[0,1],'Run A/B'],[[0,1,0],'Run B/A'],[[0,1,0,1],'Compare'],[[0,1,0,1,2],'Continue'],[[0,2,0,1,2],'Undo 3 times'],[[1],'Undo once']]){
  labTaps=taps;fieldResult=labEngine(11,0,taps);
  shellSubmit('./pairs AB BA AB BA');
  assert.equal(timingHandoff(t),'Back to Lab 12 · '+label);
  assert.ok(shellGuide(t).split('</button>')[0].includes(label));
  assert.equal(labTaps,taps)
 }
 modal.close();closeTerminal();[currentLab,currentTrial,fieldResult,labTaps]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log('Timing terminal returns point to the actual run button, exact Undo count or Compare without changing the lab.')
 }


 {
 let before=JSON.stringify(capture()),prior=[currentLab,currentTrial,fieldResult,labTaps];
 currentLab=7;
 for(let p of [0,1]){
  currentTrial=p;openTerminal(7,'lab',p);let t=activeTerm;
  shellSubmit("python3 - <<'PY'"+String.fromCharCode(10)+burstScript(p?16:32,p?8:4,labEngine(7,p,[]).model.bursts)+String.fromCharCode(10)+'PY');
  assert.ok(t.fieldPrompt.burstGoal);
  for(let j=0;j<4;j++)for(let tested of [false,true]){
   labTaps=tested?[j,4]:[j];fieldResult=labEngine(7,p,labTaps);
   let r=fieldResult,msg=labResumeLine(7,p,labTaps);
   let expected=!tested?'Run bursts':j===2?'Continue':r.actions[j===0?1:2][0];
   assert.ok(shellGuide(t).split('</button>')[0].includes('Back to Lab 08 · '+expected));
   if(!r.ok)assert.ok(msg.includes('Tap '+expected));
   if(tested&&j<2)assert.ok(msg.includes([[ 'Burst 1 brought 8 with 4 slots free','Burst 5 brought 20 with 10 slots free'],['Burst 5 brought 12 with 2 slots free','Burst 5 brought 12 with 10 slots free']][p][j]));
  }
  modal.close();closeTerminal()
 }
 ;[currentLab,currentTrial,fieldResult,labTaps]=prior;
 assert.equal(JSON.stringify(capture()),before);
 console.log('All 16 Lab 08 return states match their controls and explain the first overflow before the reader runs.')
 }


 {
 let prior=[currentLab,currentTrial,fieldResult,labTaps],saved=JSON.stringify(capture());
 currentLab=6;
 for(let p of [0,1]){
  currentTrial=p;openTerminal(6,'lab',p,[]);let t=activeTerm;
  shellSubmit(p?'./counter slots 0 0 1 1 1 sum':'./counter shared r1 r0 w1 w0');
  for(let [taps,label] of p?[[[],'CPU 0 +1'],[[0,0],'CPU 1 +1'],[[0,0,0],'Undo'],[[0,1,1,0,1],'Sum slots'],[[0,1,1,0,1,2],'Continue']]:[[[],'Read 0'],[[0],'Read 1'],[[0,2,1,3],'Undo'],[[1,0],'Write 0'],[[0,1,2],'Write 1'],[[0,1,2,3],'Continue']]){
   labTaps=taps;fieldResult=labEngine(6,p,taps);
   assert.ok(shellGuide(t).split('</button>')[0].includes('Back to Lab 07 · '+label));
   if(!fieldResult.ok)assert.ok(counterDirection(p,fieldResult.model).includes('Tap '+label))
  }
  modal.close();closeTerminal()
 }
 ;[currentLab,currentTrial,fieldResult,labTaps]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log('Counter terminal return labels match eleven shared and per-CPU lab stages, including Undo after serial execution.')
 }


 {
 let saved=JSON.stringify(capture()),prior=[currentLab,currentTrial,fieldResult,labTaps],count=0;
 for(let i of [2,3])for(let p of [0,1]){
  currentLab=i;currentTrial=p;openTerminal(i,'lab',p);let t=activeTerm;
  let code=i===2?t.prompts[0].replace('start = 4092','start = 4094').replace('[5, 8]','[5, 3]'):
   t.prompts[0].replace('[:13]','[:14]').replace('<H','!H').replace('offset = 12','offset = '+(p?16:12));
  shellSubmit(code);
  for(let n=0;n<(i===2?4:5);n++)for(let k=0;k<(i===2?4:5);k++){
   labTaps=[n];if(!labEngine(i,p,labTaps).ok)labTaps.push(k);
   for(let j=0;j<5;j++){
    fieldResult=labEngine(i,p,labTaps);
    let label=shellGuide(t).split('</button>')[0].split(' · ').at(-1);
    if(fieldResult.ok){assert.equal(label,'Continue');break}
    let index=fieldResult.actions.findIndex(a=>a[0]===label);
    assert.ok(index>=0);labTaps.push(index)
   }
   assert.ok(fieldResult.ok);count++
  }
  modal.close();closeTerminal()
 }
 ;[currentLab,currentTrial,fieldResult,labTaps]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log(count+' memory and Ethernet return sequences reach a verified read or decode via real control labels.')
 }


 {
 let saved=JSON.stringify(capture()),prior=[currentLab,currentTrial,fieldResult,labTaps];
 currentLab=0;
 for(let p of [0,1]){
  currentTrial=p;openTerminal(0,'lab',p,9000,p?5:4);let t=activeTerm,code=t.prompts[0];
  for(let [seq,next] of [[[],p?'5 bytes':'Port 9000'],[[2],p?'5 bytes':'Port 9000'],[[1],'Send'],[[1,2],'Receive'],[[1,2,0],p?'5 bytes':'Receive'],[[1,2,3],'Continue']]){
   labTaps=seq;fieldResult=labEngine(0,p,seq);
   shellSubmit(code);
   assert.ok(shellGuide(t).split('</button>')[0].includes('Back to Lab 01 · '+next));
   assert.ok($('#shellReturn').hidden)
  }
  for(let other of [code.replace(p?'HELLO':'PING','OTHER'),code.replaceAll('9000','9001'),code.replace(p?'recvfrom(5)':'recvfrom(4)','recvfrom(5, socket.MSG_PEEK)'),code.replace('s.close()','z.close()'),code.replace('t.sendto','s.sendto'),code.replace(p?'recvfrom(5)':'recvfrom(4)','recvfrom(3)'),code.replace(', 9000))'+String.fromCharCode(10)+'print',', 8000))'+String.fromCharCode(10)+'print'),'pwd']){
   shellSubmit(code);shellSubmit(other);assert.ok(!datagramReturn(t));assert.ok(!$('#shellReturn').hidden)
  }
  modal.close();closeTerminal()
 }
 ;[currentLab,currentTrial,fieldResult,labTaps]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log('Lab 01 returns after complete PING or HELLO only, preserving queued messages and excluding short, peek, wrong-port and error paths.')
 }


 {
 let css=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>')[0];
 assert.ok(css.includes('#shellReturn[hidden]{display:none!important}'));
 console.log('Terminal fallback has a hidden-state CSS rule that overrides button display styles.')
 }


 {
 let saved=JSON.stringify(capture()),prior=[currentLab,currentTrial,fieldResult];
 currentLab=1;currentTrial=0;
 openTerminal(1,'lab',0);let t=activeTerm,cmd=t.prompts[0],nl=String.fromCharCode(10);
 for(let [seq,label] of [[[],'recv(3)'],[[2],'recv(3)'],[[0],'Retry'],[[2,2],'Continue']]){
  fieldResult=labEngine(1,0,seq);
  for(let header of [cmd,cmd.slice(cmd.indexOf('python3'))]){
   shellSubmit(header);
   assert.ok(shellGuide(t).split('<details')[0].includes(label)&&$('#shellReturn').hidden);
   assert.ok(t.note.includes('optional')&&shellGuide(t).includes('Insert EOF check'));
   shellSubmit(t.streamPrompt.code);assert.ok(t.note.includes('confirmed EOF')&&streamHandoff(t).includes(label));
   shellSubmit('ss -xan');assert.ok(streamHandoff(t).includes(label))
  }
 }
 for(let wrong of [cmd.replace('KERNEL','KERNEX'),cmd.replace('recv(3)','recv(4)'),cmd.replace('recv(3)','recv(3, socket.MSG_PEEK)'),cmd.replace(nl+'PY',nl+'print(b.recv(0))'+nl+'PY')]){
  shellSubmit(wrong);assert.ok(!streamHandoff(t))
 }
 modal.close();closeTerminal();[currentLab,currentTrial,fieldResult]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log('KER and NEL finish the first stream rehearsal, with optional EOF and stage-specific return labels.')
 }


 {
 let saved=JSON.stringify(capture()),prior=[currentLab,currentTrial,fieldResult];
 currentLab=1;
 for(let p of [0,1]){
  currentTrial=p;fieldResult=labEngine(1,p,p?[1,3]:[2]);
  openTerminal(1,'lab',p);let t=activeTerm;
  shellSubmit('python3');
  for(let cmd of t.steps.slice(0,6))shellSubmit(cmd);
  let menu=shellGuide(t).split('<details');
  if(!p){
   assert.ok(menu[0].includes('recv(3) for NEL')&&menu[1].includes('Check EOF'));
   assert.ok(t.note.includes('optional'));
   shellSubmit('ss -xan');assert.ok(shellGuide(t).split('<details')[0].includes('recv(3) for NEL'))
  }else assert.ok(menu[0].includes('Check EOF')&&!menu[0].includes('Return to challenge'));
  shellSubmit('b.recv(1)');assert.ok(shellGuide(t).split('<details')[0].includes(p?'Read once more for EOF':'recv(3) for NEL'));
  if(!p){
   for(let cmd of t.steps.slice(1,4))shellSubmit(cmd);
   shellSubmit('b.recv(6)');assert.ok(shellGuide(t).split('<details')[0].includes('Fresh stream')&&shellGuide(t).includes('Check EOF'))
  }
  modal.close();closeTerminal()
 }
 ;[currentLab,currentTrial,fieldResult]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log('Guided Python keeps the extra read optional for KER + NEL and required for KE + RNEL, even after inspecting sockets.')
 }


 {
 let before=JSON.stringify(capture()),n=0;
 openTerminal(1,'lab',0);let t=activeTerm,nl=String.fromCharCode(10);
 for(let src of [t.prompts[0],t.prompts[0].slice(t.prompts[0].indexOf('python3'))]){
  for(let a of [1,2,3,4,5,6,12])for(let b of [1,2,3,6,12])for(let extra of [false,true]){
   let j=0,code=src.replaceAll('recv(3)',()=> 'recv('+[a,b][j++]+')');
   if(extra)code=code.replace(nl+'PY',nl+'print(b.recv(1))'+nl+'PY');
   shellSubmit(code);
   for(let tries=0;tries<2&&!streamHandoff(t);tries++){
    let q=t.streamPrompt,first=tries===0&&a!==3;
    assert.ok(q&&!q.matched&&q.label.includes(first?'first':'second'));
    assert.equal(q.code.slice(q.from,q.to),String(first?a:b));
    assert.ok(t.replay.reads[first?0:1].caption.includes(first?'KER':'NEL'));
    shellSubmit(q.code.slice(0,q.from)+'3'+q.code.slice(q.to))
   }
   assert.ok(streamHandoff(t));n++
  }
 }
 modal.close();closeTerminal();
 assert.equal(JSON.stringify(capture()),before);
 console.log(n+' first-challenge stream variants repair the earliest wrong split before offering an EOF check.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1])for(let j of [0,1])for(let n of [1,2,3,4,5,6,10]){
  let sizes=p?[2,4]:[3,3];if(j?n>=sizes[1]:n===sizes[0])continue;
  openTerminal(1,'lab',p);let t=activeTerm;
  shellSubmit('python3');for(let cmd of t.steps.slice(0,4+j))shellSubmit(cmd);
  let b=t.python.names.get('b');
  shellSubmit('b.recv(1, socket.MSG_PEEK)');assert.ok(!restartSplit(t));
  shellSubmit('b.recv(0)');assert.ok(!restartSplit(t));
  shellSubmit('b.recv('+n+')');assert.ok(t.note.includes('Fresh stream'));
  assert.ok(shellGuide(t).split('<details')[0].includes('Fresh stream'));
  assert.ok(shellGuide(t).includes('ss -xan'));
  shellSubmit('ss -xan');assert.ok(restartSplit(t));
  insertSplitRetry();assert.ok(!b.closed);assert.equal($('#shellBox').value,restartSplit(t));
  shellSubmit();let next=t.python.names.get('b');
  assert.ok(b.closed&&next!==b);assert.equal(next.buf,j?p?'RNEL':'NEL':'KERNEL');
  assert.equal(t.step,4+j);assert.ok(!restartSplit(t));
  for(let cmd of t.steps.slice(4+j))shellSubmit(cmd);
  assert.ok(shellGuide(t).split('<details')[0].includes('Return to challenge'));
  count++;modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),saved);
 console.log(count+' incorrect interactive splits can rebuild the stream and replay only the correct prefix without lab credit.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(1,'lab',p);let t=activeTerm;
  shellSubmit('python3');for(let c of t.steps.slice(0,6))shellSubmit(c);
  let html=readHistory(t);
  for(let chunk of p?['KE','RNEL']:['KER','NEL'])assert.ok(html.includes('<code>'+chunk+'</code>'));
  assert.ok(socketQueue(t).includes(p?'Check EOF next':'EOF optional'));
  shellSubmit('b.recv(0)');assert.ok(socketQueue(t).includes(p?'Check EOF next':'EOF optional'));
  shellSubmit('b.recv(1)');assert.ok(socketQueue(t).includes('EOF observed'));
  assert.ok(!socketQueue(t).includes('optional'));
  for(let c of t.steps.slice(1,4))shellSubmit(c);
  shellSubmit('b.recv(4)');shellSubmit('b.recv(2)');
  assert.ok(socketQueue(t).includes('Retry the split'));
  assert.ok(readHistory(t).includes('missing')&&readHistory(t).includes('<code>KERN</code>'));
  for(let c of t.steps.slice(1,6))shellSubmit(c.replace('KERNEL','SECRET'));
  assert.ok(!readHistory(t).includes('<code>')&&!readHistory(t).includes('SEC'));
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),before);
 console.log('Stream history shows only recognized exercise fragments and distinguishes retry, optional EOF, required EOF and confirmed EOF.')
 }


 {
 let saved=JSON.stringify(capture()),count=0,flat=0;
 for(let i=0;i<24;i++)for(let p of [0,1]){
  let base=rig(i,p,0,0),all=[];
  base.opts.forEach((_,a)=>base.alts.forEach((_,b)=>all.push({a,b,r:rig(i,p,a,b)})));
  for(let prev of all)for(let next of all){
   let x=prev.a!==next.a,y=prev.b!==next.b;
   let run={trials:[prev,next]},m=experimentMoment(run,1),r=next.r;
   if(x&&y){assert.ok(m.caption.includes('Both controls changed')&&!m.caption.includes('Now passing'));continue}
   if(!x&&!y){assert.ok(m.caption.includes('Same settings'));continue}
   assert.ok(m.caption.includes((x?r.two:r.one)+' = ')&&m.caption.includes(' → '));
   let changed=false;
   r.tests.forEach(([key,pass],j)=>{
    assert.equal(key,prev.r.tests[j][0]);
    if(!!pass===!!prev.r.tests[j][1])return;
    changed=true;
    assert.ok(m.caption.includes(pass?'Now passing':'Now failing')&&m.caption.includes(key))
   });
   if(changed&&JSON.stringify(r.readings)===JSON.stringify(prev.r.readings)){
    assert.ok(m.caption.includes('Readings unchanged'));flat++
   }
   assert.equal(m.caption.includes('All model checks pass'),r.ok);count++
  }
 }
 assert.ok(flat>0&&count>3000);assert.equal(JSON.stringify(capture()),saved);
 console.log(count+' single-setting comparisons explain changed checks, including '+flat+' with identical readings.')
 }


 {
 let prior=state.research,count=0;
 for(let i=0;i<24;i++){
  let winning=[0,1].map(p=>{
   let r=rig(i,p,0,0),opts=[];
   r.opts.forEach((_,a)=>r.alts.forEach((_,b)=>{if(rig(i,p,a,b).ok)opts.push([a,b])}));
   return opts
  });
  for(let v0 of winning[0])for(let v1 of winning[1]){
   state.research={[i]:{level:2,v0,v1}};let saved=JSON.stringify(capture());
   openTerminal(i,'rig',2);let t=activeTerm;shellSubmit('./experiment --saved');
   replayMoment(1);let html=$('#traceValues').innerHTML,m=experimentMoment(t.replay,1);
   let base=rig(i,0,...v0),repeat=rig(i,1,...v1);
   assert.ok(!html.includes('trialChange')&&html.split('firstReading').length===4);
   for(let j=0;j<3;j++){
    let [key,value]=base.readings[j];
    assert.equal(key,repeat.readings[j][0]);
    assert.ok(html.includes('First '+readingText(key,value)+'</small>'));
    assert.ok(m.summary.includes(key+' '+readingText(key,value)));
    assert.ok(m.summary.includes(key+' '+readingText(key,repeat.readings[j][1])));assert.equal(m.cells[j][1],readingText(key,repeat.readings[j][1]))
   }
   assert.ok(t.note.includes('inputs differ'));
   replayMoment(0);assert.ok(!$('#traceValues').innerHTML.includes('firstReading'));
   modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));count++
  }
 }
 state.research=prior;
 console.log(count+' saved replication pairs show the first value under each reading and describe both runs without implying a single cause.')
 }


 {
 let before=JSON.stringify(capture()),n=0;
 for(let part of [0,1]){
  openTerminal(22,'rig',part);let t=activeTerm,prev;
  for(let a=0;a<4;a++)for(let b=0;b<3;b++){
   let p=[1,2,4][b]/[8,16,32,64][a];
   let result=terminalRun(t,'./experiment '+a+' '+b);
   assert.ok(result.split(String.fromCharCode(10)).includes('Your p = '+p));
   let m=experimentMoment(t.replay,t.replay.count);
   assert.equal(m.cells[0][1],String(p));
   if(prev!=null)assert.equal(Number(m.cells[0][3]),p-prev);
   prev=p;n++
  }
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),before);
 console.log(n+' sign-assignment trials display exact probabilities and exact differences without three-place rounding.')
 }


 {
 let saved=JSON.stringify(capture());
 for(let size of [4,5]){
  let hit=0,ds=signSample(size,0).terms;
  for(let mask=0;mask<2**size;mask++){
   let {sum,limit,description}=signSample(size,mask),graph=signGraph(size,mask);
   assert.equal(sum,ds.reduce((a,v,i)=>a+v*(mask>>i&1?-1:1),0));
   assert.equal(graph.split('<circle ').length-2,2**size);
   assert.ok(graph.includes(description)&&!graph.includes('NaN'));
   assert.equal(signControls(size,mask).split('onclick="flipPair(').length-1,size);
   if(Math.abs(sum)===limit)hit++
  }
  assert.equal(hit/(2**size),pairP(ds));assert.equal(hit,2)
 }
 let prior=[ri,rb,rx,ry],lab=$('#signLab'),keys=Array.from({length:5},()=>({setAttribute(k,v){this[k]=v}}));
 let old=[lab.dataset,lab.querySelectorAll];lab.querySelectorAll=()=>keys;
 ri=22;rx=0;ry=0;
 for(rb of [0,1]){
  lab.dataset={mask:'0'};
  for(let i=0;i<4+rb;i++){
   flipPair(i);assert.equal(keys[i]['aria-pressed'],'true');assert.equal(keys[i].textContent,String(-1-i));
   assert.ok($('#signPicture').innerHTML.includes($('#signStatus').textContent))
  }
  assert.ok($('#signStatus').textContent.includes('matches'));
  flipPair(0);assert.equal(keys[0]['aria-pressed'],'false');
  assert.ok($('#signStatus').textContent.includes('falls below'));
  assert.equal(rx+ry,0)
 }
 ;[lab.dataset,lab.querySelectorAll]=old;[ri,rb,rx,ry]=prior;
 assert.equal(JSON.stringify(capture()),saved);
 console.log('All 48 sign flips display the true signed sum and full distribution independent of proposed answers.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  openTerminal(22,'rig',p);let t=activeTerm,size=4+p;
  assert.ok(t.shellMenu.includes('--flip'));
  for(let mask=0;mask<2**size;mask++){
   let cmd=signCommand(size,mask),ans=signSample(size,mask);
   shellSubmit(cmd);let run=t.replay;
   assert.equal(run.signMask,mask);assert.equal(run.at,run.count);
   assert.equal(run.reads.at(-1).cells[0][1],ans.sum);
   assert.ok(run.reads.at(-1).caption.includes(ans.description));
   assert.ok(!run.trials&&!t.lastTrial);replayMoment(0);
   assert.equal(run.reads[0].cells[0][1],ans.limit);count++
  }
  for(let tail of ['0','2 2','six','1.5',String(size+1)]){
   assert.ok(terminalRun(t,'./experiment --flip '+tail).includes('usage'));assert.ok(!t.replay)
  }
  shellSubmit('./experiment --flip 3 1');assert.equal(t.replay.reads[1].cells[0][1],signSample(size,4).sum);
  shellSubmit('./experiment 0 0');assert.ok(t.replay.trials);
  modal.close();closeTerminal()
 }
 for(let [i,p] of [[21,0],[22,2],[23,1]]){
  let t=labConsole(i,'rig',p);terminalRun(t,'./experiment --flip 1');assert.ok(!t.replay)
 }
 assert.equal(JSON.stringify(capture()),saved);
 console.log(count+' sign assignments replay one swap at a time in the terminal without marking trials as passed.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  openTerminal(22,'rig',p);let t=activeTerm,size=4+p;
  for(let mask=0;mask<2**size;mask++){
   let order=signSample(size,mask).terms.flatMap((v,j)=>v<0?[j+1]:[]).reverse();
   let original=['./experiment','--flip',...order].join(' ');
   for(let at=0;at<=order.length;at++){
    shellSubmit(original);replayMoment(at);
    let button=$('#shellChoices').innerHTML.split('</button>')[0];
    if(at===size){assert.ok(button.includes('Return to experiment')&&$('#shellReturn').hidden);continue}
    let cmd=button.split("'")[1],seq=cmd.split(' ').slice(2).map(Number);
    assert.equal(seq.length,at+1);assert.equal(seq.slice(0,at).join(),order.slice(0,at).join());
    if(at<size-1)assert.ok(seq[at]!==order[at]);
    assert.ok(button.includes('From step '+(at+1)));
    let start=t.replay.reads[at].cells[0][1];
    shellSubmit(cmd);assert.equal(t.replay.reads.at(-1).cells[0][1],start-2*seq[at]);
    assert.ok(!t.lastTrial&&!$('#shellChoices').innerHTML.includes('undefined'));count++
   }
  }
  modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' rewound swap commands retain the visible prefix and try another pair where possible.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  let limit=p?2:3;openTerminal(23,'rig',p);let t=activeTerm;
  assert.ok(t.shellMenu.includes('--upper'));
  for(let d of [-1,-.1,-.001,0,.001,.1,1]){
   let v=rndR(limit+d);shellSubmit('./experiment --upper '+v);
   let run=t.replay,row=run.reads[1],main=shellGuide(t).split('</button>')[0];
   assert.equal(run.at,1);assert.equal(row.cells[2][1],d===0?0:-d);
   assert.equal(row.caption.includes('Meets the strict rule'),d<0);
   assert.ok(main.includes(d<0?'Return to experiment':d===0?'0.1 ns below':'Test equality'));
   assert.ok(!row.bar.includes('NaN')&&row.bar.includes('limit '+limit));
   assert.equal(run.reads[0].cells[0][1],p?2.3:2.4);
   replayMoment(0);assert.ok(shellGuide(t).split('</button>')[0].includes(p?'Test equality':'Return to experiment'));
   assert.ok(!t.lastTrial&&!run.trials);count++
  }
  for(let invalid of ['NaN','-5','10.1','0.00001','2 ns','']){
   assert.ok(terminalRun(t,'./experiment --upper '+invalid).includes('usage'));assert.ok(!t.replay)
  }
  shellSubmit('./experiment 0 0');assert.ok(t.replay.trials);
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),saved);
 console.log(count+' upper-bound comparisons preserve observed data and treat exact equality as inconclusive.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  let period=p?6:4;openTerminal(15,'rig',p,1,1);let t=activeTerm;
  assert.ok(t.shellMenu.includes('./experiment --sample 3 1 '+period));
  for(let step=1;step<=16;step++)for(let start=0;start<period;start++){
   shellSubmit(sampleCommand(step,start,period));let run=t.replay;
   let seen=new Set(),phase=start;
   for(let j=0;j<period;j++){
    seen.add(phase);let row=run.reads[j];
    assert.equal(row.cells[0][1],phase);assert.equal(row.cells[1][1],seen.size);
    assert.equal(row.cells[2][1],period-seen.size);assert.ok(!row.bar.includes('NaN'));
    phase=(phase+step)%period
   }
   assert.ok(shellGuide(t).includes(seen.size===period?'Return to experiment':'Double the samples'));
   replayMoment(0);assert.ok(shellGuide(t).includes('Next sample'));
   shellSubmit(sampleCommand(step,start,period*2));assert.equal(t.replay.reads.at(-1).cells[1][1],seen.size);
   if(seen.size<period)assert.ok(shellGuide(t).includes('Change only spacing'));
   assert.ok(!t.lastTrial);count++
  }
  for(let args of ['1','2 0 0','1 -1 4','17 0 4','0 0 4','2 0 25','3 '+period+' 6','1 0 2.5']){
   assert.ok(terminalRun(t,'./experiment --sample '+args).includes('usage'));assert.ok(!t.replay)
  }
  modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' periodic sampling patterns show phase visits, repeated coverage and the effect of doubling the sample count.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  let period=p?6:4;openTerminal(15,'rig',p);let t=activeTerm;
  for(let step of [1,2,3,4,5,16]){
   shellSubmit(sampleCommand(step,period-1,period));let run=t.replay;
   assert.ok(shellGuide(t).includes('Rewind'));
   for(let at=0;at<period-1;at++){
    for(let value=0;value<period;value++){
     replayMoment(at);assert.ok(samplePrediction(run).includes('guessPhase('+at+','+value+')'));
     let next=(period-1+(at+1)*step)%period;
     guessPhase(at,value);assert.equal(run.at,at+1);
     let html=$('#traceValues').innerHTML;
     assert.ok(html.includes('remainder is '+next+'.'));assert.equal(html.includes('Correct.'),next===value);
     guessPhase(at,0);assert.equal(run.at,at+1);
     replayMoment(at);assert.ok(!$('#traceValues').innerHTML.includes('remainder is'));count++
    }
   }
  }
  shellSubmit('./experiment --sample 2 1 1');assert.equal(samplePrediction(t.replay),'');
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),saved);
 console.log(count+' sampling predictions provide immediate remainder feedback and reject stale taps without saving guesses.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let part of [0,1])for(let a of [0,1])for(let b of [0,1])for(let x of [0,1])for(let y of [0,1]){
  let before=rig(5,part,a,b),after=rig(5,part,x,y);
  let run={trials:[{r:before,a,b},{r:after,a:x,b:y}]};
  let first=experimentMoment(run,0),second=experimentMoment(run,1);
  assert.ok(first.caption.includes('Each letter')&&!first.bar.includes(goldFX));
  assert.equal(second.bar.split('</text>').length-1,18);
  assert.ok(!second.bar.includes('NaN'));
  let diff=Number(a!==x)+Number(b!==y);
  assert.equal(second.bar.includes(goldFX),diff>0);
  if(diff===1){
   let moved=Math.abs(after.readings[0][1]-before.readings[0][1]);
   assert.ok(second.caption.includes(moved+' packet')&&second.caption.includes('with '+(a!==x?'B':'C')+'.'))
  }
  for(let q of [0,1]){
   let sum=after.routing.loads.reduce((acc,n,j)=>acc+(after.routing.route[j]===q?n:0),0);
   assert.equal(sum,after.readings[q][1])
  }
  count++
 }
 assert.equal(JSON.stringify(capture()),saved);
 console.log(count+' RSS comparisons render all 16 packets and mark only buckets that move across queues.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let part of [0,1]){
  openTerminal(10,'rig',part);let t=activeTerm;shellSubmit('./experiment --ring');
  let run=t.replay;
  assert.equal(run.at,part?6:3);assert.ok(run.reads[run.at].bar.includes('blocked'));
  for(let i=0;i<4;i++){
   let r=rig(10,part,i,1),tick=r.readings[2][1];
   let frame=run.reads[Math.min(tick,run.count)];
   assert.equal(frame.cells[1][1],r.readings[0][1]);assert.equal(frame.cells[2][1],r.readings[1][1])
  }
  for(let a=1;a<=9;a++)for(let b=1;b<=9;b++){
   shellSubmit('./experiment --ring '+a+' '+b);run=t.replay;
   assert.equal(run.at,Math.min(a,b));assert.equal(run.count,Math.max(a,b));
   for(let j=0;j<=run.count;j++){
    let row=run.reads[j];assert.equal(row.cells[2][1],j<a?0:j<b?1:2);
    assert.equal(row.bar.includes('blocked'),j>=b&&j<a);
    assert.equal(row.cells[1][1],Number(j>=b)+Number(j>=a));count++
   }
   replayMoment(0);assert.ok(shellGuide(t).includes('first commit'));
   replayMoment(run.count);assert.ok(shellGuide(t).includes('Return to experiment'));
   assert.equal(shellGuide(t).includes('Swap commit times'),a!==b)
  }
  for(let arg of ['1','0 4','3 10','4 5 6','1.1 2']){
   assert.ok(terminalRun(t,'./experiment --ring '+arg).includes('usage'));assert.ok(!t.replay)
  }
  assert.ok(!t.lastTrial);modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' shared-ring ticks distinguish committed records from the readable prefix, including simultaneous commits.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  openTerminal(4,'rig',p,0,0);let t=activeTerm;
  for(let budget of [1,8,16,24,p?32:19])for(let packets of [0,1,budget-1,budget,budget+1,2*budget,p?77:46,96])for(let mode of ['repoll','complete']){
   shellSubmit('./experiment --poll '+packets+' '+budget+' '+mode);let run=t.replay;
   let total=0,exact=packets>0&&packets%budget===0;
   for(let [j,row] of run.reads.entries()){
    let [work,reported,left]=row.cells.map(c=>c[1]);total+=work;
    assert.equal(total+left,packets);assert.ok(work<=budget);
    assert.equal(reported<budget,j===run.count);
    assert.equal(reported,work-Number(!left&&work===budget&&mode==='complete'))
   }
   assert.equal(total,packets);assert.equal(run.count+1,Math.max(1,Math.ceil(packets/budget))+Number(exact&&mode==='repoll'));
   if(exact&&mode==='repoll'){
    assert.ok(shellGuide(t).includes('Inspect the empty poll'));replayMoment(run.count);
    assert.ok(shellGuide(t).includes('Compare · complete now'))
   }
   assert.ok(!t.lastTrial);count++
  }
  for(let invalid of ['','1 0','10 33','-1 1','97 1','4 2 bad','4 1.5','4 2 repoll 1']){
   assert.ok(terminalRun(t,'./experiment --poll '+invalid).includes('usage'));assert.ok(!t.replay)
  }
  modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' NAPI simulations conserve packets and distinguish a reported count from actual work on exact budget use.')
 }


 {
 let before=JSON.stringify(capture()),seen=0;
 openTerminal(4,'rig',1);let t=activeTerm;
 for(let n of [1,2,8,16,24,32])for(let mode of ['repoll','complete'])for(let initial of [0,n-1,n,n+1]){
  shellSubmit('./experiment --poll '+initial+' '+n+' '+mode);
  let run=t.replay;
  for(let at=0;at<=run.count;at++){
   replayMoment(at);
   let graph=pollPicture(run,at),[work,returned]=run.reads[at].cells.map(cell=>cell[1]);
   assert.ok($('#traceValues').innerHTML.includes(graph));
   assert.equal(graph.split('fill="'+mintFX+'" stroke=').length-1,work);
   assert.equal(graph.split('fill="'+goldFX+'" stroke=').length-1,returned);
   assert.equal(graph.includes('One fewer'),returned<work);
   assert.ok(!graph.includes('NaN')&&!run.reads[at].bar);seen++
  }
 }
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(seen+' poll diagrams count work and reported slots independently and render only the selected tick.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  openTerminal(13,'rig',p);let t=activeTerm;
  for(let x=0;x<4;x++)for(let y=0;y<4;y++){
   let r=rig(13,p,x,y),cap=r.opts[x],rate=r.alts[y],arrival=p?16:12,burst=p?31:20;
   shellSubmit('./experiment --backlog '+cap+' '+rate+' 24');let run=t.replay;
   assert.equal(run.reads[0].cells[0][1],r.readings[0][1]);
   assert.equal(run.reads[0].lost,r.readings[1][1]);
   let prior=0,removed=0,lost=0,slots=Math.floor(cap/(p?3:2));
   for(let j=0;j<=24;j++){
    let row=run.reads[j];removed+=Math.min(prior,rate);lost+=row.lost;
    let held=row.cells[0][1];assert.equal(held+lost+removed,burst+j*arrival);
    assert.equal(row.cells[1][1],slots-held);assert.equal(row.cells[2][1],lost);
    assert.ok(backlogPicture(run,j).includes('free slots')&&!row.bar);prior=held;count++
   }
   let expected=slots<burst?0:rate>=arrival?-1:Math.floor((slots-burst)/(arrival-rate))+1;
   assert.equal(run.backlog.first,expected);
   assert.equal(run.at,expected<0?24:expected);
   assert.ok(!t.lastTrial);
   if(expected>0){replayMoment(expected-1);assert.ok(shellGuide(t).includes('Inspect first loss'))}
  }
  for(let arg of ['1 1','16 0','16 4 25','16 4 0','64 4 extra']){
   assert.ok(terminalRun(t,'./experiment --backlog '+arg).includes('usage'));assert.ok(!t.replay)
  }
  modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' backlog turns conserve every record and match the analytical first-loss time for both workloads.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  openTerminal(13,'rig',p);let t=activeTerm;
  for(let space of [16,32,64,128])for(let rate of [4,8,12,16])for(let turns of [1,2,4,8,12,24]){
   let out=terminalRun(t,'./experiment --backlog '+space+' '+rate+' '+turns);
   let r=t.replay.backlog;
   assert.equal(out.includes('still exceeds'),r.first<0&&rate<r.need);
   if(r.first<0&&rate<r.need){
    let longer=terminalRun(t,'./experiment --backlog '+space+' '+rate+' 24');
    assert.ok(longer.includes('Only the longer run reveals loss at turn '+t.replay.backlog.first));
    assert.ok(t.replay.backlog.first>turns)
   }
   count++
  }
  terminalRun(t,'reset');assert.ok(!t.backlogPrior);modal.close();closeTerminal()
 }
 openTerminal(13,'rig',0);let t=activeTerm;
 terminalRun(t,'./experiment --backlog 64 8');
 let wide=terminalRun(t,'./experiment --backlog 128 8');
 assert.ok(wide.includes('turn 4 → turn 12')&&wide.includes('36 → 4'));
 assert.ok(terminalRun(t,'./experiment --backlog 128 12').includes('turn 12 → none observed'));
 assert.ok(terminalRun(t,'./experiment --backlog 64 8').includes('Several inputs changed'));
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' observation windows distinguish hidden backlog growth from steady service and compare only like-for-like loss totals.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 for(let p of [0,1])for(let x=0;x<4;x++)for(let y=0;y<4;y++){
  let r=rig(6,p,x,y),pic=plotRig(6,r,x,y,!!p),size=p?48:32;
  let free=size-2*r.opts[x]-r.alts[y];
  assert.equal(pic,poolPicture(r));assert.ok(!pic.includes('NaN'));
  let tiles=s=>(pic.split('>'+s+'</text>').length-1)*4;
  assert.equal(tiles('F'),r.opts[x]);assert.equal(tiles('T'),r.opts[x]);
  assert.equal(tiles('A'),Math.min(r.alts[y],size-2*r.opts[x]));
  assert.equal(tiles('×'),Math.max(0,-free));assert.equal(tiles('·'),Math.max(0,free));
  assert.equal(tiles('F')+tiles('T')+tiles('A')+tiles('·'),size);
  assert.equal(pic.includes('reserve met'),free>=4);
  assert.equal(pic.includes('cannot allocate'),free<0);
  let m=experimentMoment({trials:[{r,a:x,b:y}]},0);
  assert.equal(m.bar,pic);assert.equal(m.cells[2][2],free<4);count++
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log(count+' frame-pool diagrams separate FILL, TX, application, spare and impossible requests without inventing frames.')
 }


 {
 let saved=JSON.stringify(capture()),count=0,blocked=0;
 for(let p of [0,1]){
  openTerminal(6,'rig',p);let t=activeTerm;
  for(let batch of [4,8,12,16])for(let held of [0,4,8,12])for(let n=0;n<=batch;n++){
   let size=p?48:32; shellSubmit('./experiment --reclaim '+batch+' '+held+' '+n);
   if(batch*2+held>size){assert.ok(!t.replay&&t.note.includes('exceeds'));blocked++;continue}
   for(let j=0;j<=2;j++){
    replayMoment(j);
    let row=t.replay.reads[j],vals=row.cells.map(c=>c[1]);
    assert.equal(vals.reduce((sum,v)=>sum+v,0)+batch+held,size);
    assert.equal(vals[0],batch-(j?n:0));assert.equal(vals[1],j===1?n:0);
    assert.equal(vals[2],size-2*batch-held+(j===2?n:0));
    assert.ok(shellGuide(t).includes(j===0?'Inspect the completion ring':j===1?'Collect addresses':n<batch?'Compare · return all':'Return to experiment'));
    assert.ok(!row.bar.includes('NaN'));count++
   }
  }
  for(let args of ['4 0 5','8 4 -1','12 3 0','4 4 1.2','4 4','0 0 0']){
   assert.ok(terminalRun(t,'./experiment --reclaim '+args).includes('usage'));assert.ok(!t.replay)
  }
  assert.ok(!t.lastTrial);modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' TX ownership stages conserve the pool and '+blocked+' impossible allocations are rejected before any return.')
 }


 {
 let before=JSON.stringify(capture()),same=0;
 for(let p of [0,1])for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  let r=rig(9,p,a,b),m=experimentMoment({trials:[{a,b,r}]},0);
  let n=p?10:6,value=p?17:9,step=p?24:16;
  assert.equal(m.bar,plotRig(9,r,a,b,!!p));
  assert.ok(m.bar.includes(value+' data + 7 padding')&&m.bar.includes('required '+step+' B'));
  assert.equal(m.bar.includes('All CPU slots present'),r.alts[b]===n);
  assert.equal(r.ok,r.alts[b]===n&&r.opts[a]===step);
  if(!r.ok&&r.readings[2][1]===0){assert.ok(r.trace.includes('CPU 1')&&r.trace.includes('byte 16'));same++}
 }
 assert.equal(same,1);
 assert.equal(before,JSON.stringify(capture()));
 console.log('32 per-CPU layouts show byte padding and slot count separately, including the equal-total wrong-stride case.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 openTerminal(9,'rig',0);let t=activeTerm;
 for(let bytes=1;bytes<=32;bytes++)for(let n=4;n<=12;n++){
  let out=terminalRun(t,'./experiment --layout '+bytes+' '+n),run=t.replay;
  let stride=(bytes+7)&~7;
  assert.ok(out.includes('Total '+n*stride+' B'));
  for(let i=0;i<n;i++){
   let row=run.reads[i],base=i*stride;
   assert.equal(row.cells[1][1],base);assert.equal(row.cells[2][1],(stride-bytes)+' B');
   assert.ok(row.caption.includes('Data '+base+'..'+(base+bytes-1)+'.'));
   assert.equal(row.sourceCall.includes('offline'),i>=4);count++
  }
 }
 for(let args of ['0 6','1 3','9 13','33 6','9','9 6 1','-1 6']){
  assert.ok(terminalRun(t,'./experiment --layout '+args).includes('usage'));assert.ok(!t.replay)
 }
 shellSubmit('./experiment --layout 9 6');assert.ok(shellGuide(t).includes('Inspect CPU 1'));
 replayMoment(1);assert.ok(shellGuide(t).includes('Inspect CPU 4'));
 replayMoment(4);assert.ok(shellGuide(t).includes('Return to experiment')&&shellGuide(t).includes('--layout 8 6'));
 assert.ok(!t.lastTrial);modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(count+' per-CPU terminal rows verify inclusive data ranges, stride, padding and offline slots.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  openTerminal(11,'rig',p);let term=activeTerm;
  for(let a=1;a<=8;a++)for(let b=1;b<=8;b++){
   shellSubmit('./experiment --snapshot '+a+' '+b);
   let run=term.replay,n=p?60:40,t=p?5:3;
   assert.equal(run.at,Math.min(a,b));assert.equal(run.count,Math.max(a,b,t));
   for(let k=0;k<=run.count;k++){
    let row=run.reads[k],values=row.cells.map(c=>c[1]);
    assert.ok(row.sourceCall.endsWith('= '+n));
    assert.equal(values[0],k<a?'—':a<t?n:0);
    assert.equal(values[1],k<b?'—':b<t?0:n);
    assert.equal(values[2],k<Math.max(a,b)?'—':n*(1+Number(b>=t)-Number(a>=t)));
    assert.equal(row.cells[2][2],values[2]!=='—'&&values[2]!==n)
   }
   if(a%2===1&&b%2===0){
    let real=rig(11,p,(a-1)/2,b/2-1);
    assert.equal(run.reads.at(-1).cells[2][1],real.readings[2][1])
   }
   replayMoment(run.count);
   assert.equal(shellGuide(term).includes('Return to experiment'),a<t&&b>=t);
   assert.ok(!term.lastTrial);count++
  }
  for(let arg of ['0 1','1 9','1','a b','1 2 3']){
   assert.ok(terminalRun(term,'./experiment --snapshot '+arg).includes('usage'));assert.ok(!term.replay)
  }
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),before);
 console.log(count+' counter-read schedules preserve the live total and expose double counts, missed units and transfer-tick ordering.')
 }


 {
 let saved=JSON.stringify(capture()),count=0,retries=0;
 for(let p of [0,1]){
  openTerminal(11,'rig',p);let term=activeTerm;
  for(let a=1;a<=8;a++)for(let b=1;b<=8;b++){
   let cmd='./experiment --snapshot '+a+' '+b,t=p?5:3,n=p?60:40;
   shellSubmit(cmd);let raw=term.replay.reads.at(-1).cells[2][1];
   assert.ok(shellGuide(term).includes(cmd+' retry'));
   shellSubmit(cmd+' retry');let run=term.replay;
   assert.equal(run.at,0);assert.equal(run.count,Number((a<t)!==(b<t)));
   assert.equal(run.reads[0].cells[2][1],raw);
   if(run.count){
    assert.ok(run.reads[0].caption.includes('Discard')&&shellGuide(term).includes('Retry both'));
    replayMoment(1);retries++
   }
   assert.equal(run.reads.at(-1).cells[2][1],n);
   assert.ok(run.reads.at(-1).caption.includes('Accept')&&shellGuide(term).includes('Return to experiment'));
   assert.ok(!term.lastTrial);count++
  }
  modal.close();closeTerminal()
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' sequence checks reject '+retries+' mixed snapshots and preserve every stable total without scoring a retry.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1])for(let x=0;x<4;x++)for(let y=0;y<4;y++){
  let r=rig(7,p,x,y),frame=p?128:64,extra=[0,8,12,20][x],time=8*(frame+extra)/(p?25:10);
  let pic=plotRig(7,r,x,y,!!p);
  assert.equal(pic,experimentMoment({trials:[{a:x,b:y,r}]},0).bar);
  assert.ok(pic.includes((frame+extra)+' byte-times')&&!pic.includes('NaN'));
  assert.equal(pic.includes('Missing preamble'),x===0||x===2);
  assert.equal(pic.includes('Missing interframe gap'),x<2);
  assert.ok(Math.abs(r.readings[2][1]-time)<.000001);
  assert.equal(r.ok,extra===20&&y+1===Math.ceil(1000/time/8));count++
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' wire budgets label omitted intervals, count FCS once and compare packet rate with worker capacity.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 for(let p of [0,1]){
  openTerminal(7,'rig',p);let t=activeTerm;
  for(let rate of [1,10,25,40,100])for(let size of [64,65,128,256,512,1024,1518]){
   shellSubmit('./experiment --wire '+rate+' '+size);let run=t.replay;
   for(let j=0;j<3;j++){
    replayMoment(j);let span=size+[0,8,20][j],row=run.reads[j];
    assert.equal(row.cells[0][1],span);assert.equal(row.cells[2][1],fmtR(rate*125/span));
    assert.equal(row.cells[1][1],fmtR(span*8/rate));
    assert.ok(shellGuide(t).includes(['Add preamble','Add the idle gap','Return to experiment'][j]));count++
   }
   assert.ok(!t.lastTrial);assert.ok(run.reads[2].caption.includes(String(Math.ceil(rate*125/(size+20)/8))+' worker'))
  }
  for(let arg of ['10 63','10 1519','10 65.5','0 64','10','10 64 10']){
   assert.ok(terminalRun(t,'./experiment --wire '+arg).includes('usage'));assert.ok(!t.replay)
  }
  modal.close();closeTerminal()
 }
 assert.equal(JSON.stringify(capture()),before);
 console.log(count+' line-rate estimates account for frame bits, preamble and idle gap without treating rounded rates as worker counts.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 for(let p of [0,1])for(let a=0;a<3;a++)for(let b=0;b<4;b++){
  let r=rig(8,p,a,b),g=r.grace,chart=plotRig(8,r,a,b,!!p);
  assert.equal(g.allowed,g.publish>=2&&g.free>g.publish&&g.free>g.end);
  assert.equal(chart.includes('Reclaim allowed'),g.allowed);
  assert.equal(r.ok,g.publish===2&&g.free===g.end+1);
  assert.ok(chart.includes(g.verdict)&&r.trace.includes(g.verdict));
  if(g.publish===1)assert.ok(r.trace.includes('Publish blocked')&&!r.trace.includes('safe release'));
  if(g.publish===4&&g.free===3)assert.ok(r.trace.includes('still published'));
  assert.equal(experimentMoment({trials:[{r,a,b}]},0).bar,chart);count++
 }
 assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' grace period diagrams separate unready publication, lingering readers and valid but late reclamation.')
 }


 {
 let before=JSON.stringify(capture()),ticks=0;
 for(let p of [0,1]){
  openTerminal(8,'rig',p);let t=activeTerm;
  for(let publish=1;publish<=4;publish++)for(let free=1;free<=10;free++){
   shellSubmit('./experiment --rcu '+publish+' '+free);let run=t.replay;
   for(let j=0;j<=10;j++){
    let row=run.reads[j],end=p?7:5;
    assert.equal(row.cells[0][1],publish>=2&&j>=publish?'B':'A');
    assert.equal(row.cells[1][1],j<=end?'A':'done');
    assert.equal(row.cells[2][1],publish>=2&&j>publish?'B':'—');
    assert.equal(row.sourceCall.includes('freed'),publish>=2&&j>=free&&free>end);ticks++
   }
   replayMoment(free);assert.ok(shellGuide(t).includes('Return to experiment')===(publish===2&&free===(p?8:6)));
   assert.ok(!t.lastTrial)
  }
  for(let arg of ['0 1','2 11','2','1 2 3','5 6']){
   assert.ok(terminalRun(t,'./experiment --rcu '+arg).includes('usage'));assert.ok(!t.replay)
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log(ticks+' RCU replay ticks distinguish the original reader from a later reader and never free a referenced object.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(14,'rig',p);let t=activeTerm;
  for(let n=1;n<=64;n++){
   shellSubmit('./experiment --hist '+n);
   let run=t.replay,h=run.hist;
   assert.equal(h.u,p?23:9);
   assert.equal(h.v,Math.max(p?16:8,Math.min(n,p?49:14)));
   assert.equal(h.changed,n<=(p?16:8)||n>(p?32:16));
   assert.equal(run.reads.length,5);
   assert.equal(run.reads[4].cells[2][1],10);
   assert.ok(shellGuide(t).includes(h.changed||h.u===h.v?'inclusive edge':'Cross the edge'));
   assert.ok(!t.lastTrial)
  }
  for(let n of ['0','65','3.5','2 4'])assert.ok(terminalRun(t,'./experiment --hist '+n).includes('usage'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('128 delay replacements preserve rank order and distinguish raw milliseconds from cumulative counts.')
 }


 {
 let before=JSON.stringify(capture()),seen=0;
 for(let i=0;i<24;i++)for(let part of [0,1]){
  openTerminal(i,'rig',part);let t=activeTerm,tip=experimentTip(t);
  let out=terminalRun(t,'./experiment --help');
  assert.ok(out.includes('usage: ./experiment X Y'));
  if(tip){
   assert.ok(out.includes(tip.help));
   let sample=tip.help.split(String.fromCharCode(10)).pop();
   assert.ok(t.prompts.includes(sample));
   assert.ok(visibleCommands(t).includes(tip.title));
   shellSubmit(t.prompts[0]);assert.ok(visibleCommands(t).includes(tip.title));
   shellSubmit(sample);assert.ok(t.replay&&!t.replay.trials);seen++
  }
  modal.close();closeTerminal()
 }
 assert.ok(seen>=24);assert.equal(before,JSON.stringify(capture()));
 console.log(seen+' advanced terminal previews point to executable practice commands without changing saves.')
 }


 {
 let before=JSON.stringify(capture()),checked=0;
 for(let p of [0,1]){
  openTerminal(0,'rig',p);
  for(let x=0;x<4;x++)for(let y=0;y<3;y++){
   let t=activeTerm;
   shellSubmit('./experiment '+x+' '+y);
   let model=t.lastTrial.r,m=model.byteMap;
   assert.equal(m.visits.reduce((a,b)=>a+b,0)+m.outside,m.w*(m.last+1));
   assert.equal(model.ok,!m.outside&&!m.missed&&!m.repeated);
   assert.equal(m.outside===0,model.tests[2][1]);
   assert.ok(experimentMoment(t.replay,t.replay.count).bar.includes('Reads per byte'));checked++
  }
  modal.close();closeTerminal()
 }
 let half=rig(0,0,2,0).byteMap;
 assert.equal(half.repeated,14);assert.equal(half.missed,14);assert.equal(half.outside,0);
 assert.equal(before,JSON.stringify(capture()));
 console.log(checked+' buffer diagrams distinguish skipped and overlapping bytes from proposed out-of-range reads.')
 }


 {
 let before=JSON.stringify(capture()),n=0;
 for(let part of [0,1]){
  openTerminal(0,'lab',part);
  let t=activeTerm;
  for(let cmd of ['ip -br addr','ip -brief address show lo','ip -4 a ls dev lo','ip -6 addr','ip -br -6 addr show dev lo','ip addr show dev eth0','ip -6 addr show dev eth0']){
   shellSubmit(cmd);
   if(cmd==='ip -6 addr show dev eth0'){
    assert.ok(t.note.includes('IPv4 only'));assert.ok(routeButton(t).includes('Remove filters'));assert.ok(!t.nextRoute)
   }else{
    let addr=cmd.includes('eth0')?'192.0.2.10':cmd.includes('-6')?'::1':'127.0.0.1';
    assert.equal(t.nextRoute,addr);assert.ok(t.note.includes(addr));
    if(!cmd.includes('eth0'))assert.ok(t.note.includes('UNKNOWN'));
    shellSubmit('ip route get '+addr);assert.equal(t.routeView.dev,'lo')
   }
   n++
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log(n+' Lab 01 address forms explain loopback state and lead to the matching route or filter reset.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(0);let t=activeTerm;
 for(let [dst,via,label] of [['::1','::1','Same host'],['127.0.0.1','127.0.0.1','Same host'],['192.0.2.10','192.0.2.10','Same host'],['192.0.2.20','192.0.2.20','Neighbor'],['198.51.100.7','192.0.2.1','Gateway'],['203.0.113.7','192.0.2.1','Gateway']]){
  shellSubmit('ip route get '+dst);let map=routeTiles(t);
  assert.ok(map.includes('destination '+dst));assert.ok(map.includes('>'+via+'<'));assert.ok(map.includes('>'+label+'<'));
  assert.ok(map.includes('No packet sent'));assert.equal(t.packets,0)
 }
 shellSubmit('ip -br addr');assert.equal(routeTiles(t),'');
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Six route maps distinguish local delivery, direct neighbors and gateways without generating traffic.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(0);
 shellSubmit('ip route get 192.0.2.254');
 let svg=routeTiles(activeTerm);
 assert.ok(svg.includes('>192.0.2.254<'));
 assert.equal(svg.split('font-size="16"').length,7);
 assert.ok(svg.includes('M215 68L232 68'));
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Route map uses large labels for a three-digit neighbor and leaves room for the hop arrow.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(0);let t=activeTerm,n=0;
 for(let i=1;i<255;i++){
  for(let ip of ['127.0.0.'+i,'127.32.4.'+i,'192.0.2.'+i,'198.51.100.'+i,'203.0.113.'+i]){
   let local=ip.startsWith('127.')||ip==='192.0.2.10',remote=ip.startsWith('198.')||ip.startsWith('203.');
   let out=terminalRun(t,'ip route get '+ip);
   assert.equal(t.routeView.dest,ip);assert.equal(t.routeView.hop,local?'Local':remote?'Gateway':'Direct');
   assert.equal(t.routeView.src,ip.startsWith('127.')?'127.0.0.1':'192.0.2.10');
   assert.equal(out.includes('via 192.0.2.1'),remote);n++
  }
 }
 for(let bad of ['127.0.0.256','127.255.255.255','127.1.2.-1','127.0.0.001','203.0.113.300','127.2.3','127.2.3.4x']){
  assert.ok(terminalRun(t,'ip route get '+bad).includes('Practice routes'));assert.ok(!t.routeView)
 }
 assert.equal(t.packets,0);modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(n+' simulated route destinations distinguish loopback aliases, the host, direct neighbors and remote networks.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(0);let t=activeTerm;
 for(let [ip,prefix,entry,dev] of [['127.0.0.1','127.0.0.1','lo','lo'],['127.0.0.2','127.0.0.0/8','lo','lo'],['192.0.2.10','192.0.2.10','eth0','lo'],['192.0.2.11','192.0.2.0/24','eth0','eth0'],['198.51.100.7','default','eth0','eth0']]){
  shellSubmit('ip route get '+ip);assert.ok(shellGuide(t).includes('fibmatch '+ip));
  let out=terminalRun(t,'ip route get fibmatch '+ip);
  assert.ok(out.includes(prefix));assert.ok(out.includes('dev '+entry));assert.equal(t.fib.prefix,prefix);assert.equal(t.nextRoute,ip);
  assert.ok(routeTiles(t).includes(prefix));assert.ok(!t.routeView);
  if(prefix==='default')assert.ok(shellGuide(t).split('<details')[0].includes('Trace this challenge'));
  shellSubmit('ip route get '+ip);assert.equal(t.routeView.dev,dev);assert.ok(!t.fib);
 }
 shellSubmit('ip route get fibmatch 192.0.2.10');shellSubmit('clear');assert.ok(!routeTiles(t));
 assert.ok(terminalRun(t,'ip route get fibmatch 192.0.2.999').includes('Practice routes'));assert.ok(!t.fib);
 assert.equal(t.packets,0);modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Five FIB matches resolve to the correct delivery device and clear cleanly without generating traffic.')
 }


 {
 let before=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(0,'lab',part);let t=activeTerm;
  for(let alias of ['127.0.0.2','127.32.4.7','127.255.255.254']){
   let line=t.steps[5].replace('127.0.0.1',alias),script=t.prompts[0].replace(t.steps[5],line);
   shellSubmit(script);
   let a=t.udpPrompt;assert.ok(a);assert.equal(a.code.slice(a.from,a.to),alias);
   assert.ok(t.note.includes('port matches'));assert.ok(udpSendTiles(t).includes(alias));assert.ok(shellGuide(t).includes('Edit destination IP'));
   let received=t.udpStats.UdpInDatagrams;shellSubmit(a.code.slice(0,a.from)+'127.0.0.1'+a.code.slice(a.to));assert.equal(t.udpStats.UdpInDatagrams,received+1);assert.ok(!t.missedAddress)
  }
  shellSubmit('reset');shellSubmit('python3');for(let line of t.steps.slice(0,5))shellSubmit(line);
  let s=t.python.names.get('s');
  shellSubmit('t.sendto(b"BAD", ("127.0.0.2", 9000))');assert.equal(s.queue.length,0);assert.equal(t.udpStats.UdpNoPorts,1);
  shellSubmit('s.recvfrom(4)');let fix=retryDestination(t);assert.ok(fix.ip);assert.equal(fix.code.slice(fix.from,fix.to),'127.0.0.2');assert.ok(shellGuide(t).includes('Edit IP'));
  shellSubmit('t.sendto(b"GOOD", ("127.0.0.1", 9000))');assert.equal(s.queue.length,1);assert.equal(s.queue[0][0],'GOOD');
  shellSubmit('s.recvfrom(4)');assert.equal(s.queue.length,0);assert.equal(t.udpStats.UdpInDatagrams,1);assert.equal(t.udpStats.UdpOutDatagrams,2);
  for(let bad of ['127.0.0.300','127.255.255.255','127.0.0.02','192.0.2.10'])shellSubmit('t.sendto(b"BAD", ("'+bad+'", 9000))');
  assert.equal(t.udpStats.UdpOutDatagrams,2);modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log('Lab 01 detects address mismatches on matching ports, selects the IP for repair and queues only a fresh resend.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 for(let part of [0,1])for(let port of [8000,9000])for(let ip of ['127.0.0.1','127.0.0.2','127.6.7.8']){
  openTerminal(0,'lab',part,port);let t=activeTerm;
  shellSubmit('ip route get '+ip);let menu=shellGuide(t);
  assert.ok(menu.includes('Test UDP'));assert.equal(menu.split('<details')[0].split('<button').length,2);
  assert.equal(menu.split('<details')[0].includes('Test UDP'),ip!=='127.0.0.1');
  shellWrite(aliasExample(t),true);let script=$('#shellBox').value;
  assert.ok(script.includes(t.steps[2]));assert.ok(!script.includes('8000'));shellSubmit();
  let a=t.udpPrompt;assert.ok(a);assert.equal(a.code.slice(a.from,a.to),ip==='127.0.0.1'?'127.0.0.2':ip);
  assert.equal(t.udpStats.UdpNoPorts,1);
  shellSubmit('ip route get 192.0.2.11');assert.equal(aliasExample(t),'');
  modal.close();closeTerminal();count++
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log(count+' route-to-UDP rehearsals hold the destination port fixed and leave the original challenge untouched.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(1,'lab',1);let t=activeTerm;
 for(let l of ['python3','import socket','a,b=socket.socketpair()','a.sendall(b"KERNEL")','a.shutdown(socket.SHUT_WR)','b.recv(2)','ss -xan'])shellSubmit(l);
 assert.ok(t.note.includes('a (10003) empty'));assert.ok(t.note.includes('b (10004) 4 B unread'));
 shellSubmit('b.recv(6)');shellSubmit('ss -xan');assert.ok(t.note.includes('b (10004) drained'));assert.ok(t.note.includes('a blocking read would wait'));
 shellSubmit('b.recv(1)');shellSubmit('b.sendall(b"ACK")');shellSubmit('ss -xan');
 assert.ok(t.note.includes('b (10004) a read confirmed EOF'));assert.ok(t.note.includes('a (10003) 3 B unread'));
 shellSubmit('c,d=socket.socketpair()');shellSubmit('c.setblocking(False)');shellSubmit('d.settimeout(1)');shellSubmit('ss -Hxan');
 assert.ok(t.note.includes('EAGAIN'));assert.ok(t.note.includes('time out'));assert.equal(t.python.names.get('a').buf,'ACK');
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Lab 02 matches ss IDs to each socket and distinguishes return traffic, EOF, timeout and nonblocking reads.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;
 openTerminal(1,'lab',1);let t=activeTerm;
 let calls=['socketpair','sendto','close','shutdown','recvfrom'];
 for(let mask=1;mask<32;mask++)for(let half of [false,true]){
  let filter=calls.filter((v,j)=>mask&(1<<j)),sample=t.prompts[0].replace(calls.join(','),filter.join(','));
  if(half)sample=sample.replace('a.close()','a.shutdown(socket.SHUT_WR)');
  let answer=terminalRun(t,sample);
  for(let c of calls)assert.equal(answer.includes(c+'('),filter.includes(c)&&(c==='close'?!half:c==='shutdown'?half:true));
  assert.ok(answer.includes("b'KE'")&&answer.includes("b'RNEL'")&&answer.includes("b''"));count++
 }
 let out=terminalRun(t,t.prompts[0]);assert.ok(out.indexOf('close(3)')>out.indexOf('sendto('));assert.ok(out.indexOf('close(3)')<out.indexOf('recvfrom('));
 assert.ok(!terminalRun(t,t.prompts[1]).includes('close('));modal.close();closeTerminal();
 assert.equal(saved,JSON.stringify(capture()));console.log(count+' stream syscall filters preserve Python output while distinguishing close from shutdown before EOF.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(1,'lab',1);let t=activeTerm;
 for(let how of ['a.close()','a.shutdown(socket.SHUT_WR)']){
  shellSubmit(t.prompts[0].replace('a.close()',how));let rows=t.replay.reads;
  for(let k=0;k<3;k++){
   let f=rows[k].streamFrame;
   assert.equal(f.atStop,6);assert.equal(f.stop,how==='a.close()'?'close()':'SHUT_WR');
   assert.equal(f.shown,['KERNEL','RNEL',''][k]);assert.equal(f.eof,k===2);
   replayMoment(k);let art=$('#traceValues').innerHTML;
   assert.ok(art.includes(['4 B still queued','Drained · check EOF next','EOF confirmed'][k]));
   assert.equal(art.split('class="transitFX"').length-1,[2,4,0][k])
  }
 }
 shellSubmit(t.prompts[0].replace('KERNEL','<>&ABCD').replace('recv(2)','recv(2,socket.MSG_PEEK)'));
 replayMoment(0);let html=$('#traceValues').innerHTML;
 assert.ok(html.includes('Peek · no bytes removed'));assert.ok(!html.includes('<>&'));assert.ok(html.includes('First 6 B'));
 assert.equal(t.replay.reads[0].streamFrame.size,7);
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Stream replay shows bytes at writer stop, draining, peek and confirmed EOF without trusting payload markup.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(1,'lab',1);let t=activeTerm;
 for(let line of ['a.close()','b.setblocking(False)','b.settimeout(1)','b.setblocking(True)']){
  let script=t.prompts[0].replace('a.close()',line);
  shellSubmit(script);let last=t.replay.reads[2].streamFrame;
  assert.equal(last.eof,line==='a.close()');
  if(!last.eof)assert.ok(streamFrameArt(last).includes('EOF unknown'));
  shellSubmit(script.replace('recv(2)','recv(0)'));
  let zero=t.replay.reads[0].streamFrame;
  assert.equal(zero.left,6);assert.equal(zero.shown,'KERNEL');assert.ok(zero.noCall);
  replayMoment(0);assert.ok($('#traceValues').innerHTML.includes('No call · no EOF test'));
  assert.ok(!$('#traceValues').innerHTML.includes('class="transitFX"'))
 }
 let k=t.prompts[0].lastIndexOf('recv(6)');
 shellSubmit(t.prompts[0].slice(0,k)+'recv(0)'+t.prompts[0].slice(k+7));
 assert.ok($('#traceValues').innerHTML.includes('Python skipped the read'));assert.ok(!$('#traceValues').innerHTML.includes('EOF confirmed'));
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Visual replay distinguishes zero-size Python requests, blocking waits, timeouts, EAGAIN and true EOF.')
 }


 {
 let saved=JSON.stringify(capture());openTerminal(2,'lab',1);let t=activeTerm,n=0;
 for(let frame of [0,3,5,6,7,8,65535])for(let len=1;len<=8;len++)for(let start=4096-len;start<=4096;start++){
  let out=terminalRun(t,pageExample(start,frame,len)),svg=pageCrossing(t.memory);
  let cross=start<4096&&start+len>4096;
  assert.equal(!!svg,cross);if(!cross)continue;
  let d=frame*4096-24575;
  assert.ok(svg.includes('Physical 24575 to '+frame*4096+', change '+(d>0?'+':'')+d+(d===1?' byte.':' bytes.')));
  assert.ok(svg.includes(frame===5?'Same frame':frame===6?'Adjacent frames':frame<5?'moves back':'jumps ahead'));
  assert.ok(memoryTiles(t).includes(svg));assert.ok(out.includes('4096 1 0 '+frame*4096));n++
 }
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log(n+' page crossings show signed physical address changes while neighboring virtual bytes stay one apart.')
 }


 {
 let before=JSON.stringify(capture()),checks=0;
 for(let p of [0,1]){
  openTerminal(2,'lab',p);let t=activeTerm;
  for(let width=2;width<=8;width++)for(let frame of [5,6,8,3]){
   let code=pageExample(4095,frame,width).replace('frames = [5, ','frames=[ 5 , ');
   shellSubmit(code);
   assert.ok(shellGuide(t).includes('Compare frame'));assert.ok(visibleCommands(t).includes('Compare frames'));
   let next=frame===6?8:6;tryFrame(next);
   assert.ok($('#shellBox').value.includes(code.replace('5 , '+frame,'5 , '+next)));
   shellSubmit();assert.ok(frameDifference(t).includes('from physical '+frame*4096+' to '+next*4096));
   assert.equal(t.memory[0].bytes[0],4095);assert.equal(t.memory[1].bytes.length,width-1);
   shellSubmit(pageExample(4094,frame,4));assert.equal(frameDifference(t),'');checks++
  }
  shellSubmit('clear');assert.equal(comparePage(t),'');shellSubmit(pageExample(4094,6,4));assert.equal(frameDifference(t),'');
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log(checks+' single-frame edits preserve the virtual range and suppress stale comparisons after reset or changed inputs.')
 }


 {
 let before=JSON.stringify(capture()),n=0;openTerminal(3,'lab',1);let t=activeTerm;
 for(let cap=0;cap<=18;cap++)for(let off of [0,10,11,12,13,14,15,16,17,18,999]){
  let hex='000102030405060708090a0b8100000786dd';
  terminalRun(t,frameExample(hex,cap,off,'!'));let art=captureStrip(t.decoded);
  assert.equal(t.decoded.visible,hex.slice(0,cap*2));
  for(let i of [off,off+1])assert.ok(art.includes('byte '+i+' '+(i<cap?hex.slice(i*2,i*2+2):'absent')+' selected'));
  assert.equal(art.includes('VLAN tag'),cap>=14&&off>=12&&off<=16);
  assert.ok(decodeTiles(t).includes(art));n++
 }
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(n+' capture maps underline the requested pair without revealing data beyond the slice.')
 }


 {
 let saved=JSON.stringify(capture()),seen=0;
 for(let raw=0;raw<65536;raw++){
  let hex=raw.toString(16).padStart(4,'0');
  let d=vlanBits({off:14,n:16,visible:'000102030405060708090a0b8100'+hex});
  assert.equal(d.priority,Math.floor(raw/8192));assert.equal(d.eligible,Math.floor(raw/4096)%2);assert.equal(d.id,raw%4096);
  assert.equal(d.binary.length,16);seen++
 }
 openTerminal(3,'lab',1);let t=activeTerm;
 shellSubmit(t.prompts[0].replace('000786dd','b00786dd'));assert.ok(visibleCommands(t).includes('Inspect VLAN'));
 tryTagOffset();shellSubmit();let svg=vlanPicture(t.decoded);
 assert.ok(svg.includes('PCP 5')&&svg.includes('DEI 1')&&svg.includes('VLAN ID 7'));
 tryTagOffset();shellSubmit();assert.ok(t.fieldPrompt.frameGoal&&t.note.includes('IPv6'));
 for(let n of [12,13,14,15]){
  shellSubmit(frameExample('000102030405060708090a0b8100000786dd',n,14,'!'));assert.equal(vlanPicture(t.decoded),'');assert.equal(tagCompare(t),'')
 }
 shellSubmit(frameExample('000102030405060708090a0b0800000786dd',18,14,'!'));assert.equal(vlanPicture(t.decoded),'');
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log(seen+' VLAN tag values decode into priority, drop eligibility and ID independently of the inner EtherType.')
 }


 {
 let before=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(4,'lab',part);let t=activeTerm,old=t.action;
  shellSubmit('./check-r0 unset');assert.ok(shellGuide(t).includes('./check-r0 0'));assert.equal(t.program.code,null);
  let result=terminalRun(t,'./check-r0 0');assert.equal(result.split('action 0').length,4);assert.ok(result.includes('Load accepted'));
  assert.equal(t.program.code,0);assert.ok(programTiles(t).includes('R0 0'));assert.ok(programTiles(t).includes('3 × ABORTED'));assert.ok(shellGuide(t).includes('./check-r0 unset'));
  inspectRegister(2);assert.ok($('#registerMath').textContent.includes('XDP_ABORTED'));
  assert.equal(t.action,old);shellSubmit('sudo ./run');assert.equal(t.program.code,old);
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Explicit R0 zero loads with XDP_ABORTED while unset fails before execution. Both preserve the compiled object.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(4);let t=activeTerm;
 for(let [arg,msg] of [['unset','0 frames tested'],['0','3 errors'],['1','3 discarded'],['2','delivery unknown']]){
  shellSubmit('./check-r0 '+arg);let log=$('#shellLog').textContent;
  for(let i=0;i<3;i++){
   inspectRegister(i);let svg=$('#verdictMap').innerHTML;
   assert.ok(svg.includes(msg));assert.equal(svg.includes('>35B<'),arg!=='unset');
   assert.equal(svg.includes('>Rejected<'),arg==='unset');assert.equal(log,$('#shellLog').textContent)
  }
 }
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Twelve return-register views distinguish rejected loads from abort, discard and pass across all three test frames.')
 }


 {
 let saved=JSON.stringify(capture()),count=0;openTerminal(5);let t=activeTerm;
 for(let bound of [33,34])for(let ge of [true,false])for(let marker of [0,7,8,255]){
  boundaryTrace(t,bound,ge,marker,true);let d=t.boundary;
  for(let i=0;i<3;i++){
   inspectGuard(i);let svg=$('#guardMap').innerHTML,n=33+i,stop=ge?bound>=n:bound>n;
   assert.ok(svg.includes('End '+n+' is the first excluded index.'));
   assert.ok(svg.includes(stop?'Skip byte 33':n===33?'Missing byte':'Read byte 33 = '+marker));
   assert.equal(svg.includes('transitFX'),!d.blocked&&!stop);
   assert.equal(svg.includes('Predicted'),d.blocked&&n>33);count++
  }
 }
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log(count+' guard diagrams place data_end one byte beyond the packet and avoid animating rejected loads.')
 }


 {
 let saved=JSON.stringify(capture());openTerminal(5);let t=activeTerm;
 for(let x of ['33 ge','33 gt','34 ge','34 gt']){
  shellSubmit('./check-bounds '+x);let out=$('#shellLog').textContent;
  assert.ok(boundaryTiles(t).includes('34 B · marker 8'));assert.equal(t.boundary.cases.length,4);
  inspectGuard(3);let msg=$('#guardMath').innerHTML,svg=$('#guardMap').innerHTML;
  assert.ok(msg.includes('Marker 8'));assert.ok(svg.includes(x==='34 ge'?'Skip byte 33':'Read byte 33 = 8'));
  assert.equal(svg.includes('Predicted'),x==='33 gt');
  inspectGuard(1);assert.ok(!$('#guardMath').innerHTML.includes('Marker 8'));assert.equal($('#shellLog').textContent,out)
 }
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log('All four boundary models expose the marker 8 control alongside marker 7 without changing logs or compiled code.')
 }


 {
 let before=JSON.stringify(capture()),n=0;openTerminal(6);let t=activeTerm;
 for(let i of [0,1])for(let j of [0,1]){
  let valid='r'+i+' r'+(1-i)+' w'+j+' w'+(1-j);
  for(let bad of ['w0 '+valid,'w1 '+valid,valid+' w0',valid+' r1']){
   shellSubmit('./counter shared '+bad);let f=t.fieldPrompt;
   assert.ok(f);assert.equal(f.code.slice(f.from,f.to),bad.split(' ')[t.replay.at-1]);
   assert.ok(!t.replay.counterGoal);assert.ok(!t.replay.compareCommand);assert.ok(t.note.includes('was skipped'));
   assert.ok($('#traceValues').innerHTML.includes('Skipped'));n++
  }
  shellSubmit('./counter shared '+valid);assert.ok(t.replay.counterGoal);assert.ok(!t.fieldPrompt)
 }
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(n+' malformed counter schedules highlight the first ignored step instead of offering a successful handoff.')
 }


 {
 let saved=JSON.stringify(capture()),n=0;openTerminal(6);let t=activeTerm;
 for(let i of [0,1])for(let j of [0,1])for(let lost of [true,false]){
  let cmd=lost?'r'+i+' r'+(1-i)+' w'+j+' w'+(1-j):'r'+i+' w'+i+' r'+(1-i)+' w'+(1-i);
  shellSubmit('./counter shared '+cmd);
  for(let step=0;step<=4;step++){
   replayMoment(step);let svg=$('#traceValues').innerHTML;
   assert.ok(!svg.includes('undefined'));assert.equal(svg.includes('1 lost'),lost&&step===4);
   assert.equal(svg.includes('W 12'),!lost&&step===4);assert.equal(svg.includes('R 11'),!lost&&step>=3);n++
  }
 }
 shellSubmit('./counter shared '+'r0 '.repeat(77)+'w0 r1 w1');replayMoment(80);
 assert.ok($('#traceValues').innerHTML.includes('>80<')&&$('#traceValues').innerHTML.includes('W 12'));
 shellSubmit('./counter shared w0 r0 w0');assert.ok($('#traceValues').innerHTML.includes('>Skip<'));
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));console.log(n+' two-CPU timeline positions expose overwritten increments without revealing future reads.')
 }


 {
 let before=JSON.stringify(capture()),count=0;openTerminal(6,'lab',1);let t=activeTerm;
 for(let n=1;n<=79;n++){
  let tokens=Array.from({length:n},(_,j)=>j%2);
  shellSubmit('./counter slots '+tokens.join(' ')+' sum');
  let next=t.replay.compareCommand;assert.ok(next);shellSubmit(next);
  let run=t.replay;
  assert.ok(run.priorSlots);assert.equal(run.priorSlots[0],Math.ceil(n/2));
  for(let i of [0,n,run.count]){
   let pic=counterMoment(run,i).bar;
   assert.equal(pic.includes('Same total'),i===run.count);assert.ok(pic.includes('Total '+(i?n:0)));
   assert.ok(!pic.includes('NaN')&&!pic.includes('undefined'));count++
  }
 }
 shellSubmit('reset');shellSubmit('./counter slots 0 0 1 1 1 sum');assert.ok(!t.replay.priorSlots);
 shellSubmit('./counter slots 0 1 sum');assert.ok(!t.replay.priorSlots);
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(count+' per-CPU replay views show only completed comparisons with equal totals and clear them after reset.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 for(let cap of [0,1,8,16,20,21,99999])for(let budget of [0,1,4,9,32]){
  let frames=burstSeries(cap,budget,[4,12,1,0,10,7]);
  for(let k=1;k<frames.length;k++){
   let f=frames[k],old=frames[k-1].used;
   for(let i=0;i<3;i++){
    let occupancy=[old,old+f.accepted,f.used][i],a=i===2?Math.max(old-budget,0):old;
    let svg=burstQueue(f,i);assert.ok(svg.includes('Older '+a+', New '+(occupancy-a)+', Free '+(cap-occupancy)+'.'));
    assert.ok(!svg.includes('NaN')&&!svg.includes('Infinity'));assert.ok(svg.length<9000);count++
   }
  }
 }
 assert.equal(before,JSON.stringify(capture()));
 console.log(count+' FIFO queue snapshots distinguish older events from new arrivals and stay bounded for large capacities.')
 }


 {
 let before=JSON.stringify(capture()),seen=0;
 for(let part of [0,1]){
  openTerminal(8,'lab',part);let t=activeTerm;
  for(let arg of ['0','4','8','count']){
   shellSubmit('./read-field '+arg);let v=t.layoutView,svg=fieldMap(v);
   assert.equal(!!svg,!!part);
   if(!part)continue;
   assert.ok(svg.includes(arg==='count'?'By name · count → count':arg==='4'?'Fixed offset · count → flags':arg==='8'?'Fixed offset · flags → count':'Fixed offset · id → id'));
   for(let j=0;j<2;j++)for(let k=0;k<3;k++){
    let name=v.rows[j].layout[k];inspectField(j,k);
    assert.ok($('#fieldMap').innerHTML.includes('Follow '+name+' · '+name+' → '+name));seen++
   }
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log(seen+' name-following diagrams distinguish relocation from fixed-offset reads without changing the command.')
 }


 {
 let before=JSON.stringify(capture()),n=0;
 for(let p of [0,1]){
  openTerminal(8,'lab',p);let t=activeTerm;
  for(let k of [-999999,-4,-3,-2,-1,1,2,3,5,6,7,9,10,11,12,32,64,999999]){
   shellSubmit('./read-field '+k);let v=t.layoutView,svg=fieldMap(v);
   assert.ok(svg.includes('no read performed'));assert.equal(layoutHandoff(t),'');
   for(let r of v.rows)for(let b=k;b<k+4;b++){
    let expected=b<0||b>=12?'Outside':b<4?'id':(r.build==='A')===(b<8)?'count':'flags';
    assert.ok(svg.includes(r.build+' byte '+b+' '+expected));n++
   }
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log(n+' invalid byte positions show their actual fields or the structure boundary without simulating a successful read.')
 }


 {
 let saved=JSON.stringify(capture()),n=0;
 for(let a of [0,1])for(let b of [0,1])for(let from of ['A','B']){
  openTerminal(9,'lab',1);let t=activeTerm;
  shellSubmit('ip netns list');assert.ok(networkTiles(t).includes('No virtual cable'));
  shellSubmit(t.prompts[1]);if(a)shellSubmit(t.prompts[2]);if(b)shellSubmit(t.prompts[3]);
  shellSubmit('ip netns exec '+from+' ping -c 1 10.0.0.'+(from==='A'?2:1));
  let html=networkTiles(t);assert.equal(html.includes('reply received'),!!(a&&b));
  assert.equal(html.includes('transitFX'),!!(a&&b));assert.equal(t.netVerified,!!(a&&b&&from==='A'));
  if(a&&b)assert.ok(html.includes(from==='A'?'A → B → A':'B → A → B'));
  shellSubmit('ip -n A -br link');assert.ok(!networkTiles(t).includes('transitFX'));
  modal.close();closeTerminal();n++
 }
 assert.equal(saved,JSON.stringify(capture()));console.log(n+' namespace link states animate request and reply only on verified pings in the correct direction.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(9);let t=activeTerm;
 let run=c=>terminalRun(t,c),stats='ip -n guest -s link show lo',host=run('ip -s link show lo');
 run(t.prompts[2]);assert.ok(networkTiles(t).includes('Host lo cannot answer'));assert.ok(!t.nsEcho);
 run(t.prompts[1]);assert.ok(networkTiles(t).includes('separate loopbacks'));
 run(t.prompts[2]);assert.ok(networkTiles(t).includes('Reply stayed inside guest'));
 assert.ok(run(stats).includes('168    2'));run('ip -n guest link set lo down');
 assert.ok(run(stats).includes('168    2'));assert.ok(!t.netVerified);
 run(t.prompts[2]);assert.equal(t.nsEcho,1);assert.ok(!networkTiles(t).includes('transitFX'));
 run(t.prompts[1]);run(t.prompts[2]);assert.ok(run(stats).includes('336    4'));assert.equal(run('ip -s link show lo'),host);
 modal.close();closeTerminal();openTerminal(9,'lab',1);t=activeTerm;
 for(let i of [1,2,3,4])run(t.prompts[i]);assert.ok(!run('ip -n A -s link show lo').includes('168    2'));
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log('Guest loopback keeps prior ping counts across link changes without copying them onto host or veth namespace loopbacks.')
 }


 {
 let before=JSON.stringify(capture()),n=0;
 for(let id of ['0','1','2','3']){
  openTerminal(10);let t=activeTerm;
  shellSubmit('./frames '+id+' fill rx app tx done free');
  for(let j=0;j<=6;j++){
   let view=handoffMoment(t.replay,j);
   assert.ok(view.bar.includes('Frame '+id+' at '+['Free','FILL','RX','App','TX','Done','Free'][j]));
   assert.equal(view.bar.includes('transitFX'),j>0);n++
  }
  shellSubmit('./frames '+id+' fill rx app tx free');
  let blocked=handoffMoment(t.replay,5);assert.ok(blocked.bar.includes('ownership unchanged'));assert.ok(!blocked.bar.includes('transitFX'));
  modal.close();closeTerminal()
 }
 openTerminal(10,'lab',1);let t=activeTerm;shellSubmit('./handoff fill rx app tx B fill rx A done free');
 let run=t.replay;assert.ok(handoffMoment(run,7).bar.includes('Frame A at TX. Frame B at RX.'));
 assert.ok(handoffMoment(run,10).bar.includes('Frame A at Free. Frame B at RX.'));
 assert.ok(!handoffMoment(run,8).bar.includes('transitFX'));modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log(n+' numbered frame positions and parallel handoffs keep ownership visible during rejected moves and frame selection.')
 }


 {
 let before=JSON.stringify(capture()),count=0;
 for(let cmd of ['./handoff fill rx app tx done free','./handoff fill rx app tx B fill rx A done free','./frames 2 fill rx app tx done free']){
  openTerminal(10,'lab',cmd.includes(' B ')?1:0);let t=activeTerm;shellSubmit(cmd);
  let run=t.replay,log=$('#shellLog').textContent,base=cmd.startsWith('./frames')?2:1;
  assert.equal(handoffDraft(t),'');
  for(let i=0;i<run.count;i++){
   replayMoment(i);assert.ok(shellGuide(t).split('<details')[0].includes('handoffBranch'));
   handoffBranch();assert.equal($('#shellBox').value,cmd.split(' ').slice(0,base+i).join(' ')+' ');
   assert.equal($('#shellLog').textContent,log);assert.equal(t.replay,run);count++
  }
  replayMoment(run.count);assert.ok(!shellGuide(t).includes('handoffBranch'));
  modal.close();closeTerminal()
 }
 openTerminal(10);shellSubmit('./handoff fill tx rx app');assert.ok(shellGuide(activeTerm).split('<details')[0].includes('Edit step 2'));replayMoment(3);assert.equal(handoffDraft(activeTerm),'./handoff fill ');
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(count+' rewound AF_XDP steps become editable command prefixes without rerunning, replacing the trace or awarding credit.')
 }


 {
 let saved=JSON.stringify(capture());openTerminal(11,'lab',1);let t=activeTerm;
 shellInsert(0);shellSubmit();let pairs=JSON.stringify(t.replay.pairs),log=$('#shellLog').textContent;
 inspectGap(4);let detail=$('#gapDetail').textContent;
 assert.ok(detail.includes('Without pair 4 only, mean 11.2 → 4 ns and median 4 → 4 ns'));
 assert.equal(JSON.stringify(t.replay.pairs),pairs);assert.equal($('#shellLog').textContent,log);
 replayMoment(1);inspectGap(0);assert.ok($('#gapDetail').textContent.includes('second pair'));
 shellSubmit(statsExample([9,8,5,9],[0,4,1,12],'median'));inspectGap(1);
 assert.ok($('#gapDetail').textContent.includes('median -4 → -4 ns'));assert.equal(t.replay.pairs.length,4);
 shellSubmit('./pairs AB BA');inspectGap(0);assert.ok(!$('#gapDetail').textContent.includes('Without pair'));
 modal.close();closeTerminal();assert.equal(saved,JSON.stringify(capture()));
 console.log('Paired sensitivity checks preserve every reported observation and handle negative gaps, ties and partial replays.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(11);let t=activeTerm,seen=0;
 for(let n=1;n<=4;n++)for(let mask=0;mask<1<<n;mask++){
  let order=Array.from({length:n},(_,i)=>mask>>i&1?'BA':'AB');
  shellSubmit('./pairs '+order.join(' '));let run=t.replay;
  for(let at=1;at<=n;at++){
   replayMoment(at);
   for(let j=0;j<at;j++){
    inspectGap(j);let i=sortedPairs(run.pairs.slice(0,at))[j].i;
    insertReverse();let words=$('#shellBox').value.split(' ').slice(1);
    assert.equal(words.length,at);assert.equal(words.filter((x,k)=>x!==order[k]).length,1);assert.ok(words[i]!==order[i]);
    let projected=words.reduce((a,x)=>a+(x==='AB'?10:-2),0)/at;
    assert.ok($('#gapDetail').textContent.includes('to '+fmtR(projected)+' ns.'));assert.equal(t.replay,run);seen++
   }
  }
 }
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));
 console.log(seen+' order reversals target the selected original pair, respect the visible prefix and predict the new mean.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1])for(let a=0;a<4;a++)for(let taps of [[a],[a,3],[a,3,1]]){
  let m=labEngine(1,p,taps).model;
  openTerminal(1,'lab',p,...labTermArgs(1,p,m,taps));let t=activeTerm;
  assert.ok(t.shellMenu.includes('Replay my reads'));
  shellInsert(t.prompts.length-1);shellSubmit();
  let reads=t.replay?.reads||[{streamPart:t.readSplit?.chunk.preview||'KERNEL'}];
  assert.equal(reads.map(r=>r.streamPart||r.cells[1][1]).join('/'),m.read.slice(0,p?3:2).map(s=>s||'EOF').join('/'));
  if(a!==(p?1:2))assert.equal(t.streamPrompt.label,'Edit first read size');
  else if(taps.length===1)assert.ok(t.streamPrompt.label.includes(p?'RNEL':'NEL'));
  else if(p&&taps.length===2)assert.equal(t.streamPrompt.label,'Insert EOF check');
  else assert.ok(t.streamPrompt.matched);
  if(taps.length===1){
   shellSubmit(t.readTrace.replace('recv('+m.requests[0]+')','recv('+(p?2:3)+')'));
   assert.ok(t.streamPrompt.label.startsWith('Insert read'));
   shellSubmit(t.streamPrompt.code);
   if(p)shellSubmit(t.streamPrompt.code);
   assert.ok(t.streamPrompt.matched)
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Lab 02 replays in-progress read sizes and offers repair, continuation or EOF without changing the checkpoint.')
 }


 {
 let before=JSON.stringify(capture());
 for(let width of [3,5]){
  openTerminal(0,'lab',1,9000,width);let t=activeTerm;
  assert.ok(t.shellMenu.includes('without resending'));
  shellSubmit(t.retryRead);
  assert.equal(t.replay.retryUDP,'empty');assert.equal(t.datagramMatch,false);
  assert.equal(t.replay.reads[0].cells[2][1],'LO');
  assert.equal(t.replay.reads[1].cells[1][1],'Timeout');
  assert.ok(shellGuide(t).includes('Add a second send'));
  shellWrite(t.udpResendScript);shellSubmit();
  assert.equal(t.replay.retryUDP,'sent');assert.equal(t.datagramMatch,true);
  assert.equal(t.replay.reads[1].cells[1][1],'HELLO');
  shellSubmit(t.udpResendScript.replace('recvfrom(3)','recvfrom(2)'));
  assert.ok(!t.replay.retryUDP&&!t.datagramMatch);
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('One versus two UDP sends show discarded bytes, timeout and fresh delivery without lab credit.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(2,'rig',p);let t=activeTerm,max=p?5:3;
  for(let mode of ['read','zero','skip'])for(let cap=0;cap<=6;cap++){
   shellSubmit('./experiment --lookup '+mode+' '+cap);
   let run=t.replay,rows=run.reads;
   assert.equal(rows[0].cells[1][1],mode==='read'?'fault':mode);
   assert.equal(rows[1].cells[1][1],'read');
   assert.equal(rows[2].cells[1][1],cap>=max?'read':'skip');
   assert.equal(rows[3].cells[1][1],cap>max?'read':'skip');
   assert.equal(run.at,mode!=='skip'||cap===max?0:cap>max?3:2);
   assert.equal(shellGuide(t).includes('Return to experiment · test both checks'),mode==='skip'&&cap===max);
   assert.ok(!t.lastTrial)
  }
  for(let arg of ['','skip -1','read 7','zero 2.5','ignore 0'])assert.ok(terminalRun(t,'./experiment --lookup '+arg).includes('usage'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('42 lookup policies distinguish NULL, valid zero, the last slot and a one-past index without recording a trial.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(3,'rig',p);let t=activeTerm;
  for(let n=0;n<=4;n++)for(let branch of ['return','submit','discard'])for(let miss=0;miss<=4;miss++){
   shellSubmit('./experiment --reserve '+n+' '+branch+(miss?' '+miss:''));
   let run=t.replay,r=run.reserve;
   assert.equal(r.sent+r.dropped+r.open+Number(!!miss),4);
   assert.equal(r.open,branch==='return'?4-n-Number(miss>n):0);
   if(miss){
    if(!r.first)assert.equal(shellGuide(t).includes('hidden branch'),n!==p+2||branch!=='discard');
    assert.equal(run.at,miss-1);
    assert.equal(run.reads[miss-1].cells[1][1],'skip')
   }else assert.equal(!r.first,n===2+p&&branch==='discard');
   if(r.first){replayMoment(r.first-1);assert.ok(run.reads[run.at].cells[1][2])}
   assert.ok(!t.lastTrial)
  }
  for(let arg of ['','5 submit','2 free','3 discard 0','2 discard 5'])assert.ok(terminalRun(t,'./experiment --reserve '+arg).includes('usage'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('150 reservation scenarios distinguish misses, ownership leaks, invalid submissions and lost valid records.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(0,'rig',p);let t=activeTerm,w=p?8:4,bytes=p?48:32;
  for(let cap of [1,3,5,7,11,15])for(let stride=1;stride<=16;stride++){
   shellSubmit('./experiment --bounds '+cap+' '+stride);
   let run=t.replay;
   assert.equal(run.at,Math.min(cap,Math.floor((bytes-w)/stride)+1));
   assert.equal(run.reads.length,cap+1);
   assert.equal(shellGuide(t).includes('test the full range'),stride===w&&cap===bytes/w-1);
   for(let i=0;i<=cap;i++){
    let end=i*stride+w;
    assert.equal(run.reads[i].cells[2][1],end);
    assert.equal(run.reads[i].cells[2][2],end>bytes)
   }
   replayMoment(0);assert.ok($('#traceValues').innerHTML.includes('Proposed reads per byte'));
   assert.ok(!t.lastTrial)
  }
  for(let arg of ['','1 0','16 1','1 17','-1 4','2.5 1'])assert.ok(terminalRun(t,'./experiment --bounds '+arg).includes('usage'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('192 read plans find the earliest overflow, draw coverage by prefix and permit exact fits without trial credit.')
 }


 {
 let before=JSON.stringify(capture());
 for(let mask=0;mask<16;mask++)for(let fixed=0;fixed<16;fixed++){
  let r=bitSet(mask,fixed),out=[];
  for(let i=0;i<16;i++){
   if((i&fixed)===fixed&&!(i&~(fixed|mask)))out.push(i);
   assert.equal(r.values[i],(i&mask)|fixed)
  }
  assert.equal(r.reachable.join(','),out.join(','));
  assert.equal(r.gaps,out.at(-1)-out[0]+1-out.length);
  assert.equal(r.values.join(','),bitSet(mask&~fixed,fixed).values.join(','))
 }
 for(let p of [0,1]){
  openTerminal(1,'rig',p);let t=activeTerm;
  shellSubmit('./experiment --bits 0101 0000');
  assert.equal(t.replay.bits.pattern,'0?0?');assert.equal(t.replay.bits.gaps,2);
  replayMoment(5);assert.ok($('#traceValues').innerHTML.includes('Possible values 0, 1, 4, 5.'));
  shellSubmit('./experiment --bits 1111 1100');assert.ok(shellGuide(t).includes('Remove redundant'));
  shellSubmit(p?'./experiment --bits 0001 0100':'./experiment --bits 0011 1000');
  assert.ok(shellGuide(t).includes('test both masks'));
  for(let arg of ['','011 0000','0102 1111','0000 11111'])assert.ok(terminalRun(t,'./experiment --bits '+arg).includes('usage'));
  assert.ok(!t.lastTrial);modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('All 256 four-bit mask combinations match reachable values and gaps, including redundant OR bits.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(16,'rig',p);let t=activeTerm,n=p?6:4,d=p?2:-3;
  for(let k=0;k<=n;k++)for(let a of [0,6,10,99])for(let b of [0,6,10,99]){
   shellSubmit('./experiment --order '+k+' '+b+' '+a);
   let run=t.replay;
   assert.equal(run.at,n-1);
   for(let i=0;i<n;i++){
    let row=run.reads[i],bias=(Math.min(i+1,k)*b-Math.max(0,i+1-k)*a)/(i+1);
    assert.ok(Math.abs(row.cells[1][1]-d-bias)<.0051);
    assert.equal(row.cells[2][2],bias!==0);
    assert.ok(row.bar.includes('Order bias through pair '+(i+1)))
   }
   assert.ok(!t.lastTrial)
  }
  for(let arg of ['','7 6 6','1 100 6','1 -2 4','2 4'])assert.ok(terminalRun(t,'./experiment --order '+arg).includes('usage'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('192 order designs recover each running mean and expose unequal second-position costs after balancing.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(17,'rig',p);let t=activeTerm,empty=p?240:120;
  for(let n of [1,8,16,30,32,33,60,64,128])for(let sub of [0,120,240,999])for(let extra of [0,5,99]){
   shellSubmit('./experiment --batch '+n+' '+sub+' '+extra);
   let run=t.replay,row=run.reads[run.at];
   assert.equal(row.cells[0][1],n);
   assert.equal(row.cells[1][2],empty>4*n);
   assert.ok(Math.abs(row.cells[2][1]-((p?15:10)+(n>32?extra:0)+(empty-sub)/n))<.00051);
   assert.equal(run.reads.length,[8,16,32,64].includes(n)?4:5);
   if(extra&&sub===empty&&n>32){
    assert.ok(shellGuide(t).includes('Compare with 32 items'));
    replayMoment(run.reads.findIndex(r=>r.cells[0][1]===32));
    assert.ok(shellGuide(t).includes('Return to experiment'))
   }
   assert.ok(row.bar.includes('fixed overhead')&&!t.lastTrial)
  }
  for(let arg of ['','0 0','129 120','1 -1','32 120 100'])assert.ok(terminalRun(t,'./experiment --batch '+arg).includes('usage'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('216 batch models distinguish raw harness cost, baseline correction and changed work above 32 items.')
 }


 {
 let before=JSON.stringify(capture());
 for(let a=0;a<=100;a++)for(let b=0;b<=100;b++){
  let [A,B,d]=mixValues(a,b);
  assert.equal(A,(20*a+100*(100-a))/100);
  assert.equal(B,(10*b+90*(100-b))/100);
  assert.equal(d>0,a-b>=13);
  assert.ok(Math.abs(B-A-d)<1e-10)
 }
 for(let p of [0,1]){
  openTerminal(18,'rig',p,3,0);let t=activeTerm;
  shellSubmit(t.prompts.at(-1));
  assert.equal(t.replay.reads[0].cells[2][1],54);
  for(let j=1;j<=3;j++){
   replayMoment(j);assert.equal(t.replay.reads[j].cells[2][1],-10);
   assert.ok($('#traceValues').innerHTML.includes('Share of small frames'))
  }
  assert.ok(shellGuide(t).includes('Match both'));
  shellSubmit(p?'./experiment --mix 75 75':'./experiment --mix 25 25');
  replayMoment(3);assert.ok(shellGuide(t).includes('Return to experiment'));
  for(let arg of ['','-1 5','101 0','10 110','20.5 0'])assert.ok(terminalRun(t,'./experiment --mix '+arg).includes('usage'));
  assert.ok(!t.lastTrial);modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('10,201 workload mixes verify pooled reversal and recover both within-class effects at the target weights.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(19,'rig',p,0,p?2:1);let t=activeTerm,n=p?200:100,fast=p?197:94,ms=p?50:20;
  for(let q of [1,50,94,95,98,99,100])for(let w of [1,ms-1,ms,ms+1,100]){
   shellSubmit('./experiment --tail '+q+' '+w);let run=t.replay,[log,planned,final]=run.reads;
   assert.equal(log.cells[0][1],w<ms?fast:n);
   assert.equal(log.cells[1][1],Math.ceil(q*log.cells[0][1]/100));
   let value=q*n>100*fast?ms:1;
   assert.equal(planned.cells[2][1],w<ms&&value===ms?'>'+w:value);
   assert.equal(final.cells[2][1],value);
   replayMoment(2);assert.equal(shellGuide(t).includes('Extend window'),w<ms);
   assert.ok(!t.lastTrial)
  }
  for(let arg of ['','0 1','101 20','95 0','95 101','99.5 10'])assert.ok(terminalRun(t,'./experiment --tail '+arg).includes('usage'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('70 latency scenarios preserve exact known ranks, report bounds on unresolved probes and count responses at the cutoff.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(20,'rig',p);let t=activeTerm;
  for(let h=2;h<=8;h++)for(let r of [1,2,50,100,1000]){
   shellSubmit('./experiment --hosts '+h+' '+r);
   let [original,repeat,hosts]=t.replay.reads.map(row=>row.cells);
   assert.equal(repeat[0][1],2*h*r);assert.equal(repeat[0][1],hosts[0][1]);
   assert.equal(repeat[1][1],h);assert.equal(hosts[1][1],2*h);
   assert.equal(repeat[2][1],original[2][1]);
   assert.ok(Math.abs(hosts[2][1]-(p?8:6)/Math.sqrt(2*h))<.00051);
   replayMoment(2);assert.ok(shellGuide(t).includes('Return to experiment'));
   assert.ok(!t.lastTrial)
  }
  for(let arg of ['','1 5','2 0','8 1001','4 -1','9 3'])assert.ok(terminalRun(t,'./experiment --hosts '+arg).includes('usage'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('70 host designs hold host spread fixed and compare equal-budget repeats against independent machines.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1])for(let x=0;x<3;x++)for(let y=0;y<3;y++){
  openTerminal(21,'rig',p,x,y);let t=activeTerm;
  shellSubmit(t.prompts.at(-1));let r=rig(21,p,x,y),run=t.replay;
  for(let j=0;j<3;j++)assert.equal(run.reads[0].cells[j][1],rndR(r.readings[j][1]));
  let ref=run.reads[2].cells;
  assert.equal(ref[0][1],p?-5.034:.089);
  assert.equal(ref[2][1],p?-2.216:5.911);
  replayMoment(2);assert.ok($('#traceValues').innerHTML.includes('0 ns · no mean difference'));
  assert.equal(shellGuide(t).includes('Return to experiment'),r.ok);
  for(let arg of ['','0 n','2.776 raw','1.96 sqrt 2'])assert.ok(terminalRun(t,'./experiment --interval '+arg).includes('usage'));
  assert.ok(!t.lastTrial);modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('18 paired interval formulas match lab controls and converge on reference endpoints after correcting SE and df.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1])for(let x of [0,1])for(let y of [0,1]){
  openTerminal(5,'rig',p,x,y);let t=activeTerm;
  shellSubmit(t.prompts.at(-1));let run=t.replay;
  assert.equal(new Set(run.reads.map(r=>r.sourceCall)).size,4);
  for(let j=0;j<3;j++){
   let row=run.reads[j+1],peak=row.cells[2][1],q=row.dest;
   assert.equal(row.cells[0][1]+row.cells[1][1],16);
   assert.equal(row.cells[q][1]-run.reads[j].cells[q][1],row.load);
   assert.ok(shellGuide(t).includes('guessQueue('+j+','+peak+')'));
   guessQueue(j,peak);assert.equal(run.at,j+1);assert.ok(run.prediction.message.includes('Correct'));
   guessQueue(j,8);assert.equal(run.at,j+1)
  }
  assert.ok(shellGuide(t).includes('Return to experiment'));
  replayMoment(0);guessQueue(0,16);assert.ok(run.prediction.message.includes('You chose'));
  for(let arg of ['','0','2 0','1 -1','1 1 0'])assert.ok(terminalRun(t,'./experiment --rss '+arg).includes('usage'));
  assert.ok(!t.lastTrial);modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('All eight RSS starting states visit four routes with single-bucket moves, prediction feedback and no trial credit.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(12,'rig',p);let t=activeTerm;
  for(let off=0;off<=20;off++)for(let w of [1,2,4,8]){
   shellSubmit('./experiment --relocate '+off+' '+w);
   for(let j of [0,1]){
    let row=t.replay.reads[j],b=p!==j;
    assert.equal(row.exact,off===(b?16:8)&&w===(b?4:8));
    assert.equal(row.over,Array.from({length:w},(_,i)=>off+i).filter(v=>v>=(b?20:16)).length)
   }
   replayMoment(1);assert.equal(shellGuide(t).includes('Return to experiment'),t.replay.reads[0].exact);
   assert.ok(!t.lastTrial)
  }
  for(let arg of ['','21 4','8 3','-1 1','16 0'])assert.ok(terminalRun(t,'./experiment --relocate '+arg).includes('usage'));
  modal.close();closeTerminal()
 }
 for(let i=0;i<24;i++)for(let p of [0,1]){
  openTerminal(i,'rig',p);assert.ok(experimentTip(activeTerm));modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('168 packed reads check target and alternate layouts. All 48 guided experiment stages have a trace.')
 }


 {
  let top=32,keys=322,host={scrollTop:260,clientHeight:600,clientTop:1,getBoundingClientRect:()=>({top:15}),querySelector:q=>({getBoundingClientRect:()=>q==='#shellBox'?{top}:{bottom:q==='.shellKeys'?keys:72}})};
  revealRun(host);assert.equal(host.scrollTop,212);
  top=80;keys=370;revealRun(host);assert.equal(host.scrollTop,212);
  top=25;keys=607;revealRun(host);assert.equal(host.scrollTop,211);
  top=200;keys=681;revealRun(host);assert.equal(host.scrollTop,284);
  console.log('Scrolled terminal menus bring the editor below the sticky header and keep Run visible.')
 }


 {
 let box={value:Array.from({length:20},(_,i)=>String(i).padStart(18,'x')).join(String.fromCharCode(10)),selectionStart:266,selectionEnd:270,clientHeight:180,clientWidth:280,scrollHeight:440,scrollTop:0};
 let old=reflowShellSelection(box);assert.ok(box.scrollTop>210);
 box.scrollTop=42;reflowShellSelection(box,old);assert.equal(box.scrollTop,42);
 box.clientWidth=170;box.clientHeight=100;box.scrollHeight=880;
 let dims=reflowShellSelection(box,old);assert.ok(box.scrollTop>560&&box.scrollTop<610);
 box.selectionEnd=box.selectionStart;box.scrollTop=55;box.clientHeight=200;
 reflowShellSelection(box,dims);assert.equal(box.scrollTop,55);
 centerShellSelection(box,0);assert.equal(box.scrollTop,0);
 centerShellSelection(box,box.value.length);assert.equal(box.scrollTop,680);
 console.log('Terminal selection follows width and keyboard changes without overriding ordinary scrolling or a collapsed caret.')
 }


 {
 let before=JSON.stringify(capture());
 for(let i of [0,1])for(let dash of ['–','—','−','‑']){
  openTerminal(i,'lab',0,i?0:9000,4);let t=activeTerm,box=$('#shellBox');
  let code=t.prompts[0],bad=code.replace('python3 -','python3 '+dash);
  box.value=bad;shellSubmit();
  assert.equal(box.value,bad);assert.equal(t.commandFix,code);
  assert.ok(shellGuide(t).includes('Fix Python header')&&!shellGuide(t).includes('import socket'));
  assert.ok(!t.python&&!t.pending&&!t.history.length&&!t.packets);
  shellWrite(t.commandFix);shellSubmit();assert.ok(!t.commandFix);
  assert.ok(i?t.streamPrompt.matched:t.datagramMatch);
  let body=bad.replace('import socket','import socket # a — b');
  assert.equal(scriptHeaderRepair(t,body).code,code.replace('import socket','import socket # a — b'));
  modal.close();closeTerminal()
 }
 for(let i=0;i<24;i++){
  openTerminal(i,'rig',0);let t=activeTerm,sample=experimentTip(t).help.split(String.fromCharCode(10)).at(-1);
  shellSubmit(sample.replace('--','—'));assert.equal(t.commandFix,sample);
  shellSubmit(t.commandFix);assert.ok(t.replay&&!t.commandFix);
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Phone dash repairs preserve Python bodies, wait for Run and cover all 24 experiment option names.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 for(let i of [0,1])for(let p of [0,1]){
  openTerminal(i,'lab',p,i?0:p?9000:8000,p?3:4);let t=activeTerm,box=$('#shellBox');
  let lines=t.prompts[0].split(nl),end=lines.pop(),last=lines.pop();
  shellSubmit(lines.join(nl));assert.equal(t.pending.end,end);
  assert.ok(shellGuide(t).includes('Insert closing line'));
  box.value=last;insertBlockEnd();insertBlockEnd();
  assert.equal(box.value,last+nl+end);assert.ok(t.pending);
  shellSubmit();assert.ok(!t.pending);
  if(i)assert.ok(t.streamPrompt.matched);else assert.ok(t.udpPrompt);
  shellSubmit(t.prompts[0].slice(0,-end.length));
  box.value='';insertBlockEnd();assert.equal(box.value,end);
  shellSubmit();assert.ok(!t.pending);
  if(i)assert.ok(t.streamPrompt.matched);else assert.ok(t.udpPrompt);
  modal.close();closeTerminal()
 }
 for(let marker of ['reset','clear','help']){
  openTerminal(0,'lab',0,8000,4);
  shellSubmit(activeTerm.prompts[0].slice(0,-2).replace("'PY'","'"+marker+"'"));
  insertBlockEnd();shellSubmit();assert.ok(activeTerm.udpPrompt&&!activeTerm.pending);
  modal.close();closeTerminal()
 }
 openTerminal(0);shellSubmit("python3 - <<'STOP'");
 let box=$('#shellBox');box.value='x'.repeat(12000);insertBlockEnd();
 assert.equal(box.value.length,12000);assert.ok(activeTerm.pending);
 box.value='import socket'+nl;insertBlockEnd();assert.equal(box.value,'import socket'+nl+'STOP');
 shellCancel();assert.ok(!activeTerm.pending);modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log('Separate and appended closing lines preserve socket repairs, respect draft limits and never run automatically.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 for(let i of [0,1,4,9,11]){
  openTerminal(i,'lab',0,i?0:9000,i?0:4);let t=activeTerm,box=$('#shellBox');
  let all=(i<2?t.prompts[0]:labs[i][3]).split(nl),start=i===9?1:i===11?all.indexOf('('):0;
  let block=all.slice(start);shellSubmit(block[0]);let end=block.indexOf(t.pending.end,1);
  assert.ok(end>2);shellSubmit(block.slice(1,end-1).join(nl));
  box.value=block[end-1];assert.ok(shellGuide(t).includes('Edit whole block'));
  editPendingBlock();assert.ok(!t.pending);assert.equal(box.value,block.slice(0,end+1).join(nl));
  assert.ok(!t.packets&&!t.history.length);
  shellSubmit();assert.ok(!t.pending);
  if(i===0)assert.ok(t.datagramMatch);
  if(i===1)assert.ok(t.streamPrompt.matched);
  if(i===4)assert.ok(t.files.has('gate.c'));
  modal.close();closeTerminal()
 }
 openTerminal(0);let t=activeTerm,box=$('#shellBox');
 shellSubmit("python3 - <<'PY'"+nl+"import socket");box.value='x'.repeat(12000);
 editPendingBlock();assert.ok(t.pending);assert.equal(box.value.length,12000);
 box.value='s = socket.socket()'+nl+'PY';editPendingBlock();assert.equal(box.value.split(nl).length,4);
 modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log('Reopen a partial Python, C, namespace or benchmark block without running it, duplicating its end or truncating drafts.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 for(let i of [0,1]){
  openTerminal(i,'lab',0,i?0:9000,4);
  let t=activeTerm,box=$('#shellBox'),sample=t.prompts[0];
  for(let bad of ["python3 - <'PY'","python - <<'PY'","python3 - <<'PY","python3 - <<PY'","python3 - <<'PY"+String.fromCharCode(34),"python3 - <<<'PY'"]){
   let code=sample.replace("python3 - <<'PY'",()=>bad);
   box.value=code;shellSubmit();assert.equal(box.value,code);assert.equal(t.commandFix,sample);
   assert.ok(!t.pending&&!t.python&&!t.history.length&&!t.packets);
   assert.ok(t.note.includes('Nothing ran'))
  }
  for(let line of ["python3 - <<'PY'","python3 <<PY","python3 < data","python3 - <<“PY”","python3 - <<'PY'"+nl+"print(2)"])assert.ok(!scriptHeaderRepair(t,line));
  shellWrite(t.commandFix);shellSubmit();assert.ok(i?t.streamPrompt.matched:t.datagramMatch);
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Python block repairs catch mismatched quotes, redirected scripts and interpreter mistakes while preserving valid input.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 for(let p of [0,1])for(let sep of [nl,'; ']){
  openTerminal(1,'lab',p);let t=activeTerm;
  let cmd=t.prompts[0].replace('a.close()'+nl+'print(b.recv(',()=> 'a.close()'+sep+'print('+nl+'  reader.recv(');
  shellSubmit(cmd);let f=t.repair;
  assert.equal(f.code,cmd);assert.equal(f.code.slice(f.from,f.to),'reader');
  assert.equal(f.line,cmd.slice(0,cmd.indexOf('reader.')).split(nl).length);
  assert.ok(t.note.includes('a, b')&&shellGuide(t).includes('Edit line '+f.line));
  editSocketLine();assert.equal($('#shellBox').value,cmd);
  shellSubmit(f.code.slice(0,f.from)+'b'+f.code.slice(f.to));
  assert.ok(!t.repair&&t.replay);modal.close();closeTerminal()
 }
 openTerminal(0,'lab',0,9000,4);let t=activeTerm;
 let cmd=t.prompts[0].replace('s.recvfrom','rx.recvfrom').replace('import socket','# rx.recvfrom in a comment'+nl+'import socket');
 shellSubmit(cmd);assert.equal(t.repair.from,cmd.lastIndexOf('rx.recvfrom'));
 assert.ok(t.note.includes('s, t'));modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log('Unknown socket names point to the original token across comments, several statements and wrapped Python calls.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 for(let i of [0,1])for(let bad of ['-1','1.5',"'3'",'65537','']){
  openTerminal(i,'lab',0,i?0:9000,4);let t=activeTerm,read=i?'b.recv':'s.recvfrom',width=i?'3':'4';
  let cmd=t.prompts[0].replace(read+'('+width+')',()=>read+'('+bad+')');
  shellSubmit(cmd);let f=t.repair;
  assert.equal(f.code,cmd);assert.equal(f.code.slice(f.from,f.to),bad);
  shellSubmit(f.code.slice(0,f.from)+width+f.code.slice(f.to));
  assert.ok(i?t.streamPrompt.matched:t.datagramMatch);
  shellSubmit('python3');
  shellSubmit(t.steps.slice(0,i?4:6).join(nl));
  let sock=t.python.names.get(i?'b':'s');
  shellSubmit(read+'('+bad+')');f=t.repair;
  assert.equal(f.code.slice(f.from,f.to),bad);
  assert.equal(i?sock.buf:sock.queue.length,i?'KERNEL':1);
  shellSubmit(f.code.slice(0,f.from)+width+f.code.slice(f.to));
  assert.equal(i?sock.buf:sock.queue.length,i?'NEL':0);
  modal.close();closeTerminal()
 }
 openTerminal(1,'lab',1);let t=activeTerm;
 shellSubmit('python3');shellSubmit(t.steps.slice(0,4).join(nl));
 shellSubmit(['b.recv(2)','b.recv(-1)','b.recv(6)'].join(nl));
 assert.equal(t.python.names.get('b').buf,'RNEL');
 assert.equal(t.repair.code,'b.recv(-1)'+nl+'b.recv(6)');
 shellSubmit(t.repair.code.replace('-1','6'));assert.ok(t.python.names.get('b').eof);
 modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log('Invalid receive sizes can be edited in scripts or retried in Python without consuming UDP or stream data.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 for(let op of ['bind','sendto'])for(let bad of ['-1','65536','9000.5',"'9000'",'0']){
  if(op==='bind'&&bad==='0')continue;
  openTerminal(0,'lab',0,9000,4);let t=activeTerm;
  let lines=t.prompts[0].split(nl),i=lines.findIndex(s=>s.includes('.'+op+'('));
  lines[i]=lines[i].replace('9000',bad);let code=lines.join(nl);
  shellSubmit(code);let f=t.repair;
  assert.ok(udpSendTiles(t).includes(op==='bind'?'No bind':'No send'));
  assert.equal(f.line,i+1);assert.equal(f.code.slice(f.from,f.to),bad);assert.equal(t.packets,0);
  shellSubmit(f.code.slice(0,f.from)+'9000'+f.code.slice(f.to));assert.ok(t.datagramMatch);
  shellSubmit('python3');shellSubmit(lines.slice(1,i).join(nl));
  let count=t.packets;shellSubmit(lines[i]);assert.equal(t.packets,count);
  assert.equal(t.repair.code,lines[i]);assert.equal(t.repair.from,lines[i].lastIndexOf(bad));
  assert.equal(t.python.names.get(op==='bind'?'s':'t').port,undefined);
  modal.close();closeTerminal()
 }
 for(let port of [1,8000,65535]){
  openTerminal(0,'lab',0,9000,4);let t=activeTerm;
  shellSubmit(t.prompts[0].replace('9000))'+nl+'print',port+'))'+nl+'print'));
  assert.ok(!t.repair&&t.missedPort===port&&t.packets===1);modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('UDP port errors highlight the original argument before binding or sending, while valid closed ports still count a send.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 for(let bind of [false,true])for(let ip of ['127.0.0.300','127.0.0.02','127.1','::1','192.0.2.10','127.255.255.255','example.org','127.0.0.2']){
  openTerminal(0,'lab',0,9000,4);let t=activeTerm,lines=t.prompts[0].split(nl);
  let index=bind?3:6;lines[index]=lines[index].replace('127.0.0.1',ip);
  shellSubmit(lines.join(nl));
  if(!bind&&ip==='127.0.0.2'){
   assert.ok(!t.repair&&t.udpPrompt&&t.packets===1)
  }else{
   let f=t.repair;assert.equal(f.code.slice(f.from,f.to),ip);
   assert.equal(f.line,index+1);assert.equal(t.packets,0);
   assert.ok(udpSendTiles(t).includes('Address'));
   assert.equal(f.addressKind,ip==='127.255.255.255'?'Broadcast':validQuad(ip)?'Lab scope':'Format');
   shellSubmit(f.code.slice(0,f.from)+'127.0.0.1'+f.code.slice(f.to));
   assert.ok(t.datagramMatch&&t.packets===1)
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('16 bind and send examples separate address format, simulation scope, broadcast and valid loopback aliases.')
 }


 {
 let before=JSON.stringify(capture());
 for(let [port,part,width,title] of [[8000,0,4,'No listener'],[9000,0,4,'Complete datagram'],[9000,1,3,'2 B discarded'],[9000,1,5,'Complete datagram']]){
  openTerminal(0,'lab',part,port,width);let t=activeTerm;shellSubmit(t.prompts[0]);
  assert.ok(udpVisual(t).includes(title)&&udpVisual(t).includes('from port 41000 via lo to port '+port));
  shellSubmit('ip -br addr');assert.equal(udpVisual(t),'');modal.close();closeTerminal()
 }
 openTerminal(0,'lab',1,9000,3);let t=activeTerm;
 shellSubmit(t.udpResendScript);replayMoment(0);assert.ok($('#traceValues').innerHTML.includes('2 B discarded'));
 replayMoment(1);assert.ok($('#traceValues').innerHTML.includes('Complete datagram'));
 shellSubmit('python3');shellSubmit(t.steps.slice(0,6).join(String.fromCharCode(10)));
 assert.ok(udpVisual(t).includes('Waiting for a read'));
 shellSubmit('s.recvfrom(2, socket.MSG_PEEK)');assert.ok(udpVisual(t).includes('5 B remain queued'));
 shellSubmit('s.recvfrom(0)');assert.ok(udpVisual(t).includes('5 B discarded'));
 shellSubmit('s.recvfrom(1)');assert.equal(udpVisual(t),'');
 modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log('Lab 01 terminal draws actual sender and destination ports, queue, peek, miss, cut and fresh delivery.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(0,'lab',0,8000,4);let t=activeTerm;
 shellSubmit(t.prompts[0]);
 assert.ok(t.note.includes('8000')&&t.note.includes('9000')&&t.note.length<=75);
 assert.ok(t.note.includes('script ended')&&shellGuide(t).includes('Edit destination port'));
 shellSubmit(t.prompts[0].replace('settimeout(2)','setblocking(False)'));
 assert.ok(t.note.includes('EAGAIN')&&!t.note.includes('Timeout'));
 modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log('The compact port timeout keeps both port numbers and the edit action without changing nonblocking feedback.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(1,'lab',p);let t=activeTerm;
  shellSubmit(t.prompts[0]);replayMoment(1);
  assert.ok($('#traceValues').innerHTML.includes(p?'Drained · check EOF next':'Split complete · EOF optional'));
  shellSubmit('python3');for(let line of t.steps.slice(0,5))shellSubmit(line);
  assert.ok(streamVisual(t).includes('still queued')&&streamVisual(t).includes('insertPeek'));
  shellSubmit(t.steps[5]);
  assert.ok(streamVisual(t).includes(p?'Drained · check EOF next':'Split complete · EOF optional'));
  shellSubmit('b.recv(0)');assert.ok(streamVisual(t).includes('No call · no EOF test'));
  shellSubmit('b.recv(1)');assert.ok(streamVisual(t).includes('EOF confirmed'));
  shellSubmit('ss -xan');assert.ok(!streamVisual(t).includes('<svg'));
  modal.close();closeTerminal()
 }
 openTerminal(1,'lab',1);let t=activeTerm;shellSubmit('python3');for(let line of t.steps.slice(0,4))shellSubmit(line);
 shellSubmit('b.recv(6)');assert.ok(streamVisual(t).includes('Retry the split'));
 modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log('Interactive stream art distinguishes optional EOF, required EOF, skipped calls and a missed split.')
 }


 {
 let before=JSON.stringify(capture());
 for(let part of [0,1])for(let at of [0,1]){
  openTerminal(1,'lab',part);let t=activeTerm;
  shellSubmit('python3');for(let cmd of t.steps.slice(0,3))shellSubmit(cmd);
  shellSubmit('a.shutdown(socket.SHUT_WR)');
  if(at)shellSubmit(t.steps[4]);
  shellSubmit('b.recv(1)');
  let old=t.python.names.get('b');
  assert.ok(restartSplit(t).includes('a.shutdown(socket.SHUT_WR)'));
  assert.ok(shellGuide(t).split('<details')[0].includes('Fresh stream'));
  insertSplitRetry();assert.ok(!old.closed&&!old.peer.closed);
  shellSubmit();assert.ok(old.closed&&old.peer.closed);
  assert.equal(t.step,4+at);assert.ok(!restartSplit(t));
  for(let line of t.steps.slice(4+at))shellSubmit(line);
  if(!part)shellSubmit('b.recv(1)');
  assert.ok(duplexExample(t)&&t.python.names.get('a').shut);
  shellSubmit(duplexExample(t)[1]);assert.ok(shellGuide(t).includes('Return to challenge'));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Half-close retries rebuild both sockets, preserve the requested split and still allow a reply after EOF.')
 }


 {
 let before=JSON.stringify(capture());
 openTerminal(2,'lab',1);let t=activeTerm;
 for(let w=1;w<=8;w++)for(let start of [-8,-1,0,8192-w,8193-w,8192]){
  shellSubmit(pageExample(start,3,w));
  let invalid=start<0||start+w>8192;
  assert.equal(!!t.pageMiss,invalid);
  if(invalid){
   let n=Array.from({length:w},(_,i)=>i+start).filter(v=>v>=0&&v<8192).length;
   assert.ok(pageMissTiles(t).includes(n+' inside · '+(w-n)+' outside'));
   assert.ok(!t.memory&&!t.fieldPrompt.pageGoal);
   let f=t.fieldPrompt;assert.equal(f.code.slice(f.from,f.to),String(start))
  }else assert.ok(t.memory&&!pageMissTiles(t))
 }
 for(let [start,frame,w,token] of [[4094,-5,4,'-5'],[4094,5,-3,'-3'],[-1,5,0,'0']]){
  shellSubmit(pageExample(start,frame,w));let f=t.fieldPrompt;
  assert.equal(f.code.slice(f.from,f.to),token);assert.ok(!t.memory&&!t.pageMiss)
 }
 shellSubmit(pageExample(8190,3,4));shellSubmit('getconf PAGESIZE');
 assert.equal(pageMissTiles(t),'');modal.close();closeTerminal();
 assert.equal(before,JSON.stringify(capture()));console.log('Lab 03 shows proposed bytes beyond either edge, accepts exact fits and selects negative arguments for repair.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(3,'lab',p);let t=activeTerm,hex='00112233445566778899aabb'+(p?'8100000186dd':'0800');
  let script=value=>frameExample(value,hex.length/2,p?16:12,'!');
  for(let sep of [' ','  ',String.fromCharCode(9)]){
   let bytes=hex.toUpperCase().match(/../g).join(sep);
   shellSubmit(script(bytes));assert.equal(t.decoded.visible,hex);
   assert.ok(t.fieldPrompt.frameGoal&&t.fieldPrompt.code.includes(bytes))
  }
  for(let [bad,selected] of [['00 1 2',' '],['11 Z3','Z'],['123',''],['',''],['ab'.repeat(65),'a']]){
   shellSubmit(script(bad));let f=t.fieldPrompt;
   assert.ok(!t.decoded&&f.label.includes('Edit hex byte'));
   assert.equal(f.code.slice(f.from,f.to),selected);assert.ok(f.code.includes(script(bad)))
  }
  let short=p?'00 11 22 33 44 55 66 77 88 99 aa bb 81 00':'00 11';
  shellSubmit(script(short));let f=t.fieldPrompt;assert.equal(f.code.slice(f.from,f.to),short);
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Spaced hex frames decode in both challenges, preserve editable formatting and pinpoint split, invalid, missing or extra digits.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 for(let i of [4,5,6]){
  openTerminal(i,'lab',0);let t=activeTerm,source=labs[i][3],old=t.files.get('run.c');
  let changed=source.replace('.repeat = 1)', '.repeat = 8)');
  shellSubmit(changed.replace('frame[33] = 7;', 'frame[33] = 770;'));
  assert.equal(t.files.get('run.c'),old);assert.equal(t.repeat,1);
  assert.ok(t.note.includes('unchanged')&&shellGuide(t).includes('Review fix · run.c'));
  assert.equal(t.fieldPrompt.code,changed);
  editSocketLine();assert.equal($('#shellBox').value,changed);shellSubmit();
  assert.ok(!t.fieldPrompt?.label.includes('Review fix')&&t.files.get('run.c').includes('.repeat = 8)'));
  let block=source.split(nl+'EOF')[0],lines=block.split(nl);
  shellSubmit(lines[0]);shellSubmit(lines.slice(1).join(nl).replace('SEC("xdp")','SEC("oops")'));shellSubmit('EOF');
  assert.equal(t.fieldPrompt.code,block+nl+'EOF');
  assert.equal(t.fieldPrompt.code.slice(t.fieldPrompt.from,t.fieldPrompt.to),'SEC("xdp")');
  for(let bad of ['', 'oops'+nl+'SEC("xdp")']){
   shellSubmit(block.replace('SEC("xdp")'+nl,bad?bad+nl:'')+nl+'EOF');
   assert.equal(t.fieldPrompt.code,block+nl+'EOF')
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('C build repair preserves supported edits, pending scripts and progress.')
 }


 {
 let before=JSON.stringify(capture()),nl=String.fromCharCode(10);
 for(let i of [4,5,6]){
  openTerminal(i,'lab',0);let t=activeTerm;
  let script=labs[i][3].split(nl+'EOF').slice(0,2).join(nl+'EOF')+nl+'EOF';
  shellSubmit(script.replace('frame[33] = 7;', 'frame[33] = 9;').replace('.repeat = 1)', '.repeat = 12)').replace('return XDP_PASS;',i===4?'return XDP_DROP;':'return XDP_PASS;').replace('34 > end','34 >= end'));
  assert.equal(t.buildDiff[0],'gate.c');assert.ok(buildTiles(t).includes('gate.o still uses'));
  shellSubmit(t.objectStep[1]);assert.equal(t.buildDiff[0],'run.c');
  shellSubmit('sudo ./run');assert.equal(t.marker,7);assert.equal(t.repeat,1);
  assert.ok(shellGuide(t).split('<details')[0].includes('Rebuild runner')&&buildTiles(t).includes('9 × 12'));
  shellSubmit(t.objectStep[1]);assert.equal(t.marker,9);assert.equal(t.repeat,12);
  assert.equal(buildTiles(t),'');assert.equal(t.objectStep[1],'sudo ./run');
  shellSubmit('sudo ./run');assert.ok($('#shellLog').textContent.includes('35 bytes: action '+(i===4?1:2)));
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Source and binary differences guide both rebuilds and test the compiled marker without changing saves.')
 }


 {
 let before=JSON.stringify(capture());
 for(let part of [0,1]){
  openTerminal(7,'lab',part);let t=activeTerm;
  for(let script of [labs[7][3],labs[7][3].replace('4, 16, 64','0, 1, 99999').replace('min(used, 4)','min(used, 0)'),labs[7][3].replace('== 42','== 41')]){
   shellSubmit(script);let table=t.replay,edit=t.fieldPrompt;
   for(let i=0;i<table.frames.length;i++){
    replayMoment(i);let f=table.frames[i];
    assert.ok($('#traceValues').innerHTML.includes(f.lost?'Find first loss':'See peak occupancy'));
    inspectCapacity();let r=t.replay,selected=r.frames[r.at];
    assert.ok(r.capTable===table);
    if(f.lost)assert.ok(selected.drop>0&&r.frames[r.at-1].lost===0);
    else assert.equal(selected.used+selected.take,Math.max(...r.frames.map(v=>v.used+v.take)));
    for(let phase of [0,1,2])inspectBurst(phase);
    replayMoment(0);assert.ok($('#traceValues').innerHTML.includes('Back to run '+(i+1)));
    inspectCapacity();assert.ok(t.replay===table&&t.fieldPrompt===edit);assert.equal(t.replay.at,i)
   }
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Capacity drill-down finds first loss or peak occupancy and restores run, script and save.')
 }


 {
 let before=JSON.stringify(capture());openTerminal(7,'lab',1);let t=activeTerm;
 for(let [original,bad,selected,good] of [['4, 16, 64','16','16','16,'],['8, 8, 2, 4, 20','42','42','42,'],['4, 16, 64','16, 08','08','8'],['4, 16, 64','-1, 16','-1','4'],['8, 8, 2','8,, 2','','8'],['min(used, 4)','min(used, -3)','-3','0'],['== 42','== 10000000','10000000','42']]){
  let script=labs[7][3].replace(original,bad);shellSubmit(script);
  let p=t.fieldPrompt;assert.ok(p&&!t.replay);assert.equal(p.code,script);assert.equal(script.slice(p.from,p.to),selected);
  editSocketLine();assert.equal($('#shellBox').value,script);
  shellSubmit(script.slice(0,p.from)+good+script.slice(p.to));
  assert.ok(t.replay?.arrivals&&!$('#shellLog').textContent.endsWith('AssertionError'))
 }
 modal.close();closeTerminal();assert.equal(before,JSON.stringify(capture()));console.log('Python queue edits select the invalid tuple, missing burst, budget or total and recover in place.')
 }


 {
 let before=JSON.stringify(capture());
 for(let p of [0,1]){
  openTerminal(8,'lab',p);let t=activeTerm;
  for(let b of ['a','b']){
   let file='build-'+b+'.o',cmd='bpftool btf dump file '+file+' format raw';
   if(!p&&b==='b'){shellSubmit(cmd);assert.ok(!t.layoutView&&$('#shellLog').textContent.endsWith('No such file or directory'));continue}
   shellSubmit('pahole -C stats '+file);assert.ok(shellGuide(t).includes(cmd));
   shellSubmit(cmd);
   let v=t.layoutView;assert.ok(v.raw&&layoutTiles(t).includes('start offsets in bits'));
   for(let [i,field] of v.rows[0].layout.entries()){
    assert.ok($('#shellLog').textContent.includes(field+"' type_id=1 bits_offset="+32*i));
    inspectField(0,i);assert.ok($('#fieldMatch').innerHTML.includes(32*i+' bits ÷ 8 = byte '+4*i))
   }
   let off=b==='a'?4:8;
   assert.ok(shellGuide(t).includes('./read-field '+off));
   shellSubmit('./read-field '+off);
   assert.equal(t.layoutView.rows[Number(b==='b')].value,42)
  }
  modal.close();closeTerminal()
 }
 assert.equal(before,JSON.stringify(capture()));console.log('Lab 09 raw stats BTF and byte offsets agree for both layouts and the missing object stays unavailable.')
 }


 {
 let now=dayStart(20500),blank={};
 assert.equal(seedIdeas(blank,now,true),false);
 let saved={passed:{0:true,1:true,2:true,3:true,4:true},due:{3:{at:dayStart(20503),step:1}},labStars:{0:1,1:1,2:1,3:1},defended:{0:1,1:1}};
 let original=JSON.stringify(saved);
 seedIdeas(saved,now,true);
 let plan=recallPlan(saved,now);
 assert.equal(plan.learned.length,0);assert.equal(plan.pending.length,8);
 assert.equal(plan.queue.length,6);assert.ok(!plan.queue.includes(3));
 assert.equal(JSON.stringify({...saved,quests:undefined}),original);
 let remote=JSON.parse(JSON.stringify(saved));
 assert.ok(markRecall(saved,0,0,now));assert.ok(markRecall(remote,0,2,now));
 for(let merged of [reconcile(saved,remote),reconcile(remote,saved)]){
   validSave(merged);assert.equal(merged.quests.recall0.days[0][1],2);
   assert.equal(ideaStatus(merged.quests.recall0).due,20501);
   assert.equal(Object.keys(merged.labStars).length,4);
   assert.equal(Object.keys(merged.passed).length,5);
   assert.equal(Object.keys(merged.defended).length,2)
 }
 let sim={quests:{}},total=0,max=0;
 assert.equal(reviewPacks.length,260);
 for(let i=0;i<260;i++){
  let p=reviewPacks[i];assert.equal(new Set(p.items.map(x=>x.prompt)).size,8);
  for(let q of p.items){
   assert.ok(q.sources.length&&q.sources.every(u=>u.startsWith('https://')));
   assert.equal(new Set([q.answer,...q.traps]).size,3);assert.ok(q.prompt.split(' ').length<45);
   assert.equal(q.errors.length,2)
  }
  let seq={first:20500,due:20501,days:[]};
  for(let j=0;j<7;j++){
   assert.equal(ideaStatus(seq).due,20500+returnDays[j]);assert.equal(ideaStatus(seq).learned,j>=4);
   seq.days.push([20500+returnDays[j],0,0])
  }
  assert.equal(ideaStatus(seq).due,Infinity);
  seq.days.push([20823,1,0]);assert.equal(ideaStatus(seq).learned,false);
  assert.ok(evidenceFor(i,seq).facts.every(f=>f.statements.every(Boolean)))
 }
 for(let j=0;j<730;j++){
  let day=20500+j,now=dayStart(day);
  if(j<364&&j%7<5)sim.quests[ideaKey(Math.floor(j/7)*5+j%7)]={first:day,due:day+1,days:[]};
  let plan=recallPlan(sim,now),prev=-1;
  for(let i of plan.queue){
   assert.ok(Math.floor(i/5)!==prev);prev=Math.floor(i/5);
   assert.ok(markRecall(sim,i,0,now));total++
  }
  max=Math.max(max,plan.queue.length)
 }
 assert.equal(total,1820);assert.ok(max<=6);validSave(sim);
 assert.equal(recallPlan(sim,dayStart(21230)).learned.length,260);
 console.log('Passed recall timing, seven rounds for 260 ideas, daily cap, migration, lapse and sync merge.')
 }


 {
 let old=JSON.stringify(state);
 for(let k of Object.keys(state))delete state[k];
 Object.assign(state,{passed:{},due:{},labStars:{},defended:{},skins:[],quests:{},id:0});
 save();pathHome();followPath(true);
 assert.ok(decision.card);renderDecision();let initial=decision.prompt;
 pickDecision(decision.choices.findIndex(x=>x.trap===1));assert.ok(main.innerHTML.includes('How sure'));
 assert.ok(!state.passed[0]);finishDecision(2);followPath(true);
 assert.ok(initial!==decision.prompt);assert.equal(decision.choices.length,3);
 pickDecision(decision.choices.findIndex(x=>!x.trap));finishDecision(1);
 assert.ok(state.passed[0]);assert.equal(state.quests.recall0.days.length,0);
 let decisions=0;
 for(let w of weeks)for(let j of [0,4]){
  let job={...pathJob(w,j),kind:'check'};
  let d=makeDecision(job,0);assert.ok(!d.choices.some(c=>Number.isFinite(Number(c.label))));
  for(let n=0;n<9;n++){
   let m=makeDecision(job,n);
   assert.equal(m.choices.length,3);assert.equal(m.errors.length,2);
   assert.equal(new Set(m.choices.map(v=>v.label)).size,3);
   assert.ok(m.sources.every(x=>x.startsWith('https://')));
   assert.ok(m.prompt!==makeDecision(job,n+1).prompt)
  }
  launchDecision(job);let first=decision.prompt;pickDecision(decision.choices.findIndex(x=>x.trap));finishDecision(2);
  assert.ok(!proof(w,j).solved);
  launchDecision(job);assert.ok(first!==decision.prompt);pickDecision(decision.choices.findIndex(x=>!x.trap));finishDecision(2);
  assert.ok(proof(w,j).solved);decisions++
 }
 assert.equal(decisions,104);
 for(let i=0;i<60;i++){
  let d=makeDecision({w:Math.floor(i/5),j:0,index:i,kind:'card'},0);
  assert.equal(d.choices.length,3);assert.ok(d.errors.length===2&&lessonWhy[i])
 }
 let r={first:20001,due:20002,days:[[20002,0,0],[20006,0,1],[20027,0,0]]};
 assert.ok(ideaStatus(r).learned);state.quests.recall5=r;restartIdea(5,true,20028);assert.ok(!ideaStatus(r).learned);
 let normal={first:20001,due:20002,days:[]};
 assert.equal(recallPlan({quests:{recall5:r,recall0:normal}},dayStart(20029)).queue[0],5);
 assert.equal(joinRecall(r,normal).sure,20028);
 validSave(capture());for(let k of Object.keys(state))delete state[k];Object.assign(state,JSON.parse(old));
 console.log('60 guided cards, 104 confidence-gated decisions, three choices on all retries and confident lapse priority passed.')
 }


 {
 let old=JSON.stringify(state);
 for(let k of Object.keys(state))delete state[k];
 Object.assign(state,{passed:{},due:{},labs:{},labSteps:{},labStars:{},labMemo:{},defended:{},skins:[],quests:{},id:0});
 save();
 function beginFault(){
   let correct=incidentRun.d.fault;
   incidentPredict(correct);incidentRate(1);observeIncident(0);incidentTest();chooseRepair(correct);verifyRepair(correct);
   assert.equal(incidentRun.d.phase,'cleared');openBench();assert.equal(incidentRun.d.phase,'bench')
 }
 for(let i=0;i<12;i++){
  assert.equal(fieldFaults[i].length,4);
  for(let prop of [0,5,6,7])assert.equal(new Set(fieldFaults[i].map(x=>x[prop])).size,4);
  for(let t=0;t<2;t++){
   let k=2*i+t,job=pathJob(i,t+1);
   startIncident(job);
   assert.equal(incidentRun.d.phase,'forecast');assert.ok(!main.innerHTML.includes('labAct('));
   let f=incidentRun.d.fault;incidentPredict((f+1)%4);incidentRate(2);observeIncident(1);incidentTest();chooseRepair(f);verifyRepair(f);openBench();
   assert.equal(incidentRun.d.phase,'failed');assert.ok(!state.labStars[k]);
   replaceIncident();assert.ok(incidentRun.d.fault!==f);beginFault();
   let taps=solutions[i][t];
   labAct(taps[0]);let spent=incidentRun.d.spent;
   startIncident(job);assert.equal(incidentRun.d.spent,spent);assert.equal(labTaps[0],taps[0]);
   taps.slice(1).forEach(labAct);assert.equal(incidentRun.d.phase,'done');assert.ok(state.labStars[k]);
   validSave(capture())
  }
 }
 let star=state.labStars[0];startIncident(pathJob(0,1));beginFault();labAct(2);labReset();labAct(2);labAct(2);
 assert.equal(incidentRun.d.phase,'failed');assert.equal(state.labStars[0],star);
 let stale=capture();replaceIncident();let next=capture();
 assert.equal(reconcile(next,stale).quests.outage0.time,next.quests.outage0.time);
 assert.equal(reconcile(stale,next).quests.outage0.time,next.quests.outage0.time);
 incidentRun=null;trail=null;for(let k of Object.keys(state))delete state[k];Object.assign(state,JSON.parse(old));
 console.log('48 distinct failures, 24 guided lab solves, wrong forecasts, budgets, resume, preserved stars and sync merges passed.')
 }

{
 let examples=[[["Loopback keeps a local message inside the machine","The same laptop sends internally without a cable","Local traffic stays in this computer","This is like an in house parcel that needs no truck","Messages on the same host bypass the switch","The loopback never leaves this device","The local path skips the outside network","A local order stays here without shipping","The same building uses an internal route without a van","My local scan avoids the network card"],["Loopback needs the router","Local traffic must use the cable","It always leaves the laptop on loopback","Loopback needs a cable"],["Loopback connects two programs","The same laptop has both tools","We use a local path"],["loopback local cable","internal switch router","local local stays"]],[["A port tells Linux which app should receive the message","A dock number selects the receiving team","The port is a door for a service","Each number points to a different listener","The port directs data to a socket","A bay tells a worker where to receive the box","The app listens on a port","A port identifies the receiving service on this host","The door helps the parcel reach the right department","The port number routes to the right program"],["The port chooses the laptop","Any port will reach the app","A port is only the host","The buffer picks the service"],["The port is a number","The dock has a label","A service is waiting"],["port socket service","number app port","dock door worker"]],[["UDP discards the part that does not fit","The tail of the message is gone","A short buffer cuts the UDP label","The datagram loses its tail and the rest is lost","The extra part of the box is thrown away","The envelope is too small so the rest gets scrapped","The receiver drops leftover bytes in that UDP message","The extra bytes of the label vanish","A short UDP read leaves the rest gone forever","The parcel that does not fit gets cut off"],["The next read gets the UDP tail","The UDP remainder is saved for later","UDP keeps the tail","The next call returns the missing bytes"],["UDP carries a message","The label was long","The datagram reached the app"],["udp message discarded","parcel cut lost","udp buffer gone"]],[["A send alone does not prove delivery","The sender needs a receipt to confirm it arrived","A parcel was shipped but we need a signature to confirm delivery","We sent it but the receiver might not get it","A local success cannot guarantee arrival","A send can succeed even if delivery fails","Dispatch loaded a box but has no proof of delivery","The sender cannot prove the app read the bytes","It was accepted locally but may never arrive","I shipped the order but must check for a signed receipt"],["A send guarantees delivery","A successful send proves receipt","Sending means it arrived","A local send proves delivery"],["The sender accepted it","Dispatch shipped the order","A send can succeed"],["send receipt proof","sender delivery read","shipped received"]],[["The queue keeps messages until the app reads them","A parcel waits on the shelf until we collect it","The next call takes a waiting label","The inbox holds unread messages","The queue gives one label to the next read","A pending message stays until a worker picks it","The app receives the next item in line","The next order is parked until collection","One receive takes one waiting message","The staging area holds a box until pickup"],["A queued order is already lost","One read takes all UDP messages","The queue combines them automatically","The receiver gets every message at once"],["The queue has items","The parcel is pending","The inbox is busy"],["queue read message","pending waiting read","shelf next receive"]],[["A descriptor identifies an open file","A handle tells the process which socket to read","A file descriptor is a number for an open object","This ticket points to a locker","The fd selects a connection","The process uses that number to choose a socket","An open file has a handle","A slip identifies which tool to collect","The program uses a descriptor for the socket","A ticket is linked to an open counter"],["The descriptor is the port","A handle is a permanent number","That number is never reused","A socket descriptor is a global identifier"],["A handle is a number","We have a ticket","The process started"],["descriptor socket process","ticket file fd","handle number file"]],[["A blocking call waits for data","A worker waits by an empty queue","The reader pauses until a message arrives","An empty receive will wait on this open connection","A call can sleep until more data arrives","A blocking read can stand by for input","We hold the call until more bytes come","The receive is paused by the empty socket","The worker waits for another box","A blocking call can wait when no data is ready"],["An empty queue means EOF","A blocking receive must fill all slots","An empty read immediately returns zero","An open queue always ends the call"],["It is a blocking call","The worker sees no data","The queue is empty"],["blocking queue wait","call later queue","read pause wait"]],[["A short read can mean more bytes are coming","We received fewer bytes so we read again","A partial result is not the end","I keep reading after a short chunk","Half a box can mean there is another box left","A small read can be followed by more","A positive read does not mean the transfer is finished and I continue","The rest can arrive later after a partial read","Some bytes came so we keep going","After a short read there may be another one"],["A short read means EOF","A partial result proves the end","Fewer bytes means the end","The stream is over after a short read"],["It was a partial read","We saw fewer bytes","A short chunk came"],["short more read","partial eof again","bytes keep later"]],[["TCP needs a length to separate records","A stream may combine two writes","The reader needs a delimiter between messages","We use a header to split the commands","A separator lets workers divide boxes on the belt","TCP can split one write across reads","The app uses framing for a stream","Several labels can arrive together","A length tells us where a message ends","A marked line can separate parcels on a belt"],["TCP keeps message boundaries","The stream guarantees boundaries","Messages are always separate in TCP","A read equals a write on TCP"],["TCP delivers data","Messages arrive in order","A stream has bytes"],["tcp length bytes","stream split commands","belt labels rule"]],[["A zero result after draining a closed stream means EOF","The sender shut down and a read returns zero","When no more bytes remain a zero read shows the end","A positive size receive returns zero once the stream is done","EOF arrives after queued data is drained","The sender has finished and a read gets 0","A clean end gives a zero return","The worker gets zero when the line is closed and drained","The peer has stopped sending and we see EOF","When all bytes are gone after close the next read returns zero"],["A short read means EOF","Zero means wait for more","EOF is a temporary pause","A zero read proves both sides stopped"],["The reader got zero","The peer closed","We saw EOF"],["zero close eof","empty bytes end","drained eof zero"]],[["Linux maps a virtual address to physical memory","The address gets translated into a RAM location","Page tables map what a program sees to real memory","A virtual number points through a table to storage","The app uses an address that maps to a real place","The bin label tells us which shelf to visit","Linux translates a logical address to a physical one","A table shows which spot a program means","A virtual location is mapped to a frame","A warehouse label points to a real shelf"],["The virtual address is always physical","A program address is already a RAM address","Linux uses one fixed offset on all addresses","All addresses are physical"],["The program sees a number","The virtual address exists","A program runs here"],["address memory table","virtual translate ram","label shelf map"]],[["Two programs can use one number for different data","Each process has its own view","Apps have separate memory maps","One warehouse has its own bin numbers","A program can have a private address space","Both rooms can use the same label for different things","Two processes may point to distinct physical pages","The apps can keep unrelated records at one address","Each company uses its own numbered shelves","A process is isolated from another process"],["Processes must share equal addresses","Two apps always share storage","Matching addresses are always identical across programs","Apps with matching numbers have the same data everywhere"],["An app runs on Linux","The process has memory","Both buildings have labels"],["app private space","process address different","warehouse own number"]],[["The offset counts bytes from the start","I add a distance to the base address","We count steps from the first shelf","A byte displacement is relative to the record","The offset tells how far from the beginning","The field starts a few bytes from the base","Count slots from the first bin","The byte offset measures distance from the origin","A field moves when its offset from the start changes","The record begins at a base and I add the offset"],["An offset is always absolute","The offset is always from the page","A displacement is measured from the end","The offset is the absolute address"],["The offset changed","A distance is four","We count bytes"],["offset base bytes","distance start position","record offset count"]],[["The exclusive end is one beyond the last byte","The end points outside so I cannot read there","The last valid byte is before the limit","I stop before reading the boundary","The fence is beyond the last shelf","The end is not a usable position","The last slot comes before the stop sign","We never read past the limit","The region ends before that pointer","The last byte is one less than the end"],["The end is readable","The end is the last byte","A range includes the end","We can read that position at the exclusive end"],["This is the end","There is a boundary","A stop marks the range"],["boundary last before","end beyond limit","stop last position"]],[["Both pages need read access","A load can fault when the next page is protected","The second block must be readable","We check the permission for each page","A locked room can block a crossing","You need access on both sides","Crossing into a protected zone can fail","The next page needs a mapping and permission","The read can fail in the second section","A page may be inaccessible even when the first one works"],["The first permission covers both pages","It always wraps to the previous page","We only check the first page","The next page is automatically readable"],["A read crosses a page","The next block exists","There is a second room"],["page protection fault","block access page","second permission read"]],[["A full receive ring can drop packets","The adapter has limited room for new frames","A queue can overflow in a burst","The dock loses arrivals when it fills up","The card can miss frames if space runs out","Inbound work may exceed capacity","A receive queue has finite space","The ring can fill before the reader catches up","A full dock can reject more trucks","The adapter runs out of space under load"],["The receive ring is unlimited","The queue cannot overflow","The adapter has always enough room","There is no limit on this dock"],["The adapter is active","We have a queue","There is a receiving dock"],["rx ring full","queue space capacity","dock full frame"]],[["A poll has a budget to leave time for others","NAPI limits work per turn","The driver caps packets in a round","Each batch has a maximum","A shift has a quota so others get a turn","Polling stops at the allowance","NAPI shares time with other work","Each turn can process up to a limit","The budget limits how much one driver handles","A poll has a cap on receive work"],["A poll must empty the whole queue","NAPI is unlimited","Each round drains everything","The driver drops the rest after a poll"],["NAPI handles packets","A poll is running","The driver is active"],["napi poll cap","driver round limit","batch quota poll"]],[["A cloned skb can share the original bytes","Metadata points to the same data","Two descriptions can refer to one payload","The new descriptor still points at the original data","Two slips can describe the same box","Two tags can share one parcel","Packet details can be separate while storage is shared","The paperwork points to the same load","The skb refers to storage outside the description","A label can point to the same parcel"],["An skb always copies the payload","A new descriptor duplicates every byte","The metadata has all bytes inside","The clone must copy every byte of storage"],["An skb describes a packet","The label was printed","We have a descriptor"],["skb metadata share","label payload data","description storage skb"]],[["The Ethernet type uses network order","The type field puts the high byte first","The protocol number uses big endian order","We convert the field from network order","The type puts its most significant byte first","EtherType is encoded in big endian","The protocol field needs a byte swap on a little endian host","The type is in wire order","We read 08 first because it is the high byte","The number follows network order"],["The type uses low byte first","EtherType is little endian on the wire","The field is always host order","The protocol type is a port number"],["It is a type field","The number identifies IPv4","A protocol has a value"],["type byte order","network order field","high byte ethertype"]],[["RSS can steer a flow to one queue","A connection can overload one worker","A hash chooses a receive queue","The same flow keeps using one lane","One truck route can fill one dock","Traffic can concentrate on one core","One queue may get the busiest stream","A single processor can receive one heavy flow","The hash picks a lane for a connection","Each flow can land on a different queue"],["RSS spreads every flow always evenly","Every packet rotates through the queues","RSS is always round robin","Traffic is always balanced across workers"],["The traffic is busy","One connection runs","The hash is computed"],["rss hash queue","connection processor flow","truck lane route"]]];
 let total=0;
 for(let [i,groups] of examples.entries()){
  assert.equal(new Set(groups.flat()).size,20);
  for(let [g,samples] of groups.entries())for(let answer of samples){
   total++;
   let grade=judgeOwn(i,answer);
   assert.equal(grade==='fits',!g, answer);
   if(g===3)assert.equal(grade,'list')
  }
 }
 assert.equal(total,400);assert.equal(wordRules.length,260);
 assert.ok(wordRules.every(x=>x[0]&&x[1]&&x[2]));
 assert.equal(judgeOwn(0,'Loopbak stays on this computer'),'fits');
 assert.equal(judgeOwn(1,'A port helps the listner receive data'),'fits');
 assert.equal(judgeOwn(3,'I think our shift is getting faster'),'unsure');
 let old=JSON.stringify(state);
 for(let k of Object.keys(state))delete state[k];
 Object.assign(state,{passed:{0:true},due:{},labStars:{},defended:{},skins:[],quests:{},id:0});
 trail={guided:true};save();assert.equal(teachDue(),0);followPath(true);assert.equal(screen,'explain');
 let privateMarker='myprivatephrase';
 $('#ownInput').value=privateMarker+' local cable';readOwn();assert.equal(tutor.tries,1);
 assert.ok($('#ownAsk').textContent.includes('because'));readOwn();assert.equal(screen,'outcome');
 assert.equal(ideaStatus(state.quests.recall0).due,localDay()+1);
 assert.ok(!JSON.stringify(capture()).includes(privateMarker));assert.ok(!JSON.stringify(storage).includes(privateMarker));
 assert.equal(teachDue(),-1);explainIdea(0);$('#ownInput').value='I think the situation is different today';readOwn();assert.equal(tutor.alt.length,3);
 ownPick(tutor.alt.findIndex(x=>!x.k));rateOwn(1);assert.equal(screen,'outcome');
 let completed=capture();state.quests.recall0.teach=1;let pending=capture();assert.equal(reconcile(pending,completed).quests.recall0.teach,2);
 validSave(completed);
 for(let k of Object.keys(state))delete state[k];Object.assign(state,JSON.parse(old));
 console.log('400 local teach-back examples, misspellings, ambiguity, retry, storage, schedule and merge passed.')
 }

 {
 let old=JSON.stringify(state);
 for(let k of Object.keys(state))delete state[k];
 Object.assign(state,{passed:{},due:{},labs:{},labSteps:{},labStars:{},labMemo:{},defended:{},skins:[],quests:{},id:0});
 save();pathHome();
 assert.equal(dockCases.length,260);assert.equal(dockStory.length,12);
 for(let row of dockCases)assert.ok(row.length===6&&row.every(Boolean)&&row[0]!==row[5]);
 for(let slot of [0,1]){
  if(!slot)dockNext();else extraDuty();
  assert.equal(dutyNow().phase,'in');clockIn();
  assert.equal(decision.i,slot);
  renderDecision();pickDecision(decision.choices.findIndex(x=>!x.trap));finishDecision(2);
  dockNext();assert.equal(screen,'explain');
  $('#ownInput').value=slot?'The port selects the right service':'Loopback stays on this computer';readOwn();dockNext();
  assert.equal(dutyNow().phase,'clues');chooseDock(slot);assert.equal(dutyNow().phase,'clues');
  inspectDock(0);pathHome();dockNext();assert.equal(dutyNow().seen,1);
  chooseDock((slot+1)%5);proveDock(slot);rateDock(1);assert.equal(dutyNow().phase,'again');
  dutyMove('again',{phase:'clues',seen:0});inspectDock(1);chooseDock(slot);proveDock(slot);rateDock(2);
  assert.equal(dutyNow().phase,'fixed');let previous=capture();clockOut();
  assert.equal(dutyRecords().length,slot+1);assert.equal(dutyNow().phase,'out');
  let now=capture();validSave(now);
  assert.equal(dutyNow(reconcile(previous,now)).phase,'out');assert.equal(dutyNow(reconcile(now,previous)).phase,'out')
 }
 extraDuty();dockNext();assert.equal(dutyRecords().length,2);assert.equal(Object.keys(state.passed).length,2);
 let day=localDay();
 for(let j of [0,1]){
  let d=dutyNow(state,day);
  let k=dutyKey(day,j);state.quests[dutyKey(day-1,j)]={...state.quests[k],day:day-1};delete state.quests[k];
  state.quests[ideaKey(j)].reset=day-1
 }
 dockNext();assert.ok(dutyNow().returning);clockIn();assert.equal(screen,'warm');
 assert.ok(main.innerHTML.includes('Warm-up'));
 for(let k of Object.keys(state))delete state[k];Object.assign(state,JSON.parse(old));trail=null;
 console.log('Two Dock 7 shifts, evidence, repairs, resuming, daily limit, due fault and merged clock-out passed.')
 }


 {
 let r={first:20450,due:20451,days:[]},earned=0;
 for(let [j,n] of returnDays.entries()){
  r.days.push([20450+n,0,0]);let v=creditForRecall(r);
  assert.equal(v.latest,[5,15,35,35,90,90,90][j]);earned+=v.latest;assert.equal(v.total,earned)
 }
 r.days.push([20780,1,1]);assert.equal(creditForRecall(r).total,earned);
 let old=JSON.stringify(state);for(let k of Object.keys(state))delete state[k];
 Object.assign(state,{passed:{1:true,2:true},due:{},labStars:{},defended:{},skins:[],quests:{},id:0});
 save();let day=localDay();state.quests.recall1.due=day;save();dockNext();clockIn();assert.equal(screen,'warm');
 assert.ok(blitzSeconds()<=60&&blitzSeconds()>0);
 answerWarm(warmTask.choices.findIndex(c=>c.id===warmTask.i));rateWarm(1);assert.ok(main.innerHTML.includes('recallLight'));
 dockNext();assert.equal(screen,'duty');assert.ok(main.innerHTML.includes('Packet Shift'));
 let d=dutyNow();let result=freightRead(makeFreight(d.parcel,d.seed));guessPacket(result.event);packetSure(1);
 assert.ok(dutyNow().predicted&&state.quests.packetReader);validSave(capture());
 assert.ok(main.innerHTML.includes('Next →'));dockNext();assert.equal(screen,'decision');
 assert.equal(weeklyShifts({quests:{dock21000_0:{day:21000,phase:'out'}}},21000),1);
 assert.equal(weeklyShifts({quests:{dock21000_0:{day:21000,phase:'out'}}},21007),0);
 for(let k of Object.keys(state))delete state[k];Object.assign(state,JSON.parse(old));trail=null;
 console.log('Blitz uses due material, Packet Shift predicts before action, 30-day memory XP and weekly totals passed.')
 }


 {
 let before=JSON.stringify(state),savedBefore=JSON.stringify(storage);
 focusMode();let b=routerBoard;
 assert.ok(inPause()&&b.until>Date.now()+178000);
 let layouts=new Set();
 for(let j=0;j<250;j++){
  let old=b.target;
  layouts.add([b.gate,b.gateRow,b.target,b.pair,b.goal,b.wide].join());
  for(let k=0;k<6&&b.x!==b.gate;k++)laneMove(Math.sign(b.gate-b.x));
  laneMove(2);assert.ok(b.y>b.gateRow);
  for(let k=0;k<6&&b.x!==b.target;k++)laneMove(Math.sign(b.target-b.x));
  if(b.pair[0]!==b.goal[0])laneMove(0);laneMove(2);
  assert.ok(b.target!==old);assert.equal(b.y,0)
 }
 assert.ok(layouts.size>100);laneTick(b.until);assert.equal(routerBoard,null);
 assert.ok($('#breather').innerHTML.includes('One question'));
 laneQuestion();laneExplain(true);closeRide();
 assert.equal(JSON.stringify(state),before);assert.equal(JSON.stringify(storage),savedBefore);
 $('#devicePlan').value='test plan only on device';writeIntention();
 assert.equal(readIntention(),'test plan only on device');assert.ok(!JSON.stringify(capture()).includes('test plan only'));
 delete storage[planStore];$('#devicePlan').value='';
 console.log('250 routed pairs, three-minute end, local-only plan, unchanged save, storage and pause checks passed.')
 }


 {
 let old=JSON.stringify(state);
 for(let k of Object.keys(state))delete state[k];
 Object.assign(state,{passed:{},due:{},labStars:{},defended:{},skins:[],quests:{},id:0});
 save();pathHome();homeContinue();assert.equal(screen,'exam');
 let today=localDay(),prompts=new Set([...reviewPacks.flatMap(p=>p.items.map(v=>v.prompt)),...cardItems.map(l=>l[0]),...weekItems.map(l=>l[1]),...dockCases.flat()]);
 for(let n of [0,1,2]){
  assert.equal(examDue(),n);openExam();assert.equal(heldOut[n].length,20);
  for(let j=0;j<20;j++){
   let e=heldOut[n][j];assert.equal(e.i,heldOut[0][j].i);
   assert.ok(e.sources.every(u=>u.startsWith('https://')));assert.ok(!prompts.has(e.q));prompts.add(e.q);
   assert.equal(new Set(e.options).size,3);assert.ok(e.q.split(' ').length<45);
   if(j===5){let snapshot=capture();pathHome();homeContinue();openExam();assert.equal(examView.j,5);assert.equal(JSON.stringify(snapshot),JSON.stringify(capture()))}
   examChoice(examView.choices.findIndex(x=>x.k===(j%2)));
   assert.ok(main.innerHTML.includes('How sure'));examRate(1);
   if(j<19){assert.equal(scoreExam(resultFor(n)),null);assert.equal(screen,'exam')}
  }
  assert.equal(screen,'memory');assert.equal(scoreExam(resultFor(n)),10);
  validSave(capture());let finish=capture(),unfinished=capture();unfinished.quests['snapshot'+n].results.pop();unfinished.quests['snapshot'+n].end=null;
  assert.equal(scoreExam(resultFor(n,reconcile(unfinished,finish))),10);
  if(!n){
   assert.equal(examDue(state,today+29),-1);assert.equal(examDue(state,today+30),1);
   resultFor(0).end=today-30
  }else if(n===1){
   assert.equal(examDue(state,today+59),-1);assert.equal(examDue(state,today+60),2);
   resultFor(0).end=today-90
  }
 }
 assert.equal(examDue(),-1);assert.equal(memoryReport().total,0);
 let fake={quests:{}};
 for(let i=0;i<3;i++)fake.quests[ideaKey(i)]={first:20001,due:20002,days:[[20030,0,i],[20031,i,i],[20032,0,i]]};
 assert.equal(memoryReport(fake,20030).total,0);
 assert.equal(memoryReport(fake,20032).correct,1);assert.equal(memoryReport(fake,20032).total,3);
 for(let k of Object.keys(state))delete state[k];Object.assign(state,JSON.parse(old));
 console.log('60 unique held-out questions, matched coverage, dates, no interim results, resuming and 30-day first attempts passed.')
 }

{
 const allPrompts=new Set();
 let maxWords=0;
 for(let i=0;i<260;i++){
   const p=reviewPacks[i];
   if(i>=60)assert.equal(p.name,({72:'Independent lookup results',75:'Reserve space',76:'Reservation failure',77:'Submit a record',78:'Discard a record',79:'Finalize exactly once'})[i]||ideaBank[i][0]);
   let rec={first:20500,due:20501,days:[]};
   for(let j=0;j<8;j++){
    const item=p.items[j];
    assert.ok(!allPrompts.has(item.prompt),item.prompt);allPrompts.add(item.prompt);
    maxWords=Math.max(maxWords,item.prompt.split(' ').length);
    assert.ok(item.errors.every(e=>e.length>12));
    if(j===7)rec.days.push([20823,1,0]);
    let day=j===7?20824:20500+returnDays[j];
    let task=reviewTask(i,rec,day);
    assert.equal(task.prompt,item.prompt);
    assert.equal(task.choices.find(x=>x.id===i).label,item.answer);
    if(j<7)rec.days.push([day,0,0]);
   }
 }
 assert.equal(allPrompts.size,2080);assert.ok(maxWords<45);
 console.log('Verified 2080 distinct prompts, stage routing, answer keys and later idea identities.')
}
{
 let seen=new Set(reviewPacks.flatMap(p=>p.items.map(q=>q.prompt)));
 for(let i=0;i<260;i++){
  for(let trap of [1,2]){
   let k=ideaKey(i),data={quests:{[k]:{first:20500,due:20501,days:[]}}},copy=JSON.parse(JSON.stringify(data));
   assert.ok(markRecall(data,i,1,dayStart(20501),trap));
   for(let merged of [reconcile(data,copy),reconcile(copy,data)]){
    validSave(merged);assert.equal(reviewStage(merged.quests[k]),7+trap)
   }
   let q=reviewTask(i,data.quests[k],20502);
   assert.equal(q.stage,7+trap);assert.ok(!seen.has(q.prompt));seen.add(q.prompt);
   assert.ok(q.prompt.split(' ').length<45);assert.equal(new Set(q.choices.map(c=>c.label)).size,3);
   assert.ok(q.sources.length&&q.errors.length===2);
   assert.ok(markRecall(data,i,1,dayStart(20502),trap));
   assert.equal(reviewStage(data.quests[k]),7);
   assert.ok(markRecall(data,i,2,dayStart(20503)));
   assert.equal(reviewStage(data.quests[k]),0);
   assert.ok(markRecall(data,i,0,dayStart(20504)));assert.equal(reviewStage(data.quests[k]),1);
   assert.ok(!data.quests[k].follow)
  }
 }
 assert.equal(seen.size,2600);
 console.log('520 targeted retries, ordinary and hint resets, no immediate repetition and both merge orders passed.')
}

{
 const index = reviewPacks.findIndex(pack => pack.name === 'Cumulative count');
 assert.equal(index, 131);
 const correct = 'Sum disjoint bins through the cutoff, or read the matching cumulative count';
 const wrong = 'Sum all cumulative counts through the cutoff';
 assert.ok(auditSets[index].includes(correct + '/' + wrong));
 assert.ok(auditSets[index].includes('Cumulative count — ' + correct + '/Cumulative count — ' + wrong));
 let sawCorrect = false, sawWrong = false;
 for (let length = 1; length <= 180; length++) {
  const review = {reset: 1, days: Array(length)};
  for (const fact of evidenceFor(index, review).facts) {
   fact.statements.forEach((statement, slot) => {
    const note = statement.replace(/^Cumulative count — /, '');
    if (note === correct) {
     assert.ok(fact.correct & (1 << slot));
     sawCorrect = true;
    }
    if (note === wrong) {
     assert.equal(fact.correct & (1 << slot), 0);
     sawWrong = true;
    }
   });
  }
 }
 assert.ok(sawCorrect && sawWrong);
 console.log('Week 27 classifies disjoint and cumulative histogram counts correctly.');
}

{
 const item = (week, idea, stage) => followupItem((week - 1) * 5 + idea, stage);
 const direction = item(34, 1, 7);
 assert.match(direction.prompt, /B takes longer than A/);
 assert.deepEqual([direction.answer, ...direction.traps], ['Positive', 'Negative', 'Zero']);

 const swap = item(35, 2, 2);
 assert.match(swap.prompt, /nonzero gap/);
 assert.equal(swap.answer, 'Only the selected one');

 const miss = item(42, 0, 4);
 assert.match(miss.prompt, /shows the key is absent/);
 assert.equal(miss.answer, 'A null result from the helper');
 assert.ok(miss.traps.includes('A valid pointer holding zero'));

 const ringOrder = item(44, 1, 8);
 assert.match(ringOrder.prompt, /opposite sequence from their claims/);
 assert.equal(ringOrder.answer, 'Order of successful reservations');

 const matching = item(50, 1, 2);
 assert.equal(matching.answer, 'Spread of matched differences');
 assert.deepEqual(matching.traps, ['Difference of the group means', 'Average of the group means']);
 assert.match(item(50, 4, 0).errors[0], /underlying effect could go either way/);

 const design = item(51, 4, 4);
 assert.equal(design.answer, 'Fix A in the preferred slot');
 const fairSwap = item(51, 1, 9);
 assert.equal(fairSwap.answer, 'Draw fairly inside each pair');

 const facts = [
  [166, 'Subtraction order controls the sign of a nonzero contrast'],
  [172, 'Swapping labels reverses a nonzero paired gap’s sign'],
  [207, 'The position just after a read may equal the exclusive end'],
  [249, 'The effect’s direction is unclear when the interval spans both signs'],
  [256, 'For candidate minus baseline delay, the upper endpoint is least favorable']
 ];
 for (const [index, expected] of facts) {
  let found = false;
  for (let length = 1; length <= 180; length++) {
   const notes = evidenceFor(index, {reset: 1, days: Array(length)}).facts;
   for (const note of notes) note.statements.forEach((statement, slot) => {
    if (statement === expected || statement === reviewPacks[index].name + ' — ' + expected) {
     assert.ok(note.correct & (1 << slot), statement);
     found = true;
    }
   });
  }
  assert.ok(found, expected);
 }
 console.log('Weeks 34–52 corrected recovery, retry, answer and evidence cases passed.');
}
`);
