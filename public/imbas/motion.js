"use strict";
(()=>{
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b));
const smooth=x=>x*x*(3-2*x);
const root=document.documentElement, top=$('#top'), cover=$('.hero'), view=$('.hero-view'), image=$('.hero-art'), text=$('.hero-body');
const storyView=$('.story-view'), sections=$$('main>section'), points=$$('.rail a'), bar=$('.top-progress'), sol=$('.catalog-page'), dash=$('.dashboard'),factory=$('.factory-art');
let current=-1, dirty=true, px=0,py=0, moveX=0,moveY=0, zoom=0, last=0, running=false,visibleHero,phase=0;
let flowRender;
const low=!!navigator.connection?.saveData||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;
function updateScroll(){
  dirty=false;
  const y=scrollY,h=innerHeight, w=innerWidth;
  const rs=sections.map(e=>e.getBoundingClientRect());
  const a=rs[0],b=rs[1],c=sol.getBoundingClientRect(),d=rs[3],e=rs[4],g=rs[7];
  visibleHero=b.top>=0;
  const newActive=Math.max(0,rs.findLastIndex(r=>r.top<=h*.48));
  if(current!==newActive){current=newActive;points.forEach((p,i)=>i===current?p.setAttribute('aria-current','location'):p.removeAttribute('aria-current'))}
  top.classList.toggle('solid',y>45);
  bar.style.transform=`scaleX(${clamp(y/(root.scrollHeight-h))})`;
  if(visibleHero||reduced){
    const travel=cover.offsetHeight-view.offsetHeight;
    zoom=travel>1&&!reduced?clamp(y/travel):0;
    const s=smooth(zoom);
    storyView.style.setProperty('--entrance',smooth(clamp((zoom-.19)/.74)));
    storyView.style.setProperty('--feather',Math.min(42,(1-zoom)*140)+'%');
    image.style.scale=String(1+s*1.8);
    image.style.opacity=1-smooth(clamp((s-.45)/.65))*.48;
    text.style.opacity=1-smooth(clamp(zoom*1.6));
    text.style.translate=`0 ${-s*74}px`;
    text.style.visibility=zoom>.75?'hidden':'visible';
    $('.hero-bottom').style.opacity=1-smooth(clamp(zoom*1.8));$('.hero-bottom').style.visibility=zoom>.56?'hidden':'visible';
  }
  if(!visibleHero){
    storyView.style.removeProperty('--entrance');
    storyView.style.removeProperty('--feather');
  }
  if(b.top<h&&b.bottom>0&&!reduced){
    const dist=b.height-storyView.offsetHeight;
    if(dist>1){
      const prog=clamp(-b.top/dist,0,.99999)*total, i=Math.floor(prog);
      scene(journey,i);
      $('.slide.active',journey).style.setProperty('--zoom',1.12-.12*(prog-i));
    }
  }
  if(c.top<h&&c.bottom>0){
    const p=reduced?.55:clamp((h-c.top)/(h+c.height));
    sol.style.setProperty('--separation',(w<=760?4.5:2.2)+(w<=760?5.2:3.4)*Math.sin(p*Math.PI)+'vw');
    sol.style.setProperty('--scrollrot',((p-.55)*48)+'deg');
  }
  if(d.top<h&&d.bottom>0)dash.style.setProperty('--reveal',(reduced?0:clamp(d.top/h)*-32)+'deg');
  if(e.top<h&&e.bottom>0)factory.style.setProperty('--factory-zoom',1+(reduced?0:.13*clamp((e.top+e.height)/(h+e.height))));
  if(g.top<h&&g.bottom>0&&!reduced)$('#read-count').textContent=format(Math.round(readCount*smooth(clamp((h-g.top)/(h*.55)))));
  if(reduced)showCount();
}
function frameLoop(now){
  running=false;
  if(document.hidden)return;
  const redraw=dirty;
  if(dirty)updateScroll();
  const auto=!reduced&&!low&&!$('dialog[open]');
  const dt=Math.min(.06,(now-last)/1000);
  if(redraw||dt>=(innerWidth<760?.032:.022)){
    last=now;
    if(auto)phase+=dt;
    if(visibleHero){
      moveX=auto?moveX+(px-moveX)*.065:0;
      moveY=auto?moveY+(py-moveY)*.065:0;
      image.style.translate=`${moveX*8}px ${moveY*5}px`;
      flowRender?.(phase,zoom,moveX,moveY);
    }
  }
  if(auto&&visibleHero&&flowRender)schedule();
}
function schedule(){if(!running){running=true;requestAnimationFrame(frameLoop)}}
function refresh(){dirty=true;schedule()}
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5}},{passive:true});
['resize','scroll','motionchange','pageshow','load'].forEach(evt=>window.addEventListener(evt,refresh,{passive:true}));
document.addEventListener('visibilitychange',refresh);
document.querySelectorAll('dialog').forEach(el=>el.addEventListener('close',refresh));
new ResizeObserver(refresh).observe(document.body);
document.fonts.ready.then(refresh);
updateScroll();refresh();
function script(file,onload){const s=document.createElement('script');s.src=base+file;s.onload=onload;document.head.appendChild(s)}
function setupFlow(){if(!low&&!reduced&&!flowRender&&window.startFlow){flowRender=window.startFlow($('#flow'));refresh()}}
window.addEventListener('motionchange',()=>{setupFlow();$$('.journey .slide').forEach(slide=>slide.style.removeProperty('--zoom'))});
if(!low)script('flow.js',setupFlow);
})();
