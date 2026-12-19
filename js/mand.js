ready.then(([p,models])=>{
 const money=euro;
 function render(){
  const {goods,delivery,storage,loan,total}=summary(p);
  $('#regels').innerHTML=state.cart.map(({id,color,n},i)=>{
   const model=models.find(x=>x.id===id);
   if(!model?.colors.includes(color))return '';
   return `<div class="cartrow"><img alt="" src="assets/producten/${id}.jpg"><div><a href="meubel-${id}.html?kleur=${encodeURIComponent(color)}">${model.name} · ${color}</a><br>${money(unit(p,id,color)*n)}</div><button data-row="${i}" data-d="-1" aria-label="Eén minder">−</button>${n}<button data-row="${i}" data-d="1" aria-label="Eén meer">+</button></div>`;
  }).join('')||'<p>Er staan nog geen meubels in je mand.</p>';
  $('#opties').disabled=state.afhalen||!state.cart.length;
  $('#flexkeus').hidden=state.pakket!=='flex';
  $('#leenblok').hidden=!state.leen;
  let amount=0;
  const takeover=['lind','vika','lund'].reduce((t,k,i)=>{const n=num('leen'+i);amount+=n;return t+n*p.leen.overname[k]},0);
  $('#overname').textContent='Optionele overname na afloop · '+money(takeover)+'. Buiten het totaal van vandaag.';
  $('#regelsSom').innerHTML=`<p>Meubels · ${money(goods)}</p><p>Bezorging · ${money(delivery)}</p><p>Opslag · ${money(storage)}</p><p>Lenen · ${money(loan)}</p>`;
  $('#eind').textContent=money(total);$('#melding').textContent='';
  $('#aanvraag').onsubmit=e=>{e.preventDefault();$('#melding').textContent=state.leen&&(!amount||all('#leenblok input').some(x=>!x.checkValidity()))?'Kies een geldig aantal leenmeubels.':!state.leen&&!state.cart.length?'Kies eerst een meubel.':'Demo afgerond. Er is niets verzonden of betaald.';$('#afronden').open=false;$('#melding').scrollIntoView({block:'center'})};
 }
 $('#regels').onclick=e=>{
  const {row,d}=e.target.dataset;if(d){state.cart[row].n+=Number(d);state.cart=state.cart.filter(q=>q.n>0);store();render()}
 };
 fields(render);
 $('#ontvang').value=state.later||state.lever||state.nacht||'';
});
