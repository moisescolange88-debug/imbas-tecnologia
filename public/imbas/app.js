"use strict";
function legacyLink(){
  if(['#porque','#automacao','#ferramentas','#player'].includes(location.hash))location.replace('/institucional'+location.hash);
  if(location.hash==='#topo')location.replace('#inicio');
  if(['#advocacia','#contabilidade'].includes(location.hash))location.replace(directoryPath+location.hash);
}
legacyLink();
window.addEventListener('hashchange',legacyLink);
const displayLaptop=()=>`<div class="screen" aria-hidden="true"><div class="device-meta"><b>${brand.name}</b> ${ui.sim} • ${story.status}</div><strong>${story.delivered}</strong><div class="device-meta">${story.batch} &nbsp; / &nbsp; ${story.route}</div><div class="device-track">${story.steps.map(([s,t])=>`<span>${s}<br>${t}</span>`).join('')}</div></div><div class="phone" aria-hidden="true"><b>${story.steps.at(-1)[1]}</b><span>${icon('check',17)}<br>${story.delivered}</span></div>`;
const storyImages=()=>story.steps.map(([s,t,h,desc,file,alt],i)=>`<div class="slide slide-${i} ${i===0?'active':''}" aria-hidden="${i!==0}"><div class="frame">${pic(file,alt)}${i===3?displayLaptop():''}</div></div>`).join('');
const storyControls=()=>`<div class="sequence" role="group" aria-label="${ui.demoTitle}">${story.steps.map(([s],i)=>`<button class="mono" aria-pressed="${!i}"><i></i>${s}</button>`).join('')}</div>`;
const storyCopy=()=>`<div class="story-copy" aria-live="polite"><div class="mono story-position"></div><h2></h2><p></p></div>`;
const pausedIcon=`<span class="circle">${icon('play',14)}</span>`;
const bars=()=>`<div class="counter mono"><span class="current">01</span><span class="divider">/</span>${num(chapters.length)}<span class="ticks">${chapters.map((x,i)=>`<i class="${!i?'on':''}"></i>`).join('')}</span></div>`;
const archiveSteps=archive.items.map(([a,b])=>`${a} <span>/</span> ${b}`);
render(`<nav class="rail" aria-label="${ui.chapters}">${chapters.map(([id,s],i)=>`<a href="#${id}" aria-label="${s}"><span>${num(i+1)} ${s}</span></a>`).join('')}</nav>
<main id="main">
${section(0,'hero',`<div class="hero-view">
  <div class="hero-art">${pic(hero.art,hero.alt,true)}<canvas id="flow" aria-hidden="true"></canvas></div>
  <div class="hero-body">
    <div class="hero-head"><div class="eyebrow mono">${hero.subject}</div>
    <h1>${hero.heading.join('<br>')}<em>.</em></h1></div>
    <div class="hero-desc"><p>${hero.intro}</p>
      <div class="actions">${pill(directoryPath,ui.explore,'accent')}<a class="film-open video-link" href="#plataforma">${pausedIcon}Ver vídeos</a></div>
    </div>
  </div>
  <div class="hero-bottom">
    ${bars()}
    <a href="#jornada" class="mono scroll-link">${icon('scroll',18)}<span>${ui.down}</span></a>
    <div class="location mono">${geoLabel()}<button class="motion" aria-label="${ui.motionOff}">${icon('pause',13)}</button></div>
  </div>
</div>`)}
${section(1,'journey',`<div class="story-view">
  ${storyImages()}
  <div class="story-top">${tag(1)}<button class="film-open process-video" aria-label="${ui.demoTitle}">${pausedIcon}Ver sequência</button></div>
  ${storyCopy()}
  <div class="story-base"><span class="mono">${story.route}</span>${storyControls()}</div>
</div>`)}
${section(2,'solutions',`<div class="page catalog-page">
  ${tag(2)}${title(catalog.title)}
  <div class="catalog">
    <div class="sectors" role="group" aria-label="${chapters[2][1]}">${segments.map(({label:name,symbol},i)=>`<button aria-pressed="${!i}">${icon(symbol,22)}${name}<i></i></button>`).join('')}</div>
    <div class="stack-hold" aria-hidden="true"><div class="stack">${[0,1,2,3,4].map(i=>`<div class="plate p${i}"><div></div></div>`).join('')}</div></div>
    <article aria-live="polite" id="solution-copy"></article>
  </div></div>
`)}
${demonstration()}
${section(4,'page factory',`
  <div class="factory-art">${pic('imbas-industria','Braço robótico inspeciona uma peça na linha de produção.')}</div>
  <div class="factory-info">${tag(4)}${title(industry.title)}<p>${industry.intro}</p>
    ${choose('channels',industry.channels.map(c=>c[0]),chapters[4][1])}
    <div class="telemetry">
      <div class="mono led">${ui.sim} &nbsp; · &nbsp; ${industry.equipment}</div>
      <div class="readings"><strong></strong><svg aria-hidden="true" viewBox="0 0 300 72"></svg></div>
      <p aria-live="polite"></p>
    </div>
    ${pill(wapp(industry.topic),industry.cta)}
  </div>`)}
${section(5,'page network',`
  <div class="archive-art">${pic('imbas-fornecedores','Pasta metálica com documentos conferidos.')}<span class="rf-waves" aria-hidden="true"></span></div>
  <div class="net-copy">${tag(5)}${title(archive.title)}<p>${archive.intro}</p>
  <div class="route-list">${choose('archive-steps',archiveSteps,archive.label)}
  <div class="route-info" aria-live="polite"><h3></h3><p></p><a class="textlink"></a></div></div></div>`)}
${section(6,'page method',`
  ${tag(6)}
  <div class="method-layout"><div>
    ${title(method.title)}
    <p>${method.intro}</p>
    <div class="calc">
      ${[method.volume,method.length].map((s,i)=>`<label for="v${i}">${s}<output for="v${i}"></output></label><input type="range" min="${i?1:10}" step="${i?1:10}" max="${method.max[i]}" value="${method.defaults[i]}" id="v${i}">`).join('')}
      <div class="mono">${method.result}</div>
      <strong id="time-result" aria-live="polite"></strong> <span>${method.unit}</span>
      <p>${method.note}</p>
    </div></div>
    <div class="method-list">${method.items.map(([s,p],i)=>`<details ${i===0?'open':''}><summary><span class="mono">${num(i+1)}</span>${s}${icon('plus',23)}</summary><p>${p}</p></details>`).join('')}
    ${pill(link("contact"),ui.diagnosis,'accent')}</div>
  </div>`)}
${section(7,'page monitor',`
  ${tag(7)}<div class="board-head">${title(board.title)}<div class="mono led">${board.subtitle}</div></div>
  <div class="filters">${choose('filters',board.filter,chapters[7][1])}<span class="mono"><b id="read-count"></b> ${board.countLabel}</span></div>
  <div id="document-table"><table aria-label="${board.label}">
    <thead><tr>${board.columns.map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead><tbody></tbody>
  </table></div>
  <div class="mono legend">${ui.demoLabel}</div>`)}
${section(8,'page contact',`
  <div class="contact-art">${pic(hero.art)}</div>
  <div class="contact-copy">${tag(8)}${title(contact.title)}<p>${contact.intro}</p>
  <div class="actions">${pill(link("contact"),ui.diagnosis)}${pill(wapp(contact.topic),ui.whatsapp,'outline')}</div></div>`)}
</main>
`, `<dialog id="film" aria-label="${ui.demoTitle}">
  <div class="viewer"></div><button class="close" aria-label="${ui.close}">${icon('close',24)}</button>
  ${storyCopy()}<div class="film-controls"><button class="playback" aria-label="${ui.pause}">${icon('pause')}</button>${storyControls()}</div>
  <div class="film-progress"></div>
</dialog>`);
const clock=new Intl.DateTimeFormat('pt-BR',{timeZone:brand.timezone,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const clockTick=()=>{if(!document.hidden)$('.time').textContent=clock.format(new Date())};
clockTick();setInterval(clockTick,1000);
setupDemo();
group('.sectors',i=>{
  const {id,headline,summary,topics,symbol}=segments[i];
  $('#solution-copy').innerHTML=`<h3>${headline}</h3><p>${summary}</p><ul>${topics.map(x=>`<li>${x}</li>`).join('')}</ul>${pill(sectorURL(id),ui.more,'outline')}`;
  $('.p4 div').innerHTML=icon(symbol,88);$('.stack').style.setProperty('--turn',`${i*90}deg`);
  $('.stack').style.setProperty('--unturn',`${-i*90}deg`);
});
const format=(n,d=1)=>n.toLocaleString('pt-BR',{maximumFractionDigits:d});
let channel=0;
function plot(t=0){
  const [,unit,data,factor]=industry.channels[channel];
  const arr=data.slice(t).concat(data.slice(0,t));
  const pts=arr.map((n,j)=>[j*300/(arr.length-1),65-(n-Math.min(...arr))*55/(Math.max(...arr)-Math.min(...arr))].join(',')).join(' ');
  $('.readings svg').innerHTML=`<defs><linearGradient id="chart" x2="0" y2="1"><stop stop-color="var(--accent)" stop-opacity=".36"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".02"/></linearGradient></defs><polygon fill="url(#chart)" points="0 72 ${pts} 300 72"/><polyline points="${pts}" fill="none" stroke-width="2" stroke="var(--accent)"/>`;
  $('.readings strong').innerHTML=`${format(arr.at(-1)*factor)} <small>${unit}</small>`;
}
group('#channels',i=>{channel=i;$('.telemetry p').textContent=industry.channels[i][4];plot()});
group('#archive-steps',i=>{
  const [,,state,desc,label,url]=archive.items[i];
  $('.route-info h3').textContent=state;$('.route-info p').textContent=desc;
  $('.route-info a').textContent=label;$('.route-info a').href=link(url);
  $('.archive-art').dataset.mode=i;
});
function estimate(){
  const values=$$('.calc input').map((e,i)=>{
    $$('.calc output')[i].textContent=format(+e.value);e.style.setProperty('--fill',100*(e.value-e.min)/(e.max-e.min)+'%');return +e.value;
  });
  $('#time-result').textContent=format(values[0]*values[1]/60);
}
$$('.calc input').forEach(e=>e.oninput=estimate);estimate();
$$('.method details').forEach(el=>el.ontoggle=()=>{if(el.open)$$('.method details').forEach(d=>{if(d!==el)d.open=false})});
let readCount=board.rows.length;
const showCount=()=>$('#read-count').textContent=format(readCount);
group('#filters',i=>{
  readCount=board.rows.filter(r=>!i||r[5]===i).length;showCount();
  $('tbody').innerHTML=board.rows.filter(r=>!i||r[5]===i).map(r=>`<tr>${r.slice(0,5).map((s,k)=>`<td data-label="${board.columns[k]}">${s}</td>`).join('')}</tr>`).join('');
});
const onScreen=el=>{const r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0};
setInterval(()=>{
  if(reduced||document.hidden||$('dialog[open]'))return;
  if(onScreen($('.telemetry')))plot(Math.floor(performance.now()/board.interval)%industry.channels[channel][2].length);

},board.interval);

const journey=$('.journey'), film=$('#film'), total=story.steps.length;
function scene(ref,i){
  if(+ref.dataset.scene===i)return;
  ref.dataset.scene=i;
  $$('.slide',ref).forEach((slide,n)=>{slide.classList.toggle('active',n===i);slide.setAttribute('aria-hidden',n!==i)});
  $$('.sequence button',ref).forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
  const [s,t,h,p]=story.steps[i];
  $('.story-position',ref).textContent=`${num(i+1)} / ${num(total)}    —    ${s}    ·    ${t}`;
  $('.story-copy h2',ref).textContent=h;$('.story-copy p',ref).textContent=p;
}
scene(journey,0);
function trackControls(ref,fn){
  $$('.sequence button',ref).forEach((b,i)=>{
    b.onclick=()=>fn(i);
    b.onkeydown=e=>{
      if(['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();
        const n=(i+total+(e.key==='ArrowLeft'?-1:1))%total;
        $$('.sequence button',ref)[n].focus({preventScroll:true});fn(n);
      }
    }
  });
}
trackControls(journey,i=>{
  const dist=journey.offsetHeight-$('.story-view').offsetHeight;
  scene(journey,i);
  if(!reduced&&dist>0)window.scrollTo({top:journey.offsetTop+Math.round(dist*(i+0.43)/total),behavior:'instant'});
});
let playing=false,filmTime=0,frame,previous;
const segment=story.duration*1000,duration=total*segment;
function showFrame(){
  scene(film,Math.min(total-1,Math.floor(filmTime/segment)));
  if(!reduced) $('.slide.active',film).style.setProperty('--zoom',1+.085*((filmTime/segment)%1));
  $('.film-progress').style.transform='scaleX('+filmTime/duration+')';
}
function toggleFilm(run){
  cancelAnimationFrame(frame);playing=run;
  const b=$('.playback');b.setAttribute('aria-label',playing?ui.pause:(filmTime>=duration?ui.replay:ui.resume));b.innerHTML=icon(playing?'pause':'play');
  if(playing){if(filmTime>=duration)filmTime=0;previous=performance.now();frame=requestAnimationFrame(tickFilm)}
}
function tickFilm(now){
  if(!playing)return;
  filmTime=Math.min(duration,filmTime+Math.max(0,Math.min(now-previous,100)));previous=now;showFrame();
  if(filmTime>=duration)toggleFilm(false);else frame=requestAnimationFrame(tickFilm);
}
$('.playback').onclick=()=>toggleFilm(!playing);
$('.process-video').onclick=()=>{
  if(!$('.slide',film))$('.viewer').innerHTML=storyImages();
  filmTime=0;film.showModal();showFrame();toggleFilm(!reduced);
};
film.onclose=()=>toggleFilm(false);
trackControls(film,i=>{filmTime=i*segment;showFrame()});
film.onkeydown=e=>{if(e.key===' '&&e.target===film){e.preventDefault();toggleFilm(!playing)}};
