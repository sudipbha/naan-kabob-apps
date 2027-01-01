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

// ---- The set for packets coming in: the network card on the left, Linux on the right.
const netCap='#2f6fd6';
function netSky(k,g){let {c}=k,sky=c.createLinearGradient(0,0,0,360);sky.addColorStop(0,'#101a3d');sky.addColorStop(1,'#0a1029');c.fillStyle=sky;c.fillRect(0,0,640,360);for(let i=0;i<26;i++)k.dot((i*97)%640,(i*53)%150,(i%3+1)*.55,'#ffffff'+(Math.sin(g*1.5+i)>.2?'70':'30'))}
function netStage(k,g,{t=99,linux='Linux',label=570}={}){
 netSky(k,g);let {c}=k;
 k.box(4,46,142,262,'#33245c','#7a5fc0',18);k.box(154,46,476,262,'#1b2857','#45598f',18);
 // the card: a board with a chip, lights and a cable
 k.box(26,112,96,120,'#14503f','#5affc5',8,1.5);k.box(56,140,36,36,'#0a1f24','#5affc5',5,1.5);for(let i=0;i<4;i++){k.path([[92,146+i*8],[112,146+i*8]],'#5affc580',2);k.dot(38,126+i*12,3,Math.sin(g*7+i*2)>0?k.gold:'#3c5a50')}
 k.box(40,206,68,20,'#0a1f24','#5affc580',4,1.5);
 c.fillStyle='#00000038';c.fillRect(156,292,472,14);
 k.grow(74,74,filmPop(t,.2),()=>k.tag('Network card',74,74,k.lilac));k.grow(label,76,filmPop(t,1),()=>k.tag(linux,label,76,k.blue))
}
const netKid=(k,x,g,more={})=>k.kid(x,292,{g,look:-1,hair:'#4a3326',shirt:'#3f8cff',cap:netCap,...more});
// A bell on the wall: an interrupt.
function netBell(k,x,y,ring=0,g=0,off=false){let a=ring*Math.sin(g*34)*.35,{c}=k;c.save();c.translate(x,y-16);c.rotate(a);c.translate(-x,-y+16);k.path([[x-19,y+10],[x-15,y-22,x,y-22],[x+15,y-22,x+19,y+10]],off?'#56617f':k.gold,0,true);k.box(x-23,y+8,46,7,off?'#6d7897':'#ffe59a',null,3);k.dot(x,y+19,5,off?'#56617f':'#d99a1e');c.restore();
 if(ring>0)for(let s of[-1,1])k.path([[x+s*30,y-16],[x+s*38,y-2,x+s*30,y+12]],k.gold,3.5);if(off)k.path([[x-26,y+22],[x+26,y-26]],k.red,5)}
// ---- Film 15: the receive ring. Eight slots in a circle.
const ringAt=i=>{let a=(i%8)*Math.PI/4-Math.PI/2;return[316+Math.cos(a)*84,194+Math.sin(a)*84]};
function ringDraw(k,from,to,{hot=-1,pop=1}={}){k.grow(316,194,pop,()=>{k.c.beginPath();k.c.arc(316,194,84,0,7);k.c.strokeStyle='#6bbcff40';k.c.lineWidth=30;k.c.stroke();
 for(let i=0;i<8;i++){let [x,y]=ringAt(i);k.box(x-20,y-20,40,40,'#0c1534',i===hot?k.mint:'#7fb2ff',8,i===hot?3.5:2)}
 for(let n=from;n<to;n++){let [x,y]=ringAt(n);k.byte(String(n+1),x,y,28)}})}
const ringIn=(k,n,t,at,d=.55)=>{let u=filmAt(t,at,at+d),[x,y]=ringAt(n);if(t>at&&u<1)k.byte(String(n+1),92+(x-92)*u,216+(y-216)*u-Math.sin(u*3.14)*22,28)};
const ringOut=(k,n,t,at,d=.6)=>{let u=filmAt(t,at,at+d),[x,y]=ringAt(n);if(t>at&&u<1)k.byte(String(n+1),x+(512-x)*u,y+(246-y)*u-Math.sin(u*3.14)*34,28)};
// ---- Film 16: interrupts against groups.
const workBar=(k,x,y,w,u,label='Other work')=>{k.text(label,x-56,y+8,k.dim,18);k.box(x,y,w,16,'#0c1534','#5b86c9',8,1.5);if(u>0)k.box(x+2,y+2,Math.max(8,(w-4)*Math.min(1,u)),12,k.mint,null,6)};
// ---- Film 17: the sheet Linux keeps for a packet.
function noteSheet(k,x,y,{name='?',rows=3,t=9,s=1}={}){k.grow(x+84,y+84,s,()=>{k.box(x+5,y+6,168,172,'#00000050',null,8);k.box(x,y,168,172,'#f6f1dd','#c9bd90',8,1.5);k.box(x,y,168,38,name==='?'?'#7a6ab0':'#1f8a66',null,8);k.text(name,x+84,y+20,'#fff',23);
 [['Came in','eth0'],['Size','60 bytes'],['Kind','IPv4'],['Now at','TCP']].slice(0,rows).forEach(([a,b],i)=>k.fade(filmAt(t,.5+i*.8,.9+i*.8),()=>{k.text(a,x+12,y+60+i*31,'#8a7d55',18,'left');k.text(b,x+156,y+60+i*31,'#2b2540',19,'right')}))})}
