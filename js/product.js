ready.then(([p])=>{
 const form=$('#product'),id=form.dataset.id, q=new URLSearchParams(location.search);
 const requested=all('.sw input').find(e=>e.value===q.get('kleur'));
 if(requested)requested.checked=true;
 for(const tag of all('[data-extra]')){
  const v=p.kleurtoeslagen[id]?.[tag.dataset.extra];
  if(v)tag.textContent='+ '+euro(v);
 }
 const update=()=>{$('#som').textContent=euro(unit(p,id,form.kleur.value)*Math.max(1,+$('#qty').value));$('#url').hidden=true};
 form.oninput=update;update();
 form.onsubmit=e=>{e.preventDefault();add(id,form.kleur.value,+$('#qty').value);location.href='mand.html'};
 $('#delen').onclick=async()=>{
  const link=new URL(location.href);link.searchParams.set('kleur',form.kleur.value);
  const el=$('#url');el.value=link.href;el.hidden=false;el.select();
  try{await navigator.clipboard.writeText(link.href);$('#delen').textContent='Link gekopieerd'}catch{}
 };
});
const obj=$('#object'),video=$('video'),photo=$('#foto'),cam=$('#cam'),guide=$('#cameraNote');
let url;
function stop(){
 video.srcObject?.getTracks().forEach(t=>t.stop());video.srcObject=null;video.hidden=true;photo.hidden=false;cam.textContent='Camera aan';
}
cam.onclick=async()=>{
 if(video.srcObject)return stop();
 try{
  video.srcObject=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
  video.hidden=false;photo.hidden=true;cam.textContent='Camera uit';guide.textContent='';
 }catch{guide.textContent='De camera is niet beschikbaar. Kies een foto of de voorbeeldkamer.'}
};
$('#file').onchange=e=>{
 const file=e.target.files[0];if(!file)return;
 stop();if(url)URL.revokeObjectURL(url);
 photo.src=url=URL.createObjectURL(file);photo.alt='Je eigen kamer';guide.textContent='';
};
const place=()=>{obj.style.width=$('#r0').value+'%';obj.style.left=$('#r1').value+'%';obj.style.top=$('#r2').value+'%'};
all('input[type=range]').forEach(x=>x.oninput=place);
obj.onpointerdown=e=>{e.preventDefault();obj.setPointerCapture(e.pointerId)};
obj.onpointermove=e=>{
 if(!obj.hasPointerCapture(e.pointerId))return;
 const b=$('#beeld').getBoundingClientRect();
 $('#r1').value=100*(e.clientX-b.left)/b.width;$('#r2').value=100*(e.clientY-b.top)/b.height;place();
};
window.addEventListener('pagehide',stop);
