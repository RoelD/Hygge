'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const euro=n=>n.toLocaleString('nl-NL',{style:'currency',currency:'EUR',minimumFractionDigits:n%1?2:0});
const key='hygge-eerstenacht';
let state={cart:[],pakket:'zelf'};
try {Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
const count=()=>$('#aantal').textContent=state.cart.reduce((n,x)=>n+x.n,0);
function store(){
 count();
 try{localStorage.setItem(key,JSON.stringify(state))}
 catch{$('#fout').hidden=false;$('#fout').textContent='Je browser kan dit niet bewaren.'}
}
count();
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('#links').classList.toggle('open'));
if($('#wis'))$('#wis').onclick=()=>{localStorage.removeItem(key);state={cart:[]};count();$('#gewist').textContent='Je gegevens zijn gewist.'};
function fields(update){
 for(const el of all('[data-key]')){
  const k=el.dataset.key;
  if(el.type==='checkbox') el.checked=!!state[k];
  else if(el.type==='radio')el.checked=state[k]===el.value;
  else if(state[k]!=null)el.value=state[k];
  el.oninput=()=>{state[k]=el.type==='checkbox'?el.checked:el.value;store();update(k)};
 }
 update();
}
function add(id,color,n){
 const row=state.cart.find(r=>r.id===id&&r.color===color);
 if(row)row.n+=n;else state.cart.push({id,color,n});
 store();
}
const num=k=>Math.max(0,Number(state[k])||0);
function summary(p){
 const goods=state.cart.reduce((a,x)=>a+unit(p,x.id,x.color)*x.n,0);
 const delivery=state.cart.length&&!state.afhalen?p.bezorging:0;
 const opt=state.pakket;
 const storage=state.cart.length&&!state.afhalen&&(opt!=='flex'||state.gebruik)?p.opslag[opt]:0;
 const loan=state.leen==='keuze'?p.leen.keuze:0;
 return {goods,delivery,storage,loan,total:goods+delivery+storage+loan};
}
const unit=(p,id,c)=>p.producten[id]+(p.kleurtoeslagen[id]?.[c]||0);
const data=f=>fetch('data/'+f+'.json',{cache:'no-store'}).then(r=>r.json());
const ready=Promise.all([data('prijzen'),data('modellen')]).then(([p,models])=>{
 const l=p.leen.overname;
 p.set=p.producten.lind+2*p.producten.vika;p.gebruikteSet=l.lind+2*l.vika;
 for(const el of all('[data-price]')){
  const value=el.dataset.price.split('.').reduce((a,k)=>a[k],p);
  if(!Number.isFinite(value)||value<0)throw Error('Ongeldige prijs');
  el.textContent=euro(value);
 }
 if($('#set'))$('#set').onclick=()=>{add('lind','Licht eiken',1);add('vika','Olijf',2);location.href='mand.html'};
 return [p,models];
}).catch(err=>{$('#fout').hidden=false;$('#fout').textContent='Prijzen niet beschikbaar. Open de site via een webserver en controleer het prijsbestand.';throw err});