const packStrip=(k,x,y,s=1)=>k.grow(x,y,s,()=>{k.box(x-78,y-20,156,40,'#5a4410',k.gold,8);for(let i=0;i<7;i++)k.box(x-70+i*20.5,y-12,17,24,i<2?'#c4b0ff':i<4?'#6bbcff':'#ffd66c',null,3)});
// ---- Film 18: the first bytes of a packet.
const typeBytes=['a4','5e','60','c1','9b','22','b8','27','eb','3d','01','7c','08','00','45','00'];
function typeRow(k,g,{t=99,lit=0,y=170,dim=false}={}){typeBytes.forEach((b,i)=>{let x=22+i*37.3,part=i<6?0:i<12?1:i<14?2:3,color=[k.blue,k.lilac,k.gold,'#8094b8'][part],on=lit>part,up=part===2&&lit===3?Math.sin(g*4)*2-5:0;
 k.grow(x+17,y,filmPop(t,i*.09),()=>{k.box(x,y-22+up,34,44,on?(part===2?'#4a3a0c':'#16244d'):'#121c3d',on&&!(dim&&part!==2)?color:'#33447a',6,on?2.5:1.5);k.text(b,x+17,y+1+up,on&&!(dim&&part!==2)?color:'#8a9cc4',20);k.text(String(i),x+17,y+36,part===2&&on?k.gold:'#6f81a8',part===2&&on?19:18)})})}
const typeSpan=(k,a,b,y,str,color,s=1)=>{let x=22+a*37.3,w=(b-a+1)*37.3-3;k.fade(s,()=>{k.path([[x,y+12],[x,y+4],[x+w,y+4],[x+w,y+12]],color,2.5);k.text(str,x+w/2,y-10,color,19)})};
// ---- Film 19: eight queues, eight processors.
const laneY=i=>66+i*36,flowInk=['#ffd66c','#ff8fb8','#5affc5','#6bbcff','#c4b0ff','#ffaf78','#cdf95c','#e9f3ff'],flowLane=[5,2,7,0,3,6,1,4];
function laneFace(k,x,y,mood,g){k.oval(x,y,15,14,mood==='hot'?'#ff9a8c':'#ffe3cb');k.path([[x-15,y-3],[x-12,y-17,x,y-16],[x+13,y-17,x+15,y-3]],netCap,0,true);for(let s of[-1,1])mood==='sleep'?k.path([[x+s*6-3,y+2],[x+s*6,y+5,x+s*6+3,y+2]],'#3a2540',2):k.dot(x+s*6,y+2,2.3,'#2b1d3d');
 if(mood==='hot'){k.oval(x+14+Math.sin(g*5),y-10+(g*9)%9,2.6,4,'#8fd8ff');k.oval(x,y+9,3.4,2.6,'#a3353f')}else if(mood==='happy')k.path([[x-4,y+7],[x,y+11,x+4,y+7]],'#a3353f',2);if(mood==='sleep')k.text('z',x+22,y-7-(g*7+x)%5,k.pale,15)}
function laneStage(k,g,moods,{t=99}={}){netSky(k,g);k.box(10,46,108,290,'#33245c','#7a5fc0',18);k.box(26,120,76,110,'#14503f','#5affc5',8,1.5);k.box(46,156,36,36,'#0a1f24','#5affc5',5,1.5);k.text('Network',64,74,k.lilac,19);k.text('card',64,96,k.lilac,19);
 for(let i=0;i<8;i++)k.fade(filmAt(t,.1+i*.14,.4+i*.14),()=>{let y=laneY(i);k.box(176,y-15,330,30,'#6bbcff14','#4a6aa5',8,1.5);k.box(514,y-16,116,32,'#1b2857',moods[i]==='hot'?k.red:'#45598f',8,1.5);k.text('CPU '+i,552,y+1,moods[i]==='hot'?k.red:k.pale,18);laneFace(k,604,y,moods[i],g+i)})}
