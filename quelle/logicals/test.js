const fs=require('fs');eval(fs.readFileSync('engine.js','utf8')+`
let max=0;const tp={};
for(let d=0;d<4;d++){let cs=[],hs=0,ms=0,bad=0;for(const th of T)for(let k=1;k<=25;k++){const t=Date.now();const P=make(th.id+'|'+d+'|'+k);const dt=Date.now()-t;ms+=dt;max=Math.max(max,dt);cs.push(P.clues.length);P.clues.forEach(c=>tp[c.t]=(tp[c.t]||0)+1);
 const N=P.s*P.cats.length,K=new Uint8Array(N*N);let h;let g=0;while((h=deduce(P,K,P.clues,true))&&g++<500){for(const[i,j,v]of h.cells)if(P.X[i*N+j]!=v)bad++;}
 if(!solved(P,K))bad++;hs+=g;
 // independent brute-force uniqueness
 if(k<=3){const n=P.s,c=P.cats.length;const perms=[];(function f(a,u){if(a.length==n)return perms.push(a);for(let i=0;i<n;i++)if(!u[i]){u[i]=1;f([...a,i],u);u[i]=0}})([],[]);
  const per=(s,x)=>s[x/n|0].indexOf(x%n);let cnt=0;
  const ok=s=>P.clues.every(q=>{const[a,b,d2,e]=q.x.map(x=>per(s,x));switch(q.t){case'pos':return a==b;case'neg':return a!=b;case'either':return a==b||a==d2;case'neither':return a!=b&&a!=d2;case'less':return a!=b&&s[q.o][a]<s[q.o][b];case'adj':return s[q.o][b]==s[q.o][a]+1;case'cross':return(a==d2&&b==e)||(a==e&&b==d2)}});
  const go=(s)=>{if(s.length==c){if(ok(s))cnt++;return}for(const p of perms){const t=[...s,p];const part=P.clues.every(q=>q.x.some(x=>(x/n|0)>=t.length)||(q.o||0)>=t.length||q.t&&(()=>{const[a,b,d2,e]=q.x.map(x=>per(t,x));switch(q.t){case'pos':return a==b;case'neg':return a!=b;case'either':return a==b||a==d2;case'neither':return a!=b&&a!=d2;case'less':return a!=b&&t[q.o][a]<t[q.o][b];case'adj':return t[q.o][b]==t[q.o][a]+1;case'cross':return(a==d2&&b==e)||(a==e&&b==d2)}})());if(part)go(t)}};
  go([perms[0]]);if(cnt!=1){bad++;console.log('NOT UNIQUE',P.id,cnt)}}
 }
 console.log(DIFF[d].n,'clues',Math.min(...cs),(cs.reduce((a,b)=>a+b)/cs.length).toFixed(1),Math.max(...cs),'hintsteps',hs/200,'ms',ms/200,'bad',bad)}
console.log('max',max,tp);
for(const id of ['hafen|3|1','museum|2|2','cafe|0|1','garten|1|1','huette|3|4'])console.log(id,make(id).txt);
`)
