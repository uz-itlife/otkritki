// Ornamental borders shared by the framed backs and the front frames.
// Painters draw only the ornament; the paper under it is filled by the caller.
// `k` is the engine kit from postcard.js (mk, star, ...).

export const ORN_FRAMES = ["ramhorn", "stitch", "geo"];

/* Ram's horn (қошқар мүйиз): diamond ring whose edges run past the corners and curl into square hooks. */
export function ramHorn(x,cx,cy,s,color,lw){
  x.save(); x.translate(cx,cy); x.rotate(Math.PI/4); x.strokeStyle=color; x.lineWidth=lw||s*.05; x.lineCap="square"; x.lineJoin="miter";
  const a=s*.19, b=s*.25, c=s*.21;
  x.strokeRect(-a,-a,2*a,2*a);
  /* corner (a,-a): one arm continues the top edge, its twin (mirrored on the diagonal) continues the right edge */
  const arm=[[a,-a],[a+b,-a],[a+b,-a+c],[a+b-.6*c,-a+c],[a+b-.6*c,-a+.42*c],[a+b-.28*c,-a+.42*c]];
  const twin=arm.map(([px,py])=>{ const u=px-a, v=py+a; return [a-v,-a-u]; });
  for(let k=0;k<4;k++){ for(const pts of [arm,twin]){ x.beginPath(); x.moveTo(...pts[0]); for(const q of pts.slice(1)) x.lineTo(...q); x.stroke(); } x.rotate(Math.PI/2); }
  x.restore();
}
export function diamond(x,cx,cy,r,fill,stroke,lw){ x.beginPath(); x.moveTo(cx,cy-r); x.lineTo(cx+r,cy); x.lineTo(cx,cy+r); x.lineTo(cx-r,cy); x.closePath(); if(fill){x.fillStyle=fill;x.fill();} if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.stroke();} }

/* Cross-stitch: rasterise a vector motif onto a coarse grid, then draw every set cell as a stitch. */
function stitchMotif(k,drawFn,n){ const c=k.mk(n,n),x=c.getContext("2d"); x.imageSmoothingEnabled=false; drawFn(x,n); const d=x.getImageData(0,0,n,n).data; const cells=[];
  for(let i=0;i<n*n;i++){ const a=d[i*4+3]; if(a>110) cells.push([i%n,Math.floor(i/n),`rgb(${d[i*4]},${d[i*4+1]},${d[i*4+2]})`]); } return cells; }
function drawStitches(x,cells,X,Y,cell){ x.save(); for(const [i,j,col] of cells){ const px=X+i*cell, py=Y+j*cell; x.strokeStyle=col; x.lineWidth=cell*.34; x.lineCap="round";
  x.beginPath(); x.moveTo(px+cell*.2,py+cell*.2); x.lineTo(px+cell*.8,py+cell*.8); x.moveTo(px+cell*.8,py+cell*.2); x.lineTo(px+cell*.2,py+cell*.8); x.stroke(); } x.restore(); }

