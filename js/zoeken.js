function filter(){
 let n=0;
 for(const el of all('[data-categorie]')){
  el.hidden=($('#type').value&&$('#type').value!==el.dataset.categorie)||($('#vloer').checked&&el.dataset.in!=='true')||!(el.textContent+' '+el.dataset.materiaal+' '+el.dataset.categorie).toLowerCase().includes($('#zoek').value.toLowerCase().trim());
  if(!el.hidden)n++;
 }
 $('#teller').textContent=n+(n===1?' meubel':' meubels');
}
for(const input of all('.bar input,.bar select'))input.oninput=filter;
ready.then(([p])=>{
 const cards=all('[data-categorie]'), list=cards[0].parentNode;
 $('#sort').onchange=()=>{
  const dir=+$('#sort').value;
  list.append(...[...cards].sort((a,b)=>dir*(p.producten[a.dataset.id]-p.producten[b.dataset.id])));
 };
});
