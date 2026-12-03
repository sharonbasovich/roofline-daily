const p=puzzle(Date.now()), key='roofline-v1-'+p.day, board=document.querySelector('#board'), status=document.querySelector('#status'), buttons=[], edges=[], undo=document.querySelector('#undo');
const words=['empty','one','two','three','four'];let grid=Array(16).fill(0), selected=1, focus=0, history=[], inspected=false;
try{const saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved)&&saved.length===16&&saved.every(v=>Number.isInteger(v)&&v>=0&&v<=4))grid=saved;}catch{}
document.querySelector('#day').textContent='Urban sightlines / '+new Intl.DateTimeFormat('en',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(p.day*DAY)+' UTC';
const alerts=['Select a height, then choose a lot.','Skyline complete. Every roof has its place.'];
function tell(s){status.textContent=s}
function draw(){
 const e=evaluate(grid,p.clues);buttons.forEach((b,i)=>{b.querySelector('span').textContent=grid[i]||'·';b.style.setProperty('--level',grid[i]);b.tabIndex=i===focus?0:-1;const dup=inspected&&e.duplicate.includes(i);b.toggleAttribute('data-bad',dup);const r=i>>2,c=i%4;b.setAttribute('aria-label','Row '+(r+1)+', column '+(c+1)+': '+words[grid[i]]+(dup?', repeated height':'')+'. Row views '+p.clues[r]+' left and '+p.clues[r+4]+' right. Column views '+p.clues[c+8]+' top and '+p.clues[c+12]+' bottom.');});edges.forEach((b,i)=>b.toggleAttribute('data-bad',inspected&&e.bad.includes(i)));undo.disabled=!history.length;return e;
}
function save(){try{localStorage.setItem(key,JSON.stringify(grid));}catch{}}
function put(i,v){if(grid[i]===v)return;focus=i;history.push([...grid]);grid[i]=v;inspected=false;save();const e=draw();tell(e.done?alerts[1]:(v?'Height '+v+' placed.':'Lot cleared.'));}
for(let r=-1;r<5;r++)for(let c=-1;c<5;c++){
 let x=document.createElement('span');if(r>=0&&r<4&&c>=0&&c<4){
   const i=r*4+c;x=document.createElement('button');x.className='lot';x.type='button';x.innerHTML='<i aria-hidden="true"></i><span aria-hidden="true"></span>';buttons[i]=x;
   x.addEventListener('focus',()=>{if(focus!==i){focus=i;draw();}});
   x.addEventListener('click',()=>put(i,selected));x.addEventListener('keydown',ev=>{let j={ArrowUp:r>0?i-4:i,ArrowDown:r<3?i+4:i,ArrowLeft:c>0?i-1:i,ArrowRight:c<3?i+1:i}[ev.key];if(j!==undefined){ev.preventDefault();focus=j;draw();buttons[j].focus();return}if(/^[0-4]$/.test(ev.key)||ev.key==='Delete'||ev.key==='Backspace'){ev.preventDefault();put(i,Number(ev.key)||0);}});
 }else if((r>=0&&r<4)!==(c>=0&&c<4)){const k=c===-1?r:c===4?r+4:r===-1?c+8:c+12;x.className='edge';x.textContent=p.clues[k];edges[k]=x;x.setAttribute('aria-hidden','true');}else{x.setAttribute('aria-hidden','true');}board.append(x);
}
const tools=document.querySelector('#tools');for(const v of [1,2,3,4,0]){const btn=document.createElement('button');btn.type='button';btn.textContent=v||'Erase';btn.setAttribute('aria-label',v?'Height '+v:'Erase');btn.setAttribute('aria-pressed',String(v===selected));btn.onclick=()=>{selected=v;for(const b of tools.children)b.setAttribute('aria-pressed',String(b===btn));tell(v?'Height '+v+' selected. Choose a lot.':'Eraser selected. Choose a lot.');};tools.append(btn);}
document.querySelector('#check').onclick=()=>{inspected=true;const e=draw();const n=grid.filter(v=>!v).length;tell(e.done?alerts[1]:e.duplicate.length||e.bad.length?'Outlined lots or edges need a second look. A check won’t change your city.':n+' empty '+(n===1?'lot':'lots')+'. Completed streets pass so far.');};
undo.onclick=()=>{if(!history.length)return;grid=history.pop();inspected=false;save();draw();tell('Last change undone.');if(undo.disabled)buttons[focus].focus();};
document.querySelector('#reset').onclick=()=>{if(!grid.some(Boolean)){tell('The board is already clear.');return}history.push([...grid]);grid=Array(16).fill(0);inspected=false;save();draw();tell('Board cleared. Undo is available.');};
if(draw().done)tell(alerts[1]);
