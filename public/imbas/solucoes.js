
"use strict";
function sectorIndex(){
  const id=location.hash.slice(1);
  const area=['fornecedores','licencas','arquivo'].includes(id)?'documentos':id;
  return Math.max(0,segments.findIndex(s=>s.id===area));
}
const segmentPicker=()=>`
  <div class="segment-list" role="tablist" aria-label="Áreas de atuação">
    ${segments.map(s=>`<button type="button" role="tab" id="tab-${s.id}" aria-controls="sector-panel">${icon(s.symbol,21)}${s.label}</button>`).join('')}
  </div>
  <div class="segment-mobile">
    <label for="segment-choice">Área</label>
    <select id="segment-choice">${segments.map(s=>`<option value="${s.id}">${s.label}</option>`).join('')}</select>
    ${icon('down',18)}
  </div>`;
const servicePanel=area=>`
  <div class="office-heading">
    <div class="tag mono">${area.eyebrow}</div>
    ${title(area.title)}
    <p>${area.intro}</p>
    <div class="actions">
      ${pill(link(area.contact),ui.diagnosis,'accent')}
      <button type="button" class="example-link">${icon('play',18)}Ver vídeo e simular</button>
    </div>
  </div>
  <div class="office-art">${pic(area.image,area.alt,true)}</div>
  <div class="office-body">
    <h3 class="mono">O que a IMBAS implementa</h3>
    <div class="office-list">${area.services.map(([name,desc,label,url],i)=>`<details name="services" ${i===0?'open':''}>
      <summary>${name}${icon('plus',21)}</summary>
      <div class="office-description"><p>${desc}</p>${url?`<a class="textlink" href="${link(url)}">${label}</a>`:''}</div>
    </details>`).join('')}</div>
  </div>`;
render(`<main id="main">
  <div class="directory">
    <h1>Soluções por área<em>.</em></h1>
    ${segmentPicker()}
    <article class="office" id="sector-panel" role="tabpanel" tabindex="0"></article>
  </div>
  ${demonstration()}
  <div class="other-segments"><button class="pill outline" type="button">${icon('down',15)}Escolher outra área</button></div>
</main>`);
$('#top').classList.add('solid');
const showDemo=setupDemo(),tabs=$$('.segment-list button'),dropdown=$('#segment-choice');
const panel=$('#sector-panel'),demo=$('#plataforma');
demo.tabIndex=-1;
function showSegment(i,record=false){
  const area=segments[i];
  if(record && sectorIndex()!==i)history.pushState(null,'',`#${area.id}`);
  document.title=`Soluções para ${area.label} | IMBAS Tecnologia`;
  tabs.forEach((tab,n)=>{
    tab.setAttribute('aria-selected',i===n);
    tab.tabIndex=i===n?0:-1;
  });
  dropdown.value=area.id;
  panel.dataset.area=area.id;
  panel.setAttribute('aria-labelledby',tabs[i].id);
  panel.innerHTML=servicePanel(area);
  $$('.office-list details',panel).forEach(row=>row.addEventListener('toggle',()=>{
    if(!row.open||!row.contains(document.activeElement))return;
    if(row.getBoundingClientRect().top<$('#top').offsetHeight){
      row.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
    }
  }));
  $('.example-link').onclick=()=>{
    demo.focus({preventScroll:true});
    demo.scrollIntoView({behavior:reduced?'instant':'smooth'});
  };
  showDemo(i);
}
function scrollToPicker(){
  window.scrollTo({top:0,behavior:reduced?'instant':'smooth'});
  (dropdown.offsetWidth?dropdown:tabs[sectorIndex()]).focus({preventScroll:true});
}
tabs.forEach((tab,i)=>{
  tab.onclick=()=>{if(tab.tabIndex!==0)showSegment(i,true)};
  tab.onkeydown=e=>{
    const j={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
    if(j===undefined)return;
    e.preventDefault();
    showSegment(j,true);
    tabs[j].focus({preventScroll:true});
  };
});
dropdown.onchange=()=>showSegment(dropdown.selectedIndex,true);
$('.other-segments button').onclick=scrollToPicker;
$$('footer [data-sector]').forEach((a,i)=>a.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  showSegment(i,true);
  scrollToPicker();
}));
$$('[aria-current="page"]').forEach(a=>a.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  scrollToPicker();
}));
window.addEventListener('hashchange',()=>{
  if(location.hash==='#main')return;
  showSegment(sectorIndex());
  window.scrollTo({top:0,behavior:'instant'});
});
showSegment(sectorIndex());
