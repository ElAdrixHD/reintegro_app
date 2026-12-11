/**
 * @schema 2.11
 * @input mode: enum("rosette","spiro","rings","crown","oval","dream","weave","star","coin","ball","horseshoe","braid","track","pentafoil") = "rosette"
 * @input lines: number = 16
 * @input color: color = #1B3A8C
 * @input stroke: number = 0.5
 * @input petals: number = 22
 * @input amp: number = 0.6
 */
const W=pencil.width,H=pencil.height,I=pencil.input,n=Math.max(1,Math.floor(I.lines)),k=Math.max(2,Math.floor(I.petals));
const cx=W/2,cy=H/2,R=Math.min(W,H)/2*0.96,TAU=Math.PI*2,out=[];
const path=(name,f,steps,t0,t1,close)=>{let d="";for(let s=0;s<=steps;s++){const t=t0+(t1-t0)*s/steps;const p=f(t);d+=(s?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1);}out.push({type:"path",name,x:0,y:0,width:W,height:H,viewBox:[0,0,W,H],geometry:d+(close?"Z":""),stroke:I.color,strokeWidth:I.stroke});};
const polar=(r,t,sx,sy)=>[cx+r*Math.cos(t)*(sx||1),cy+r*Math.sin(t)*(sy||1)];
const M=I.mode;
if(M==="rosette"){for(let i=0;i<n;i++){const rr=R*(0.62+0.3*i/n),a=R*I.amp*0.18;path("Ring "+i,t=>polar(rr-a+a*Math.cos(k*t+i*TAU/n),t),720,0,TAU,true);}}
else if(M==="spiro"){for(let i=0;i<n;i++){const B=R*(0.18+0.22*i/n)*I.amp*1.6,A=R-B,kk=k-1,rot=i*TAU/(n*k);path("Loop "+i,t=>{const x=A*Math.cos(t)+B*Math.cos(kk*t),y=A*Math.sin(t)-B*Math.sin(kk*t);const c=Math.cos(rot),s=Math.sin(rot);return [cx+x*c-y*s,cy+x*s+y*c];},1600,0,TAU,true);}}
else if(M==="rings"){for(let i=0;i<n;i++){const ri=R*(0.22+0.74*i/(n-1));path("Wave Ring "+i,t=>polar(ri+R*I.amp*0.07*Math.sin(k*t+i*0.75),t),900,0,TAU,true);}}
else if(M==="crown"){for(let i=0;i<n;i++){const B=R*(0.06+0.16*i/n)*I.amp,A=R*0.98-B,kk=k+1,rot=i*0.035;path("Crown "+i,t=>{const x=A*Math.cos(t)-B*Math.cos(kk*t),y=A*Math.sin(t)-B*Math.sin(kk*t);const c=Math.cos(rot),s=Math.sin(rot);return [cx+x*c-y*s,cy+x*s+y*c];},1600,0,TAU,true);}}
else if(M==="oval"){const sy=Math.min(1,H/W)*0.98,sx=Math.min(1,W/H)*0.98;for(let i=0;i<n;i++){const rr=R*(0.5+0.45*i/n),a=R*I.amp*0.1;path("Oval "+i,t=>polar(rr+a*Math.cos(k*t+i*0.5)+a*0.5*Math.cos(2*k*t-i*0.3),t,W/Math.min(W,H),H/Math.min(W,H)),900,0,TAU,true);}}
else if(M==="dream"){const rc=R*0.5;for(let i=0;i<n;i++){const ang=i*TAU/n;const ox=cx+R*0.47*Math.cos(ang),oy=cy+R*0.47*Math.sin(ang);path("Dream Circle "+i,t=>[ox+rc*Math.cos(t),oy+rc*Math.sin(t)],200,0,TAU,true);}
 for(let i=0;i<n;i++){const ang=i*TAU/n+Math.PI/n;const ox=cx+R*0.22*Math.cos(ang),oy=cy+R*0.22*Math.sin(ang);path("Inner Circle "+i,t=>[ox+R*0.24*Math.cos(t),oy+R*0.24*Math.sin(t)],160,0,TAU,true);}}
