// Real Linux: a small, separate computer that runs inside this page (v86). Loaded only when it's opened.
// tools/ring0/linux/ builds the Linux itself. SOURCES.txt lists what's inside.
const linuxVersion='1';
const linuxSteps=[
 {name:'Open a door',about:'Ports and sockets',steps:[
  ['A port is a door number. Let’s see which doors are open on this computer.','doors',/No doors are open|\nDoor \d/,'None. Nothing is listening, so nobody can get in.'],
  ['Now put a program behind door 9000. It sends back whatever it gets.','nc -lk -p 9000 -e cat &\ndoors',/\nDoor 9000 is open/,'Door 9000 is open, and nc is the program behind it. The spot where it waits is called a socket.'],
  ['Send the word hello to door 9000.','echo hello | nc -w 1 127.0.0.1 9000',/\nhello/,'It came back. Your word went through the door, and the program behind it sent it right back.'],
  ['Now send the same word to door 8000. Nobody is listening there.','echo hello | nc -w 1 127.0.0.1 8000 || echo "Turned away"',/\nTurned away/,'Linux turned it away. A door only works when a program is listening behind it.'],
  ['Two visitors come to door 9000 at the same time. What will you see?','visitors',/socket 2: visitor/,'One door, two sockets. With TCP, every visitor gets a socket of their own.']]},
 {name:'Find the real racks',about:'Pages and frames',steps:[
  ['A program thinks its memory sits in a neat row. Let’s see where one really sits. This is sh, the program that reads what you type.','racks sh',/\n\d+ +\d+\r?\n\d+ +\d+/,'On paper, the pages are side by side. The frames are the real racks in RAM, and they jump around.'],
  ['Now start the same program twice. It’s called sleep, and all it does is wait.','sleep 500 & sleep 500 &\nracks sleep',/different[\s\S]*shared/,'Same page numbers, two programs. Their own data sits in different racks, so they can’t wreck each other’s. The program’s code is the same for both, so Linux keeps one copy and they share it.']]},
 {name:'Watch packets arrive',about:'TCP and UDP',steps:[
  ['Put a watcher at door 9000. It writes down every packet that goes in or out.','packets &',/Watching door 9000/,'The watcher is ready. Nothing has moved yet.'],
  ['Send the word hello with TCP, and count the packets.','echo hello | nc -w 1 127.0.0.1 9000',/bytes of data[\s\S]*done sending[\s\S]*done sending/,'All that for one word. TCP knocks first, says “got it” along the way, and tells the other side when it’s done.'],
  ['Now send the same word with UDP.','echo hello | nc -u -w 1 127.0.0.1 9000',/\n[^\n]*UDP, 6 bytes/,'Just one packet. No knock, no “got it”, no goodbye. If it gets lost, nobody tells you.']]}
];
const linuxTry=['doors','ps','racks sh','free -m','ls /','ss -ltnp','try'];
let linuxBox,linuxTermUI,linuxHolder,linuxOut='',linuxReady=false,linuxNote='',linuxAt=null,linuxTurn=0,linuxMute=0,linuxCols=0;

const linuxDone=()=>{try{return JSON.parse(localStorage.getItem('ring0.linux'))||{}}catch{return {}}};
const linuxFile=name=>new URL('linux/'+name,location.href).href;

// Downloads once, then keeps the files on this device.
async function linuxGet(name,seen){
 let url=linuxFile(name),store=null,hit=null;
 try{store=await caches.open('ringzero-linux-'+linuxVersion);hit=await store.match(url)}catch{}
 if(hit)return hit.arrayBuffer();
 let r=await fetch(url);if(!r.ok)throw Error('download '+r.status);
 let parts=[],size=0;
 if(r.body?.getReader){
  for(let reader=r.body.getReader();;){let {done,value}=await reader.read();if(done)break;parts.push(value);size+=value.length;seen(value.length)}
 }else{let all=new Uint8Array(await r.arrayBuffer());parts.push(all);size=all.length;seen(size)}
 let all=new Uint8Array(size),at=0;for(let p of parts){all.set(p,at);at+=p.length}
 try{await store?.put(url,new Response(all.slice().buffer))}catch{}
 return all.buffer
}
const linuxScript=name=>new Promise((yes,no)=>{let s=document.createElement('script');s.src=linuxFile(name);s.onload=yes;s.onerror=()=>no(Error('download '+name));document.head.append(s)});

