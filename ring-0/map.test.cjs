// Checks for the Big Map. Run from this folder: node map.test.cjs
// It borrows the fake browser from the top of smoke.cjs, so both files test the same page.
const fs=require('node:fs');
const top=fs.readFileSync(__dirname+'/smoke.cjs','utf8').split('\neval(src+`')[0].replace("process.argv[2]||'index.html'",'__dirname+"/index.html"');
const checks=String.raw`
let wipe=()=>{for(let k of Object.keys(state))delete state[k];Object.assign(state,{id:0,passed:{},defended:{},defenseDraft:{},due:{},quests:{},labs:{},labSteps:{},labStars:{},labMemo:{},research:{},study:{},activity:{},sessionLog:{},notes:{}})};
let ids=mapStops.map(s=>s[0]);
assert.ok(mapHomes.length>=120&&mapHomes.length<=260);assert.equal(new Set(ids).size,ids.length);
for(let [i,[id,why]] of mapHomes.entries()){assert.ok(ids.includes(id),'stop '+i);assert.ok(why.length>20&&why.split(' ').length<=18,'sentence '+i)}
for(let id of ids)assert.ok(mapHomes.some(h=>h[0]===id),'empty stop '+id);
for(let id of ['',...ids])assert.ok(!/NaN|undefined|null/.test(mapArt({at:id,from:'wire',tap:'openMap'})),id);
console.log(mapHomes.length+' ideas have a place and a reason on the map.');

wipe();let before=JSON.stringify(state.quests);
for(let i=0;i<Math.min(senseRows.length,mapHomes.length);i++)for(let id of ids){
 screen='decision';mapIntro(i);assert.ok(!main.innerHTML.includes('Zoom in'));
 guessStop('nowhere');assert.equal(bigMapNow.pick,null);
 guessStop(id);let hit=mapHomes[i][0]===id;
 assert.equal(main.innerHTML.includes('Good eye'),hit);assert.equal(main.innerHTML.includes('here instead'),!hit);
 assert.ok(main.innerHTML.includes('Zoom in'));guessStop('app');assert.equal(bigMapNow.pick,id)
}
assert.equal(JSON.stringify(state.quests),before);console.log('Guesses are never saved, scored or changed by a second tap.');

state.quests[ideaKey(2)]={first:localDay()-3,due:localDay()+1,days:[]};mapIntro(2);
assert.ok(main.innerHTML.includes('Zoom in')&&!main.innerHTML.includes('Good eye'));
assert.deepEqual(mapMet('socket'),[2]);console.log('An idea already met goes straight to its place.');

{let last=mapHomes.length,had=senseRows[last];senseRows[last]??=senseRows[0];let real=senseFrame;senseFrame=()=>({svg:'<svg></svg>'});screen='decision';mapIntro(last);senseFrame=real;assert.ok(main.innerHTML.includes('zoomSense()')&&!main.innerHTML.includes('guessStop'));if(!had)senseRows.length=Math.min(senseRows.length,last);console.log('A scene without a map place still opens.')}
wipe();let day=localDay();holdDuty({day,slot:0,w:0,j:0,id:0,repair:0,phase:'in',seen:0,round:0});
showClock(dutyNow());assert.ok(main.innerHTML.includes('enterShift()'));enterShift();assert.equal(dutyNow().phase,'in');assert.ok(main.innerHTML.includes('nextTour()'));
for(let k=0;k<mapRide.length;k++){assert.ok(!state.quests.bigMap);nextTour()}
assert.equal(dutyNow().phase,'in');nextTour();
assert.equal(state.quests.bigMap,true);assert.equal(dutyNow().phase,'work');console.log('The tour runs once and then clocks in.');
wipe();holdDuty({day,slot:0,w:0,j:0,id:0,repair:0,phase:'in',seen:0,round:0});mapTour();for(let k=0;k<mapRide.length;k++)nextTour();
delete state.quests[dutyKey(day,0)];nextTour();assert.equal(dutyNow().phase,'in');assert.ok(main.innerHTML.includes('enterShift()'));enterShift();assert.equal(dutyNow().phase,'work');console.log('Finishing the tour after midnight opens the new shift.');
let mine=capture();validSave(mine);
let older=JSON.parse(JSON.stringify(mine));delete older.quests.bigMap;
assert.ok(reconcile(mine,older).quests.bigMap&&reconcile(older,mine).quests.bigMap);validSave(reconcile(older,mine));
console.log('The tour flag saves and syncs, also with a device that has not seen it.');
`;
eval(top+'\neval(src+checks)');
