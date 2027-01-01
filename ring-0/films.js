// Short cartoon films that show what really happens behind a question. Loaded when a card has one.
// Each film has two parts: "before" sets up the question without giving the answer away, "after" shows why.
// A step is {say, len, cues, draw(k,t,g)}: the spoken line, its seconds of movement, sounds by second, and the picture.
// t is seconds into the step, g is a clock that never stops (for breathing and blinking).
const filmEase=u=>u<=0?0:u>=1?1:u*u*(3-2*u),filmAt=(t,a,b)=>filmEase((t-a)/(b-a)),filmPop=(t,a)=>{let u=Math.max(0,Math.min(1,(t-a)/.45));return u>=1?1:1-Math.pow(1-u,3)*Math.cos(u*7)};
const filmInk={mint:'#5affc5',gold:'#ffd66c',red:'#ff8ea0',lilac:'#c4b0ff',blue:'#6bbcff',pale:'#eaf2ff',dim:'#9db2cf',line:'#3b527a'};
function filmKit(c){
 const k={c,...filmInk};
 k.box=(x,y,w,h,fill,line,r=8,lw=2)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=lw;c.stroke()}};
 k.text=(s,x,y,color=k.pale,size=15,align='center',weight=700)=>{c.fillStyle=color;c.font=weight+' '+size+'px system-ui,-apple-system,Segoe UI,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)};
 k.dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
 k.oval=(x,y,a,b,color,turn=0)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,turn,0,7);c.fill()};
 k.path=(pts,color,w,close)=>{c.beginPath();pts.forEach((p,i)=>i?p.length===4?c.quadraticCurveTo(...p):c.lineTo(...p):c.moveTo(...p));if(close){c.closePath();c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()}};
 k.fade=(a,fn)=>{if(a<=0)return;let was=c.globalAlpha;c.globalAlpha=was*Math.min(1,a);fn();c.globalAlpha=was};
 k.grow=(x,y,s,fn)=>{if(s<=0)return;c.save();c.translate(x,y);c.scale(s,s);c.translate(-x,-y);fn();c.restore()};
 k.tag=(s,x,y,color,size=18)=>{c.font='700 '+size+'px system-ui,-apple-system,Segoe UI,sans-serif';let w=c.measureText(s).width+18;k.box(x-w/2,y-size*.85,w,size*1.7,'#0b1430e8',color,size*.85,1.5);k.text(s,x,y+.5,color,size)};
 k.say=(s,x,y,tip,color='#fff',ink='#14203c',size=19)=>{c.font='700 '+size+'px system-ui,-apple-system,Segoe UI,sans-serif';let w=c.measureText(s).width+24;k.path([[tip[0],tip[1]],[x-8,y+10],[x+10,y+10]],color,0,true);k.box(x-w/2,y-18,w,36,color,null,15);k.text(s,x,y+1,ink,size)};
 // A byte: one small lettered parcel.
 k.byte=(ch,x,y,s=24,color=k.gold)=>{k.box(x-s/2,y-s/2,s,s,color,'#00000040',5,1.5);c.fillStyle='#ffffff55';c.fillRect(x-s/2+3,y-s/2+3,s-6,3);k.text(ch,x,y+1.5,'#3a2a05',s*.74)};
 k.flag=(x,y,s=1)=>k.grow(x,y,s,()=>{k.path([[x-11,y+16],[x-11,y-17]],'#fff',3);k.path([[x-10,y-16],[x+30,y-16],[x+22,y-6],[x+30,y+4],[x-10,y+4]],k.mint,0,true);k.text('FIN',x+6,y-5.5,'#07382b',15)});
 // A cartoon person. mood: calm, happy, ask, puzzled, sleep.
 k.kid=(x,y,{hair='#33406e',shirt='#39a9ff',mood='calm',look=1,reach=0,wave=0,g=0,cap}={})=>{
  let b=Math.sin(g*2.2+x)*1.4,hx=x,hy=y-72+b,blink=(g+x*.01)%3.7<.13;
  k.oval(x,y+2,26,5,'#00000050');
  k.path([[x-8,y-22],[x-9,y-2]],'#26324f',9);k.path([[x+8,y-22],[x+9,y-2]],'#26324f',9);k.oval(x-11*1,y-1,9,4.5,'#f4f7ff');k.oval(x+11,y-1,9,4.5,'#f4f7ff');
  k.box(x-17,y-50+b,34,32,shirt,null,11);c.fillStyle='#ffffff30';c.fillRect(x-17,y-34+b,34,5);
  let arm=(s,ax,ay)=>{k.path([[x+s*15,y-43+b],[x+s*24,y-34+b,ax,ay]],shirt,8);k.dot(ax,ay,5,'#ffdcc0')};
  let up=reach;arm(look,x+look*(22+up*20),y-26+b-up*16);wave?arm(-look,x-look*30,y-66+b+Math.sin(g*9)*5):arm(-look,x-look*21,y-24+b);
  // head
  k.oval(hx,hy-4,31,30,hair);k.oval(hx,hy+3,26,24,'#ffe3cb');
  k.path([[hx-29,hy-2],[hx-22,hy-30,hx,hy-31],[hx+24,hy-30,hx+29,hy-2],[hx+19,hy-12],[hx+12,hy-5],[hx+5,hy-14],[hx-5,hy-5],[hx-13,hy-14],[hx-20,hy-4]],hair,0,true);
  k.path([[hx-14,hy-25],[hx-2,hy-30,hx+9,hy-25]],'#ffffff45',3.5);
  if(cap)k.path([[hx-29,hy-12],[hx-26,hy-36,hx,hy-36],[hx+26,hy-36,hx+29,hy-12]],cap,0,true),k.oval(hx+look*16,hy-12,20,4.5,cap);
  let ex=look*3;
  for(let s of[-1,1]){let px=hx+s*10.5+ex,py=hy+5;
   if(mood==='sleep'||blink)k.path([[px-5,py],[px,py+4,px+5,py]],'#3a2540',2.4);
   else if(mood==='happy')k.path([[px-5,py+2],[px,py-6,px+5,py+2]],'#3a2540',2.6);
   else{k.oval(px,py,5.2,7.4,'#2b1d3d');k.oval(px,py+2.6,3.6,3.6,shirt);k.dot(px-1.6,py-3,2.1,'#fff');k.dot(px+1.8,py+2.6,1.1,'#fff')}
   k.oval(hx+s*17+ex*.6,hy+13,4.2,2.4,'#ff9a9a88');
   if(mood==='puzzled')k.path([[px-5,py-12-s*look*2],[px+5,py-12+s*look*2]],'#3a2540',2)}
  let mx=hx+ex,my=hy+16;
  if(mood==='ask')k.oval(mx,my,3.6,4.4,'#a3353f');else if(mood==='happy')k.path([[mx-6,my-2],[mx,my+8,mx+6,my-2]],'#a3353f',0,true);else if(mood==='puzzled')k.path([[mx-5,my+1],[mx-2,my-2],[mx+2,my+2],[mx+5,my-1]],'#8a3a44',2);else if(mood==='sleep')k.oval(mx,my,2.6,2.2,'#a3353f');else k.path([[mx-4,my],[mx,my+3,mx+4,my]],'#8a3a44',2)
 };
 return k
}