// A packet of one conversation: from the card into its lane, along to the processor.
function lanePack(k,f,lane,t,at,{hold=3.2,stop=488}={}){let u=filmAt(t,at,at+.5),v=Math.max(0,Math.min(1,(t-at-.45)/hold));if(t<at||v>=1)return;let y=175+(laneY(lane)-175)*u,x=84+u*100+(stop-184)*v;k.byte(String.fromCharCode(65+f),x,y,23,flowInk[f])}
Object.assign(films,{
 15:{title:'Where do arriving packets wait?',before:[
  {say:'Packets come in through the network card. Linux picks each one up and works on it.',len:4.6,cues:[[.3,'tap'],[1.4,'send'],[2.6,'delivered']],draw(k,t,g){netStage(k,g,{t});let u=filmAt(t,1.4,2.7);netKid(k,548,g,{mood:t>2.7?'happy':'calm',reach:filmAt(t,2.1,2.6)});if(t>1.3)k.byte('1',92+(504-92)*u,216+30*u-Math.sin(u*3.14)*50,30)}},
  {say:'But Linux has other jobs too. And packets don’t wait politely. They can come in very fast.',len:5,cues:[[.4,'tap'],[1.8,'queued'],[2.4,'queued'],[3,'queued'],[3.6,'queued']],draw(k,t,g){netStage(k,g);netKid(k,548,g,{look:1,mood:t>3.2?'puzzled':'calm'});k.grow(540,140,filmPop(t,.4),()=>k.say('Busy!',500,146,[532,196]));
   for(let i=0;i<7;i++){let at=1.5+i*.36,u=filmAt(t,at,at+.5);if(t>at)k.byte(String(i+1),60+(174+(i%3)*33-60)*u+(t>4?Math.sin(g*20+i)*1.2:0),216+((274-Math.floor(i/3)*33)-216)*u,28)}}},
  {say:'So Linux sets aside a fixed number of slots in memory. They go around in a circle. It’s called the receive ring.',len:4.8,cues:[[.4,'scan']],draw(k,t,g){netStage(k,g);netKid(k,560,g,{reach:filmAt(t,.3,.8)-filmAt(t,3,3.6),mood:'happy'});ringDraw(k,0,0,{pop:filmPop(t,.4),hot:t>1.6?Math.floor((t-1.6)*5)%8:-1});if(t>1.4)k.fade(filmAt(t,1.4,1.9),()=>{k.text('receive',316,184,k.pale,21);k.text('ring',316,207,k.pale,21)})}},
  {say:'More packets are on the way, and Linux is busy again. What is the ring for?',len:3.6,cues:[[.4,'queued'],[1,'queued'],[1.6,'queued']],draw(k,t,g){netStage(k,g);netKid(k,560,g,{look:1});ringDraw(k,0,0);k.text('?',316,196+Math.sin(g*3)*3,k.gold,60);for(let i=0;i<3;i++)k.grow(74,200,filmPop(t,.3+i*.6),()=>k.byte(String(i+1),42+i*32,264+Math.sin(g*7+i)*2,28))}}
 ],after:[
  {say:'It’s the waiting line. The network card drops each packet straight into the next free slot. Linux doesn’t have to stop for it.',len:6,cues:[[.6,'queued'],[1.5,'queued'],[2.4,'queued'],[3.3,'queued'],[4.2,'queued']],draw(k,t,g){netStage(k,g);netKid(k,560,g,{look:1,mood:'calm'});k.say('Still busy',540,146,[552,194]);let n=0;for(let i=0;i<5;i++)if(t>=.6+i*.9+.55)n=i+1;ringDraw(k,0,n,{hot:n<5?n:-1});for(let i=0;i<5;i++)ringIn(k,i,t,.6+i*.9)}},
  {say:'When Linux is ready, it takes them out, oldest first. Nobody had to stand at the door.',len:5,cues:[[.6,'scan'],[1.2,'delivered'],[2.1,'delivered'],[3,'delivered']],draw(k,t,g){netStage(k,g);netKid(k,560,g,{mood:t>.5?'happy':'calm',reach:filmAt(t,.4,.8)});let o=0;for(let i=0;i<4;i++)if(t>=.9+i*.9)o=i+1;ringDraw(k,o,5,{hot:o});for(let i=0;i<4;i++)ringOut(k,i,t,.9+i*.9)}},
  {say:'An empty slot gets used again. The card fills, Linux empties, around and around.',len:6,cues:[[.4,'queued'],[1.6,'delivered'],[2.8,'queued'],[4,'delivered']],draw(k,t,g){netStage(k,g);netKid(k,560,g,{mood:'happy',reach:.8+Math.sin(g*5)*.2});let a=5,o=4;for(let i=0;i<7;i++){if(t>=.2+i*.75+.5)a=6+i;if(t>=.5+i*.75)o=5+i}ringDraw(k,Math.min(o,a),a,{hot:a%8});for(let i=0;i<7;i++){ringIn(k,5+i,t,.2+i*.75,.5);ringOut(k,4+i,t,.5+i*.75)}}},
  {say:'There’s a limit. If Linux falls too far behind, every slot is full, and the next packet is dropped.',len:5,cues:[[.4,'queued'],[1,'queued'],[1.6,'queued'],[2.9,'dropped']],draw(k,t,g){netStage(k,g);netKid(k,560,g,{look:1,mood:t>3?'puzzled':'calm'});let n=5;for(let i=0;i<3;i++)if(t>=.2+i*.6+.55)n=6+i;ringDraw(k,0,n);for(let i=0;i<3;i++)ringIn(k,5+i,t,.2+i*.6);if(n===8)k.text('FULL',316,196,k.red,28);
   if(t>2.4){let u=filmAt(t,2.4,2.9),d=Math.max(0,t-2.9);k.fade(1-d/1.6,()=>k.byte('9',92+110*u-d*14,216-30*u+d*d*52,28,'#ff8ea0'));if(t>2.9)k.grow(214,332,filmPop(t,2.9),()=>k.tag('dropped',214,332,k.red,19))}}}
 ]},
 16:{title:'What does picking up in groups change?',before:[
  {say:'A packet comes in, and the network card rings a bell. That’s called an interrupt. Linux stops what it was doing and picks it up.',len:6.4,cues:[[1.1,'right'],[3.6,'delivered']],draw(k,t,g){netStage(k,g,{t});netBell(k,210,108,t>1.1&&t<2.4?1:0,g);let x=548-(548-226)*(filmAt(t,2,3.2)-filmAt(t,4,5.4));netKid(k,x,g,{look:t>4&&t<5.6?1:-1,mood:t>1.1&&t<2?'ask':'calm',reach:filmAt(t,3.1,3.5)-filmAt(t,4,4.5)});let u=filmAt(t,.5,1.1);if(t>.5&&t<3.7)k.byte('1',60+(178-60)*u,216+50*u,30);if(t>1.3)k.grow(300,108,filmPop(t,1.3),()=>k.tag('interrupt',300,108,k.gold,19));workBar(k,392,330,220,t<2?t*.12:t>5.4?.24+(t-5.4)*.12:.24)}},
  {say:'Now packets come in fast. Ring, go, come back. Ring, go, come back. Look at the other work. It barely moves.',len:6.6,cues:[[.3,'right'],[1.6,'right'],[2.9,'right'],[4.2,'right'],[5.5,'right']],draw(k,t,g){netStage(k,g);let p=(t-.2)%1.3,r=t>.2&&t<6.6,out=r?Math.sin(Math.min(1,p/1.2)*3.14):0;netBell(k,210,108,r&&p<.45?1:0,g);netKid(k,540-300*out,g,{look:p>.65&&r?1:-1,mood:'puzzled',reach:out});let n=Math.max(0,Math.floor((t-.2)/1.3));for(let i=0;i<4;i++)k.byte(String(n+1+i),62+i*6+(i===0&&r?110:0),i===0?(r?268:280):280-i*32,28);k.tag('Bells: '+Math.min(5,n+1),360,108,k.gold,20);workBar(k,392,330,220,.3+t*.006)}},
  {say:'Linux has another way. It can pick up a whole group in one trip. What does that save?',len:4.6,cues:[[.4,'scan'],[2.4,'queued']],draw(k,t,g){netStage(k,g);netBell(k,210,108,0,g);let u=filmAt(t,.8,2)-filmAt(t,2.8,4.2),x=540-278*u;for(let i=0;i<6;i++){let carry=t>2.5;k.byte(String(i+1),carry?x-34+(i%3)*30:176+(i%3)*31,carry?168-Math.floor(i/3)*30:274-Math.floor(i/3)*31,28)}netKid(k,x,g,{look:t>2.8?1:-1,mood:'happy',wave:0});if(t>3.2)k.text('?',360,128+Math.sin(g*3)*3,k.gold,44)}}
 ],after:[
  {say:'Count the bells. One at a time, six packets mean six bells and six trips. In a group, the same six packets take one bell and one trip.',len:7,cues:[[.4,'tap'],[1.2,'tap'],[2,'tap'],[2.8,'tap'],[3.6,'tap'],[4.4,'tap'],[5,'right']],draw(k,t,g){netSky(k,g);k.box(10,46,304,290,'#3a2146','#a35c7c',18);k.box(326,46,304,290,'#14394a','#4fb39a',18);k.tag('One at a time',162,76,k.red,20);k.tag('In a group',478,76,k.mint,20);
   for(let i=0;i<6;i++){let p=filmPop(t,.4+i*.8);k.grow(50+i*45,146,p,()=>{netBell(k,50+i*45,140,t>.4+i*.8&&t<.9+i*.8?1:0,g);k.byte(String(i+1),50+i*45,202,28);k.path([[50+i*45-14,232],[50+i*45,244,50+i*45+14,232]],k.red,3)})}
   k.grow(478,146,filmPop(t,.4),()=>netBell(k,478,140,t>.4&&t<.9?1:0,g));for(let i=0;i<6;i++)k.grow(478,202,filmPop(t,.9+i*.15),()=>k.byte(String(i+1),403+i*30,202,28));if(t>1.8)k.path([[396,232],[478,262,560,232]],k.mint,3);
   let n=Math.min(6,Math.max(0,Math.floor((t-.4)/.8)+1));k.text(n+(n===1?' bell, ':' bells, ')+n+(n===1?' trip':' trips'),162,290,k.red,22);k.text('1 bell, 1 trip',478,290,k.mint,22)}},
  {say:'Here’s how. After the first bell, Linux switches the bell off. Then it keeps taking packets until none are left.',len:6,cues:[[.3,'right'],[1.5,'tap'],[2.6,'delivered'],[3.3,'delivered'],[4,'delivered'],[4.7,'delivered']],draw(k,t,g){netStage(k,g);let off=t>1.5;netBell(k,210,108,t>.3&&t<1.2?1:0,g,off);if(off)k.grow(300,108,filmPop(t,1.5),()=>k.tag('bell off',300,108,k.red,19));netKid(k,330,g,{mood:'happy',reach:filmAt(t,2.1,2.5)});for(let i=0;i<6;i++){let at=2.4+i*.5,u=filmAt(t,at,at+.5),x=176+(i%3)*31,y=274-Math.floor(i/3)*31;k.byte(String(i+1),x+(424+(i%3)*31-x)*u,y-Math.sin(u*3.14)*118,28)}}},
  {say:'When it has caught up, the bell goes back on. And the other work gets done again. In Linux this is called NAPI.',len:5.4,cues:[[.5,'tap'],[2,'win']],draw(k,t,g){netStage(k,g);netBell(k,210,108,0,g,t<.5);k.grow(t<.5?300:292,108,filmPop(t,.5),()=>k.tag('bell on',292,108,k.mint,19));netKid(k,330+218*filmAt(t,.8,2),g,{look:1,mood:'happy'});workBar(k,392,330,220,.3+.7*filmAt(t,1.8,5));if(t>3.2)k.grow(400,160,filmPop(t,3.2),()=>k.tag('NAPI',400,160,k.gold,30))}}
 ]},
 17:{title:'What does Linux keep about a packet?',before:[
  {say:'A packet lands in Linux. By itself it’s only a row of bytes.',len:3.8,cues:[[.4,'send'],[1.5,'queued']],draw(k,t,g){netStage(k,g,{t});netKid(k,560,g,{mood:t>1.6?'ask':'calm'});let u=filmAt(t,.4,1.6);packStrip(k,92+(300-92)*u,216,.5+.5*u)}},
  {say:'Linux needs to know more. So it starts a sheet of notes: where it came in, how big it is, and what kind it is.',len:5.6,cues:[[.3,'scan'],[1,'tap'],[1.9,'tap'],[2.7,'tap']],draw(k,t,g){netStage(k,g,{label:590});netKid(k,566,g,{mood:'calm',reach:filmAt(t,.3,.8)});packStrip(k,252,270);noteSheet(k,344,58,{t:t-.3,s:filmPop(t,.2)})}},
  {say:'Every packet gets its own sheet. Ten packets, ten sheets.',len:3.6,cues:[[.4,'queued'],[.9,'queued'],[1.4,'queued']],draw(k,t,g){netStage(k,g,{label:590});for(let i=0;i<3;i++)k.grow(240+i*118,180,filmPop(t,.3+i*.5)*.62,()=>{noteSheet(k,156+i*118,70,{});packStrip(k,240+i*118,290)})}},
  {say:'Linux has a name for that sheet. Which one is it?',len:2.8,cues:[[.3,'scan']],draw(k,t,g){netStage(k,g,{label:590});netKid(k,566,g,{mood:'ask'});packStrip(k,252,270);noteSheet(k,344,58);k.grow(428,78,1+Math.sin(g*4)*.05,()=>k.box(340,54,176,46,null,k.gold,10,4))}}
 ],after:[
  {say:'It’s called sk buff. That’s short for socket buffer. One sheet for each packet.',len:4.2,cues:[[.5,'right']],draw(k,t,g){netStage(k,g,{label:590});netKid(k,566,g,{mood:'happy'});packStrip(k,252,270);noteSheet(k,344,58,{name:t>.5?'sk_buff':'?'});if(t>.5&&t<1.4)k.grow(428,78,filmPop(t,.5),()=>k.box(338,52,180,50,null,k.mint,10,4))}},
  {say:'The bytes aren’t written on the sheet. The sheet points to them. Like a label that says: the box is over there.',len:5,cues:[[.8,'scan']],draw(k,t,g){netStage(k,g,{label:590});netKid(k,566,g);packStrip(k,252,270);noteSheet(k,344,58,{name:'sk_buff'});let u=filmAt(t,.6,1.6);k.path([[342,170],[252+90*(1-u),172,252+90*(1-u),170+70*u]],k.mint,4);if(u>=1)k.path([[243,232],[261,232],[252,246]],k.mint,0,true);if(t>1.8)k.fade(filmAt(t,1.8,2.2),()=>k.text('points to',262,150,k.mint,20))}},
  {say:'As the packet moves through Linux, the same sheet goes with it. Each part reads it and updates it.',len:6.4,cues:[[.4,'tap'],[2.4,'tap'],[4.4,'tap']],draw(k,t,g){netStage(k,g,{label:590});let at=t<2.2?0:t<4.2?1:2,x=[222,362,502],u=at+0,pos=x[0]+(x[1]-x[0])*filmAt(t,1.8,2.5)+(x[2]-x[1])*filmAt(t,3.8,4.5);['Card driver','IP','TCP'].forEach((n,i)=>{k.box(x[i]-56,246,126,46,at===i?'#21407a':'#152a55',at===i?k.mint:'#5b86c9',9,at===i?3:1.5);k.text(n,x[i]+7,270,at===i?k.mint:k.pale,20)});
   k.grow(pos+7,158,.86,()=>{k.box(pos-60,92,134,134,'#f6f1dd','#c9bd90',8,1.5);k.box(pos-60,92,134,34,'#1f8a66',null,8);k.text('sk_buff',pos+7,110,'#fff',22);k.text('Now at',pos+7,152,'#8a7d55',20);k.text(['driver','IP','TCP'][at],pos+7,186,'#2b2540',26)})}},
  {say:'Once your program has read the data, Linux throws the sheet away and frees the memory.',len:4.4,cues:[[1,'delivered'],[2.6,'queued']],draw(k,t,g){netStage(k,g,{label:590});k.box(162,124,128,176,'#3a2f14','#ffd66c80',12);k.kid(212,292,{g,mood:t>1.6?'happy':'calm',reach:filmAt(t,.6,1.2)});k.tag('Your program',226,150,k.gold,18);let u=filmAt(t,.5,1.6);packStrip(k,400-118*u,262+4*u,1-.5*u);let v=filmAt(t,2.1,3);k.path([[452,246],[458,292],[502,292],[508,246]],'#6d7897',0,true);k.box(446,238,68,10,'#9db2cf',null,4);if(v<1)k.fade(1-v*v,()=>k.grow(480,150+80*v,.62*(1-.7*v),()=>noteSheet(k,396,66+80*v,{name:'sk_buff'})));netKid(k,572,g,{mood:'happy'})}}
 ]},
 18:{title:'What kind of message is inside?',before:[
  {say:'To Linux, a packet is a row of bytes. Each one has a number, and counting starts at zero.',len:4.6,cues:[[.1,'queued'],[.9,'queued'],[1.7,'tap']],draw(k,t,g){netSky(k,g);k.tag('The start of one packet',320,76,k.pale,21);typeRow(k,g,{t});k.kid(320,346,{g,cap:netCap,shirt:'#3f8cff',hair:'#4a3326'})}},
  {say:'The first six bytes say which machine it’s going to. The next six say which one it came from.',len:5.2,cues:[[.5,'tap'],[2.7,'tap']],draw(k,t,g){netSky(k,g);typeRow(k,g,{lit:t>2.6?2:t>.4?1:0});if(t>.4)typeSpan(k,0,5,124,'Going to',k.blue,filmAt(t,.4,.9));if(t>2.6)typeSpan(k,6,11,124,'Came from',k.lilac,filmAt(t,2.6,3.1));k.kid(320,346,{g,cap:netCap,shirt:'#3f8cff',hair:'#4a3326',look:t>2.6?1:-1,reach:.7})}},
  {say:'Then come bytes twelve and thirteen. They say what kind of message is inside. Here they are: zero eight, zero zero.',len:5.4,cues:[[.5,'scan'],[3,'tap'],[3.8,'tap']],draw(k,t,g){netSky(k,g);typeRow(k,g,{lit:3,dim:t>.5});typeSpan(k,0,5,124,'Going to','#4a6a9a');typeSpan(k,6,11,124,'Came from','#6c5f96');typeSpan(k,12,13,106,'What kind?',k.gold,filmAt(t,.3,.8));k.kid(430,346,{g,cap:netCap,shirt:'#3f8cff',hair:'#4a3326',look:1,reach:.9,mood:'ask'});k.grow(230,290,filmPop(t,2.8),()=>{k.box(140,254,82,64,'#4a3a0c',k.gold,10,3);k.text('08',181,288,k.gold,38)});k.grow(290,290,filmPop(t,3.7),()=>{k.box(232,254,82,64,'#4a3a0c',k.gold,10,3);k.text('00',273,288,k.gold,38)})}},
  {say:'So what kind is it?',len:2.2,cues:[[.3,'scan']],draw(k,t,g){netSky(k,g);typeRow(k,g,{lit:3,dim:true,y:120});for(let i=0;i<2;i++){k.box(226+i*98,210,88,72,'#4a3a0c',k.gold,10,3);k.text(['08','00'][i],270+i*98,248,k.gold,42)}k.text('= ?',462,246+Math.sin(g*3)*3,k.gold,42)}}
 ],after:[
  {say:'Read them left to right, the order they came in. Zero eight, then zero zero. Together: 0800.',len:5,cues:[[.6,'tap'],[1.6,'tap'],[2.8,'right']],draw(k,t,g){netSky(k,g);typeRow(k,g,{lit:3,dim:true,y:110});let m=filmAt(t,2.3,2.9)*10;for(let i=0;i<2;i++){let on=t>.6+i;k.box(212+i*118+(i?-m:m),204,98,78,on?'#4a3a0c':'#16203f',on?k.gold:'#33447a',10,on?3.5:1.5);k.text(['08','00'][i],261+i*118+(i?-m:m),245,on?k.gold:'#7e90b8',46)}if(t<2.4)k.path([[232,308],[408,308]],k.gold,4),k.path([[400,298],[418,308],[400,318]],k.gold,0,true);if(t>2.9)k.grow(320,318,filmPop(t,2.9),()=>k.tag('0800',320,318,k.mint,28))}},
  {say:'Linux has a list of these codes. 0800 means IPv4. 86DD would mean IPv6.',len:5.2,cues:[[.4,'scan'],[1.5,'right']],draw(k,t,g){netSky(k,g);[['0800','IPv4'],['0806','ARP'],['86DD','IPv6']].forEach(([a,b],i)=>{let y=92+i*74,on=i===0&&t>1.4||i===2&&t>3.4;k.grow(380,y,filmPop(t,.2+i*.2),()=>{k.box(206,y-30,390,60,on&&!i?'#14503f':'#16244d',on?(i?k.blue:k.mint):'#45598f',12,on?3.5:1.5);k.text(a,296,y+1,on&&!i?k.mint:k.pale,32);k.path([[372,y],[412,y]],'#6f81a8',3);k.text(b,496,y+1,on&&!i?k.mint:k.pale,32)})});k.kid(104,318,{g,cap:netCap,shirt:'#3f8cff',hair:'#4a3326',mood:t>1.5?'happy':'calm',reach:filmAt(t,1,1.5)})}},
  {say:'Now Linux knows how to read the rest. It hands the packet to its IPv4 part, which finds the addresses inside.',len:5,cues:[[.6,'send'],[2.4,'delivered']],draw(k,t,g){netSky(k,g);let u=filmAt(t,.5,1.9);['IPv4','IPv6'].forEach((n,i)=>{let y=100+i*124,on=!i&&t>1.8;k.box(380,y-44,236,106,on?'#14503f':'#16244d',on?k.mint:'#45598f',14,on?3.5:1.5);k.text(n,498,y-22,on?k.mint:'#8ea2c9',26);if(on)k.fade(filmAt(t,2.2,2.8),()=>{k.text('From 10.0.0.7',498,y+12,k.pale,21);k.text('To 10.0.0.2',498,y+40,k.pale,21)})});k.kid(90,318,{g,cap:netCap,shirt:'#3f8cff',hair:'#4a3326',mood:'happy',reach:1-u});k.grow(166+130*u,210-96*u,1,()=>packStrip(k,166+130*u,210-96*u,.95))}},
  {say:'Careful: most computers store numbers in the opposite order. Read carelessly, 0800 turns into 0008. So a program converts it before it compares.',len:7,cues:[[2,'miss'],[5.2,'right']],draw(k,t,g){netSky(k,g);let sw=filmAt(t,1.6,2.5)-filmAt(t,4.8,5.6),bad=t>2&&t<5.2;k.tag(bad?'In memory, flipped':'As it came in',320,84,bad?k.red:k.mint,21);for(let i=0;i<2;i++){let x=216+i*118+(i?-1:1)*118*sw,y=150-Math.sin(sw*3.14)*(i?34:-34);k.box(x,y,98,78,bad?'#4a1f33':'#4a3a0c',bad?k.red:k.gold,10,3);k.text(['08','00'][i],x+49,y+41,bad?k.red:k.gold,46)}k.text(bad?'0008: not on the list':'0800: IPv4',320,274,bad?k.red:k.mint,25);if(t>5.3)k.grow(320,318,filmPop(t,5.3),()=>k.tag('bpf_htons( ) puts it right',320,318,k.pale,21))}}
 ]},
 19:{title:'Why is one processor buried?',before:[
  {say:'This computer has eight processors, called CPUs. Each one looks after its own queue of packets.',len:4.6,cues:[[.2,'tap'],[1,'tap'],[1.8,'tap']],draw(k,t,g){laneStage(k,g,Array(8).fill('calm'),{t})}},
  {say:'But look at what happens. Every packet goes into the same queue. One CPU is buried, and seven are asleep.',len:6,cues:[[.3,'queued'],[1.2,'queued'],[2.1,'queued'],[3,'queued'],[3.9,'dropped']],draw(k,t,g){let m=Array(8).fill(t>2?'sleep':'calm');m[0]=t>1.6?'hot':'calm';laneStage(k,g,m);for(let i=0;i<16;i++){let at=.2+i*.32,end=Math.max(0,11-i)*26,u=filmAt(t,at,at+.5),v=filmAt(t,at+.4,at+1.1);if(t>at&&i<12)k.byte(String.fromCharCode(65+i%8),84+u*100+end*v,175+(laneY(0)-175)*u,23,flowInk[i%8])}}},
  {say:'Packets wait, and some get dropped. And most of the computer is doing nothing.',len:3.8,cues:[[.6,'dropped'],[1.8,'dropped']],draw(k,t,g){let m=Array(8).fill('sleep');m[0]='hot';laneStage(k,g,m);for(let i=0;i<12;i++)k.byte(String.fromCharCode(65+i%8),184+(11-i)*26,laneY(0)+Math.sin(g*14+i)*.8,23,flowInk[i%8]);for(let i=0;i<2;i++){let d=t-.5-i*1.2;if(d>0&&d<1.5)k.fade(1-d/1.5,()=>k.byte(String.fromCharCode(67+i),140+d*22,96+d*d*70,23,k.red))}}},
  {say:'The network card has a feature that can spread them out. Which one is it?',len:3.2,cues:[[.4,'scan']],draw(k,t,g){let m=Array(8).fill('sleep');m[0]='hot';laneStage(k,g,m);for(let i=0;i<12;i++)k.byte(String.fromCharCode(65+i%8),184+(11-i)*26,laneY(0),23,flowInk[i%8]);k.grow(64,174,filmPop(t,.4),()=>{k.box(38,146,52,56,'#4a3a0c',k.gold,8,3);k.text('?',64,176,k.gold,36)})}}
 ],after:[
  {say:'It’s called RSS. The card looks at who each packet is from and who it’s for. It turns that into a number, and the number picks the queue.',len:7,cues:[[.4,'right'],[2.4,'scan'],[5,'queued']],draw(k,t,g){laneStage(k,g,Array(8).fill('calm'));k.grow(64,174,filmPop(t,.3),()=>{k.box(32,148,64,52,'#14503f',k.mint,8,3);k.text('RSS',64,175,k.mint,24)});
   if(t>1.2&&t<5)k.grow(340,180,filmPop(t,1.2),()=>{k.box(196,110,292,150,'#0c1534f5',k.gold,14,3);k.byte('A',226,140,28,flowInk[0]);k.text('From 10.0.0.7',358,142,k.pale,21);k.text('To 10.0.0.2',358,172,k.pale,21);if(t>3)k.grow(340,222,filmPop(t,3),()=>k.text('→ queue 5',342,226,k.gold,28))});lanePack(k,0,5,t,5.1,{hold:2.2})}},
  {say:'Now different conversations go to different queues. All eight CPUs share the work.',len:5.6,cues:[[.2,'queued'],[1,'queued'],[1.8,'queued'],[2.6,'win']],draw(k,t,g){laneStage(k,g,Array(8).fill(t>1.5?'happy':'calm'));k.box(32,148,64,52,'#14503f',k.mint,8,3);k.text('RSS',64,175,k.mint,24);for(let i=0;i<24;i++)lanePack(k,i%8,flowLane[i%8],t,.1+i*.2,{hold:2})}},
  {say:'The same conversation always gets the same number. So its packets stay in one queue, and stay in order.',len:5.4,cues:[[.3,'queued'],[1.1,'queued'],[1.9,'queued']],draw(k,t,g){let m=Array(8).fill('calm');m[5]='happy';laneStage(k,g,m);k.box(32,148,64,52,'#14503f',k.mint,8,3);k.text('RSS',64,175,k.mint,24);for(let i=0;i<5;i++){let at=.2+i*.7,u=filmAt(t,at,at+.5),v=filmAt(t,at+.4,at+1.5);if(t>at)k.byte('A'+(i+1),84+u*100+(468-i*40-184)*v,175+(laneY(5)-175)*u,30,flowInk[0])}}},
  {say:'It can’t split one giant conversation, though. That still lands on a single CPU.',len:4.4,cues:[[.4,'queued'],[1.6,'miss']],draw(k,t,g){let m=Array(8).fill('sleep');m[5]=t>1.4?'hot':'calm';laneStage(k,g,m);k.box(32,148,64,52,'#14503f',k.mint,8,3);k.text('RSS',64,175,k.mint,24);for(let i=0;i<12;i++){let at=.1+i*.14,u=filmAt(t,at,at+.4),v=filmAt(t,at+.3,at+.9);if(t>at)k.byte('A',84+u*100+(11-i)*26*v,175+(laneY(5)-175)*u,23,flowInk[0])}}}
 ]}
});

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
