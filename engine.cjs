const N=4, DAY=86400000;
function perms(xs){return xs.length===0?[[]]:xs.flatMap((v,i)=>perms(xs.filter((_,j)=>i!==j)).map(x=>[v,...x]));}
const orders=perms([1,2,3,4]);
function visible(a){let n=0,m=0;for(const v of a)if(v>m){m=v;n++}return n}
function line(grid,i,cols=false){return [0,1,2,3].map(j=>grid[cols?j*4+i:i*4+j])}
function clues(g){const values=[];for(const cols of [false,true])for(const rev of [false,true])for(let i=0;i<N;i++){const l=line(g,i,cols);values.push(visible(rev?l.reverse():l))}return values}
function catalog(){const by=new Map();function add(rows){if(rows.length===4){const grid=rows.flat(), key=clues(grid).join('');if(by.has(key))by.set(key,null);else by.set(key,grid);return}for(const r of orders)if(r.every((v,i)=>rows.every(row=>row[i]!==v)))add([...rows,r]);}add([]);return [...by.entries()].filter(([_,g])=>g).map(([key,g])=>({clues:[...key].map(Number),answer:g}));}
const bank=catalog();
const first=Math.floor(Date.UTC(2026,11,3)/DAY);
function dayIndex(t){return Math.floor(t/DAY)}
function puzzle(t){const day=dayIndex(t);if(!Number.isSafeInteger(day))throw new TypeError('Invalid date');const i=(((day-first)%bank.length)*137%bank.length+bank.length)%bank.length;return {day,...bank[i]};}
function evaluate(grid,c){const invalid=!Array.isArray(grid)||grid.length!==16||grid.some(n=>!Number.isInteger(n)||n<0||n>4);if(invalid)throw new TypeError('Invalid board');const duplicate=new Set(),bad=[];for(const cols of [false,true])for(let i=0;i<N;i++){const ids=[0,1,2,3].map(j=>cols?j*4+i:i*4+j);const l=ids.map(j=>grid[j]);for(const id of ids)if(grid[id]&&l.filter(v=>v===grid[id]).length>1)duplicate.add(id);if(l.every(Boolean)){const k=(cols?8:0)+i;if(visible(l)!==c[k])bad.push(k);if(visible([...l].reverse())!==c[k+4])bad.push(k+4);}}return {duplicate:[...duplicate],bad,done:grid.every(Boolean)&&duplicate.size===0&&!bad.length};}
if(typeof module!=='undefined')module.exports={DAY,bank,clues,dayIndex,evaluate,puzzle,visible};
