import {tarieven,collectie,modellen,kleuren,pakketten,leenopties,taken,geld,escapeHTML as esc,prijs,staat,bewaar,subtotalen} from './winkelmodel.js';

const main=document.querySelector('main');
const $=selector=>document.querySelector(selector);
const productImage=p=>`assets/producten/${p.id}.jpg`;
const href=(route,label,style='btn')=>`<a class="${style}" href="#/${route}">${label}</a>`;
const brow=(text)=>`<p class="eyebrow">${text}</p>`;
const options=(values,current)=>values.map(v=>`<option value="${esc(v)}"${v===current?' selected':''}>${esc(v)}</option>`).join('');
const crumbs=(route,title)=>href(route,'← '+title,'breadcrumb');
const selectOptions=(dict,current)=>Object.entries(dict).map(([v,label])=>`<option value="${esc(v)}"${v===current?' selected':''}>${esc(label)}</option>`).join('');
const figure=(src,alt)=>`<img class="feature-img" loading="lazy" src="${src}" alt="${esc(alt)}">`;
const money=geld;
const productLink=(p,color)=>`product/${p.id}/${encodeURIComponent(color)}`;
const featureIds=['nord','lind','ro','plooi'];
const filter={zoek:'',groep:'Alle categorieën',sort:'Selectie van Hygge'};
let stream,photoUrl,noticeTimer,lastOrder;
function notice(message) {
  $('#status').textContent=message;
  clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>$('#status').textContent='',3300);
}
function save() {
  const saved=bewaar();
  $('#count').textContent=staat.mand.reduce((n,r)=>n+r.aantal,0);
  return saved;
}
function cards(products,base='product') {
  return products.map(p=>`<a class="product-card" href="#/${base}/${p.id}">
    <div class="photo"><img src="${productImage(p)}" alt="${esc(p.kind+' '+p.name)}" loading="lazy"></div>
    <div class="card-copy"><div class="name-price"><strong>${esc(p.name)}</strong><span>${money(tarieven.producten[p.id])}</span></div>
    <p>${esc(p.kind)}</p></div></a>`).join('');
}
function home() {
  return `<section class="hero"><div class="hero-copy"><img class="hero-merk" src="assets/logo-licht.svg" alt="Hygge">
    <h1>Thuis op <span>jouw tempo.</span></h1><p class="intro">Meubels voor je eerste huis. Kies wat past bij je ruimte en budget. Loopt de verbouwing uit, dan kun je meubels bij ons opslaan. Wacht je op je bestelling, bespreek dan een leenset.</p>
    <div class="actions">${href('collectie','Ontdek de collectie <span aria-hidden="true">→</span>')}${href('service','Opslag &amp; lenen','text-link')}</div></div>
    <div class="hero-visual"><img fetchpriority="high" src="assets/hero.jpg" alt="Twee starters vergelijken stalen tussen de verhuisdozen in hun nieuwe huis."></div></section>
    <section class="section wrap"><div class="head"><div>${brow('De collectie')}<h2>De basis voor thuis</h2></div>${href('collectie','Alle meubels bekijken →','text-link')}</div>
    <div class="products">${cards(featureIds.map(id=>modellen.get(id)))}</div></section>
    <section class="story-strip"><div class="section wrap split">${figure('assets/verhaal/service.jpg','Een tijdelijke zitplek bij een verhuizing')}
    <div class="flow">${brow('Als je planning schuift')}<h2>De bank is er. De vloer bijna.</h2><p>Zijn je bestelde meubels eerder klaar dan je woning? Dan kun je ze tijdelijk laten opslaan. Loopt juist onze levering uit, bespreek dan een leenset voor de tussentijd.</p><div>${href('service','Vergelijk je mogelijkheden','text-link')}</div></div></div></section>
    <section class="section wrap split"><div class="flow">${brow('Woonplanner')}<h2>Wat moet er af voor je eerste nacht?</h2><p>Leg je sleuteldatum, eerste nacht en woonbudget naast elkaar. Je ziet wat je winkelmand van je budget vraagt en vinkt de klussen af die al geregeld zijn.</p><div>${href('planner','Maak je woonplan')}</div></div>${figure('assets/verhaal/planning.jpg','Woonplanning met materiaalstalen en meetgerei')}</section>`;
}
function productMatches() {
  const zoek=filter.zoek.trim().toLocaleLowerCase('nl');
  let list=collectie.filter(p=>(filter.groep==='Alle categorieën'||p.category===filter.groep)&&[p.name,p.kind,p.category,p.material].join(' ').toLocaleLowerCase('nl').includes(zoek));
  if (filter.sort!=='Selectie van Hygge') list.sort((a,b)=>(tarieven.producten[a.id]-tarieven.producten[b.id])*(filter.sort==='Prijs oplopend'?1:-1));
  return list;
}
function catalogue(kiosk=false) {
  const list=productMatches();
  return `<section class="page wrap">${brow(kiosk?'Digitale winkelzuil':'Meubels & woonaccessoires')}<h1>${kiosk?'Kies hier, kijk thuis verder.':'De collectie'}</h1>
   <p class="intro">${kiosk?'Stel je meubel samen, vergelijk de prijs en neem je keuze mee met een link.':'Van de eerste stoel tot de laatste plank. Vergelijk modellen, afwerkingen en maten voor de kamers waar je begint.'}</p>
   <div class="filter-bar"><label class="field">Zoek in de collectie<input type="search" id="zoek" value="${esc(filter.zoek)}" placeholder="Bijvoorbeeld tafel of Nord"></label>
   <label class="field">Categorie<select id="groep">${options(['Alle categorieën',...new Set(collectie.map(p=>p.category))],filter.groep)}</select></label>
   <label class="field">Sorteer op<select id="sort">${options(['Selectie van Hygge','Prijs oplopend','Prijs aflopend'],filter.sort)}</select></label></div>
   <p class="result-count small" role="status" id="results">${list.length} artikelen</p><div class="products" id="products">${cards(list,kiosk?'zuil':'product')||'<p>Er zijn geen meubels gevonden. Probeer een andere zoekterm.</p>'}</div></section>`;
}
function detail(p,color,kiosk) {
  return `<section class="page wrap">${crumbs(kiosk?'zuil':'collectie',kiosk?'Digitale winkelzuil':'Collectie')}<div class="detail">
    <figure><img class="detail-img" src="${productImage(p)}" alt="${esc(p.kind+' '+p.name)}"><figcaption class="fig-note">Voorbeeldafwerking. De gekozen kleur kan afwijken van de foto.</figcaption></figure>
    <div class="flow">${brow(p.category)}<h1>${esc(p.name)}</h1><p class="intro">${esc(p.kind)}</p><p class="price" aria-live="polite">${money(prijs(p.id,color))}</p>
    <div class="flow"><strong>Afwerking</strong><div class="choices">${p.colors.map(c=>`<button class="chip" data-kleur="${esc(c)}" aria-pressed="${c===color}"><span class="dot" style="background:${kleuren[c]}"></span>${esc(c)}</button>`).join('')}</div></div>
    <dl class="facts"><div><dt>Afmetingen</dt><dd>${esc(p.size)}</dd></div><div><dt>Materiaal</dt><dd>${esc(p.material)}</dd></div></dl>
    <div class="actions"><button type="button" class="btn" data-action="add">In mijn mand</button>${href('plaats/'+p.id+'/'+encodeURIComponent(color),'Bekijk in je kamer','btn alt')}</div>
    <div><button class="link-button" data-action="share">Deel of bewaar deze uitvoering</button></div><div class="stack" id="shareBox" hidden><label class="field">Link naar jouw uitvoering<input id="shareUrl" readonly></label><div><button class="btn alt" data-action="copy">Kopieer link</button></div></div>
    <div class="panel flow"><h2>De naam ${esc(p.name)}</h2><p>${esc(p.story)}</p></div></div></div></section>`;
}
function services() {
  return `<section class="page wrap">${brow('Opslag & leenmeubels')}<h1>Een andere planning. En nu?</h1><p class="intro">Kunnen je bestelde meubels nog niet naar binnen? Kies de opslag die past bij jouw verbouwing. Je ziet de pakketprijs en bezorgkosten afzonderlijk in je mand.</p>
  <div class="grid services">${Object.entries(pakketten).map(([id,p])=>`<article class="service-card ${staat.pakket===id?'active':''}"><p class="small">${p.moment}</p><h2>${p.naam}</h2><strong class="price">${money(tarieven.opslag[id])}</strong><p>${p.uitleg}</p><button class="btn ${staat.pakket===id?'':'alt'}" aria-pressed="${staat.pakket===id}" data-pakket="${id}">${staat.pakket===id?'Gekozen':'Kies dit pakket'}</button></article>`).join('')}</div>
  <div class="split">${figure('assets/verhaal/service.jpg','Een leunstoel wordt gebracht voor de periode tussen verhuizing en levering.')}<div class="flow"><h2>Een stoel voor de tussentijd</h2><p>Als onze levering uitloopt, bespreken we welke leenmeubels je nodig hebt. Je kunt ook een tijdelijke set bespreken als je nog zoekt naar de juiste inrichting.</p><p>We stemmen de beschikbaarheid, leenperiode en kosten vooraf met je af. Wil je later één meubel of de hele set houden? Dan ken je de afgesproken overnameprijs voordat je kiest.</p>
  <label class="field">Mijn leenvoorkeur<select id="leen">${options(leenopties,staat.leen)}</select></label></div></div></section>`;
}
function atelier() {
  const styles = [
    {name:'Warm natuurlijk', photo:'natuurlijk', text:'Lichte houttinten en geweven stoffen geven de eetplek warmte.', model:'lind', action:'Bekijk eettafel Lind'},
    {name:'Rustig neutraal', photo:'neutraal', text:'Een zandkleurige bank vormt de basis. Voeg kleur toe met één los meubel of een plaid.', model:'nord', action:'Bekijk bank Nord'},
    {name:'Zacht industrieel', photo:'industrieel', text:'Combineer slanke metalen lijnen met hout en een zachte zitting.', model:'lijn', action:'Bekijk sidetable Lijn'}
  ];
  return `<section class="page wrap">${brow('Het woonatelier')}<h1>Welke inrichting past bij jou?</h1><p class="intro">Drie woonstijlen om mee te beginnen. Neem je kamermaat als uitgangspunt en kies de onderdelen die je ook zelf zou gebruiken.</p>
   <div class="styles-grid">${styles.map(v=>`<article>${figure('assets/verhaal/'+v.photo+'.jpg',v.name+' woonopstelling ter inspiratie')}<div class="flow"><h2>${v.name}</h2><p>${v.text}</p>${href('product/'+v.model,v.action,'text-link')}</div></article>`).join('')}</div>
   <div class="split section">${figure('assets/verhaal/showroom.jpg','Lichte winkelruimte met een brede looproute en woonzones')}<div class="flow"><h2>Van de staal naar je eigen kamer</h2><p>Vergelijk stoffen naast elkaar. Op de digitale zuil zie je het meubel, de maat en de prijs van je uitvoering. Met een link neem je de keuze mee naar huis.</p><div>${href('zuil','Open de digitale zuil')}</div></div></div></section>`;
}