// ---- The set for a TCP conversation: your computer, the connection, the other computer.
const tcpSet={prog:72,sock:204,wire:[262,436],far:548,floor:292,rowY:226};
function tcpStage(k,g,{curtain=1,labels=9,t=99,dimFar=0}={}){
 let {c}=k,s=tcpSet,sky=c.createLinearGradient(0,0,0,360);sky.addColorStop(0,'#101a3d');sky.addColorStop(1,'#0a1029');c.fillStyle=sky;c.fillRect(0,0,640,360);
 for(let i=0;i<26;i++)k.dot((i*97)%640,(i*53)%150,(i%3+1)*.55,'#ffffff'+(Math.sin(g*1.5+i)>.2?'70':'30'));
 // your computer
 k.box(10,46,250,262,'#1b2857','#45598f',18);k.box(146,58,106,240,'#21407a','#5b86c9',13,1.5);
 // the other computer
 k.box(438,46,192,262,'#33245c','#7a5fc0',18);for(let r=0;r<2;r++){k.box(454+r*128,70,34,120,'#1d1440','#6b52ab',6,1.5);for(let i=0;i<7;i++){k.box(459+r*128,77+i*16,24,10,'#2c2058',null,3);k.dot(478+r*128,82+i*16,2,Math.sin(g*4+i*2+r)>0?k.mint:'#4a3a7c')}}
 // floor
 c.fillStyle='#00000038';c.fillRect(12,s.floor,246,14);c.fillRect(440,s.floor,188,14);
 // the connection
 let [a,b]=s.wire;k.box(a-6,s.rowY-20,b-a+12,40,'#6bbcff26','#6bbcffb0',18,2);for(let i=0;i<6;i++){let x=a+((i*30+g*26)%(b-a));k.fade(.35,()=>k.path([[x,s.rowY+13],[x+9,s.rowY+13]],k.blue,2))}
 // the socket: a counter with a tray, inside Linux
 k.box(s.sock-43,s.rowY+18,86,48,'#152a55','#7fb2ff',8);k.box(s.sock-47,s.rowY+12,94,10,'#7fb2ff',null,4);k.text('socket',s.sock,s.rowY+43,k.pale,20);
 let L=(n,x,y,str,color)=>{if(labels>n)k.grow(x,y,filmPop(t,n*.9+.2),()=>k.tag(str,x,y,color))};
 L(0,79,74,'Your program',k.gold);L(1,199,76,'Linux',k.blue);L(2,349,s.rowY-38,'TCP connection',k.blue);L(3,534,62,'Other computer',k.lilac);
 return s
}
const tcpEarlier=k=>k.tag('◀◀ Earlier',349,110,k.gold,18);
function tcpCurtain(k,g,open=0,nudge=0){
 if(open>=1)return;let {c}=k;c.save();c.beginPath();c.rect(438,80,192,228);c.clip();let w=(1-open)*97+2;
 for(let side of[0,1])for(let i=0;i<6;i++){let fw=w/6,x=side?630-(i+1)*fw:438+i*fw,sway=Math.sin(g*1.3+i+side*3)*1.2+nudge*Math.sin(g*16+i)*2.2;c.fillStyle=i%2?'#a63a63':'#c04a76';c.fillRect(x+sway,80,fw+1.5,228)}
 if(open<.05){k.text('?',534,196+Math.sin(g*2)*3,'#fff',nudge?76:62)}c.restore();k.box(434,76,200,8,k.gold,null,4)
}
// What the program has collected so far, on its clipboard.
function tcpGot(k,letters,extra=0){k.box(15,93,128,52,'#0c1534','#ffd66c90',9,1.5);k.text('got so far',79,106,k.dim,15);[...letters].forEach((ch,i)=>k.byte(ch,28+i*20.4,130,19.5))}
// The same call as in the question, with what it returned.
function tcpCall(k,value,pop=1,x=130,y=332){k.box(x-112,y-17,224,34,'#060c20','#3b527a',9,1.5);k.text('recv( ) =',x-34,y+1,'#9fe8cf',20);if(value!==undefined)k.grow(x+52,y,pop,()=>{k.box(x+32,y-13,42,26,value?'#1c4a3e':'#5a4410',value?k.mint:k.gold,7,1.5);k.text(String(value),x+53,y+1,value?k.mint:k.gold,21)});else k.text('…',x+52,y-2,k.dim,20)}
const tcpTray=(i,n)=>[tcpSet.sock+(i-(n-1)/2)*20,tcpSet.rowY-1];
// One letter: along the wire into the tray, then over to the program's clipboard.
function tcpSend(k,ch,t,at,i,n,from=430){let [x,y]=tcpTray(i,n),u=filmAt(t,at,at+1.1);if(t<at)return;let px=from+(x-from)*u;k.byte(ch,px,tcpSet.rowY-1,20)}
function tcpTake(k,ch,t,at,i,n,slot){let [x,y]=tcpTray(i,n),u=filmAt(t,at,at+.7);if(u>=1)return;k.byte(ch,x+(28+slot*20.4-x)*u,y+(130-y)*u-Math.sin(u*3.14)*46,21-1.5*u)}

