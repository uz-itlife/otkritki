// Alternative back-side templates. Each takes the engine kit `k` from postcard.js
// (current state S plus drawing helpers) and returns a 1280×918 canvas.
import { ramhornOrn, geoOrn, stitchBackOrn } from "./ornaments";

/* Back templates: id, Russian name, recommended ink (applied when the template is picked). */
export const BACKS = [{id:"classic",n:"Советская классика"},{id:"card60",n:"Почтовая карточка 60-х"},{id:"minimal",n:"Минимализм"},{id:"garland",n:"Ёлочная гирлянда"},
 {id:"ornament",n:"Восточный орнамент",ink:"#1d3f75"},{id:"night",n:"Праздничная ночь",ink:"#f3e7c4"},{id:"letter",n:"Письмо без адреса"},{id:"kraft",n:"Крафт «Авиа»",ink:"#2b2118"},
 {id:"ramhorn",n:"Қошқар мүйиз",ink:"#7d0f18"},{id:"stitch",n:"Вышивка",ink:"#1b1b1b"},{id:"geo",n:"Чёрный орнамент",ink:"#1d2b4a"}];
/* Extra light inks offered on the dark back. */
export const NIGHT_INKS = [["#f3e7c4","Светлые"],["#ffffff","Белые"]];

const W=1280, H=918;

/* Greeting + signature, shrinking the hand until it fits between TOP and BOTTOM. */
function writeText(k,x,X0,TOP,BOTTOM,MAXW,rng,start){
  const S=k.S, ink=S.ink;
  let size=Math.round((start||44)*S.hand/100), lines, sig, lh;
  for(;size>=16;size-=2){ x.font=k.handFont(size); lines=k.wrap(x,S.text,MAXW); sig=k.signLines(x,MAXW-40); lh=size*1.55;
    if((lines.length+(sig.length?1.1+sig.length:0))*lh<=BOTTOM-TOP) break; }
  let y=TOP+size*1.1;
  for(const l of lines){ if(l) k.handLine(x,l,X0,y,size,rng,ink); y+=lh; }
  if(sig.length){ y+=lh*1.1; let endX=0;
    sig.forEach((l,i)=>{ x.font=k.handFont(size); const w=x.measureText(l).width;
      const sx=S.signAlign==="right"?X0+MAXW-w-(S.heart&&i===sig.length-1?size:0):X0+4;
      endX=k.handLine(x,l,sx,y,size,rng,ink); if(i<sig.length-1) y+=lh; });
    if(S.heart) k.heart(x,endX+size*.5,y-size*.32,size*.9,ink); }
}
function hline(x,x1,x2,y,c,lw=1.4){ x.save(); x.strokeStyle=c; x.lineWidth=lw; x.beginPath(); x.moveTo(x1,y); x.lineTo(x2,y); x.stroke(); x.restore(); }
function vline(x,X,y1,y2,c,lw=1.4){ x.save(); x.strokeStyle=c; x.lineWidth=lw; x.beginPath(); x.moveTo(X,y1); x.lineTo(X,y2); x.stroke(); x.restore(); }
/* "To" on one line (shrunk to fit), the address wrapped over the given lines. to=[x,y,right], lines=[[x,y,right],…]. */
function addr(k,x,rng,to,lines,size=36){
  const S=k.S, ink=S.ink;
  if(S.to.trim()){ let s=size; x.font=k.handFont(s); while(x.measureText(S.to).width>to[2]-to[0] && s>18){ s-=2; x.font=k.handFont(s); }
    k.handLine(x,S.to,to[0],to[1],s,rng,ink); }
  if(S.addr.trim()){ const maxW=Math.min(...lines.map(([a,,b])=>b-a)); let s=size*.9, out;
    for(;;s-=2){ x.font=k.handFont(s); out=k.wrap(x,S.addr,maxW).filter(Boolean); if(out.length<=lines.length||s<=18) break; }
    out.slice(0,lines.length).forEach((l,i)=>k.handLine(x,l,lines[i][0],lines[i][1],s,rng,ink)); }
}
function zipBoxes(k,x,X,Y,c,rng){ const z=(k.S.zip||"").replace(/\D/g,"");
  for(let i=0;i<6;i++){ x.save(); x.strokeStyle=c; x.lineWidth=1.5; x.strokeRect(X+i*44,Y,36,48); x.restore();
    if(z[i]) k.handLine(x,z[i],X+i*44+9,Y+38,34,rng,k.S.ink); } }