function linuxSays(text){linuxNote=text;let n=$('#linuxNote');if(n){n.textContent=text;n.hidden=!text}for(let b of document.querySelectorAll('.linuxRun'))b.disabled=!linuxReady}

async function linuxStart(){
 if(linuxBox){linuxBox.run?.();return linuxSays(linuxNote)}
 let mine=linuxBox={};linuxReady=false;linuxOut='';linuxMute=linuxCols=0;linuxSays('Getting Linux ready…');
 try{
  try{for(let k of await caches.keys())if(k.startsWith('ringzero-linux-')&&k!=='ringzero-linux-'+linuxVersion)await caches.delete(k)}catch{}
  if(!window.Terminal){let l=document.createElement('link');l.rel='stylesheet';l.href=linuxFile('xterm.css');document.head.append(l);await linuxScript('xterm.js')}
  if(!window.V86)await linuxScript('libv86.js');
  let got=0,total=13.8e6,seen=n=>{got+=n;if(linuxBox===mine)linuxSays('Downloading Linux, only this once: '+Math.min(99,Math.round(100*got/total))+'%')};
  let [wasm,bios,vga,kernel,disk]=await Promise.all(['v86.wasm','seabios.bin','vgabios.bin','vmlinuz','initrd.xz'].map(n=>linuxGet(n,seen)));
  if(linuxBox!==mine)return;
  linuxSays('Waking up Linux. This takes about 10 seconds, longer on a phone.');
  linuxHolder=document.createElement('div');linuxHolder.className='linuxScreen';
  // Keys typed here belong to Linux, not to the game's shortcuts.
  for(let k of ['keydown','keyup','keypress'])linuxHolder.addEventListener(k,e=>e.stopPropagation());
  linuxTermUI=new Terminal({fontSize:13,rows:13,cols:44,convertEol:false,cursorBlink:true,scrollback:800,theme:{background:'#0b0d1a',foreground:'#d9deff',cursor:'#5affc5'}});
  linuxPlace();linuxTermUI.open(linuxHolder);
  // Safari can lose v86's clock worker if its file is released straight away, and then Linux never starts.
  if(!URL.lateRelease){let release=URL.revokeObjectURL.bind(URL);URL.lateRelease=true;URL.revokeObjectURL=u=>{setTimeout(()=>release(u),10000)}}
  let box=linuxBox=new V86({memory_size:128<<20,vga_memory_size:2<<20,autostart:true,disable_keyboard:true,disable_mouse:true,disable_speaker:true,
   wasm_fn:async env=>(await WebAssembly.instantiate(wasm,env)).instance.exports,
   bios:{buffer:bios},vga_bios:{buffer:vga},bzimage:{buffer:kernel},initrd:{buffer:disk},
   cmdline:'console=ttyS0 quiet tsc=reliable mitigations=off random.trust_cpu=on nokaslr'});
  mine=box;if(!linuxAt)setTimeout(()=>{if(!linuxAt)box.stop()},0);
  let text=new TextDecoder(),slow=setTimeout(()=>{if(linuxBox===box&&!linuxReady)linuxSays('This is taking a while. You can wait, or tap Start over.')},60000);
  box.add_listener('serial0-output-byte',b=>{
   if(linuxBox!==box)return;
   let c=text.decode(new Uint8Array([b]),{stream:true});linuxOut=(linuxOut+c).slice(-20000);
   if(linuxReady){if(!linuxMute)linuxTermUI.write(new Uint8Array([b]));return}
   if(/READY-DOCK7[\s\S]*dock7 # /.test(linuxOut)){clearTimeout(slow);linuxReady=true;linuxFit();linuxTermUI.write('dock7 # ');linuxSays('')}
  });
  linuxTermUI.onData(d=>{if(linuxReady)box.serial0_send(d)});
 }catch(e){
  if(linuxBox!==mine)return;
  console.warn(e);linuxBox=null;linuxSays(/download|fetch|network/i.test(String(e))?'Linux needs the internet the first time. Check your connection, then tap Start over.':'Linux couldn’t start in this browser. Tap Start over to try again.')
 }
}
function linuxPlace(){let spot=$('#linuxTerm');if(spot&&linuxHolder&&linuxHolder.parentNode!==spot)spot.append(linuxHolder)}
function linuxFit(){
 let w=linuxHolder?.clientWidth;if(!w||!linuxTermUI)return;
 let cell=linuxTermUI._core?._renderService?.dimensions?.css?.cell?.width||7.8,cols=Math.max(34,Math.min(80,Math.floor((w-22)/cell)));
 if(cols!==linuxTermUI.cols)linuxTermUI.resize(cols,linuxTermUI.rows);
 if(linuxReady&&cols!==linuxCols){linuxCols=cols;linuxQuiet('stty cols '+cols+' rows '+linuxTermUI.rows)}
}
// Runs a housekeeping command without showing it.
async function linuxQuiet(cmd){
 let box=linuxBox;linuxMute++;
 try{await linuxType(cmd)}finally{if(linuxBox===box&&!--linuxMute){linuxTermUI.reset();linuxTermUI.write('dock7 # ')}}
}
let linuxQueue=Promise.resolve();
// Types a command and waits until Linux asks for the next one.
function linuxType(cmd){
 return linuxQueue=linuxQueue.catch(()=>{}).then(async()=>{
  let box=linuxBox;
  for(let line of cmd.split('\n')){
   linuxOut='';box.serial0_send(line+'\n');
   for(let k=0;k<200;k++){await new Promise(r=>setTimeout(r,60));if(linuxBox!==box)return;if(/\n[\s\S]*dock7 # /.test(linuxOut))break}
  }
 })
}
// The game calls this whenever another screen opens. Linux waits, and uses no battery.
window.linuxRest=()=>{linuxTurn++;linuxAt=null;linuxBox?.stop?.()};
function linuxAgain(){
 let old=linuxBox;linuxBox=null;linuxReady=false;linuxTurn++;linuxHolder?.remove();linuxHolder=null;
 try{old?.destroy?.()}catch{}
 let at=linuxAt;linuxQueue=Promise.resolve();
 if(at&&at.e>=0)linuxStep(at.e,0);else linuxFree()
}
function openLinux(){
 leave();trail=liveCheck=null;screen='linux';head();let done=linuxDone();
 main.innerHTML=`<section class="journey deck stack linuxLab"><div class="between"><h1>Real Linux</h1><button class="secondary" onclick="pathHome()">Back home</button></div>
 <p>This is a real computer, running inside the game. It’s separate from your own, so nothing you do here can hurt your laptop or phone.</p>
 ${linuxSteps.map((x,n)=>`<button class="linuxPick" onclick="linuxStep(${n},0)"><b>${done[n]?'★':n+1}</b><span>${x.name}</span><small>${x.about}</small></button>`).join('')}
 <button class="linuxPick" onclick="linuxFree()"><b>›_</b><span>Free mode</span><small>Type anything</small></button>
 <small>About 14 MB the first time. After that it starts from your device.</small></section>`
}
function linuxShow(html){
 // Keep the same running computer when moving between steps.
 let turn=linuxTurn;leave();linuxTurn=turn+1;trail=liveCheck=null;screen='linux';head();main.innerHTML=html;linuxPlace();linuxStart();if(linuxReady)linuxFit()
}
async function linuxStep(e,n){
 let x=linuxSteps[e],[say,cmd]=x.steps[n],fresh=n===0;
 linuxShow(`<section class="journey deck stack linuxLab"><div class="between"><button class="secondary" onclick="openLinux()">‹ Back</button><span class="label">Step ${n+1} of ${x.steps.length}</span></div><h1>${x.name}</h1>
 ${readBar([saidWith(say,'#linuxSay')])}<p id="linuxSay">${esc(say)}</p>
 <p class="linuxCmd"><small>It types this for you:</small><code>${esc(cmd)}</code></p>
 <button class="primary linuxRun" id="linuxGo" onclick="linuxDo(${e},${n})" disabled>▶ Run it</button>
 <p id="linuxNote" class="linuxNote" aria-live="polite" hidden></p><div id="linuxTerm"></div><div id="linuxAfter"></div>
 <div class="wrap"><button class="secondary" onclick="linuxAgain()">Start over</button></div></section>`);
 linuxAt={e,n};if(linuxReady){linuxTermUI.reset();linuxTermUI.write('dock7 # ')}linuxSays(linuxNote);if(state.narrate)readNow();
 let turn=linuxTurn;
 if(fresh){while(!linuxReady){await new Promise(r=>setTimeout(r,200));if(turn!==linuxTurn)return}let go=$('#linuxGo');if(go)go.disabled=true;await linuxQuiet('fresh >/dev/null 2>&1; sleep 1');if(turn===linuxTurn&&go)go.disabled=false}
}
async function linuxDo(e,n){
 let x=linuxSteps[e],[,cmd,want,after]=x.steps[n],go=$('#linuxGo'),turn=linuxTurn,seen='';
 go.disabled=true;go.textContent='Running…';sound('tap');
 let box=linuxBox,watch=b=>{seen+=String.fromCharCode(b)};box.add_listener('serial0-output-byte',watch);
 await linuxType(cmd);
 for(let k=0;k<80&&!want.test(seen)&&turn===linuxTurn;k++)await new Promise(r=>setTimeout(r,100));
 try{box.remove_listener('serial0-output-byte',watch)}catch{}
 if(turn!==linuxTurn)return;
 let spot=$('#linuxAfter');
 if(!want.test(seen)){go.disabled=false;go.textContent='▶ Run it again';spot.innerHTML='<div class="linuxWhy">That didn’t come out as expected. Run it again, or tap Start over.</div>';return}
 let last=n===x.steps.length-1;
 if(last){let d=linuxDone();d[e]=1;try{localStorage.setItem('ring0.linux',JSON.stringify(d))}catch{}}
 go.remove();
 spot.innerHTML=`<div class="linuxWhy ${last?'won':''}">${last?'<strong>★ You did that on a real Linux</strong>':''}<p id="linuxWhy">${esc(after)}</p><button class="primary" onclick="${last?'openLinux()':`linuxStep(${e},${n+1})`}">${last?'Done':'Next →'}</button></div>`;
 sound(last?'right':'tap');if(last)burstAt(spot);
 spot.scrollIntoView({block:'nearest',behavior:'smooth'});
 if(state.narrate)readLines([saidWith(after,'#linuxWhy')])
}
function linuxFree(){
 linuxShow(`<section class="journey deck stack linuxLab"><div class="between"><button class="secondary" onclick="openLinux()">‹ Back</button><span class="label">Free mode</span></div>
 <p>Tap the black box and type, or tap a command. You can’t break anything that Start over won’t fix.</p>
 <p id="linuxNote" class="linuxNote" aria-live="polite" hidden></p><div id="linuxTerm"></div>
 <div class="wrap">${linuxTry.map(c=>`<button class="secondary linuxRun linuxChip" onclick="linuxTap('${c}')" disabled>${c}</button>`).join('')}</div>
 <div class="wrap"><button class="secondary linuxRun" onclick="linuxBox.serial0_send('\\x03')" disabled>Stop the command (Ctrl+C)</button><button class="secondary" onclick="linuxAgain()">Start over</button></div></section>`);
 linuxAt={e:-1};linuxSays(linuxNote)
}
function linuxTap(c){if(linuxReady)linuxBox.serial0_send(c+'\n')}
document.addEventListener('visibilitychange',()=>{if(!linuxAt||!linuxBox?.run)return;document.hidden?linuxBox.stop():linuxBox.run()});
