"use strict";
const C=window.IMBAS, {brand,urls,ui,chapters,hero,story,catalog,segments,industry,platform,archive,method,monitor:board,contact}=C;
const $=(q,ref=document)=>ref.querySelector(q), $$=(q,ref=document)=>[...ref.querySelectorAll(q)];
const num=x=>String(x).padStart(2,'0'), link=k=>urls.base+urls[k];
const directory=document.body.dataset.page==='solutions';
const base='/imbas/';
const home=directory?'/':'';
const directoryPath='/solucoes';
const sectorURL=id=>directoryPath+'#'+id;
const wapp=s=>`${urls.wa}?text=${encodeURIComponent(urls.intro+s+'.')}`;
const pic=(name,alt='',priority=false)=>`<picture><source media="(max-width:760px)" srcset="${base}assets/${name}-sm.webp"><img ${priority?'fetchpriority="high"':'loading="lazy" decoding="async"'} src="${base}assets/${name}.webp" width="1672" height="941" alt="${alt}"></picture>`;
const icon=(k,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${({
  factory:'<path d="M3 21V9l6 4V9l6 4 1-10h4l1 10v8H3ZM7 17h1m3 0h1m3 0h2"/>',
  menu:'<path d="M2 8h20M2 16h20"/>',
  close:'<path d="M5 5l14 14M5 19L19 5"/>',
  play:'<path d="M7.5 4.8v14.4L19 12z" stroke-width="1" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  down:'<path d="M5 9l7 7 7-7"/>',
  client:'<circle cx="12" cy="7.5" r="3.75"/><path d="M4.5 20c0-9 15-9 15 0"/>',
  globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.4" ry="10"/><path d="M2 12h20M4 6.5h16M4 17.5h16"/>',
  radio:'<circle cx="12" cy="12" r="1.5"/><path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
  scales:'<path d="M12 3v18M7 21h10M3 6h18M5 6l-4 9a5 5 0 0 0 8 0zM19 6l-4 9a5 5 0 0 0 8 0zM1 15h8M15 15h8"/>',
  layers:'<path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  file:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4"/>',
  box:'<path d="M2 7l10-5 10 5-10 5ZM2 7v10l10 5 10-5V7M12 12v10M7 4.5l10 5"/>',
  folder:'<path d="M2 19V5h7l3 3h10v11ZM2 11h20"/>',
  check:'<path d="M4 13l5 5 11-12"/>', plus:'<path d="M3 12h18M12 3v18"/>',
  scroll:'<rect x="5" y="1.5" width="14" height="21" rx="7"/><path class="wheel" d="M12 6v4"/>',
  chart:'<path d="M2 12h4l3-8 5 16 3-8h5"/>'
})[k]}</svg>`;
const logo=()=>`<a class="brand" href="${home}#inicio" aria-label="${brand.name} ${brand.division} · ${ui.start}"><img src="${base}assets/imbas.svg" width="42" height="42" alt=""><span>${brand.name}<small>${brand.division}</small></span></a>`;
const anchor=i=>{
  const [id,name]=chapters[i];
  const href=i===2?directoryPath:home+'#'+id;
  return `<a href="${href}" ${directory&&i===2?'aria-current="page"':''}>${name}</a>`;
};
const sectorLinks=segments.map(s=>`<a href="${sectorURL(s.id)}" data-sector="${s.id}">${s.label}</a>`).join('');
const examples=platform.examples;
const pill=(url,label,style='')=>`<a class="pill ${style}" href="${url}">${label}</a>`;
const tag=i=>`<div class="tag mono"><span>${num(i+1)}</span> ${chapters[i][1]}</div>`;
const title=s=>`<h2>${s.replace(/([.?])$/,'<em>$1</em>')}</h2>`;
const toolsList=C.tools.map(([name,key])=>`<a href="${link(key)}">${name}</a>`).join('');
const section=(i,cls,html)=>`<section id="${chapters[i][0]}" data-chapter="${i}" class="${cls}" aria-label="${chapters[i][1]}">${html}</section>`;
const choose=(id,items,label)=>`<div class="choices" id="${id}" role="group" aria-label="${label}">${items.map((s,i)=>`<button type="button" aria-pressed="${!i}">${s}</button>`).join('')}</div>`;
const geoLabel=()=>`${icon('globe',16)} ${brand.place} <time class="time" aria-label="${ui.time}"></time>`;
const primary=pill(link('contact'),ui.contact);
const portal=`<a class="portal" href="${link('portal')}">${icon('client',17)}${ui.client}</a>`;
const styles=document.documentElement.style;
Object.entries(C.theme).forEach(([k,v])=>styles.setProperty('--'+k,v));

const studioMarkup=()=>`
  <div class="studio">
    <div class="movie-column">
      <div class="cinema">
        <video id="demo-movie" preload="none" playsinline aria-describedby="demo-caption"></video>
        <button type="button" class="play-demo">
          <img loading="lazy" decoding="async" width="1280" height="720" alt="">
          <span class="play-halo">${icon('play',30)}</span>
          <span class="length mono">00:20</span>
        </button>
      </div>
      <div class="movie-meta">
        <button class="walk-open" aria-controls="demo-steps" aria-expanded="false">${icon('layers',18)}Ver passo a passo</button>
        <a class="movie-save" download>Baixar MP4</a>
      </div>
      <p id="demo-caption"></p>
      <p class="media-warning" role="status" hidden>O vídeo não abriu. Use o link para baixar o MP4 ou acompanhe o passo a passo.</p>
    </div>
    <div class="lab"></div>
  </div>`;
const demonstration=()=>section(3,'page platform',`
  ${directory?'<div class="tag mono">Vídeo e simulação</div><h2 class="demo-title"></h2>':tag(3)+title(platform.title)}
  ${choose("example-switch",examples.map(s=>s.tab),platform.selector)}
  ${studioMarkup()}
  <div id="demo-steps" hidden><div class="platform-grid">
    <div class="review"><p>${examples[0].intro}</p><div class="review-steps" role="group" aria-label="${platform.process}">
      ${examples[0].steps.map(([step],i)=>`<button aria-pressed="${!i}"><span class="mono">${num(i+1)}</span>${step}</button>`).join('')}
    </div><a class="textlink" href="${link('quote')}">Ver solução</a></div>
    <div class="dashboard">
      <div class="dashboard-head">${logo()}<span class="mono led">${ui.sim}</span></div>
      <div class="dash-content">
        <div class="dash-title">${examples[0].name}<span class="mono">${examples[0].example}</span></div>
        <div id="documents">${examples[0].files.map(name=>`<div>${icon('file',18)}${name}<span></span></div>`).join('')}</div>
        <div class="dash-result" aria-live="polite"><div><h3></h3><p></p></div><button class="pill outline" id="step-next"></button></div>
      </div>
    </div>
  </div></div>`);
function render(content,extra=""){
  $('#app').innerHTML=`
  <a class="skip" href="#main">${ui.skip}</a>
  <header id="top">
    ${logo()}
    <nav aria-label="${ui.nav}">${C.navigation.map(anchor).join('')}
      <div class="tools"><button class="tools-open" aria-expanded="false" aria-controls="toolbox">${ui.tools}${icon('down',14)}</button>
      <div id="toolbox" hidden>${toolsList}</div></div>
    </nav>
    <div class="head-actions">${portal}${primary}<button class="menu-open" aria-label="${ui.menu}" aria-controls="menu" aria-expanded="false">${icon('menu',24)}</button></div>
    <div class="top-progress"></div>
  </header>
  <div id="menu" hidden>${[...C.navigation,8].map(anchor).join('')}${portal}<div class="mobile-tools"><span class="mono">${ui.tools}</span>${toolsList}</div></div>
  ${content}
  <footer>
    <div class="footer-cols">
      <div>${logo()}<p>${brand.motto}</p></div>
      <div><h3>Soluções</h3>${sectorLinks}</div>
      <div><h3>${ui.tools}</h3>${toolsList}</div>
      <div><h3>${chapters[8][1]}</h3><a href="${link('contact')}">${ui.diagnosis}</a><a href="${wapp(contact.topic)}">WhatsApp ${urls.phone}</a>${portal}</div>
    </div>
    <div class="legal"><span>© ${brand.year} ${brand.name} ${brand.division}. ${ui.rights}</span><button id="about-open">${ui.about}</button><button class="motion"></button><a href="${home}#inicio">${ui.start}</a></div>
    <div class="big-brand" aria-hidden="true">${brand.name}</div>
  </footer>
  <dialog id="about"><button type="button" class="close" aria-label="${ui.close}">${icon('close')}</button><h2>${ui.about}</h2><p>${ui.aboutText}</p></dialog>
  ${extra}`;
  bindToggle('.tools-open','#toolbox');bindToggle('.menu-open','#menu',true);
  $$('dialog').forEach(d=>{
    $('.close',d).onclick=()=>d.close();
    d.addEventListener('click',e=>{if(e.target===d&&e.target.id==='about'&&!d.matches(':hover'))d.close()});
  });
  $('#about-open').onclick=()=>$('#about').showModal();
  const motionButtons=$$('.motion');
  function syncMotion(){
    document.documentElement.classList.toggle('still',reduced);
    const s=reduced?ui.motionOn:ui.motionOff;
    motionButtons.forEach((b,i)=>{b.setAttribute('aria-label',s);b.title=s;b.innerHTML=(i||directory)?s:icon(reduced?'play':'pause',13)});
    if(!directory)$('.scroll-link span').textContent=reduced?ui.reduced:ui.down;
    window.dispatchEvent(new Event('motionchange'));
  }
  motionButtons.forEach(b=>b.onclick=()=>{reduced=!reduced;syncMotion()});
  reduceQuery.addEventListener('change',e=>{reduced=e.matches;syncMotion()});
  syncMotion();
}
const reduceQuery=matchMedia('(prefers-reduced-motion: reduce)');
let reduced=reduceQuery.matches||!!navigator.connection?.saveData;
const bindToggle=(trigger,panel,isMenu=false)=>{
  const b=$(trigger), p=$(panel);
  const set=open=>{
    b.setAttribute('aria-expanded',open);p.hidden=!open;
    if(isMenu){
      document.body.classList.toggle('menu-visible',open);
      b.innerHTML=icon(open?'close':'menu',24); b.setAttribute('aria-label',open?ui.close:ui.menu);
    }
  };
  b.addEventListener('click',()=>set(p.hidden));
  document.addEventListener('click',e=>{if(!p.hidden&&!e.composedPath().includes(b))set(false)});
  document.addEventListener('focusin',e=>{if(!p.hidden&&!p.contains(e.target)&&!b.contains(e.target))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden){set(false);b.focus()}});
  matchMedia('(max-width:1000px)').addEventListener('change',()=>set(false));
};
function group(selector,handler){
  const btns=$$(selector+' button');
  const select=i=>{btns.forEach((b,n)=>b.setAttribute('aria-pressed',i===n));handler(i)};
  btns.forEach((b,i)=>{
    b.onclick=()=>select(i);
    b.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return;
      e.preventDefault();
      const j=(i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+btns.length)%btns.length;
      btns[j].focus({preventScroll:true});select(j);
    }
  });
  select(0);return select;
}
function setupDemo(){
  let stepNumber=0,activeExample=examples[0];
  const setStep=group('.review-steps',i=>{
    stepNumber=i;
    const [,desc,info,result]=activeExample.steps[i];
    $$('#documents span').forEach((el,j)=>{el.textContent=info[j];el.classList.toggle('flag',j===1&&i>1&&['industria','fornecedores','contabilidade','advocacia','repasses'].includes(activeExample.id))});
    $('.dash-result h3').textContent=result;$('.dash-result p').textContent=desc;
    $('#step-next').textContent=i===activeExample.steps.length-1?platform.reset:platform.next;
  });
  const movie=$('#demo-movie'),start=$('.play-demo'),walk=$('.walk-open'),expanded=$('#demo-steps');
  const hideMovie=()=>{
    movie.pause();
    movie.removeAttribute('src');
    movie.removeAttribute('controls');
    movie.load();
    movie.hidden=true;
    start.hidden=false;
    $('.media-warning').hidden=true;
  };
  function setWalk(show){
    walk.setAttribute('aria-expanded',show);
    expanded.hidden=!show;
    walk.innerHTML=icon('layers',18)+(show?'Ocultar passo a passo':'Ver passo a passo');
  }
  walk.onclick=()=>{
    const show=expanded.hidden;
    setWalk(show);
    if(show){
      movie.pause();
      expanded.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
      $('.review-steps [aria-pressed=true]').focus({preventScroll:true});
    }
  };
  function explain(i){
    $('#demo-caption').textContent=activeExample.steps[i][1];
  }
  function showCover(area){
    hideMovie();
    setWalk(false);
    const url=`${base}filmes/${area.id}`;
    const caption=`${area.label} · ${activeExample.name}`;
    $('.movie-save').href=url+'.mp4';
    $('.movie-save').download='IMBAS-'+area.id+'.mp4';
    $('.movie-save').setAttribute('aria-label',`Baixar vídeo de ${area.label} em MP4`);
    $('img',start).src=url+'.webp';
    start.setAttribute('aria-label',`Assistir ao vídeo de ${area.label}. ${activeExample.name}, 20 segundos`);
    movie.setAttribute('aria-label',caption);
    $('#demo-caption').textContent=activeExample.intro;
    Simuladores.render($('.lab'),area.id);
  }
  function playbackError(){
    if(!movie.hasAttribute('src'))return;
    hideMovie();
    $('.media-warning').hidden=false;
  }
  movie.addEventListener('error',playbackError);
  start.onclick=async()=>{
    start.hidden=true;
    movie.hidden=false;
    movie.controls=true;
    movie.src=$('.movie-save').href;
    movie.focus({preventScroll:true});
    try{await movie.play()}catch(e){if(e.name!=='AbortError')playbackError()}
  };
  movie.addEventListener('timeupdate',()=>{
    if(!movie.hasAttribute('src'))return;
    const n=Math.min(3,Math.floor(movie.currentTime/5));
    if(stepNumber!==n)setStep(n);
    explain(n);
  });
  movie.addEventListener('ended',()=>{start.hidden=false;movie.hidden=true;movie.controls=false});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)movie.pause()});
  window.addEventListener('pagehide',()=>movie.pause());
  if(window.IntersectionObserver){
    new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting&&!document.fullscreenElement&&!movie.webkitDisplayingFullscreen&&!document.pictureInPictureElement)movie.pause();
    }).observe($('.cinema'));
  }
  const changeExample=index=>{
    activeExample=examples[index];
    showCover(activeExample);
    $$('#example-switch button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
    const {intro,files,steps,name,example,destination,estimate}=activeExample;
    $('.review>p').textContent=intro;
    const cta=$('.review .textlink');
    const area=segments.find(s=>s.id===activeExample.area);
    cta.textContent=directory?(estimate||'Solicitar diagnóstico'):'Ver soluções da área';
    cta.href=directory?(destination?link(destination):link(area.contact)):sectorURL(area.id);
    if(directory)$('.demo-title').innerHTML=name+'<em>.</em>';
    $$('.review-steps button').forEach((b,i)=>b.lastChild.textContent=steps[i][0]);
    $('.dash-title').innerHTML=`${name}<span class="mono">${example}</span>`;
    $('#documents').innerHTML=files.map(item=>`<div>${icon(activeExample.symbol||'file',18)}${item}<span></span></div>`).join('');
    $('.dashboard').dataset.example=activeExample.id;
    setStep(0);
  };
  $('#step-next').onclick=()=>setStep((stepNumber+1)%activeExample.steps.length);


  const buttons=$$('#example-switch button');
  function select(index){
    changeExample(index);
    if(directory){
      const relevant=examples.map(e=>e.area===activeExample.area);
      buttons.forEach((b,i)=>b.hidden=!relevant[i]);
      $('#example-switch').hidden=relevant.filter(Boolean).length<2;
    }
  }
  buttons.forEach((b,i)=>{
    b.onclick=()=>select(i);
    b.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const visible=buttons.filter(el=>!el.hidden),n=visible.indexOf(b);
      const next=visible[(n+(e.key==='ArrowLeft'?-1:1)+visible.length)%visible.length];
      next.focus({preventScroll:true});next.click();
    };
  });
  if(directory)return index=>select(examples.findIndex(e=>e.area===segments[index].id));
  const requested=new URLSearchParams(location.search).get('demo');
  select(Math.max(0,examples.findIndex(e=>e.id===requested)));
  return select;
}