const imprint=k=>`© Новогодняя почта · ${k.SITE_URL}`;
function start(k,seed){ const c=k.mk(W,H); return [c,c.getContext("2d"),k.rngFrom(seed)]; }

/* 1960s "Почтовая карточка" */
function card60(k){ const S=k.S, [c,x,rng]=start(k,S.seed*3+1); k.paper(x,W,H,rng);
  const P="#3a3328"; x.fillStyle=P; x.textAlign="center"; x.font='700 40px "PT Serif", serif'; x.letterSpacing="10px"; x.fillText("ПОЧТОВАЯ КАРТОЧКА",W/2,78); x.letterSpacing="0px";
  x.font='italic 700 18px "PT Serif", serif'; x.fillText("Новогодняя почта",W/2,108); hline(x,180,W-180,124,P,1.2);
  vline(x,660,160,860,P,1.5); vline(x,666,160,860,P,.8);
  x.save(); x.setLineDash([6,5]); x.strokeStyle=P; x.lineWidth=1.2; x.strokeRect(1060,150,150,190); x.restore();
  k.drawStamp(x,S.stamp,1072,160,126,172,S.stampLabel,k.tone());
  x.textAlign="left"; x.font='italic 700 22px "PT Serif", serif'; x.fillStyle=P;
  x.fillText("Кому",700,430); hline(x,760,1220,432,P); hline(x,700,1220,492,P);
  x.fillText("Куда",700,560); hline(x,760,1220,562,P); hline(x,700,1220,622,P); hline(x,700,1220,682,P);
  x.font='16px "PT Sans", sans-serif'; x.fillText("Индекс места назначения",700,740); zipBoxes(k,x,700,752,P,rng);
  x.font='15px "PT Sans", sans-serif'; x.fillText("Адрес отправителя",40,830); hline(x,40,620,860,P,1);
  if(S.siteMark){ x.font='12px "PT Serif", serif'; x.textAlign="right"; x.fillText(imprint(k),W-40,900); x.textAlign="left"; }
  addr(k,x,rng,[780,424,1220],[[780,554,1220],[700,614,1220],[700,674,1220]]);
  writeText(k,x,40,150,800,590,rng);
  if(S.postmark) k.postmark(x,1030,330,S.pmDate||"",rng); k.age(x,W,H,rng); return c; }

/* Minimal */
function minimal(k){ const S=k.S, [c,x,rng]=start(k,S.seed*5+2); x.fillStyle="#fbfbf9"; x.fillRect(0,0,W,H);
  const G="#b9bcc2"; vline(x,760,90,830,G,1.2);
  x.save(); x.strokeStyle=G; x.lineWidth=1.2; x.strokeRect(1070,60,150,180); x.restore();
  k.drawStamp(x,S.stamp,1080,70,130,160,S.stampLabel,"#fbfbf9");
  [470,550,630,710].forEach(y=>hline(x,800,1210,y,G,1.2));
  x.fillStyle=G; x.font='600 13px "PT Sans", sans-serif'; x.letterSpacing="3px"; x.fillText("NEW YEAR · 2027",70,70); x.letterSpacing="0px";
  if(S.siteMark){ x.font='12px "PT Sans", sans-serif'; x.textAlign="right"; x.fillText(k.SITE_URL,1210,860); x.textAlign="left"; }
  addr(k,x,rng,[810,462,1210],[[810,542,1210],[810,622,1210],[810,702,1210]]);
  writeText(k,x,70,100,820,640,rng);
  if(S.postmark) k.postmark(x,1045,240,S.pmDate||"",rng); k.age(x,W,H,rng); return c; }