const SR="#c3161c", SG="#2f8f3a", SK="#141414", SY="#e2b311";
/* The motifs never change, so they are rasterised once. */
let MOTIFS=null;
function motifs(k){
  if(MOTIFS) return MOTIFS;
  const rhombStar=stitchMotif(k,(g,n)=>{ g.lineWidth=2; g.strokeStyle=SR; g.beginPath(); g.moveTo(n/2,1); g.lineTo(n-1,n/2); g.lineTo(n/2,n-1); g.lineTo(1,n/2); g.closePath(); g.stroke();
    g.fillStyle=SK; k.star(g,n/2,n/2,n*.3,n*.12,8); g.fill(); g.fillStyle=SG; g.fillRect(n/2-2,n/2-2,4,4); g.fillStyle=SY; g.fillRect(n/2-1,n/2-1,2,2); },22);
  const tri=stitchMotif(k,(g,n)=>{ g.fillStyle=SR; g.beginPath(); g.moveTo(1,n-2); g.lineTo(n/2,4); g.lineTo(n-1,n-2); g.closePath(); g.fill(); g.strokeStyle=SY; g.lineWidth=1.4; g.stroke(); g.fillStyle=SK; g.fillRect(n/2-1,n-8,2,4); },22);
  const small=stitchMotif(k,(g,n)=>{ g.fillStyle=SR; g.beginPath(); g.moveTo(n/2,2); g.lineTo(n-2,n/2); g.lineTo(n/2,n-2); g.lineTo(2,n/2); g.closePath(); g.fill(); g.fillStyle="#fbf8f1"; g.fillRect(n/2-3,n/2-3,6,6); g.fillStyle=SG; g.fillRect(n/2-1,n/2-1,2,2); },16);
  return MOTIFS={rhombStar,tri,small};
}
function stitchStripe(x,X,Y,w,s){ x.fillStyle=SR; x.fillRect(X,Y,w,4*s); x.fillStyle=SG; x.fillRect(X,Y+7*s,w,2*s); x.fillStyle=SK; x.fillRect(X,Y+11*s,w,2*s); }

/* Red ram's-horn diamonds. b is the band width (86 on the back); every size scales with it. */
export function ramhornOrn(x,W,H,b,bg){
  const R="#a3121f", s=b/86, e=6*s, c=b/2+e;
  x.save(); x.strokeStyle=R; x.lineWidth=4*s; x.strokeRect(12*s,12*s,W-24*s,H-24*s); x.lineWidth=2*s; x.strokeRect(b-e,b-e,W-2*b+2*e,H-2*b+2*e); x.restore();
  const sz=66*s, n=Math.round((W-2*b)/(96*s)), stepX=(W-2*b)/n, m=Math.round((H-2*b)/(96*s)), stepY=(H-2*b)/m;
  for(let i=0;i<n;i++){ const px=b+stepX*(i+.5); ramHorn(x,px,c,sz,R); ramHorn(x,px,H-c,sz,R); if(i<n-1){ diamond(x,b+stepX*(i+1),c,6*s,R); diamond(x,b+stepX*(i+1),H-c,6*s,R);} }
  for(let j=0;j<m;j++){ const py=b+stepY*(j+.5); ramHorn(x,c,py,sz,R); ramHorn(x,W-c,py,sz,R); if(j<m-1){ diamond(x,c,b+stepY*(j+1),6*s,R); diamond(x,W-c,b+stepY*(j+1),6*s,R);} }
  [[c,c],[W-c,c],[c,H-c],[W-c,H-c]].forEach(([cx,cy])=>{ diamond(x,cx,cy,34*s,R); diamond(x,cx,cy,16*s,bg); diamond(x,cx,cy,7*s,R); });
  return {inset:b+14*s, line:R, label:R};
}

