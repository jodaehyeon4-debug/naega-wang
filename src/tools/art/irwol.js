// 일월오봉도 그리기: node irwol.js 나올그림.webp [너비]
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');
const paint=()=>{const W=2000,H=760,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*R(),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),rgb=(a,o=1)=>`rgba(${a.map(v=>v|0).join()},${o})`;
const INK=[24,30,34],AZ=[36,82,112],JADE=[58,122,98],PALE=[150,168,118],OCH=[196,164,104],CREAM=[238,226,196];
// 하늘(오래된 비단)
let g=c.createLinearGradient(0,0,0,H*.75);g.addColorStop(0,'#27465a');g.addColorStop(.45,'#4d7480');g.addColorStop(1,'#a9b79c');c.fillStyle=g;c.fillRect(0,0,W,H);
// 구름띠
const cloud=(x,y,w)=>{c.save();for(let k=0;k<5;k++){const yy=y+k*9-18,ww=w*(1-Math.abs(k-2)*.22),xx=x+rr(-30,30);c.beginPath();c.moveTo(xx-ww,yy);c.bezierCurveTo(xx-ww*.5,yy-16,xx+ww*.4,yy-14,xx+ww,yy);c.bezierCurveTo(xx+ww*.5,yy+9,xx-ww*.4,yy+10,xx-ww,yy);c.fillStyle=rgb(CREAM,.17);c.fill()}c.restore()};
[[330,250,210],[820,120,170],[1220,190,190],[1690,280,230],[1010,300,240]].forEach(a=>cloud(...a));
// 해와 달
const orb=(x,y,r,f,e)=>{c.beginPath();c.arc(x,y,r+13,0,7);c.fillStyle=e;c.fill();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill();c.lineWidth=4;c.strokeStyle=rgb(INK,.8);c.stroke()};
let s=c.createRadialGradient(1500,130,8,1500,130,62);s.addColorStop(0,'#d8432c');s.addColorStop(1,'#a9281d');orb(1500,132,58,s,'rgba(226,120,70,.30)');
s=c.createRadialGradient(490,125,8,500,132,60);s.addColorStop(0,'#fbf6e6');s.addColorStop(1,'#d9d5c2');orb(500,132,56,s,'rgba(250,246,228,.25)');
// 봉우리: 손가락 같은 바위 주름을 뒤에서 앞으로 겹침
const lobe=(x,y,w,h,t,o=1)=>{const l=rr(-.12,.12)*w,P=new Path2D();P.moveTo(x-w/2,y);P.bezierCurveTo(x-w*.52,y-h*.55,x-w*.30+l,y-h,x+l,y-h);P.bezierCurveTo(x+w*.30+l,y-h,x+w*.52,y-h*.55,x+w/2,y);
 const top=mix(AZ,JADE,Math.min(1,t*1.5)),bot=mix(JADE,OCH,Math.max(0,t*1.15-.2));const q=c.createLinearGradient(x-w*.2,y-h,x+w*.2,y);q.addColorStop(0,rgb(mix(top,[12,40,54],.25)));q.addColorStop(.28,rgb(top));q.addColorStop(1,rgb(mix(bot,CREAM,.18)));c.fillStyle=q;c.fill(P);
 c.save();c.clip(P);c.lineWidth=w*.16;c.strokeStyle=rgb(mix(top,[10,34,44],.45),.35);c.beginPath();c.moveTo(x+w/2,y);c.bezierCurveTo(x+w*.52,y-h*.55,x+w*.30+l,y-h,x+l,y-h);c.stroke();
 c.lineWidth=1.6;c.strokeStyle=rgb(INK,.35);for(let k=1;k<4;k++){const f=k/4-.5;c.beginPath();c.moveTo(x+f*w*.9,y);c.quadraticCurveTo(x+f*w*.75,y-h*.5,x+l+f*w*.18,y-h*rr(.72,.9));c.stroke()}c.restore();
 c.lineWidth=2.6;c.strokeStyle=rgb(INK,.85);c.stroke(P);
 // 이끼 점
 for(let k=0;k<4;k++){const a=rr(.15,.95),sx=R()<.5?-1:1,px=x+l*(1-a)+sx*w*.40*(1-Math.pow(1-a*.0,2)+.0)*(1-a*.55),py=y-h*(a*.92);c.fillStyle=rgb(R()<.5?CREAM:[18,48,44],.9);c.beginPath();c.arc(px,py,rr(2,3.4),0,7);c.fill()}};