/* Fir garland border */
function garland(k){ const S=k.S, [c,x,rng]=start(k,S.seed*7+3); x.fillStyle="#fffdf7"; x.fillRect(0,0,W,H);
  const branch=(x1,y1,x2,y2)=>{ const n=Math.hypot(x2-x1,y2-y1)/6; for(let i=0;i<n;i++){ const t=i/n, px=x1+(x2-x1)*t, py=y1+(y2-y1)*t;
    for(let j=0;j<3;j++){ const a=rng()*Math.PI*2, l=8+rng()*14; x.strokeStyle=["#2f6b4c","#3e8a5c","#245a3f"][j]; x.lineWidth=2; x.beginPath(); x.moveTo(px,py); x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l); x.stroke(); } }
    for(let i=0;i<n/5;i++){ const t=rng(), px=x1+(x2-x1)*t+(rng()-.5)*14, py=y1+(y2-y1)*t+(rng()-.5)*14; x.fillStyle=rng()<.7?"#c62828":"#f2c14e"; x.beginPath(); x.arc(px,py,4+rng()*3,0,7); x.fill(); } };
  branch(24,24,W-24,24); branch(24,H-24,W-24,H-24); branch(24,24,24,H-24); branch(W-24,24,W-24,H-24);
  x.save(); x.lineWidth=5; x.setLineDash([18,14]); x.strokeStyle="#c62828"; x.beginPath(); x.moveTo(700,100); x.lineTo(700,830); x.stroke(); x.lineDashOffset=16; x.strokeStyle="#2f6b4c"; x.stroke(); x.restore();
  x.fillStyle="#c62828"; x.font='52px "Marck Script", cursive'; x.fillText("С Новым годом!",70,120);
  k.drawStamp(x,S.stamp,1060,70,135,190,S.stampLabel,"#fffdf7"); if(S.postmark) k.postmark(x,1035,240,S.pmDate||"",rng);
  const R="#a32020"; x.font='italic 700 24px "PT Serif", serif'; x.fillStyle=R; x.fillText("Кому",740,440); hline(x,810,1210,442,R,1.3); hline(x,740,1210,502,R,1.3);
  x.fillText("Куда",740,580); hline(x,810,1210,582,R,1.3); hline(x,740,1210,642,R,1.3);
  zipBoxes(k,x,740,700,R,rng);
  if(S.siteMark){ x.save(); x.translate(718,830); x.rotate(-Math.PI/2); x.font='12px "PT Serif", serif'; x.fillStyle="#7a6a5a"; x.fillText(imprint(k),0,0); x.restore(); }
  addr(k,x,rng,[820,434,1210],[[820,574,1210],[740,634,1210]]);
  writeText(k,x,70,150,820,600,rng); k.age(x,W,H,rng); return c; }