/* Black geometric border with ram's-horn units and corner rosettes. b is 100 on the back. */
export function geoOrn(x,W,H,b,bg){
  const K="#161a22", s=b/100, o=59*s;
  x.save(); x.strokeStyle=K; x.lineWidth=6*s; x.strokeRect(18*s,18*s,W-36*s,H-36*s); x.lineWidth=2*s; x.strokeRect(30*s,30*s,W-60*s,H-60*s); x.strokeRect(88*s,88*s,W-176*s,H-176*s); x.lineWidth=5*s; x.strokeRect(96*s,96*s,W-192*s,H-192*s); x.restore();
  const unit=(cx,cy)=>{ ramHorn(x,cx,cy,52*s,K,2.2*s); diamond(x,cx,cy,4*s,K); };
  const n=Math.round((W-2*b)/(62*s)), sx=(W-2*b)/n, m=Math.round((H-2*b)/(62*s)), sy=(H-2*b)/m;
  for(let i=0;i<n;i++){ unit(b+sx*(i+.5),o); unit(b+sx*(i+.5),H-o); }
  for(let j=0;j<m;j++){ unit(o,b+sy*(j+.5)); unit(W-o,b+sy*(j+.5)); }
  [[o,o],[W-o,o],[o,H-o],[W-o,H-o]].forEach(([cx,cy])=>{ x.save(); x.fillStyle=bg; x.fillRect(cx-40*s,cy-40*s,80*s,80*s); diamond(x,cx,cy,38*s,null,K,3*s); diamond(x,cx,cy,30*s,null,K,1.5*s);
    x.beginPath(); x.arc(cx,cy,16*s,0,7); x.strokeStyle=K; x.lineWidth=2.5*s; x.stroke(); x.beginPath(); x.moveTo(cx-11*s,cy-11*s); x.lineTo(cx+11*s,cy+11*s); x.moveTo(cx+11*s,cy-11*s); x.lineTo(cx-11*s,cy+11*s); x.lineWidth=1.6*s; x.stroke(); x.restore(); });
  return {inset:b+20*s, line:K, label:K};
}

/* Cross-stitch on the back: wide embroidered rows top and bottom, small diamonds down the sides. */
export function stitchBackOrn(k,x,W,H){
  const M=motifs(k), cell=6, bw=22*cell, top=24;
  const row=(y)=>{ for(let px=20,i=0;px<W-20-bw/2;px+=bw,i++) drawStitches(x,i%2?M.tri:M.rhombStar,px,y,cell); };
  row(top); stitchStripe(x,16,top+bw+6,W-32,1); row(H-top-bw); stitchStripe(x,16,H-top-bw-20,W-32,1);
  for(let py=top+bw+26;py<H-top-bw-36;py+=16*5){ drawStitches(x,M.small,20,py,5); drawStitches(x,M.small,W-20-80,py,5); }
  return {inset:110, line:SR, label:"#a01015", top:top+bw+40, bottom:H-top-bw-40};
}

/* Cross-stitch on the front: one band of width b on every side; the motif step is fitted to each side. */
function stitchFrontOrn(k,x,W,H,b){
  const M=motifs(k), cell=b*.0373, bw=22*cell, top=b*.06, st=cell/6;
  const n=Math.max(1,Math.floor((W-2*top)/bw)), x0=(W-n*bw)/2;
  for(let i=0;i<n;i++){ const m=i%2?M.tri:M.rhombStar; drawStitches(x,m,x0+i*bw,top,cell); drawStitches(x,m,x0+i*bw,H-top-bw,cell); }
  stitchStripe(x,top,top+bw+6*st,W-2*top,st); stitchStripe(x,top,H-top-bw-19*st,W-2*top,st);
  const sc=b*.05, sw=16*sc, y0=b+6*st, len=H-2*y0, m=Math.max(1,Math.floor(len/(sw*1.15))), step=len/m;
  for(let j=0;j<m;j++){ const py=y0+step*(j+.5)-sw/2; drawStitches(x,M.small,(b-sw)/2,py,sc); drawStitches(x,M.small,W-(b+sw)/2,py,sc); }
}

/* Front frame: a light band of paper colour over the picture, ornament on top. ~7% of the short side. */
export function frontBand(W,H){ return Math.round(Math.min(W,H)*.07); }
export function ornFrontFrame(k,kind,x,W,H){
  const b=frontBand(W,H), bg=k.tone();
  x.save(); x.fillStyle=bg; x.fillRect(0,0,W,b); x.fillRect(0,H-b,W,b); x.fillRect(0,b,b,H-2*b); x.fillRect(W-b,b,b,H-2*b); x.restore();
  if(kind==="ramhorn") ramhornOrn(x,W,H,b,bg);
  else if(kind==="geo") geoOrn(x,W,H,b,bg);
  else stitchFrontOrn(k,x,W,H,b);
}
