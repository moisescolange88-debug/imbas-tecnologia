
"use strict";
(()=>{
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b));
const smooth=x=>x*x*(3-2*x);
const root=document.documentElement, top=$('#top'), cover=$('.hero'), view=$('.hero-view'), image=$('.hero-art'), text=$('.hero-body');
const storyView=$('.story-view'), sections=$$('main>section'), points=$$('.rail a'), bar=$('.top-progress'), sol=$('.catalog-page'), dash=$('.dashboard'),factory=$('.factory-art'), globe=$('#globe');
let current=-1, dirty=true, px=0,py=0, moveX=0,moveY=0, zoom=0, gAmount=0, last=0, running=false,visibleHero,visibleGlobe,phase=0;
let flowRender,globeRender;
const low=!!navigator.connection?.saveData||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;
function updateScroll(){
  dirty=false;
  const y=scrollY,h=innerHeight, w=innerWidth;
  const rs=sections.map(e=>e.getBoundingClientRect());
  const a=rs[0],b=rs[1],c=sol.getBoundingClientRect(),d=rs[3],e=rs[4],f=rs[5],g=rs[7];
  visibleHero=b.top>=0;visibleGlobe=f.top<h&&f.bottom>0;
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
  if(visibleGlobe)gAmount=reduced?0:(clamp((h-f.top)/(h+f.height))-.5);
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
    if(visibleGlobe)globeRender?.(phase,gAmount,route);
  }
  if(auto&&((visibleHero&&flowRender)||(visibleGlobe&&globeRender)))schedule();
}
function schedule(){if(!running){running=true;requestAnimationFrame(frameLoop)}}
function refresh(){dirty=true;schedule()}
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5}},{passive:true});
['resize','scroll','motionchange','routechange','pageshow','load'].forEach(evt=>window.addEventListener(evt,refresh,{passive:true}));
document.addEventListener('visibilitychange',refresh);
document.querySelectorAll('dialog').forEach(el=>el.addEventListener('close',refresh));
new ResizeObserver(refresh).observe(document.body);
document.fonts.ready.then(refresh);
updateScroll();refresh();
function lazy(element,fn){
 const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){observer.disconnect();fn()}},{rootMargin:'850px'});
 observer.observe(element);
}
function script(file,onload){const s=document.createElement('script');s.src=base+file;s.onload=onload;document.head.appendChild(s)}
lazy(globe,()=>script('assets/trace-network-globe.js',()=>{globeRender=makeGlobe(globe,low);refresh()}));
function setupFlow(){if(!low&&!reduced&&!flowRender&&window.startFlow){flowRender=window.startFlow($('#flow'));refresh()}}
window.addEventListener('motionchange',()=>{setupFlow();$$('.journey .slide').forEach(slide=>slide.style.removeProperty('--zoom'))});
if(!low)script('flow.js',setupFlow);
})();


/* Pontos do Natural Earth, projeção ortográfica e trajetórias 3D. */
function makeGlobe(canvas,low){
  const ctx=canvas.getContext('2d');if(!ctx)return null;
  const unit=Math.PI/180,tau=2*Math.PI, dots=[],points=window.landPoints;
  function spherical(lat,lon){const a=lat*unit,b=lon*unit;return [Math.sin(b)*Math.cos(a),Math.sin(a),Math.cos(a)*Math.cos(b)]}
  for(let i=0;i<points.length;i+=low?4:2)dots.push(spherical(points[i+1]/10,points[i]/10));
  const city=Object.fromEntries(Object.entries(network.places).map(([k,v])=>[k,spherical(...v)]));
  let size=0,rad=0,cosY,sinY,cosX,sinX,back;
  function project([x,y,z]){
    const v=z*cosY-x*sinY;
    return [(x*cosY+z*sinY)*rad,-(y*cosX-v*sinX)*rad,v*cosX+y*sinX];
  }
  function point(x,y,s,c){
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,s,0,tau);ctx.fill();
  }
  function beacon(x,y,r,color){
    const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,color);gradient.addColorStop(1,'#ff5e1f00');
    point(x,y,r,gradient);
  }
  function arc(a,b,highlight,t){
    const orig=city[a],dest=city[b],n=84;
    function at(p){
      const v=orig.map((x,i)=>x+(dest[i]-x)*p), l=Math.hypot(...v);
      return project(v.map(x=>x/l*(1+.12*Math.sin(Math.PI*p))));
    }
    ctx.beginPath();
    for(let j=0;j<=n;j++){
      const [x,y,z]=at(j/n);if(z<-.01||j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.strokeStyle=highlight?C.theme.accent:'#a5a5ad6b';
    ctx.lineWidth=rad*(highlight?.004:.0023);
    ctx.stroke();
    const [x,y,z]=at(t%1);
    if(z<0)return;
    if(highlight)beacon(x,y,.067*rad,'#ff5204df');
    point(x,y,rad*(highlight?.008:.0038),highlight?'#fff':'#feb297');
  }
  return (time,scroll,selected)=>{
    const s=Math.min(1600,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,low?1:1.65)));
    if(!s)return;
    if(size!==s){
      size=canvas.width=canvas.height=s;rad=s*.427;ctx.translate(s/2,s/2);
      back=ctx.createRadialGradient(-.2*rad,-.25*rad,0,0,0,rad);
      back.addColorStop(0,'#12141a');back.addColorStop(.68,'#0a0b0e');back.addColorStop(.96,'#0d1016');back.addColorStop(1,'#222933');
    }
    const lon=37*unit+scroll*1.12+.08*Math.sin(time*.2),lat=9*unit;
    cosY=Math.cos(lon);sinY=Math.sin(lon);cosX=Math.cos(lat);sinX=Math.sin(lat);
    ctx.clearRect(-s/2,-s/2,s,s);ctx.shadowColor='#67719555';ctx.shadowBlur=.075*rad;point(0,0,rad,back);ctx.shadowBlur=0;
    ctx.save();ctx.beginPath();ctx.arc(0,0,rad,0,tau);ctx.clip();
    for(const d of dots){
      const [x,y,z]=project(d);
      if(z<0)continue;
      const r=(low?.005:.0041)*rad*(.5+z*.55);
      ctx.fillStyle=z>.75?'#94959e':z>.35?'#656973':'#43464e';
      ctx.fillRect(x-r*.5,y-r*.5,r*1.25,r*1.25);
    }
    ctx.restore();
    const active=network.routes[selected];
    network.links.forEach(([a,b],i)=>arc(a,b,false,time*.11+i*.2));
    network.routes.forEach(([a,b],i)=>{if(i!==selected)arc(a,b,false,time*.13+i*.25)});
    arc(active[0],active[1],true,time*.17+.47);
    for(const [name,v] of Object.entries(city)){
      const [x,y,z]=project(v);if(z<0)continue;
      const hot=active.slice(0,2).includes(name);
      beacon(x,y,rad*(hot?.105:.046),'#ff4200bf');point(x,y,rad*(hot?.011:.006),hot?'#ffcb97':C.theme.accent);
      if(hot){
        ctx.strokeStyle='#ff8c5570';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,rad*(.03+.025*((time*.45)%1)),0,tau);ctx.stroke();
        ctx.fillStyle='#fff';ctx.textAlign='left';
        ctx.font='400 '+Math.max(s*.019,12)+'px Mono, monospace';
        ctx.shadowColor='black';ctx.shadowBlur=6;
        ctx.fillText(name.toUpperCase(),x+rad*.045,y-rad*.03);ctx.shadowBlur=0;
      }
    }
  };
}