/* Central Asian geometric ornament */
function ornament(k){ const S=k.S, [c,x,rng]=start(k,S.seed*11+4); x.fillStyle="#f6f0e2"; x.fillRect(0,0,W,H);
  const B="#1d4f91", T="#2a9d8f", Y="#d9a441";
  const band=(X,Y0,w,h)=>{ x.fillStyle=B; x.fillRect(X,Y0,w,h); const horiz=w>h, n=Math.floor((horiz?w:h)/(horiz?h:w));
    for(let i=0;i<n;i++){ const cx=horiz?X+h/2+i*h:X+w/2, cy=horiz?Y0+h/2:Y0+w/2+i*w; const s=(horiz?h:w)*.36;
      x.fillStyle=i%2?T:Y; x.beginPath(); x.moveTo(cx,cy-s); x.lineTo(cx+s,cy); x.lineTo(cx,cy+s); x.lineTo(cx-s,cy); x.closePath(); x.fill();
      x.fillStyle="#f6f0e2"; k.star(x,cx,cy,s*.55,s*.25,4); x.fill(); } };
  band(0,0,W,40); band(0,H-40,W,40); band(0,40,40,H-80); band(W-40,40,40,H-80);
  [[20,20],[W-20,20],[20,H-20],[W-20,H-20]].forEach(([cx,cy])=>{ x.fillStyle=Y; k.star(x,cx,cy,30,14,8); x.fill(); x.fillStyle=B; x.beginPath(); x.arc(cx,cy,8,0,7); x.fill(); });
  for(let y=110;y<820;y+=26){ x.fillStyle=y%52?T:B; x.beginPath(); x.moveTo(700,y-8); x.lineTo(708,y); x.lineTo(700,y+8); x.lineTo(692,y); x.closePath(); x.fill(); }
  x.fillStyle=B; x.textAlign="center"; x.font='700 22px "PT Sans", sans-serif'; x.letterSpacing="6px"; x.fillText("Pochta · Почта",W/2,84); x.letterSpacing="0px"; x.textAlign="left";
  k.drawStamp(x,S.stamp,1060,100,130,180,S.stampLabel,"#f6f0e2"); if(S.postmark) k.postmark(x,1035,270,S.pmDate||"",rng);
  x.font='italic 700 22px "PT Serif", serif'; x.fillStyle=B; x.fillText("Кому",740,450); hline(x,806,1200,452,B,1.4); hline(x,740,1200,512,B,1.4);
  x.fillText("Куда",740,590); hline(x,806,1200,592,B,1.4); hline(x,740,1200,652,B,1.4);
  zipBoxes(k,x,740,710,B,rng);
  if(S.siteMark){ x.font='12px "PT Serif", serif'; x.textAlign="right"; x.fillText(imprint(k),1200,850); x.textAlign="left"; }
  addr(k,x,rng,[816,444,1200],[[816,584,1200],[740,644,1200]]);
  writeText(k,x,80,110,820,580,rng); k.age(x,W,H,rng); return c; }

/* Dark festive night with gold */
function night(k){ const S=k.S, [c,x,rng]=start(k,S.seed*13+5);
  const g=x.createLinearGradient(0,0,W,H); g.addColorStop(0,"#13254a"); g.addColorStop(1,"#1d3866"); x.fillStyle=g; x.fillRect(0,0,W,H);
  for(let i=0;i<160;i++){ x.fillStyle=`rgba(255,255,255,${.1+rng()*.35})`; x.beginPath(); x.arc(rng()*W,rng()*H,.6+rng()*1.8,0,7); x.fill(); }
  const Gd="#d9b86a"; x.strokeStyle=Gd; x.lineWidth=2; x.strokeRect(26,26,W-52,H-52); x.lineWidth=.8; x.strokeRect(36,36,W-72,H-72);
  vline(x,700,110,820,Gd,1.2); [110,820].forEach(y=>{ x.fillStyle=Gd; k.star(x,700,y,10,4,4); x.fill(); });
  k.drawStamp(x,S.stamp,1060,80,130,180,S.stampLabel,null); if(S.postmark) k.postmark(x,1035,250,S.pmDate||"",rng,Gd);
  x.fillStyle=Gd; x.font='600 15px "PT Sans", sans-serif'; x.letterSpacing="4px"; x.fillText("КОМУ",740,436); x.fillText("КУДА",740,576); x.letterSpacing="0px";
  hline(x,740,1200,448,Gd,1); hline(x,740,1200,508,Gd,1); hline(x,740,1200,588,Gd,1); hline(x,740,1200,648,Gd,1);
  zipBoxes(k,x,740,700,Gd,rng);
  if(S.siteMark){ x.fillStyle=Gd; x.font='12px "PT Sans", sans-serif'; x.textAlign="right"; x.fillText(k.SITE_URL,1200,860); x.textAlign="left"; }
  addr(k,x,rng,[810,440,1200],[[810,580,1200],[740,640,1200]]);
  writeText(k,x,80,100,820,580,rng); k.age(x,W,H,rng); return c; }