else if(M==="weave"){for(let i=0;i<n;i++){const y0=H*(i+0.5)/n,amp=H/n*1.6*I.amp,ph=0;for(let b=-2;b<=2;b++){const o=b*H*0.006;path("Weave A "+i+"."+b,x=>[x,y0+o+amp*Math.sin(x/W*TAU*k/4+ph)],240,0,W,false);path("Weave B "+i+"."+b,x=>[x,y0+o-amp*Math.sin(x/W*TAU*k/4+ph)],240,0,W,false);}}}
else if(M==="star"){for(let i=0;i<n;i++){const rr=R*(0.55+0.45*i/n),rot=i*0.02;path("Star "+i,t=>polar(rr*(0.42+0.58*Math.pow(Math.abs(Math.cos(k*(t+rot)/2)),2.2*I.amp+0.6)),t),1400,0,TAU,true);}}
else if(M==="coin"){const m=k*8;for(let j=0;j<m;j++){const a=j*TAU/m;path("Mill "+j,u=>polar(R*(0.8+0.18*u),a+u*0.06),6,0,1,false);}
 path("Coin Edge In",t=>polar(R*0.78,t),360,0,TAU,true);path("Coin Edge Out",t=>polar(R*0.99,t),360,0,TAU,true);
 for(let i=0;i<n;i++){const rr=R*(0.3+0.42*i/n),a=R*0.05*I.amp;path("Coin Rose "+i,t=>polar(rr+a*Math.sin(k/2*t+i*TAU/n),t),720,0,TAU,true);}}
else if(M==="ball"){for(let i=1;i<n;i++){const f=Math.cos(Math.PI*i/n);path("Meridian "+i,t=>[cx+R*f*Math.sin(t),cy+R*Math.cos(t)],180,0,TAU,true);}
 for(let i=1;i<n;i++){const h=-1+2*i/n,w=R*Math.sqrt(1-h*h);for(let b=0;b<3;b++)path("Parallel "+i+"."+b,t=>[cx+w*Math.cos(t),cy+R*h+w*0.18*Math.sin(t)+R*0.012*b*Math.sin(k*2*t)],360,0,TAU,true);}
 path("Ball Edge",t=>polar(R,t),360,0,TAU,true);}
else if(M==="horseshoe"){for(let i=0;i<n;i++){const ri=R*(0.5+0.45*i/n);path("Shoe "+i,th=>[cx+ (ri+R*0.05*I.amp*Math.sin(k*th+i*0.9))*Math.cos(th),cy+R*0.12-(ri+R*0.05*I.amp*Math.sin(k*th+i*0.9))*Math.sin(th)],500,-0.22*Math.PI,1.22*Math.PI,false);}}
else if(M==="braid"){const per=Math.max(2,Math.floor(n/5));for(let sIdx=0;sIdx<5;sIdx++){for(let j=0;j<per;j++){const off=(j-(per-1)/2)*H*0.018;path("Strand "+sIdx+"."+j,x=>[x,cy+off+H*0.36*I.amp*Math.sin(x/W*TAU*(k/8)+sIdx*TAU/5)],260,0,W,false);}}}
else if(M==="track"){const a=W*0.2,r0=Math.min(H*0.47,(W/2-a)*0.98);
 for(let i=0;i<n;i++){const ri=r0*(0.4+0.6*i/(n-1));path("Lane "+i,t=>{const r=ri+R*0.012*I.amp*Math.sin(k*t+i*0.7);return [cx+a*Math.sign(Math.cos(t)||1)+r*Math.cos(t),cy+r*Math.sin(t)];},1200,-Math.PI/2+0.0001,1.5*Math.PI-0.0001,true);}
 for(const s of [-1,1]){for(let j=0;j<3;j++){const x=cx+(j-1)*4;path("Finish "+s+"."+j,u=>[x,cy+s*r0*(0.4+0.6*u)],2,0,1,false);}}}
else if(M==="pentafoil"){for(let i=0;i<n;i++){const rr=R*(0.3+0.68*i/n),tw=i*0.055;path("Foil "+i,t=>polar(rr*(0.74+0.26*Math.cos(5*(t+tw)))+R*0.012*I.amp*Math.sin(k*t),t),1000,0,TAU,true);}}
return out;