(()=>{
 const q=s=>document.querySelector(s),board=q('.board'),msg=q('#msg'),ring=q('.ring'),line=q('polyline'),keys=[...ring.querySelectorAll('button')];
 const words={КАДР:[5,6,7,8],ДАР:[2,6,10],РАК:[8,12,16]};
 const hints={КАДР:'Один снимок на плёнке',ДАР:'Подарок или талант',РАК:'Речной житель с клешнями'};
 let found=new Set,letters=[],drag=null,moved=false,finished=false;
 const cells={};
 for(const n of new Set(Object.values(words).flat())){
  const el=document.createElement('span');el.style.gridArea=(1+Math.floor((n-1)/4))+' / '+(1+(n-1)%4);
  cells[n]=el;board.append(el)
 }
 const value=()=>letters.map(k=>k.textContent).join('');
 function draw(){
  keys.forEach(k=>k.setAttribute('aria-pressed',String(letters.includes(k))));
  line.setAttribute('points',letters.map(k=>['100,33','167,100','100,167','33,100'][keys.indexOf(k)]).join(' '));
  msg.textContent=value()||'Найдено слов · '+found.size+' из 3'
 }
 function pick(k){
  if(finished||!keys.includes(k))return;
  if(letters.at(-2)===k)letters.pop();
  else if(!letters.includes(k))letters.push(k);
  draw()
 }
 function submit(){
  if(finished){
   found.clear();finished=false;
   for(const c of Object.values(cells)){c.textContent='';c.className=''}
   q('#send').textContent='Проверить';q('#clue').disabled=q('#undo').disabled=false;
   draw();return
  }
  const w=value();letters=[];draw();
  if(!w){msg.textContent='Выберите буквы';return}
  if(!Object.hasOwn(words,w)){msg.textContent='Попробуйте другое слово';return}
  if(found.has(w)){msg.textContent=w+' уже найдено';return}
  found.add(w);words[w].forEach((n,j)=>{cells[n].textContent=w[j];cells[n].className='lit'});
  msg.textContent=w+' · '+found.size+' из 3';
  if(found.size===3){finished=true;msg.textContent='Уровень пройден!';q('#send').textContent='Ещё раз';q('#clue').disabled=q('#undo').disabled=true}
 }
 ring.onpointerdown=e=>{
  if(!keys.includes(e.target)||e.button!==0||drag!==null)return;
  drag=e.pointerId;moved=false;ring.setPointerCapture(drag);pick(e.target)
 };
 ring.onpointermove=e=>{
  if(e.pointerId!==drag)return;
  const k=document.elementFromPoint(e.clientX,e.clientY);
  if(keys.includes(k)&&k!==letters.at(-1)){moved=true;pick(k)}
 };
 ring.onpointerup=e=>{if(e.pointerId===drag){drag=null;if(moved&&!finished)submit()}};
 ring.onpointercancel=()=>{drag=null;letters=[];draw()};
 keys.forEach(k=>k.onclick=e=>{if(!e.detail)pick(k)});
 q('#undo').onclick=()=>{letters=[];draw()};
 q('#send').onclick=submit;
 q('#clue').onclick=()=>{const word=Object.keys(words).find(w=>!found.has(w));msg.textContent=word[0]+'… '+hints[word]};
})();
