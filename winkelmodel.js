export const tarieven = await leesJson('data/prijzen.json');
export const collectie = await leesJson('data/producten.json');
export const modellen = new Map(collectie.map(p => [p.id, p]));
export const kleuren = {
  Zand:'#ccbaa0', Olijf:'#77815f', Antraciet:'#454947', Oker:'#b38b40',
  'Licht eiken':'#c6a579', 'Warm eiken':'#986642', Krijt:'#e5e0d5'
};
export const pakketten = {
  zelf:{naam:'Zelf regelen',moment:'Jouw afleveradres',uitleg:'Wij leveren op het afgesproken adres. Je regelt zelf een plek voor je meubels als je nog aan het klussen bent.'},
  flex:{naam:'Flex opslag',moment:'Te kiezen bij vertraging',uitleg:'Je meubels zijn klaar, je huis nog niet. Kies dan eenmalig voor maximaal vier weken opslag en één uitgestelde levering.'},
  zeker:{naam:'Zeker plannen',moment:'Te kiezen bij aankoop',uitleg:'Leg bij aankoop maximaal vier weken opslag en één uitgestelde levering vast. Je betaalt het pakket ook als de verbouwing op tijd af is.'}
};
export const leenopties = ['Nog geen voorkeur','Tijdelijke set bij leververtraging','Tijdelijke set tijdens het kiezen','Interesse in gedeeltelijke of volledige overname'];
export const taken = ['Sleuteloverdracht plannen','Kamers en doorgangen opmeten','Kluswerk en leveringen afstemmen','Basismeubels kiezen','Opslag of leenmeubels bespreken','Eerste nacht voorbereiden'];

async function leesJson(pad) {
  const response = await fetch(pad,{cache:'no-cache'});
  if (!response.ok) throw new Error('Bestand ontbreekt: '+pad);
  return response.json();
}
export const geld = bedrag => new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR',minimumFractionDigits:Number.isInteger(bedrag)?0:2,maximumFractionDigits:2}).format(bedrag);
export const escapeHTML = value => String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
export const prijs = (id,kleur) => tarieven.producten[id]+(tarieven.kleurtoeslagen[id]?.[kleur]??0);
const datum = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
function herstel() {
  let data;
  try {data=JSON.parse(localStorage.getItem('hygge-wonen')||'{}')||{};} catch {data={};}
  const plan=data.planner||{};
  return {
    mand:(Array.isArray(data.mand)?data.mand:[]).filter(r=>r && modellen.get(r.id)?.colors.includes(r.kleur) && Number.isInteger(r.aantal) && r.aantal>=1 && r.aantal<=99),
    pakket:Object.hasOwn(pakketten,data.pakket)?data.pakket:'zelf',
    leen:leenopties.includes(data.leen)?data.leen:leenopties[0],
    planner:{budget:Number.isFinite(plan.budget) && plan.budget>=0?plan.budget:3000,sleutel:datum(plan.sleutel),nacht:datum(plan.nacht),taken:(Array.isArray(plan.taken)?plan.taken:[]).filter(t=>taken.includes(t))}
  };
}
export const staat = herstel();
export function bewaar() {
  try {localStorage.setItem('hygge-wonen',JSON.stringify(staat));return true;} catch {return false;}
}
export function subtotalen() {
  const meubels=staat.mand.reduce((som,r)=>som+prijs(r.id,r.kleur)*r.aantal,0);
  const opslag=staat.mand.length?tarieven.opslag[staat.pakket]:0;
  const bezorging=staat.mand.length?tarieven.bezorging:0;
  return {meubels,opslag,bezorging,totaal:meubels+opslag+bezorging};
}