const peak=(cx,top,base,half)=>{const rows=7;for(let r=0;r<rows;r++){const t=r/(rows-1),y=top+(base-top)*(.30+.70*Math.pow(t,.95)),hw=half*(.10+.90*Math.pow(t,1.15)),n=1+Math.round(r*1.35),w=Math.max(half*.46,2*hw/n*1.35);const xs=[];for(let i=0;i<n;i++)xs.push(n===1?cx:cx-hw+2*hw*i/(n-1));xs.sort((a,b)=>Math.abs(b-cx)-Math.abs(a-cx));xs.forEach(x=>lobe(x+rr(-6,6),y+rr(-6,8),w*rr(.86,1.1),(base-top)*(r?rr(.27,.36):.30),t))}};
peak(330,250,640,190);peak(1670,250,640,190);peak(665,190,640,205);peak(1335,190,640,205);peak(1000,60,650,250);
// 폭포 둘
const fall=(x,y0,y1)=>{c.save();c.beginPath();c.moveTo(x-13,y0+8);c.quadraticCurveTo(x,y0-10,x+13,y0+8);c.moveTo(x-13,y0+8);c.bezierCurveTo(x-20,y0+60,x-12,y1-80,x-30,y1);c.lineTo(x+30,y1);c.bezierCurveTo(x+14,y1-80,x+20,y0+60,x+13,y0);c.closePath();c.fillStyle='#eef0e4';c.fill();c.lineWidth=2.6;c.strokeStyle=rgb(INK,.85);c.stroke();c.clip();c.lineWidth=1.7;c.strokeStyle='rgba(60,104,124,.65)';for(let k=-4;k<=4;k++){c.beginPath();c.moveTo(x+k*3,y0);c.bezierCurveTo(x+k*4,y0+60,x+k*3.4,y1-80,x+k*7,y1);c.stroke()}c.restore()};
fall(832,430,655);fall(1168,430,655);
// 물결
const wave=(y,s,t)=>{for(let x=-s+(t%2)*s;x<W+s*2;x+=s*2){for(let k=0;k<4;k++){c.beginPath();c.arc(x,y,s*(1.06-k*.25),Math.PI,0);c.closePath();c.fillStyle=k%2?rgb(mix([224,228,208],[120,158,166],t/6)):rgb(mix([54,104,124],[26,62,84],t/6));c.fill();c.lineWidth=2;c.strokeStyle=rgb(INK,.6);c.beginPath();c.arc(x,y,s*(1.06-k*.25),Math.PI,0);c.stroke()}
  // 물머리 거품
  if(t<5)for(let k=0;k<5;k++){const a=Math.PI*(1.18+k*.16),px=x+Math.cos(a)*s*1.06,py=y+Math.sin(a)*s*1.06;c.beginPath();c.arc(px,py-3,s*.13,0,7);c.fillStyle='#f2f1e2';c.fill();c.lineWidth=1.6;c.strokeStyle=rgb(INK,.75);c.stroke()}}};
