import*as fs from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const E=c=>({e:c})
const Q='#VALUE!|#NUM!|#DIV/0!|#REF!|#NAME?|#N/A|#CIRC!'.split('|')
const e=v=>v?.e
const H=x=>isFinite(x)?x:E(2)
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)&31,+s.slice(1)]
const P=Math.min,X=Math.max
const p=s=>{const t=[];let m,i=0;T.lastIndex=0;while(m=T.exec(s))t.push(m);const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a},r=()=>{const u=t[i++];if(u[1])return['l',+u[1]];if(u[2])return['l',u[2].slice(1,-1).replace(/""/g,'"')];if(u[3]){const[a,c=a]=u[3].replace(/\$/g,'').split(':').map(A);return['g',{a:P(a[0],c[0]),b:P(a[1],c[1]),c:X(a[0],c[0]),d:X(a[1],c[1])},a===c]}if(u[4]){const w=u[4].toUpperCase(),g=[];if(!o('('))return({TRUE:['l',true],FALSE:['l',false]}[w]||['m']);i++;while(!o(')'))g.push(k()),o(',')&&i++;i++;return['f',w,g]}const x=k();i++;return x},n=()=>(o('-')||o('+')?['n',t[i++][5],n()]:r()),q=()=>{let a=n();for(;o('%');i++)a=['p',a];return a},k=b(b(b(b(b(q,'^'),'*/'),'+-'),'&'),'<>=<=');return k()}
const w=t=>{const M={},K=[];for(const l of t.split('\n')){const[h,s]=l.split('\t');if(s==null)continue;const[c,r]=A(h),x={c,r,h};if(s[0]==='='){try{x.ast=p(s.slice(1))}catch{x.ast=['m']}K.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x}
const G=new Map();
for(const x of K){const o=[],W=n=>{if(n[0]==='g'){const q=n[1];if(n[2]){const g=M[q.b*32+q.a];g?.ast&&o.push(g)}else for(const g of K)if(g.c>=q.a&&g.c<=q.c&&g.r>=q.b&&g.r<=q.d)o.push(g)}else for(const c of n)if(Array.isArray(c))W(c)};W(x.ast);G.set(x,o)}
const J=new Set();
for(const x of K){const s=new Set,q=[x];while(q.length){const v=q.pop();for(const w of G.get(v))w===x?J.add(x):s.has(w)||(s.add(w),q.push(w))}}
const get=(c,r)=>{const x=M[r*32+c];return x?(x.ast?J.has(x)?E(7):x.v??=ev(x.ast)??0:x.v):null};
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,u;
const S=(v,t)=>typeof v===t;
const num=v=>S(v,'number')?v:v==null?0:e(v)?v:S(v,'boolean')?+v:(m=NR.exec(v))===null?E(1):+m[1]*(m[4]?.01:1);
const txt=v=>S(v,'string')?v:v==null?'':e(v)?v:S(v,'boolean')?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const bol=v=>S(v,'boolean')?v:e(v)?v:v==null?false:S(v,'number')?v!==0:(u=v.toUpperCase())==='TRUE'?true:u==='FALSE'?false:E(1);
const rnk=v=>({number:0,string:1}[typeof v]??2);
const z=(v,t)=>v==null?({number:0,string:''}[t]??false):v;
const ord=(a,b)=>{a=z(a,typeof b);b=z(b,typeof a);const r=rnk(a),s=rnk(b);if(r!==s)return r<s?-1:1;if(r===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return Math.sign(a-b)};
const rc=n=>n[0]==='g'&&n[1];
const co=({a,b,c,d})=>{const o=[];for(let r=b;r<=d;r++)for(let k=a;k<=c;k++)o.push(get(k,r));return o};
const nz=(a,f)=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?co(q):[num(ev(x))]){if(e(v))return v;S(v,'number')&&o.push(v)}}return f(o)};
const lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||x?.e||rnk(x)!==rnk(v))continue;const o=ord(x,v);if(!t&&!o)return k;if(t){if(o*t<=0)f=k;else break}}return f};
const N=a=>{const v=num(ev(a));return e(v)?v:Math.trunc(v)};
let U;const LV=a=>{U=ev(a[0]);if(e(U))return U;if(U==null)return E(6);const q=rc(a[1]);return q||E(1)};
const F={
SUM:a=>nz(a,x=>H(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>nz(a,x=>x.length?H(x.reduce((s,v)=>s+v,0)/x.length):E(3)),
MIN:a=>nz(a,x=>x.length?P(...x):0),
MAX:a=>nz(a,x=>x.length?X(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))S(v,'number')&&n++;continue}const v=ev(x);if(S(v,'string')){if(!e(num(v)))n++}else if(!S(v,'object'))n++}return n},
IF:[a=>{let c;return e(c=bol(ev(a[0])))?c:c?ev(a[1]):a[2]?ev(a[2]):false},23],
VLOOKUP:[a=>{const q=LV(a);if(e(q))return q;const c=N(a[2]);if(e(c))return c;let p=true;if(a[3]&&e(p=bol(ev(a[3]))))return p;if(c<1)return E(1);if(c>q.c-q.a+1)return E(4);const k=lk(U,co({...q,c:q.a}),p?1:0);return k<0?E(6):get(q.a+c-1,q.b+k)},34],
INDEX:[a=>{const q=rc(a[0]);if(!q)return E(1);let r;if(e(r=N(a[1])))return r;let c=1;if(a[2]){if(e(c=N(a[2])))return c}else if(q.b===q.d&&q.c>q.a){c=r;r=1}if(r*c<1)return E(1);if(q.b+r-1>q.d||q.a+c-1>q.c)return E(4);return get(q.a+c-1,q.b+r-1)},23],
MATCH:[a=>{const q=LV(a);if(e(q))return q;let t=a[2]?N(a[2]):1;if(e(t))return t;t=Math.sign(t);if((q.d-q.b)*(q.c-q.a))return E(6);const k=lk(U,co(q),t);return k<0?E(6):k+1},23],
CONCAT:a=>{let s='',t;for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){if(e(t=txt(v)))return t;s+=t}}return s},
LEFT:[a=>side(a,1),12],
RIGHT:[a=>side(a,0),12],
LEN:[a=>{let t;return e(t=txt(ev(a[0])))?t:t.length},11],
DATE:[a=>{const p=a.map(N),f=p.find(e);if(f)return f;const[y,m,d]=p;if(y<1900||y>9999)return E(2);const o=y*12+m-1,s=Date.UTC(Math.floor(o/12),o%12,1)/864e5+d-1+25569;return s<61||s>2958465?E(2):s},33],
YEAR:[a=>part(a,0),11],
MONTH:[a=>part(a,1),11],
DAY:[a=>part(a,2),11],
};
function side(a,l){let t;if(e(t=txt(ev(a[0]))))return t;const n=a[1]?N(a[1]):1;if(e(n))return n;if(n<0)return E(1);return l?t.slice(0,n):t.slice(-n||Infinity)}
function part(a,k){let n;if(e(n=num(ev(a[0]))))return n;n=Math.floor(n);if(n<61||n>2958465)return E(2);return new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k]}
const ev=n=>{const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?get(n[1].a,n[1].b):E(1);if(k==='m')return E(5);if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=num(v);return e(x)?x:x===0?0:-x}if(k==='p'){const x=num(ev(n[1]));return e(x)?x:x/100}if(k==='f'){const f=F[n[1]];if(!f)return E(5);const a=n[2];return f[1]?a.length>=(f[1]/10|0)&&a.length<=f[1]%10?f[0](a):E(1):f(a)}const a=ev(n[2]),b=ev(n[3]),o=n[1];if(o==='&'){const s=txt(a),t=txt(b);return e(s)?s:e(t)?t:s+t}if(o[0]>='<'&&o[0]<='>'){if(e(a)||e(b))return e(a)?a:b;const r=ord(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const x=num(a),y=num(b);if(e(x))return x;if(e(y))return y;if(o==='/')return y===0?E(3):H(x/y);if(o==='^'){if(!x&&!y)return E(2);if(!x&&y<0)return E(3);return H(x**y)}return H({'+':x+y,'-':x-y,'*':x*y}[o])}
const fmt=v=>e(v)?Q[v.e-1]:v===true?'TRUE':v===false?'FALSE':S(v,'string')?JSON.stringify(v):''+v;
return K.map(x=>x.h+'\t'+fmt(get(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');fs.mkdirSync(O+'/'+id,{recursive:true});let o;try{o=w(t)}catch{o=(t.match(/^.+?\t=/gm)||[]).map(m=>m.slice(0,-1)+'0\n').join('')}fs.writeFileSync(O+'/'+id+'/values.txt',o)}