/* Letter: the whole back is lined, no address. Fits the hand to the rules first, then writes freely. */
function letter(k){ const S=k.S, [c,x,rng]=start(k,S.seed*17+6); k.paper(x,W,H,rng);
  vline(x,70,0,H,"rgba(210,60,60,.5)",1.5);
  for(let y=150;y<H-30;y+=54) hline(x,0,W,y,"rgba(90,140,200,.45)",1);
  k.drawStamp(x,S.stamp,1120,30,110,150,S.stampLabel,k.tone()); if(S.postmark) k.postmark(x,1100,180,S.pmDate||"",rng);
  if(S.siteMark){ x.font='12px "PT Serif", serif'; x.fillStyle="rgba(60,60,60,.6)"; x.textAlign="right"; x.fillText(imprint(k),W-30,H-14); x.textAlign="left"; }
  const date=(S.pmDate||"").trim(); if(date) k.handLine(x,date.replace(/\.(\d{4})$/," $1"),90,144,30,rng,S.ink);
  const X0=90, MAXW=1040, TOP=252;
  const fit=(size,lh)=>{ x.font=k.handFont(size); const lines=k.wrap(x,S.text,MAXW), sig=k.signLines(x,600); return {size,lh,lines,sig,h:(lines.length+(sig.length?sig.length+1:0))*lh}; };
  let f=null;
  for(let s=Math.round(40*S.hand/100);s>=22;s-=2){ f=fit(s,54); if(TOP-54+f.h<=H-40) break; f=null; }
  if(!f) for(let s=Math.min(30,Math.round(40*S.hand/100));s>=14;s-=1){ f=fit(s,Math.round(s*1.5)); if(TOP-54+f.h<=H-20) break; }
  const {size,lh,lines,sig}=f;
  let y=lh===54?TOP:TOP-54+lh; for(const l of lines){ if(l) k.handLine(x,l,X0,y,size,rng,S.ink); y+=lh; }
  if(sig.length){ y+=lh; let ex=0;
    sig.forEach((l,i)=>{ x.font=k.handFont(size); const w=x.measureText(l).width;
      const sx=S.signAlign==="right"?1180-w-(S.heart&&i===sig.length-1?size:0):X0+4;
      ex=k.handLine(x,l,sx,y,size,rng,S.ink); if(i<sig.length-1) y+=lh; });
    if(S.heart) k.heart(x,ex+size*.5,y-size*.32,size*.9,S.ink); }
  k.age(x,W,H,rng); return c; }