for(let t=0;t<6;t++)wave(664+t*22,38,t);
// 소나무
const pine=(x,y,dir,k)=>{c.save();c.translate(x,y);c.scale(dir*k,k);
 const pr=[[0,0],[-14,-120],[26,-230],[4,-350]];const pt=t=>{const u=1-t;return[0,1].map(i=>u*u*u*pr[0][i]+3*u*u*t*pr[1][i]+3*u*t*t*pr[2][i]+t*t*t*pr[3][i])};
 const limb=(f,w0,w1)=>{const L=[],Q=[];for(let i=0;i<=26;i++){const t=i/26,p=f(t),q=f(Math.min(1,t+.02)),a=Math.atan2(q[1]-p[1],q[0]-p[0]);const w=w0+(w1-w0)*t;if(t<1||1){L.push([p[0]-Math.sin(a)*w,p[1]+Math.cos(a)*w]);Q.unshift([p[0]+Math.sin(a)*w,p[1]-Math.cos(a)*w])}}L.pop();Q.shift();c.beginPath();[...L,...Q].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();const q=c.createLinearGradient(-20,0,22,0);q.addColorStop(0,'#b8553a');q.addColorStop(1,'#6e2a20');c.fillStyle=q;c.fill();c.lineWidth=3;c.strokeStyle=rgb(INK,.95);c.stroke();c.save();c.clip();c.lineWidth=1.6;c.strokeStyle='rgba(40,14,12,.6)';for(let i=1;i<26;i++){const p=f(i/26);for(const o of[-8,2,11]){c.beginPath();c.arc(p[0]+o+(i%2)*5,p[1],5.5,0,Math.PI);c.stroke()}}c.restore()};
 const br=(t,dx,dy,w)=>{const p=pt(t);limb(u=>[p[0]+dx*u,p[1]+dy*u-Math.sin(u*3.1)*16],w,w*.45);return[p[0]+dx,p[1]+dy]};
 const pads=[];[[.42,-118,-20,8],[.55,112,-34,8],[.72,-96,-34,7],[.86,86,-26,6]].forEach(a=>pads.push(br(...a)));limb(pt,21,9);pads.push([...pt(1)]);
 const pad=(px,py,w)=>{c.beginPath();const n=7;c.moveTo(px-w,py+10);for(let i=0;i<n;i++){const a=px-w+2*w*(i+.5)/n,b=px-w+2*w*(i+1)/n,h=26+Math.sin((i+.5)/n*Math.PI)*22;c.quadraticCurveTo(a,py-h,b,py+10-(i<n-1?Math.sin((i+1)/n*Math.PI)*14:0))}c.quadraticCurveTo(px,py+24,px-w,py+10);c.closePath();const q=c.createLinearGradient(0,py-40,0,py+20);q.addColorStop(0,'#3f7c56');q.addColorStop(1,'#173f38');c.fillStyle=q;c.fill();c.lineWidth=2.8;c.strokeStyle=rgb(INK,.95);c.stroke();c.save();c.clip();c.lineWidth=1.3;for(let i=0;i<n*2;i++){const bx=px-w+2*w*(i+.5)/(n*2),by=py+8-(i%2)*14;for(let k=0;k<9;k++){const a=-Math.PI*(k/8);c.beginPath();c.moveTo(bx,by);c.lineTo(bx+Math.cos(a)*19,by+Math.sin(a)*19);c.strokeStyle=k%2?'rgba(176,206,140,.75)':'rgba(10,34,30,.7)';c.stroke()}}c.restore()};
 pads.forEach((p,i)=>{pad(p[0],p[1]+4,i===4?84:66);pad(p[0]+(i%2?26:-22),p[1]-26,i===4?58:44)});c.restore()};
// 솔밭 바위
const rock=(x,w,h)=>{for(let k=0;k<5;k++)lobe(x+(k-2)*w*.22,H-46+Math.abs(k-2)*6,w*.36,h*(1-Math.abs(k-2)*.16),.75)};
rock(130,430,170);rock(1870,430,170);
pine(96,H-120,1,1.28);pine(238,H-104,-1,.92);pine(1904,H-120,-1,1.28);pine(1762,H-104,1,.92);
for(let t=4;t<6;t++)wave(664+t*24,38,t);
// 결(비단 올)과 때
const im=c.getImageData(0,0,W,H),d=im.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,n=(R()-.5)*13+((y%3===0)?-3:1)+((x%4===0)?-2:1);d[i]+=n+3;d[i+1]+=n;d[i+2]+=n-4}c.putImageData(im,0,0);
// 병풍 여덟 폭
for(let i=0;i<8;i++){const x=i*W/8,q=c.createLinearGradient(x,0,x+W/8,0);if(i%2){q.addColorStop(0,'rgba(14,20,26,.30)');q.addColorStop(1,'rgba(14,20,26,0)')}else{q.addColorStop(0,'rgba(255,246,220,.10)');q.addColorStop(1,'rgba(14,20,26,.10)')}c.fillStyle=q;c.fillRect(x,0,W/8,H);if(i){c.fillStyle='rgba(20,18,16,.55)';c.fillRect(x-1.5,0,3,H);c.fillStyle='rgba(240,222,180,.25)';c.fillRect(x+1.5,0,1.5,H)}}
return cv};
(async()=>{const b=await chromium.launch(),p=await b.newPage();const w=+process.argv[3]||1600;const u=await p.evaluate(([f,w])=>{const cv=(0,eval)('('+f+')')();const o=document.createElement('canvas');o.width=w;o.height=Math.round(w*cv.height/cv.width);const g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(cv,0,0,o.width,o.height);return o.toDataURL('image/webp',.8)},[paint.toString(),w]);fs.writeFileSync(process.argv[2],Buffer.from(u.split(',')[1],'base64'));console.log(fs.statSync(process.argv[2]).size);await b.close()})();