const films={
 9:{title:'What happened on the connection?',before:[
  {say:'Your program has a TCP connection open to another computer. It can’t see the other side. It only sees its own socket, inside Linux.',len:4.4,cues:[[.3,'tap'],[1.2,'tap'],[2.1,'tap'],[3,'tap']],draw(k,t,g){let s=tcpStage(k,g,{t});tcpCurtain(k,g);k.kid(s.prog,s.floor,{g,mood:t>3.4?'happy':'calm'})}},
  {say:'It asks the socket for bytes by calling receive. Two came in: K and E. So it gets two.',len:6.2,cues:[[.4,'queued'],[2.3,'tap'],[3.9,'scan'],[4.9,'delivered']],draw(k,t,g){let s=tcpStage(k,g);tcpCurtain(k,g);let asks=t>2.1&&t<3.9;
   tcpGot(k,t>4.5?'KE':'');k.kid(s.prog,s.floor,{g,mood:asks?'ask':t>4.6?'happy':'calm',reach:filmAt(t,2,2.5)-filmAt(t,4.6,5.2)});
   ['K','E'].forEach((ch,i)=>t<3.8?tcpSend(k,ch,t,.4+i*.4,i,2):tcpTake(k,ch,t,3.8+i*.12,i,2,i));
   if(asks)k.grow(108,205,filmPop(t,2.1),()=>k.say('Anything for me?',178,164,[104,208]));tcpCall(k,t>4.7?2:undefined,filmPop(t,4.7))}},
  {say:'It asks again. Four more came in: R, N, E, L. So it gets four.',len:6,cues:[[.3,'queued'],[2.1,'tap'],[3.6,'scan'],[4.8,'delivered']],draw(k,t,g){let s=tcpStage(k,g);tcpCurtain(k,g);let asks=t>2&&t<3.6;
   tcpGot(k,t>4.5?'KERNEL':'KE');k.kid(s.prog,s.floor,{g,mood:asks?'ask':t>4.6?'happy':'calm',reach:filmAt(t,1.9,2.4)-filmAt(t,4.6,5.2)});
   [...'RNEL'].forEach((ch,i)=>t<3.5?tcpSend(k,ch,t,.2+i*.22,i,4):tcpTake(k,ch,t,3.5+i*.12,i,4,2+i));
   if(asks)k.grow(108,205,filmPop(t,2),()=>k.say('Any more?',178,164,[104,208]));tcpCall(k,t>4.7?4:undefined,filmPop(t,4.7))}},
  {say:'It asks one more time. This time the answer comes straight back: zero bytes. Nothing at all.',len:5,cues:[[.4,'tap'],[2.1,'miss']],draw(k,t,g){let s=tcpStage(k,g);tcpCurtain(k,g);let asks=t>.3&&t<2;
   tcpGot(k,'KERNEL');k.kid(s.prog,s.floor,{g,mood:asks?'ask':t>2?'puzzled':'calm',reach:filmAt(t,.2,.7)-filmAt(t,2.2,2.8)});
   if(asks)k.grow(108,205,filmPop(t,.3),()=>k.say('Any more?',178,164,[104,208]));
   if(t>2)k.grow(s.sock,196,filmPop(t,2),()=>{k.box(s.sock-24,166,48,46,'#3b2d0c',k.gold,10);k.text('0',s.sock,190,k.gold,32)});tcpCall(k,t>2?0:undefined,filmPop(t,2))}},
  {say:'So what happened on the other side?',len:2.6,cues:[[.3,'scan']],draw(k,t,g){let s=tcpStage(k,g);tcpCurtain(k,g,0,filmAt(t,.2,.6));tcpGot(k,'KERNEL');k.kid(s.prog,s.floor,{g,mood:'puzzled'});k.text('?',118,214+Math.sin(g*3)*3,k.gold,30);tcpCall(k,0)}}
 ],after:[
  {say:'Let’s go back, and open the curtain. The other computer had sent everything it had: K, E, R, N, E, L.',len:5,cues:[[.6,'travel'],[2,'queued']],draw(k,t,g){let s=tcpStage(k,g);k.kid(s.far,s.floor,{g,look:-1,hair:'#7a4fd0',shirt:'#ff8fb8',mood:t>3.6?'happy':'calm',reach:filmAt(t,1.6,2.1)});
   tcpEarlier(k);k.kid(s.prog,s.floor,{g});[...'KERNEL'].forEach((ch,i)=>{let at=1.8+i*.33,u=filmAt(t,at,at+1.5),to=s.sock+(i-2.5)*16.2;if(t>at)k.byte(ch,520-(520-to)*u,s.rowY-1-Math.sin(Math.min(1,u*4)*3.14)*10,16)});tcpCurtain(k,g,filmAt(t,.4,1.6))}},
  {say:'Then it closed its sending side. So its Linux sent one last packet, called FIN. It means: that’s all from me.',len:5,cues:[[.5,'tap'],[2,'send']],draw(k,t,g){let s=tcpStage(k,g);k.kid(s.far,s.floor,{g,look:-1,hair:'#7a4fd0',shirt:'#ff8fb8',mood:'happy',wave:t>.4?1:0,reach:filmAt(t,1.5,2)});tcpEarlier(k);k.kid(s.prog,s.floor,{g});
   [...'KERNEL'].forEach((ch,i)=>k.byte(ch,s.sock+(i-2.5)*16.2,s.rowY-1,16));if(t>.4&&t<4.6)k.grow(520,150,filmPop(t,.4),()=>k.say('That’s all!',520,148,[540,194]));
   let u=filmAt(t,2,4.4);if(t>1.6)k.flag(505-(505-300)*u,s.rowY+2,filmPop(t,1.6))}},
  {say:'FIN waits its turn behind the data. So your program still gets every byte first.',len:5.4,cues:[[1.3,'tap'],[2.6,'tap'],[4.1,'queued']],draw(k,t,g){let s=tcpStage(k,g);k.kid(s.far,s.floor,{g,look:-1,hair:'#7a4fd0',shirt:'#ff8fb8'});
   tcpGot(k,[...'KERNEL'].filter((_,i)=>t>=1.95+i*.24+(i>1?.8:0)).join(''));k.kid(s.prog,s.floor,{g,mood:t>1.8?'happy':'calm',reach:filmAt(t,.9,1.4)-filmAt(t,4.2,4.8)});
   [...'KERNEL'].forEach((ch,i)=>{let at=1.3+i*.24+(i>1?.8:0),x=s.sock+(i-2.5)*16.2,y=s.rowY-1,u=filmAt(t,at,at+.65);if(u<1)k.byte(ch,x+(28+i*20.4-x)*u,y+(130-y)*u-Math.sin(u*3.14)*40,16.5)});
   tcpEarlier(k);k.flag(300-(300-s.sock-2)*filmAt(t,4,5),s.rowY-(filmAt(t,4,5)*4)+2)}},
  {say:'Now only the FIN is left. So when your program asks again, Linux answers zero. That’s how it says: the end.',len:5,cues:[[.5,'tap'],[2.3,'scan'],[3.1,'right']],draw(k,t,g){let s=tcpStage(k,g);k.kid(s.far,s.floor,{g,look:-1,hair:'#7a4fd0',shirt:'#ff8fb8',mood:t>3?'happy':'calm',wave:t>3?1:0});tcpGot(k,'KERNEL');let asks=t>.4&&t<2.2;
   k.kid(s.prog,s.floor,{g,mood:asks?'ask':t>2.9?'happy':'calm',reach:filmAt(t,.3,.8)-filmAt(t,3,3.5)});k.flag(s.sock+2,s.rowY-2);
   if(asks)k.grow(108,205,filmPop(t,.4),()=>k.say('Any more?',178,164,[104,208]));if(t>2.2)k.grow(200,150,filmPop(t,2.2),()=>k.say('0 = the end',203,150,[204,186],k.gold,'#3a2a05'));tcpCall(k,t>2.9?0:undefined,filmPop(t,2.9))}},
  {say:'If the other side was only slow, there would be no FIN. Your program would just sleep, and Linux would wake it when more came in.',len:6.6,cues:[[.5,'rest'],[4.2,'queued'],[5.3,'scan']],draw(k,t,g){let s=tcpStage(k,g),woke=t>5.3;k.kid(s.far,s.floor,{g,look:-1,hair:'#7a4fd0',shirt:'#ff8fb8',mood:t>3.6?'calm':'sleep',reach:filmAt(t,3.5,4)});tcpGot(k,'KERNEL');
   k.kid(s.prog,s.floor,{g,mood:woke?'happy':'sleep'});if(!woke)for(let i=0;i<3;i++){let u=(g*.5+i/3)%1;k.fade(Math.sin(u*3.14),()=>k.text('z',104+u*18+i*3,214-u*34,k.pale,13+i*4))}
   if(t>3.9){let u=filmAt(t,3.9,5.1);k.byte('!',520-(520-s.sock)*u,s.rowY-1,20)}k.tag('If only slow…',349,110,k.gold,18);if(t>.8&&!woke)k.fade(filmAt(t,.8,1.3),()=>k.text('no FIN yet',349,147,k.pale,18));if(woke)k.grow(204,150,filmPop(t,5.3),()=>k.say('Wake up, more!',208,152,[204,186]));tcpCall(k)}}
 ]}
};

