ready.then(([p])=>{
 const day=86400000,date=s=>Date.parse(s), iso=n=>new Date(n).toISOString().slice(0,10);
 fields(()=>{
  const {goods,loan,total}=summary(p),base=goods+loan+num('extra')+(state.cart.length?p.bezorging:0);
  const messages=[],a=date(state.sleutel),b=date(state.nacht),c=date(state.lever),d=date(state.later),diff=(d-c)/day;
  if(b<a)messages.push('Kies een eerste nacht op of na de sleutel.');
  if(c<a)messages.push('De leverwens valt vóór de sleutel.');
  if(diff>28||diff<=0)messages.push('Uitstel via Hygge kan van 1 tot 28 dagen.');
  if(diff>0&&diff<=28)messages.push(diff+' dagen uitstel valt binnen de opslagtermijn.');
  if((d||c)>b)messages.push('Je meubels komen na de eerste nacht. Regel wat je dan al nodig hebt of bekijk de leenopties.');
  $('#advies').textContent=messages.join(' ');
  $('#bedragen').textContent=`Mand ${euro(total)} + overige kosten ${euro(num('extra'))}`;
  const bal=num('budget')-total-num('extra');
  $('#saldo').textContent=state.budget?(euro(Math.abs(bal))+(bal>=0?' over':' tekort')):'Vul je budget in';
  $('#scenario').innerHTML=state.cart.length?
   `<strong>Totaal bij bezorging inclusief overige kosten</strong><p>Zelf regelen · ${euro(base+p.opslag.zelf)}</p><p>Flex · ${euro(base)} zonder uitstel, ${euro(base+p.opslag.flex)} bij gebruik</p><p>Zeker · altijd ${euro(base+p.opslag.zeker)}</p>`:'Zet meubels in je mand om opslag te vergelijken.';
  for(let i=0;i<6;i++){
   const el=$('#taak'+i),later=state['tijd'+i]==='Kan later';
   if(!state['taak'+i])el.value=b&&a&&b>=a?iso(later?b+day:Math.max(a,b-[10,7,3,1,1,0][i]*day)):'';
   const v=date(el.value);
   $('#hint'+i).textContent=state['klaar'+i]?'Klaar':v<a?'Vóór de sleutel':!later&&v>b?'Na de eerste nacht':state['taak'+i]?'Eigen datum':el.value?'Advies':'';
  }
 });
 $('#print').onclick=()=>window.print();
});
