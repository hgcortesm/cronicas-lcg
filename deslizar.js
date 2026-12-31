/* Deslizamiento, flechas y tope de todos los visores de cartas (index.html y constructor.html).
   o = {i(): actual, fin(): último, clave(i), pon(e,i,nueva): rellena la pantalla, ir(i,dir): cambia y repinta,
        toque(): al tocar la carta, arriba(i): flechas arriba porque la pantalla tiene botones, zoom: permite pellizcar} */
(()=>{
const css=document.createElement('style');css.textContent=`.vs{position:relative;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none}.vs.zm,.vs.zm>.sc{touch-action:pan-y pinch-zoom}.vs.amp,.vs.amp>.sc{touch-action:auto}
.vs>.sc{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;will-change:transform;scrollbar-width:none}.vs>.sc.mv{transition:transform .22s ease-out}.vs img{-webkit-user-drag:none}
.vs>.fl{position:absolute;z-index:3;top:42%;width:36px;height:44px;margin-top:-22px;min-height:0;padding:0;border:0;border-radius:12px;background:rgba(8,12,10,.5);color:#fff;font:700 26px/40px system-ui,sans-serif;text-align:center;pointer-events:none;transition:opacity .15s}.vs>.fl[hidden]{display:none}.vs>.fl.a{left:2px}.vs>.fl.s{right:2px}.vs.bajo>.fl{opacity:0}.vs.arr>.fl{top:30px}`;
document.head.appendChild(css);
const hojas=st=>[...st.children].filter(e=>e.classList.contains('sc')&&!e.dataset.out);
const act=st=>hojas(st).find(e=>e.dataset.d==='0');
const paso=(st,d)=>{const o=st._v,i=o.i()+d;if(i>=0&&i<=o.fin())o.ir(i,d)};
/* al bajar al texto, las flechas se apartan */
const baja=st=>st.classList.toggle('bajo',(act(st)?.scrollTop||0)>60);
/* Las pantallas vecinas se conservan para que la imagen no parpadee al pasar */
function pinta(st,dir){const o=st._v,n=o.i(),want=new Map();[-1,0,1].forEach(d=>{const i=n+d;if(i>=0&&i<=o.fin())want.set(String(o.clave(i)),d)});
  const pos=(e,d)=>e.style.transform=`translateX(${d*100}%)`;[...st.children].forEach(e=>{if(!e.classList.contains('sc')&&!e.classList.contains('fl'))e.remove()});
  const have=new Map(hojas(st).map(e=>[e.dataset.k,e]));
  have.forEach((e,k)=>{if(want.has(k))return;if(dir&&+e.dataset.d===0){e.dataset.out=1;e.classList.add('mv');pos(e,-dir);setTimeout(()=>e.remove(),240)}else e.remove()});
  want.forEach((d,k)=>{let e=have.get(k);const neu=!e;if(neu){e=document.createElement('div');e.className='sc';e.dataset.k=k;st.appendChild(e)}
    o.pon(e,n+d,neu);e.classList.remove('mv');if(neu)pos(e,d===0&&dir?dir:d);if(dir){void e.offsetWidth;e.classList.add('mv')}pos(e,d);if(d)e.scrollTop=0;e.dataset.d=d;e.inert=d!==0});
  [['a',-1,'‹','Anterior'],['s',1,'›','Siguiente']].forEach(([c,d,t,l])=>{let b=st.querySelector(':scope>.fl.'+c);if(!b){b=document.createElement('button');b.type='button';b.className='fl '+c;b.textContent=t;b.setAttribute('aria-label',l);b.onclick=()=>paso(st,d);st.appendChild(b)}
    b.hidden=n+d<0||n+d>o.fin()});
  st.classList.toggle('arr',!!o.arriba?.(n));baja(st)}
/* Las flechas no reciben el dedo: así se puede empezar a deslizar encima de ellas; el toque se reconoce por su posición */
const enFlecha=(st,e)=>st.classList.contains('bajo')?0:[['a',-1],['s',1]].reduce((r,[c,d])=>{const b=st.querySelector(':scope>.fl.'+c);if(!b||b.hidden)return r;const q=b.getBoundingClientRect();return e.clientX>=q.left-4&&e.clientX<=q.right+4&&e.clientY>=q.top-4&&e.clientY<=q.bottom+4?d:r},0);
function visor(st,o){st._v=o;st.classList.add('vs');if(o.zoom)st.classList.add('zm');if(st._l)return;st._l=1;
  let x0=null,y0=0,dx=0,id=null,t0=0;const vv=window.visualViewport,amp=()=>o.zoom&&vv&&vv.scale>1.02;
  if(o.zoom&&vv)vv.addEventListener('resize',()=>st.classList.toggle('amp',!!amp()));
  st.addEventListener('scroll',()=>baja(st),{capture:true,passive:true});
  st.onpointerdown=e=>{if(x0!=null||e.button||amp()||e.target.closest('button,summary,a'))return;id=e.pointerId;x0=e.clientX;y0=e.clientY;dx=0;t0=e.timeStamp;try{st.setPointerCapture(id)}catch(_){}};
  st.onpointermove=e=>{if(x0==null||e.pointerId!==id)return;dx=e.clientX-x0;const i=st._v.i(),v=(dx>0&&i===0)||(dx<0&&i===st._v.fin())?dx/4:dx;hojas(st).forEach(x=>{x.classList.remove('mv');x.style.transform=`translateX(calc(${x.dataset.d*100}% + ${v}px))`})};
  const up=e=>{if(x0==null||e.pointerId!==id)return;const dy=Math.abs(e.clientY-y0),v=Math.abs(dx)/Math.max(1,e.timeStamp-t0),ok=e.type!=='pointercancel';x0=null;
    if(ok&&(Math.abs(dx)>70||(Math.abs(dx)>25&&v>.4))){const d=dx<0?1:-1,i=st._v.i()+d;if(i>=0&&i<=st._v.fin())return paso(st,d)}
    hojas(st).forEach(x=>{x.classList.add('mv');x.style.transform=`translateX(${x.dataset.d*100}%)`});
    if(ok&&Math.abs(dx)<8&&dy<8){const f=enFlecha(st,e);f?paso(st,f):st._v.toque?.()}};
  st.onpointerup=up;st.onpointercancel=up}
window.visor=visor;window.visorPinta=pinta;
})();
