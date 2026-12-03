import{readFileSync as r,readdirSync as d,writeFileSync as w,mkdirSync as m}from"node:fs";
const D0="#DIV/0!",VL="#VALUE!",RF="#REF!",NM="#NAME?",NA="#N/A",NU="#NUM!";
const U=Date.UTC(1899,11,30);
const T=c=>{throw{e:c}};
const rk=v=>v+0===v?0:v+""===v?1:2,bl=v=>v+0===v?0:v+""===v?"":false;
let s="",i=0;
const ws=()=>{for(;s[i]<=" ";)i++};
const wd=()=>{let m=/^[$\w]+/.exec(s.slice(i));return m?(i+=m[0].length,m[0]):""};
const ri=w=>(w=w.replace(/\$/g,""),(+w.slice(1)-1)*26+w.charCodeAt(0)-65);
function at(){
 ws();let c=s[i],m;
 if(c=="("){i++;let v=ex(0);ws();s[i]==")"&&i++;return v}
 if(c=='"'){m=/^"((?:[^"]|"")*)"?/.exec(s.slice(i));i+=m[0].length;return m[1].replace(/""/g,'"')}
 if(m=/^[\d.]+/.exec(s.slice(i))){i+=m[0].length;return+m[0]}
 let w=wd(),u=w.toUpperCase();
 if(/^\$?[A-Z]\$?\d+$/.test(w)){let a=ri(w);ws();return s[i]==":"?(i++,["R",a,ri(wd())]):["r",a]}
 if(u=="TRUE"||u=="FALSE")return u=="TRUE";
 ws();
 if(s[i]=="("){i++;let a=[];ws();if(s[i]!=")")for(;;){a.push(ex(0));ws();if(s[i]!=",")break;i++}s[i]==")"&&i++;return[u,...a]}
 return["N",0];
}
function ex(b){
 let l,sg=[],c,o,p;
 while(ws(),(c=s[i])=="-"||c=="+"){i++;sg.push(c)}
 l=at();
 while(ws(),s[i]=="%"){i++;l=["%",l]}
 while(sg.length)l=[sg.pop(),l];
 for(;;){ws();c=s[i];o=c;p=[1,1,1,2,3,3,4,4,5]["=<>&+-*/^".indexOf(c)]||0;if(c=="<"&&s[i+1]==">"||(c=="<"||c==">")&&s[i+1]=="="){o+=s[i+1];p=1}if(!p||p<b)break;i+=o.length;l=[o,l,ex(p+1)]}
 return l;
}
const P=f=>{s=f;i=0;return ex(0)};
function tn(v){if(typeof v!="string")return v+0===v?v:v&&v.e?T(v.e):v?1:0;let t=v.trim(),p=0,n;if(t.endsWith("%"))p=1,t=t.slice(0,-1);n=+t;if(!t||isNaN(n)||/[^0-9eE.+-]/.test(t))T(VL);return p?n/100:n}
const tx=v=>v+""===v?v:v==null?"":v===true?"TRUE":v===false?"FALSE":v&&v.e?T(v.e):""+(+v.toPrecision(15));
const tb=v=>v+0===v?v!==0:v+""===v?(v=v.toLowerCase())=="true"?true:v=="false"?false:T(VL):v&&v.e?T(v.e):v||false;
function cm(a,b){if(a===null)a=bl(b);if(b===null)b=bl(a);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
let C=[];
function cv(k){let c=C[k];if(!c)return null;if(c[0]!="f")return c[1];if(c[2]!==undefined)return c[2];if(c[4])return{e:"#CIRC!"};try{return c[2]=ev(c[1])}catch(e){return c[2]=e}}
const isR=n=>typeof n=="object"&&"rR".includes(n[0]);
const nm=n=>{let a=n[1],b=n[2]??n[1],c=a%26,d=b%26,r=(a/26|0)+1,e=(b/26|0)+1;return[r<e?r:e,c<d?c:d,r<e?e:r,c<d?d:c]};
function cl(n){if(n[0]=="r")return[n[1]];let q=nm(n),o=[],w=q[3]-q[1]+1;for(let k=0;k<w*(q[2]-q[0]+1);k++)o.push((q[0]+(k/w|0)-1)*26+q[1]+k%w);return o}
const rr=(a,i)=>{if(!isR(a[i]))T(VL);return nm(a[i])};
function dp(n,o){if(typeof n!="object")return;if("rR".includes(n[0]))return o.push(...cl(n));for(let k=1;k<n.length;k++)dp(n[k],o)}
function onC(v){let q=C[v][3].slice(),z=new Set();while(q.length){let x=q.pop();if(x==v)return true;if(!z.has(x)){z.add(x);q.push(...C[x][3])}}return false}
function lk(v,L,t){let b=-1;for(let k=0;k<L.length;k++){let c=cv(L[k]),m;if(c==null||c.e||typeof c!=typeof v)continue;m=cm(c,v);if(!t&&!m)return k;if(t){if(t*m>0)break;b=k}}return b}
const na=a=>Math.trunc(tn(ev(a)));
function ev(n){
 if(typeof n!="object")return n;
 let o=n[0],L=n.length,a,b;
 if(o=="r"){let v=cv(n[1]);if(v&&v.e)throw v;return v}
 if(o=="R")T(VL);
 if(L==2&&(o=="%"||o=="-"||o=="+")){a=ev(n[1]);return o=="%"?tn(a)/100:o=="-"?((a=tn(a))==0?0:-a):a}
 if(L==3&&(o<"A"||o>"Z")){a=ev(n[1]);b=ev(n[2]);if(o=="&")return tx(a)+tx(b);if("<=<>=>".includes(o)){let c=cm(a,b);return o[1]?o=="<>"?c!=0:o=="<="?c<=0:c>=0:o=="="?c==0:o=="<"?c<0:c>0}a=tn(a);b=tn(b);let r=o=="+"?a+b:o=="-"?a-b:o=="*"?a*b:o=="/"?b==0?T(D0):a/b:a==0&&b==0?T(NU):a==0&&b<0?T(D0):a**b;if(o=="^"&&isNaN(r))T(NU);if(!isFinite(r))T(NU);return r}
 return fn(o,n.slice(1));
}
function it(a,r,v){if(!a.length)T(VL);for(let g of a){if(isR(g))for(let k of cl(g))r(cv(k));else v(g)}}
function fn(f,a){
 let n=a.length;
 if(f=="SUM"||f=="AVERAGE"||f=="MIN"||f=="MAX"){
  let v=[],s=0;
  it(a,x=>{if(x&&x.e)throw x;x+0===x&&v.push(x)},g=>v.push(tn(ev(g))));for(let x of v)s+=x;if(!isFinite(s))T(NU);if(f=="SUM")return s;if(f=="AVERAGE")return v.length?s/v.length:T(D0);return v.length?f=="MIN"?Math.min(...v):Math.max(...v):0;
 }
 if(f=="COUNT"){let c=0;it(a,x=>{x+0===x&&c++},g=>{let v;try{v=ev(g)}catch(e){return}if(typeof v!="string"&&v!=null)c++;else if(typeof v=="string"){try{tn(v);c++}catch(e){}}});return c}
 if(f=="CONCAT"){let o="";it(a,x=>o+=tx(x),g=>o+=tx(ev(g)));return o}
 if(f=="IF"){if(n<2||n>3)T(VL);return tb(ev(a[0]))?ev(a[1]):n==3?ev(a[2]):false}
 if(f=="VLOOKUP"){if(n<3||n>4)T(VL);let v=ev(a[0]);if(v==null)T(NA);let col=na(a[2]),ap=true;if(n==4)ap=tb(ev(a[3]));let q=rr(a,1);if(col<1)T(VL);if(col>q[3]-q[1]+1)T(RF);let p=lk(v,cl(["R",(q[0]-1)*26+q[1],(q[2]-1)*26+q[1]]),ap?1:0);return p<0?T(NA):cv((q[0]+p-1)*26+q[1]+col-1)}
 if(f=="INDEX"){if(n<2||n>3)T(VL);let q=rr(a,0),r=na(a[1]),c=1;if(n==3)c=na(a[2]);else if(q[2]==q[0]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)T(VL);if(r>q[2]-q[0]+1||c>q[3]-q[1]+1)T(RF);return cv((q[0]+r-2)*26+q[1]+c-1)}
 if(f=="MATCH"){if(n<2||n>3)T(VL);let v=ev(a[0]);if(v==null)T(NA);let t=1;if(n==3){t=na(a[2]);t=t<0?-1:t>0?1:0}let q=rr(a,1);if(q[2]>q[0]&&q[3]>q[1])T(NA);let p=lk(v,cl(a[1]),t);return p<0?T(NA):p+1}
 if(f=="LEFT"||f=="RIGHT"||f=="LEN"){if(f=="LEN"?n!=1:n<1||n>2)T(VL);let t=tx(ev(a[0]));if(f=="LEN")return t.length;let k=1;if(n==2)k=na(a[1]);if(k<0)T(VL);return f=="LEFT"?t.slice(0,k):k?t.slice(-k):""}
 if(f=="DATE"){if(n!=3)T(VL);let y=na(a[0]),m=na(a[1]),d=na(a[2]);if(y<1900||y>9999)T(NU);let s=(Date.UTC(y,m-1,d)-U)/864e5;if(!(s>=61&&s<=2958465))T(NU);return s}
 if(f=="YEAR"||f=="MONTH"||f=="DAY"){if(n!=1)T(VL);let s=Math.floor(tn(ev(a[0])));if(!(s>=61&&s<=2958465))T(NU);let d=new Date(U+s*864e5);return f=="YEAR"?d.getUTCFullYear():f=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
 T(NM);
}
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const fm=v=>v==null?"0":v+0===v?""+v:v+""===v?JSON.stringify(v):v.e||(v?"TRUE":"FALSE");
for(const id of d(I).sort()){
 C=[];let order=[];
 for(let line of r(I+"/"+id+"/workbook.txt","utf8").split("\n").filter(Boolean)){let[ref,ct]=line.split("\t"),k=ri(ref);let c=ct[0]=="="?["f",P(ct.slice(1))]:ct[0]=="'"?["s",ct.slice(1)]:ct=="TRUE"||ct=="FALSE"?["b",ct=="TRUE"]:/^-?\d+(\.\d+)?$/.test(ct)?["n",+ct]:["s",ct];if(c[0]=="f")order.push([ref,k]);C[k]=c}
 for(let c of C)if(c&&c[0]=="f"){let d=[];dp(c[1],d);c[3]=d.filter(x=>C[x]?.[0]=="f")}
 for(let[,k]of order)if(onC(k))C[k][4]=1;
 let o="";for(let[ref,k]of order)o+=ref+"\t"+fm(cv(k))+"\n";
 m(O+"/"+id,{recursive:true});w(O+"/"+id+"/values.txt",o);
}
