ready.then(([p])=>{
fields(()=>{
 const x=num('maat0'),y=num('maat1');
 $('#ruimte').textContent= x&&y?`In het midden van ${x} × ${y} cm blijft met twee stoelen links en rechts minimaal ${Math.min((x-234)/2,(y-120)/2)} cm tot de wand. Met vier is dat ${(Math.min(x,y)-234)/2} cm. Negatief betekent dat de opstelling niet past. Zonder uitschuifruimte of andere meubels.`:'Vul de kamerbreedte en diepte in om de vrije ruimte te vergelijken.';
 
 const valid=x>=100&&y>=100&&x<=1200&&y<=1200;
 $('#schemas').innerHTML=valid?[2,4].map(n=>{
  const w=Math.max(x,260),h=Math.max(y,260);
  const a=p.producten.lind+n*p.producten.vika, r=num('ruimtegeld')-a;
  const seats=[90,270,0,180].slice(0,n).map(angle=>`<rect x="-24.5" y="-117" width="49" height="57" rx="8" fill="#78816b" transform="rotate(${angle})"/>`).join('');
  return `<div class="col-md-6"><article><h3>Lind met ${n} Vika’s · ${euro(a)}</h3>
   <svg role="img" aria-label="Opstelling met ${n} stoelen" width="100%" height="228" viewBox="${-w/2-5} ${-h/2-5} ${w+10} ${h+10}"><rect x="${-x/2}" y="${-y/2}" width="${x}" height="${y}" fill="#fff" stroke="#202522" stroke-width="3"/><circle r="60" fill="#c4a47c"/>${seats}</svg>
   <p>${Math.min((x-234)/2,(y-(n===4?234:120))/2)} cm tot de wand. ${state.ruimtegeld?euro(Math.abs(r))+(r<0?' tekort.':' over.'):''}</p><button class="go" data-set="${n}">Voeg de set toe</button></article></div>`;
 }).join(''):'Vul voor de tekening een breedte en diepte van 100 tot 1.200 cm in.';
 for(const b of all('[data-set]'))b.onclick=()=>{add('lind','Licht eiken',1);add('vika','Olijf',+b.dataset.set);location.href='mand.html'};
 $('#print').onclick=()=>window.print();
 $('#kaart').hidden=true;
});
$('#deelkaart').onclick=async()=>{
 const txt=all('[data-key]').filter(e=>e.value).map(e=>e.parentNode.textContent+' — '+e.value).join('\n');
 $('#kaart').value=txt||'Vul eerst je maten in.';$('#kaart').hidden=false;$('#kaart').rows=7;
 if(txt&&navigator.share)try{await navigator.share({text:txt})}catch{}
};
});