/* Kraft airmail */
function kraft(k){ const S=k.S, [c,x,rng]=start(k,S.seed*19+7);
  x.fillStyle="#c8a274"; x.fillRect(0,0,W,H);
  for(let i=0;i<900;i++){ x.strokeStyle=`rgba(${rng()<.5?"90,60,30":"240,220,190"},${.08+rng()*.12})`; x.lineWidth=.8; const px=rng()*W,py=rng()*H,a=rng()*Math.PI,l=6+rng()*20; x.beginPath(); x.moveTo(px,py); x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l); x.stroke(); }
  x.save(); x.beginPath(); x.rect(0,0,W,H); x.rect(22,22,W-44,H-44); x.clip("evenodd");
  for(let i=-H;i<W+H;i+=44){ x.fillStyle=(i/44)%2?"#c62828":"#1f4e9e"; x.beginPath(); x.moveTo(i,0); x.lineTo(i+22,0); x.lineTo(i+22-H,H); x.lineTo(i-H,H); x.closePath(); x.fill(); } x.restore();
  x.save(); x.translate(160,96); x.rotate(-.06); x.strokeStyle="#1f4e9e"; x.lineWidth=3; x.strokeRect(-90,-34,180,60); x.fillStyle="#1f4e9e"; x.font='700 34px "PT Sans", sans-serif'; x.textAlign="center"; x.fillText("АВИА",0,10); x.restore();
  k.drawStamp(x,S.stamp,1060,60,135,190,S.stampLabel,"#c8a274"); if(S.postmark) k.postmark(x,1035,230,S.pmDate||"",rng);
  x.save(); x.shadowColor="rgba(0,0,0,.25)"; x.shadowBlur=8; x.fillStyle="#fbf8f0"; x.beginPath(); x.roundRect(700,390,520,330,14); x.fill(); x.restore();
  const K="#5b4632"; x.font='italic 700 22px "PT Serif", serif'; x.fillStyle=K; x.fillText("Кому",730,470); hline(x,796,1190,472,K,1.2); hline(x,730,1190,532,K,1.2);
  x.fillText("Куда",730,600); hline(x,796,1190,602,K,1.2); zipBoxes(k,x,730,640,K,rng);
  x.save(); x.shadowColor="rgba(0,0,0,.2)"; x.shadowBlur=8; x.fillStyle="rgba(251,248,240,.92)"; x.beginPath(); x.roundRect(50,150,600,680,14); x.fill(); x.restore();
  if(S.siteMark){ x.font='12px "PT Serif", serif'; x.fillStyle=K; x.textAlign="right"; x.fillText(imprint(k),1210,760); x.textAlign="left"; }
  addr(k,x,rng,[806,464,1190],[[806,594,1190]]);
  writeText(k,x,80,160,810,540,rng); k.age(x,W,H,rng); return c; }

/* Back inside an ornamental frame: text left, divider, stamp and address right. */
const FRAMED={
  ramhorn:x=>{ const bg="#fffdf8"; x.fillStyle=bg; x.fillRect(0,0,W,H); return ramhornOrn(x,W,H,86,bg); },
  stitch:(x,k)=>{ x.fillStyle="#fbf8f1"; x.fillRect(0,0,W,H); return stitchBackOrn(k,x,W,H); },
  geo:x=>{ const bg="#fbfaf6"; x.fillStyle=bg; x.fillRect(0,0,W,H); return geoOrn(x,W,H,100,bg); },
};
function framed(k,kind){ const S=k.S, [c,x,rng]=start(k,S.seed*23+kind.length);
  const f=FRAMED[kind](x,k), I=f.inset, top=f.top||I, bottom=f.bottom||H-I;
  const dx=Math.round(W*.55);
  vline(x,dx,top+10,bottom-10,f.line,1.6);
  k.drawStamp(x,S.stamp,W-I-128,top+8,120,168,S.stampLabel,null); if(S.postmark) k.postmark(x,W-I-150,top+170,S.pmDate||"",rng);
  const lx=dx+36, rx=W-I-6, y0=top+(bottom-top)*.48;
  x.font='italic 700 22px "PT Serif", serif'; x.fillStyle=f.label; x.fillText("Кому",lx,y0); hline(x,lx+64,rx,y0+2,f.line,1.3); hline(x,lx,rx,y0+56,f.line,1.3);
  x.fillText("Куда",lx,y0+118); hline(x,lx+64,rx,y0+120,f.line,1.3);
  zipBoxes(k,x,lx,y0+150,f.line,rng);
  if(S.siteMark){ x.font='11px "PT Serif", serif'; x.fillStyle=f.label; x.textAlign="right"; x.fillText(imprint(k),rx,bottom-8); x.textAlign="left"; }
  addr(k,x,rng,[lx+74,y0-6,rx],[[lx+74,y0+112,rx]],32);
  writeText(k,x,I+10,top,bottom-20,dx-I-40,rng,40);
  k.age(x,W,H,rng); return c; }

export const BACK_RENDER={ card60, minimal, garland, ornament, night, letter, kraft,
  ramhorn:k=>framed(k,"ramhorn"), stitch:k=>framed(k,"stitch"), geo:k=>framed(k,"geo") };
