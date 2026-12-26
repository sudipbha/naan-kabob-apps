const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>')[1].split('</script>')[0];
let storage={},localStorage={getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v};
const matchMedia=()=>({matches:true}),cancelAnimationFrame=()=>{},requestAnimationFrame=()=>1;
const drawing=new Proxy({},{get:()=>()=>({addColorStop(){}})});
const node=()=>({getContext:()=>drawing,clientWidth:1000,clientHeight:300,isConnected:true,close(){},showModal(){},querySelectorAll:()=>[],classList:{add(){}},querySelector:()=>node(),scrollIntoView(){},focus(){},remove(){},style:{},value:12});
const window={addEventListener(){},scrollTo(){}}, pool={},document={querySelector:s=>pool[s]??=node(),createElement:node,addEventListener(){}};
eval(src+`
assert.equal(levels.length,12);assert.equal(labs.length,12);
for(let i=0;i<60;i++){
 start(i);assert.equal(levels[lev].length,8);assert.ok(q[4]);assert.ok(answers.length);
 hint();pin();pin();let input=node();input.valueAsNumber=-7;answer(1,input);assert.equal(result,false);advance();
 if(q[5]==='order')answers.forEach((v,i)=>answer(i,node()));else {input.valueAsNumber=Number(answers[0]);answer(0,input)}
 assert.equal(result,true);assert.equal(xp(),(i+1)*25);advance();
}
for(let i=0;i<6;i++){trial(i);$('#expr').value='p + 0 > end';checkExpr();assert.equal((state.guards||[]).length,i);$('#expr').value='p + '+(cases[i][0]+cases[i][1])+' > end';checkExpr();assert.equal(state.guards.length,i+1)}
for(let n=0;n<6;n++){routeLab(n);let [,,y,other,o]=routes[n];assert.ok(fixtures(n,o+1,y,other).every(t=>t.ok));assert.ok(!fixtures(n,o+1,y==='PASS'?'TX':'PASS',other).every(t=>t.ok));if(o){assert.ok(fixtures(n,o,y,other).some(t=>t.got==='OOB'));assert.ok(!fixtures(n,o+2,y,other).every(t=>t.ok))}}
shortRun();assert.equal(list.length,3);assert.equal(new Set(list).size,3);console.log('6 packet lab cases, boundary tests, 6 workshop cases and sprint passed');
go('map');plan();go('labs');for(let i=0;i<12;i++){selectSector(i);openLab(i);state.notes[i]='lab';recordLab(i)}
go('codex');findTerms('xdp');bench();sources();settings();go('play');blitzIntro();blitz(true);for(let i=0;i<5;i++)hit(task,node());assert.equal(score,5);assert.equal(state.id,0);assert.equal(xp(),1500);assert.equal(Object.keys(state.labs).length,12);assert.equal(JSON.parse(storage[key]).passed[59],true);console.log(terms.length+' terms, 60 retry and pass paths, 12 labs, blitz, map, dialog and save checks passed.');
`);
