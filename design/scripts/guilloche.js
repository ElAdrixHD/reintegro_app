/**
 * @schema 2.11
 * @input mode: enum("waves","rosette") = "waves"
 * @input lines: number = 14
 * @input color: color = #0B5D44
 * @input stroke: number = 0.6
 * @input amp: number = 0.35
 * @input freq: number = 3
 * @input petals: number = 18
 */
const W=pencil.width,H=pencil.height,I=pencil.input,n=Math.max(1,Math.floor(I.lines));const out=[];
if(I.mode==="waves"){
  for(let i=0;i<n;i++){const ph=i/n*Math.PI*2;let d="";const steps=160;
    for(let s=0;s<=steps;s++){const x=s/steps*W;const t=s/steps*Math.PI*2*I.freq;
      const y=H/2+Math.sin(t+ph)*H*I.amp*(0.75+0.25*Math.cos(t*0.5))+Math.sin(t*0.5+ph*0.5)*H*0.08;
      d+=(s?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);}
    out.push({type:"path",name:"Wave "+i,x:0,y:0,width:W,height:H,viewBox:[0,0,W,H],geometry:d,stroke:I.color,strokeWidth:I.stroke});}
}else{
  const cx=W/2,cy=H/2,R=Math.min(W,H)/2;const k=Math.floor(I.petals);
  for(let i=0;i<n;i++){const rr=R*(0.62+0.3*(i/n));const a=R*I.amp*0.18;let d="";const steps=720;
    for(let s=0;s<=steps;s++){const t=s/steps*Math.PI*2;const r=rr-a+a*Math.cos(k*t+i*Math.PI*2/n*1.0);
      const x=cx+r*Math.cos(t),y=cy+r*Math.sin(t);d+=(s?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);}
    out.push({type:"path",name:"Ring "+i,x:0,y:0,width:W,height:H,viewBox:[0,0,W,H],geometry:d+"Z",stroke:I.color,strokeWidth:I.stroke});}
}
return out;