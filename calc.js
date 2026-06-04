
import data from './data.json' assert {type:'json'};
function lerp(x,x1,x2,y1,y2){return y1+(x-x1)*(y2-y1)/(x2-x1);} 
function roc(da,w){
 const c=data.roc;
 function interp(curve){for(let i=0;i<curve.length-1;i++){let [d1,r1]=curve[i], [d2,r2]=curve[i+1];if(da>=d1&&da<=d2)return lerp(da,d1,d2,r1,r2);}return 0;}
 if(w<=2800)return interp(c[2800]);
 if(w>=3600)return interp(c[3600]);
 if(w<=3200){let f=(w-2800)/400;return interp(c[2800])+f*(interp(c[3200])-interp(c[2800]));}
 let f=(w-3200)/400;return interp(c[3200])+f*(interp(c[3600])-interp(c[3200]));
}
function nearest(arr,pa,temp,wt,wind){let best=null,dmin=1e9;for(let r of arr){let d=Math.abs(r[0]-pa)+Math.abs(r[1]-temp)+Math.abs(r[2]-wt)+Math.abs(r[3]-wind);if(d<dmin){dmin=d;best=r[4];}}return best;}
export function calcAll(i){let r={to_gr:null,to_50:null,as:null,ld_gr:null,ld_50:null,roc:null};
 if(i.pa!=null&&i.tempC!=null&&i.toWeight!=null&&i.wind!=null){
  r.to_gr=nearest(data.charts.to_gr,i.pa,i.tempC,i.toWeight,i.wind);
  r.to_50=nearest(data.charts.to_50,i.pa,i.tempC,i.toWeight,i.wind);
  r.as=nearest(data.charts.as,i.pa,i.tempC,i.toWeight,i.wind);
 }
 if(i.pa!=null&&i.tempC!=null&&i.ldWeight!=null&&i.wind!=null){
  r.ld_gr=nearest(data.charts.ld_gr,i.pa,i.tempC,i.ldWeight,i.wind);
  r.ld_50=nearest(data.charts.ld_50,i.pa,i.tempC,i.ldWeight,i.wind);
 }
 if(i.da!=null&&i.toWeight!=null){r.roc=Math.round(roc(i.da,i.toWeight));}
 return r;
}