function story() {
  return `<section class="page wrap">${brow('Over Hygge')}<h1>Een eerste huis wordt stukje voor stukje thuis.</h1><div class="split section">
  ${figure('assets/verhaal/materiaal.jpg','Materiaalstalen voor verschillende woonstijlen worden naast elkaar vergeleken.')}<div class="flow"><h2>Waarom we begonnen</h2><p>In gesprekken met starters over hun eerste woning hoorden we hoe klussen, meubels kiezen en leveringen in dezelfde weken samenkomen. Als één datum verschuift, moet je soms meerdere keuzes opnieuw maken.</p><p>Bij Hygge kies je de meubels, de afwerking en de hulp die bij jou passen. We brengen de planning en de kosten bij elkaar en bieden tijdelijke opslag en leenmeubels voor de tussenperiode.</p><p>Onze naam verwijst naar de Deense beleving van warmte, gezelligheid en geborgenheid. Voor ons kan dat al beginnen met één fijne stoel tussen de verhuisdozen.</p></div></div>
  <div class="testimonials">
    <figure class="quote"><p class="small">Fictieve medewerkerstestimonial</p>
      <blockquote>“Soms begint een gesprek over een bank en eindigt het bij de vloer die nog een week moet drogen. Ik vraag dan eerst wat iemand écht nodig heeft voor de eerste nacht. Is de vloer nog nat, dan vergelijken we opslag met bezorgen op een ander adres. Komt de bank te laat, dan kijken we of een leenmeubel helpt. Het mooiste moment is als iemand zelf de knoop doorhakt en zegt: ‘Zo kan ik weer verder.’”</blockquote>
      <figcaption><strong>Roel Deckers</strong><span class="small">Woonadviseur bij Hygge</span></figcaption>
    </figure>
    <figure class="quote"><p class="small">Fictieve klanttestimonial</p>
      <blockquote>“Onze eethoek liet nog even op zich wachten, dus leenden we een tafel en stoelen van Hygge. Die eerste avond met vrienden bleven we tot ver na middernacht aan tafel zitten. Ik had nooit gedacht dat die leenstoelen zó lekker zouden zitten. Toen onze tafel kwam, hebben we de leentafel teruggegeven en twee stoelen overgenomen voor de prijs die we vooraf hadden afgesproken.”</blockquote>
      <figcaption><strong>Freek Langenberg</strong><span class="small">Klant van Hygge</span></figcaption>
    </figure>
  </div>
  <section class="section split" aria-labelledby="studieproject">
    <div class="flow">
      ${brow('Achter Hygge')}
      <h2 id="studieproject">Van collegebank naar zitbank</h2>
      <p>Wij zijn Roel Deckers en Freek Langenberg. We ontwikkelden Hygge als studieproject voor de opleiding Ondernemerschap &amp; Retailmanagement aan Avans Hogeschool.</p>
    </div>
    <div class="flow">
      <p>We spraken met zes woonstarters en bezochten negen winkels in Amsterdam. Wat ons bijbleef? Een bank kan keurig op tijd komen en tóch twee weken te vroeg zijn. Daarom combineren we bij Hygge meubels met een woonplanner, tijdelijke opslag en leenmeubels.</p>
      <p>Je kunt de bank alvast op een foto van je woonkamer zetten. Echt bestellen kan nog niet. Voor de bezorger hoef je dus geen middag vrij te nemen.</p>
    </div>
  </section></section>`;
}
function placement(p,color) {
  return `<section class="page wrap">${crumbs(productLink(p,color),'Terug naar '+p.name)}${brow('Bekijk in je kamer')}<h1>${esc(p.name)} op jouw plek</h1><p class="intro">Kies een kamerfoto of open je camera. Verschuif het meubel en pas de grootte aan. Controleer de echte maat met een meetlint.</p>
  <div class="split section"><div><div class="stage" id="stage"><img id="room" src="assets/verhaal/voorbeeldkamer.jpg" alt="Voorbeeldkamer"><video id="camera" autoplay muted playsinline hidden></video><img id="piece" src="assets/plaatsing/${p.id}.png" alt="${esc(p.kind)} in voorbeeldafwerking"></div><p class="fig-note">Indicatieve plaatsing in 2D. Je foto blijft in deze browser.</p></div>
  <div class="flow"><label class="field">Kamerfoto<input id="file" type="file" accept="image/*"></label><div><button class="btn alt" id="cameraButton" data-action="camera">Gebruik camera</button></div>
  ${[['scale','Grootte',12,88,48],['x','Links en rechts',0,100,50],['y','Omhoog en omlaag',0,100,62]].map(([id,label,min,max,value])=>`<label class="field">${label}<input type="range" id="${id}" min="${min}" max="${max}" value="${value}"></label>`).join('')}
  <p>${esc(p.name)} · ${esc(color)} · ${money(prijs(p.id,color))}</p><div><button class="btn" data-action="add">In mijn mand</button></div></div></div></section>`;
}
function planner() {
  const p=staat.planner,rest=p.budget-subtotalen().totaal;
  return `<section class="page wrap">${brow('Woonplanner')}<h1>Van sleutel tot eerste nacht.</h1><p class="intro">Zet de twee belangrijkste data vast, bepaal je budget en houd je taken bij. Je woonplan blijft op dit apparaat bewaard.</p>
  <div class="detail section"><form class="stack" id="planForm"><h2>Jouw planning</h2><div class="form-grid"><label class="field">Sleuteldatum<input type="date" name="sleutel" value="${p.sleutel}"></label>
  <label class="field">Eerste nacht<input type="date" name="nacht" value="${p.nacht}"></label></div>
  <label class="field">Inrichtingsbudget in euro<input type="number" step=".01" min="0" max="10000000" required name="budget" value="${p.budget}"></label>
  <fieldset><legend>Jouw taken</legend>${taken.map(t=>`<label class="check"><input type="checkbox" name="taken" value="${esc(t)}" ${p.taken.includes(t)?'checked':''}>${esc(t)}</label>`).join('')}</fieldset>
  <div><button class="btn">Bewaar mijn woonplan</button></div></form>
  <aside class="panel flow"><h2>Budgetoverzicht</h2><div class="summary-line"><span>Inrichtingsbudget</span><strong>${money(p.budget)}</strong></div><div class="summary-line"><span>Winkelmand met service en bezorging</span><strong>${money(subtotalen().totaal)}</strong></div><div class="summary-line total"><span>${rest<0?'Boven budget':'Over voor je inrichting'}</span><strong>${money(Math.abs(rest))}</strong></div><p>${p.taken.length} van de ${taken.length} taken afgerond.</p>${href('mand','Bekijk mijn winkelmand','text-link')}</aside></div></section>`;
}
function bill() {
  const t=subtotalen();
  return `<div class="summary-line"><span>Meubels</span><strong>${money(t.meubels)}</strong></div>
  <div class="summary-line"><span>${pakketten[staat.pakket].naam}</span><strong>${money(t.opslag)}</strong></div>
  <div class="summary-line"><span>Bezorging</span><strong>${money(t.bezorging)}</strong></div>
  <div class="summary-line total"><span>Totaal incl. btw</span><strong>${money(t.totaal)}</strong></div>`;
}
function cart() {
  if (!staat.mand.length) return `<section class="page wrap flow">${brow('Winkelmand')}<h1>Je mand is leeg.</h1><p>Je geselecteerde meubels verschijnen hier.</p><div>${href('collectie','Ontdek de collectie')}</div></section>`;
  return `<section class="page wrap">${brow('Jouw keuze')}<h1>Winkelmand</h1><div class="detail section"><div>
  ${staat.mand.map((r,i)=>{const p=modellen.get(r.id);return `<article class="basket-row"><img src="${productImage(p)}" alt="${esc(p.name)}"><div><h3>${href(productLink(p,r.kleur),p.name,'')}</h3><p class="small">${esc(r.kleur)} · ${money(prijs(p.id,r.kleur))} per stuk</p><label>Aantal <input data-aantal="${i}" type="number" min="1" max="99" step="1" value="${r.aantal}"></label></div><button class="link-button" data-verwijder="${i}">Verwijder</button></article>`;}).join('')}</div>
  <aside class="panel flow"><h2>Je totaal</h2><label class="field">Opslag<select id="mandPakket">${selectOptions(Object.fromEntries(Object.entries(pakketten).map(([id,p])=>[id,p.naam+' · '+money(tarieven.opslag[id])])),staat.pakket)}</select></label>${bill()}<p class="small">Eventuele leenmeubels bespreek je apart.</p><div>${href('afrekenen','Verder naar levering')}</div><small>Demo · je plaatst een fictieve bestelling.</small></aside></div></section>`;
}
function checkout() {
  if (!staat.mand.length) return cart();
  return `<section class="page wrap">${crumbs('mand','Winkelmand')}${brow('Demo-bestelling')}<h1>Plan je levering</h1><p class="intro">Gebruik voorbeeldgegevens. Je betaalt niets en er wordt niets verstuurd.</p>
  <div class="detail section"><form id="orderForm" class="stack"><label class="field">Naam<input required autocomplete="off"></label><label class="field">Afleveradres<input required autocomplete="off"></label><label class="field">Gewenste leverdatum<input type="date" required value="${staat.planner.nacht}"></label><p class="small">Deze datum is een voorkeur.</p><label class="check"><input type="checkbox" required>Ik begrijp dat dit een fictieve bestelling is.</label><div><button class="btn">Rond demo-bestelling af</button></div></form>
  <aside class="panel flow"><h2>Jouw overzicht</h2>${bill()}<p class="small">Leenvoorkeur · ${esc(staat.leen)}</p></aside></div></section>`;
}
function stopMedia() {
  stream?.getTracks().forEach(t=>t.stop());
  stream=null;
}
function route() {
  const [page='',id='',raw='']=location.hash.replace(/^#\/?/,'').split('/');
  let color='';
  try {color=decodeURIComponent(raw);} catch {}
  const p=modellen.get(id);
  return {page,id,p,color:p?.colors.includes(color)?color:p?.colors[0]};
}
function render() {
  stopMedia();
  if (photoUrl) {URL.revokeObjectURL(photoUrl);photoUrl=null;}
  const {page,p,color}=route();
  let content;
  if (p && (page==='product'||page==='zuil')) content=detail(p,color,page==='zuil');
  else if (p && page==='plaats') content=placement(p,color);
  else if(page==='zuil'||page==='collectie') content=catalogue(page==='zuil');
  else if(page==='afgerond'&&lastOrder) content=`<section class="page wrap flow">${brow('Demo afgerond')}<h1>Je keuze is vastgelegd.</h1><p>Je fictieve bestelling van ${money(lastOrder)} is afgerond. Er is niets verzonden of betaald.</p><div>${href('planner','Naar mijn woonplanner')}</div></section>`;
  else {const pages={'':home,atelier,service:services,planner,verhaal:story,mand:cart,afrekenen:checkout};content=Object.hasOwn(pages,page)?pages[page]():`<section class="page wrap flow"><h1>Deze pagina is niet gevonden.</h1><div>${href('collectie','Naar de collectie')}</div></section>`;}
  main.innerHTML=content;
  document.title=(main.querySelector('h1')?.textContent||'Wonen')+' · Hygge';
  for(const a of document.querySelectorAll('nav a')) {
    if(a.hash==='#/'+page) a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
  $('#menu').setAttribute('aria-expanded','false');
  $('#nav').classList.remove('open');
  $('#count').textContent=staat.mand.reduce((n,r)=>n+r.aantal,0);
}
function refreshResults() {
  const list=productMatches();
  $('#products').innerHTML=cards(list,route().page==='zuil'?'zuil':'product')||'<p>Er zijn geen meubels gevonden. Probeer een andere zoekterm.</p>';
  $('#results').textContent=`${list.length} ${list.length===1?'artikel':'artikelen'}`;
}
main.addEventListener('input',e=>{
  if(e.target.id==='zoek') {filter.zoek=e.target.value;refreshResults();}
  if(['x','y','scale'].includes(e.target.id)) $('#stage').style.setProperty('--'+e.target.id,e.target.value+'%');
});
main.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='groep'||t.id==='sort') {filter[t.id]=t.value;refreshResults();}
  if(t.id==='leen') {staat.leen=t.value;save();notice('Leenvoorkeur bewaard.');}
  if(t.id==='mandPakket') {staat.pakket=t.value;save();render();}
  if(t.dataset.aantal!==undefined) {
    const row=staat.mand[Number(t.dataset.aantal)];row.aantal=Math.max(1,Math.min(99,Math.floor(Number(t.value)||1)));save();render();
  }
  if(t.id==='file'&&t.files[0]) {
    const url=URL.createObjectURL(t.files[0]);
    const probe=new Image();
    probe.onload=()=>{
      if(!t.isConnected){URL.revokeObjectURL(url);return;}
      if(photoUrl) URL.revokeObjectURL(photoUrl);
      photoUrl=url;stopMedia();$('#room').src=url;$('#room').alt='Je eigen kamerfoto';$('#room').hidden=false;$('#camera').hidden=true;$('#cameraButton').textContent='Gebruik camera';
    };
    probe.onerror=()=>{URL.revokeObjectURL(url);notice('Deze afbeelding kan niet worden geopend. Kies een JPG of PNG.');};
    probe.src=url;
  }
});
main.addEventListener('click',async e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const {page,p,color}=route();
  if(b.dataset.kleur&&p) {
    const kleur=b.dataset.kleur;
    history.replaceState(null,'','#/'+page+'/'+p.id+'/'+encodeURIComponent(kleur));
    render();[...document.querySelectorAll('[data-kleur]')].find(el=>el.dataset.kleur===kleur)?.focus();
  }
  if(b.dataset.pakket) {staat.pakket=b.dataset.pakket;save();render();notice('Opslagkeuze bewaard.');}
  if(b.dataset.verwijder!==undefined) {staat.mand.splice(Number(b.dataset.verwijder),1);save();render();notice('Meubel verwijderd.');}
  if(b.dataset.action==='add'&&p) {
    const entry=staat.mand.find(r=>r.id===p.id&&r.kleur===color);
    if(entry) entry.aantal=Math.min(99,entry.aantal+1);else staat.mand.push({id:p.id,kleur:color,aantal:1});
    save();location.hash='/mand';
  }
  if(b.dataset.action==='share') {
    const url=new URL(location.href);url.hash='/'+productLink(p,color);
    $('#shareUrl').value=url.href;$('#shareBox').hidden=false;
  }
  if(b.dataset.action==='copy') {
    try {await navigator.clipboard.writeText($('#shareUrl').value);notice('Link gekopieerd.');}
    catch {$('#shareUrl').select();notice('De link is geselecteerd om te kopiëren.');}
  }
  if(b.dataset.action==='camera') {
    if(stream) {stopMedia();$('#camera').hidden=true;$('#room').hidden=false;b.textContent='Gebruik camera';return;}
    b.disabled=true;
    try {
      const cam=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
      if(!b.isConnected){cam.getTracks().forEach(t=>t.stop());return;}
      stream=cam;$('#camera').srcObject=cam;$('#camera').hidden=false;$('#room').hidden=true;b.textContent='Camera sluiten';
    } catch {notice('Geen camerabeeld beschikbaar. Kies een kamerfoto.');}
    finally {b.disabled=false;}
  }
});
main.addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.id==='planForm') {
    const f=e.target.elements;
    if(f.nacht.value&&f.sleutel.value&&f.nacht.value<f.sleutel.value) {
      f.nacht.setCustomValidity('Kies een eerste nacht op of na de sleuteldatum.');f.nacht.reportValidity();f.nacht.setCustomValidity('');return;
    }
    staat.planner={budget:Number(f.budget.value),sleutel:f.sleutel.value,nacht:f.nacht.value,taken:new FormData(e.target).getAll('taken')};
    const stored=save();render();notice(stored?'Woonplan bewaard op dit apparaat.':'Woonplan bewaard voor deze sessie.');
  }
  if(e.target.id==='orderForm'&&staat.mand.length) {
    lastOrder=subtotalen().totaal;staat.mand=[];staat.pakket='zelf';save();location.hash='/afgerond';
  }
});
$('#menu').addEventListener('click',()=>{
  const open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open));
});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);main.focus({preventScroll:true});});
window.addEventListener('pagehide',stopMedia);
render();