// ---- The player: a voice, captions, pause, and one step back or forward at a time.
const filmW=640,filmH=326,filmTop=26;
let filmNow=null,filmVoice=null,filmMute=(()=>{try{return localStorage.getItem('ring0.filmMute')==='1'}catch{return false}})();
function filmOpen(n,after){
 let el=$('#film');if(!el||!films[n])return;
 filmHold();
 filmNow={n,el,steps:films[n][after?'after':'before'],after,at:0,t:0,on:false,begun:false,ended:false,held:0,said:true,cues:[],g:0};
 el.innerHTML=`<div class="filmStage"><canvas role="img" aria-label="${esc(films[n].title)}"></canvas><button class="filmBig" onclick="filmToggle()"><i>▶</i><span>${after?'See why':'Watch what happens'}</span></button></div>
 <p class="filmSay"></p><div class="filmKeys"><button aria-label="Step back" onclick="filmGo(-1)">‹</button><button class="filmMain" aria-label="Play" onclick="filmToggle()">▶</button><button aria-label="Next step" onclick="filmGo(1)">›</button><span class="filmDots">${filmNow.steps.map((_,i)=>`<button aria-label="Step ${i+1}" onclick="filmJump(${i})"></button>`).join('')}</span><button class="filmEar" aria-label="Film voice" onclick="filmEar()"></button></div>`;
 filmShow();let me=filmNow,was=null;
 const tick=now=>{
  if(filmNow!==me)return;if(!el.isConnected){filmStop();filmNow=null;return}
  let dt=was===null?0:Math.min(.1,(now-was)/1000);was=now;
  if(!document.hidden){me.g+=motionOK()?dt:0;filmStep(me,dt);filmPaint(me)}
  requestAnimationFrame(tick)
 };
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(tick)
}
function filmStep(me,dt){
 if(!me.on)return;let step=me.steps[me.at];me.t+=dt*(1+voicePct/100);
 while(me.cues.length&&me.t>=me.cues[0][0])sound(me.cues.shift()[1]);
 if(me.t<step.len||!me.said)return;
 me.held+=dt;if(me.held<1.1)return;
 if(me.at<me.steps.length-1)filmBegin(me.at+1);else{me.on=false;me.ended=true;filmShow()}
}
function filmPaint(me){
 let cv=me.el.querySelector('canvas'),w=cv.clientWidth||filmW,k=Math.min(3,devicePixelRatio||1)*w/filmW,W=Math.round(filmW*k),H=Math.round(filmH*k);
 if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 let c=cv.getContext('2d'),step=me.steps[me.at],t=me.begun?(motionOK()?Math.min(step.len,me.t):step.len):me.after?0:step.len;
 c.setTransform(k,0,0,k,0,-filmTop*k);c.clearRect(0,0,filmW,400);step.draw(filmKit(c),t,me.g)
}
function filmBegin(i){
 let me=filmNow;if(!me)return;me.at=i;me.t=0;me.held=0;me.begun=true;me.ended=false;me.on=true;me.cues=[...(me.steps[i].cues||[])];filmSpeak();filmShow()
}
function filmSpeak(){
 let me=filmNow,line=me.steps[me.at].say,key=lineKey(line);filmVoice?.pause();me.said=true;
 if(filmMute||typeof Audio==='undefined'||!voiceHas.has(key)){me.said=false;let wait=Math.max(1.2,line.length/16)*1000;return void(me.timer=setTimeout(()=>{if(filmNow===me)me.said=true},wait))}
 filmVoice??=new Audio();me.said=false;filmVoice.src='voice/'+key+'.mp3';filmPace();
 let at=me.at;filmVoice.onended=()=>{if(filmNow===me&&me.at===at)me.said=true};
 filmVoice.play().catch(()=>{if(filmNow===me&&me.at===at&&me.on)me.timer=setTimeout(()=>me.said=true,2500)})
}
function filmPace(){if(filmVoice){filmVoice.defaultPlaybackRate=filmVoice.playbackRate=1+voicePct/100;filmVoice.preservesPitch=filmVoice.webkitPreservesPitch=true}}
function filmToggle(){
 let me=filmNow;if(!me)return;
 if(me.on){me.on=false;filmVoice?.pause();return filmShow()}
 quiet();
 if(!me.begun||me.ended)return filmBegin(0);
 me.on=true;if(!me.said&&filmVoice?.src&&!filmMute&&!filmVoice.ended)filmVoice.play().catch(()=>me.said=true);filmShow()
}
function filmJump(i){let me=filmNow;if(!me)return;quiet();clearTimeout(me.timer);filmBegin(Math.max(0,Math.min(me.steps.length-1,i)))}
function filmGo(by){let me=filmNow;if(me)filmJump(me.begun?me.at+by:by>0?1:0)}
function filmEar(){filmMute=!filmMute;try{localStorage.setItem('ring0.filmMute',filmMute?'1':'0')}catch{}let me=filmNow;if(filmMute){filmVoice?.pause();if(me)me.said=true}else if(me?.on)filmBegin(me.at);filmShow()}
// Called when the question's voice starts, so two voices never talk at once.
function filmHold(){let me=filmNow;if(!me?.on)return;me.on=false;filmVoice?.pause();filmShow()}
function filmStop(){clearTimeout(filmNow?.timer);filmVoice?.pause()}
function filmShow(){
 let me=filmNow,el=me.el,big=el.querySelector('.filmBig');
 big.hidden=me.begun&&!me.ended;big.classList.toggle('again',me.ended);if(me.ended)big.innerHTML='<i>↻</i><span>Watch again</span>';
 el.querySelector('.filmSay').textContent=me.begun?me.steps[me.at].say:me.after?'The same moment, with the curtain open.':'A short film of what this question is about.';
 let main=el.querySelector('.filmMain');main.textContent=me.on?'⏸':me.ended?'↻':'▶';main.setAttribute('aria-label',me.on?'Pause':'Play');
 el.querySelectorAll('.filmDots button').forEach((d,i)=>{d.classList.toggle('now',me.begun&&i===me.at);d.classList.toggle('past',me.begun&&i<me.at)});
 let ear=el.querySelector('.filmEar');ear.textContent=filmMute?'🔇':'🔊';ear.setAttribute('aria-pressed',String(!filmMute))
}
