const IRR={eat:['ate','eaten'],go:['went','gone'],come:['came','come'],see:['saw','seen'],drink:['drank','drunk'],write:['wrote','written'],take:['took','taken'],give:['gave','given'],run:['ran','run'],read:['read','read'],do:['did','done'],have:['had','had'],make:['made','made'],buy:['bought','bought'],speak:['spoke','spoken'],sing:['sang','sung'],sit:['sat','sat'],sleep:['slept','slept'],know:['knew','known'],get:['got','got'],bring:['brought','brought'],drive:['drove','driven'],swim:['swam','swum'],teach:['taught','taught'],say:['said','said'],find:['found','found'],keep:['kept','kept'],leave:['left','left'],put:['put','put'],hear:['heard','heard'],begin:['began','begun'],win:['won','won'],lose:['lost','lost'],fall:['fell','fallen'],grow:['grew','grown'],draw:['drew','drawn'],fly:['flew','flown'],build:['built','built'],send:['sent','sent'],tell:['told','told'],think:['thought','thought'],feel:['felt','felt'],meet:['met','met'],sell:['sold','sold'],pay:['paid','paid'],wear:['wore','worn'],catch:['caught','caught'],throw:['threw','thrown'],ride:['rode','ridden'],stand:['stood','stood'],hold:['held','held'],cut:['cut','cut'],forget:['forgot','forgotten'],understand:['understood','understood'],wake:['woke','woken'],shine:['shone','shone'],rise:['rose','risen'],break:['broke','broken'],choose:['chose','chosen'],spend:['spent','spent']};
const REG='play work study walk help cook love like want need watch listen talk call open close clean wash ask answer learn live stay wait try use visit travel carry start finish show turn move paint dance laugh cry jump push pull post bake fix climb look smile enjoy cross repair rain snow'.split(' ');
const VERBS=new Set([...Object.keys(IRR),...REG]);
const PASTREV={},PPREV={};
for(const k in IRR){PASTREV[IRR[k][0]]=k;PPREV[IRR[k][1]]=k}
const ADV=['always','often','usually','sometimes','also','just','already','really','seldom','rarely'];
const PRON=['i','we','you','they','he','she','it'];
const DET=['the','a','an','my','your','his','her','our','their','this','that','these','those','some','many','all'];
const AUXW=['am','is','are','was','were','have','has','had','will','shall','do','does','did'];
const MODAL=['can','could','should','would','must','may','might'];
const WH=['what','where','when','why','who','how','which','whom'];

const dbl=v=>['begin','forget'].includes(v)||(v.length>2&&v.length<5&&/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(v));
const col=s=>/(.)\1$/.test(s)?s.slice(0,-1):s;
const ed=v=>v.endsWith('e')?v+'d':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ied':dbl(v)?v+v.slice(-1)+'ed':v+'ed';
const ing=v=>v==='be'?'being':v.endsWith('ie')?v.slice(0,-2)+'ying':(v.endsWith('e')&&!v.endsWith('ee'))?v.slice(0,-1)+'ing':dbl(v)?v+v.slice(-1)+'ing':v+'ing';
const sForm=v=>v==='have'?'has':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':/(s|sh|ch|x|z|o)$/.test(v)?v+'es':v+'s';
function edBase(x){const s=x.slice(0,-2);return[s,s+'e',col(s),x.slice(0,-3)+'y'].find(z=>VERBS.has(z))||s}
function unIng(x){const s=x.slice(0,-3);return[s,s+'e',col(s)].find(z=>VERBS.has(z))||col(s)}
function baseOf(v){
  if(v==='has')return'have';
  if(VERBS.has(v))return v;
  if(PASTREV[v])return PASTREV[v];
  if(PPREV[v])return PPREV[v];
  if(/ie[ds]$/.test(v)&&VERBS.has(v.slice(0,-3)+'y'))return v.slice(0,-3)+'y';
  if(/ed$/.test(v)&&v.length>3)return edBase(v);
  if(/(oes|ches|shes|xes|sses|zes)$/.test(v)&&VERBS.has(v.slice(0,-2)))return v.slice(0,-2);
  if(/[^s]s$/.test(v))return v.slice(0,-1);
  return v;
}
const isVerb=x=>!!x&&VERBS.has(baseOf(x));
const isPP=x=>!!x&&(!!PPREV[x]||(/ed$/.test(x)&&isVerb(x)));

const SUBJ_BN={i:'আমি',we:'আমরা',you:'তুমি',they:'তারা',he:'সে',she:'সে',it:'এটি'};
const WORD_BN={capital:'রাজধানী',good:'ভালো',bad:'খারাপ',happy:'সুখী',sad:'দুঃখী',tired:'ক্লান্ত',big:'বড়',small:'ছোট',new:'নতুন',old:'পুরনো',red:'লাল',very:'খুব',best:'সেরা',doctor:'ডাক্তার',doctors:'ডাক্তার',farmer:'কৃষক',hour:'ঘণ্টা',hours:'ঘণ্টা',two:'দুই',for:'',rice:'ভাত',field:'মাঠ',garden:'বাগান',park:'পার্ক',river:'নদী',room:'ঘর',house:'বাড়ি',village:'গ্রাম',city:'শহর',road:'রাস্তা',library:'লাইব্রেরি',class:'ক্লাস',me:'আমাকে',you:'তোমাকে',him:'তাকে',us:'আমাদের',them:'তাদের',water:'পানি',food:'খাবার',fish:'মাছ',bread:'রুটি',mango:'আম',mangoes:'আম',book:'বই',books:'বই',cricket:'ক্রিকেট',football:'ফুটবল',school:'স্কুল',home:'বাড়ি',market:'বাজার',milk:'দুধ',tea:'চা',apple:'আপেল',egg:'ডিম',eggs:'ডিম',newspaper:'পত্রিকা',college:'কলেজ',office:'অফিস',letter:'চিঠি',song:'গান',lunch:'দুপুরের খাবার',dinner:'রাতের খাবার',breakfast:'সকালের নাস্তা',tv:'টিভি',movie:'সিনেমা',brother:'ভাই',sister:'বোন',mother:'মা',father:'বাবা',friend:'বন্ধু',friends:'বন্ধুরা',teacher:'শিক্ষক',student:'ছাত্র',students:'ছাত্ররা',boy:'ছেলে',girl:'মেয়ে',boys:'ছেলেরা',girls:'মেয়েরা',dog:'কুকুর',cat:'বিড়াল',man:'লোক',my:'আমার',your:'তোমার',his:'তার',her:'তার',our:'আমাদের',their:'তাদের',and:'ও',every:'প্রতি',day:'দিন',today:'আজ',tomorrow:'আগামীকাল',yesterday:'গতকাল',morning:'সকাল',night:'রাত',daily:'প্রতিদিন',now:'এখন',hour:'ঘণ্টা',this:'এই',that:'ঐ',the:'',a:'',an:'',to:'',at:'',in:'',on:''};
const ADV_BN={always:'সবসময়',often:'প্রায়ই',usually:'সাধারণত',sometimes:'মাঝে মাঝে',also:'ও',just:'এইমাত্র',already:'ইতিমধ্যে',really:'সত্যিই',seldom:'কদাচিৎ',rarely:'কদাচিৎ'};
const bnW=a=>a.filter(Boolean).map(x=>{const l=x.toLowerCase();return l in WORD_BN?WORD_BN[l]:x}).filter(Boolean).join(' ');
const sfx=s=>/[িীু]$/.test(s)?'তে':/া$/.test(s)?'য়':'ে';
function bnRest(a){
  let loc=false,pend=false;const o=[];
  const f=a.findIndex(x=>x.toLowerCase()==='of');
  if(f>0&&f<a.length-1){
    const y=toBn(bnW(a.slice(f+1).filter(x=>!['the','a','an'].includes(x.toLowerCase()))));
    a=[...a.slice(0,f-1),y+(/[ািীুূেৈোৌ]$/.test(y)?'র':'ের'),a[f-1]];
  }
  for(const x of a.filter(Boolean)){
    const l=x.toLowerCase();
    if(['in','at','on','to'].includes(l)){pend=true;continue}
    if(['the','a','an'].includes(l))continue;
    let w=l in WORD_BN?WORD_BN[l]:x;
    if(pend&&w){if(!/[A-Za-z]/.test(w)){w+=sfx(w);loc=true}pend=false}
    if(w)o.push(w);
  }
  return{t:o.join(' '),loc};
}
const kor=x=>({pres:[x+' করি',x+' কর',x+' করে'],past:x+' কর',ing:x+' করছ',perf:x+' করেছ',pp:x+' করে',inf:x+' করতে',fut:x+' কর'});
const BN={
 eat:{pres:['খাই','খাও','খায়'],past:'খে',ing:'খাচ্ছ',perf:'খেয়েছ',pp:'খেয়ে',inf:'খেতে',fut:'খা'},
 go:{pres:['যাই','যাও','যায়'],past:'গে',ing:'যাচ্ছ',perf:'গিয়েছ',pp:'গিয়ে',inf:'যেতে',fut:'যা',place:1},
 come:{pres:['আসি','আস','আসে'],past:'এ',ing:'আসছ',perf:'এসেছ',pp:'এসে',inf:'আসতে',fut:'আস',place:1},
 read:{pres:['পড়ি','পড়','পড়ে'],past:'পড়',ing:'পড়ছ',perf:'পড়েছ',pp:'পড়ে',inf:'পড়তে',fut:'পড়'},
 play:{pres:['খেলি','খেল','খেলে'],past:'খেল',ing:'খেলছ',perf:'খেলেছ',pp:'খেলে',inf:'খেলতে',fut:'খেল'},
 write:{pres:['লিখি','লেখ','লেখে'],past:'লিখ',ing:'লিখছ',perf:'লিখেছ',pp:'লিখে',inf:'লিখতে',fut:'লিখ'},
 see:{pres:['দেখি','দেখ','দেখে'],past:'দেখ',ing:'দেখছ',perf:'দেখেছ',pp:'দেখে',inf:'দেখতে',fut:'দেখ'},
 sleep:{pres:['ঘুমাই','ঘুমাও','ঘুমায়'],past:'ঘুমা',ing:'ঘুমাচ্ছ',perf:'ঘুমিয়েছ',pp:'ঘুমিয়ে',inf:'ঘুমাতে',fut:'ঘুমা'},
 run:{pres:['দৌড়াই','দৌড়াও','দৌড়ায়'],past:'দৌড়া',ing:'দৌড়াচ্ছ',perf:'দৌড়িয়েছ',pp:'দৌড়িয়ে',inf:'দৌড়াতে',fut:'দৌড়া'},
 walk:{pres:['হাঁটি','হাঁট','হাঁটে'],past:'হাঁট',ing:'হাঁটছ',perf:'হেঁটেছ',pp:'হেঁটে',inf:'হাঁটতে',fut:'হাঁট'},
 be:{pres:['','',''],past:'ছি',ing:'হচ্ছ',perf:'হয়েছ',pp:'হয়ে',inf:'হয়ে',fut:'হ'},
 drink:kor('পান'),work:kor('কাজ'),study:kor('পড়াশোনা'),help:kor('সাহায্য'),cook:kor('রান্না')
};
const E={past:['লাম','লে','ল'],fut:['ব','বে','বে'],ing:['ি','','ে'],ingp:['িলাম','িলে','িল'],perf:['ি','','ে'],pp:['ছিলাম','ছিলে','ছিল'],th:['থাকব','থাকবে','থাকবে']};
const ROWS=[
 ['Simple','সাধারণ কাজ',['S + V1(s/es) + obj','S + V2 + obj','S + will + V1 + obj']],
 ['Continuous','চলমান কাজ',['S + am/is/are + V1+ing + obj','S + was/were + V1+ing + obj','S + will be + V1+ing + obj']],
 ['Perfect','সম্পূর্ণ কাজ',['S + has/have + V3 + obj','S + had + V3 + obj','S + will have + V3 + obj']],
 ['Perfect Continuous','দীর্ঘ সময় ধরে   চলমান',['S + has/have been + V1+ing + obj + for/since','S + had been + V1+ing + obj + for/since','S + will have been + V1+ing + obj + for/since']]
];

function norm(s){
  return s.replace(/[’‘]/g,"'")
   .replace(/\b(do|does|did|is|are|was|were|has|have|had)nt\b/gi,'$1 not')
   .replace(/\bdont\b/gi,'do not')
   .replace(/\b(\w+)n't\b/gi,(m,a)=>{const l=a.toLowerCase();return(l==='wo'?'will':l==='ca'?'can':l==='sha'?'shall':a)+' not'})
   .replace(/\b(I|you|we|they)'(m|re)\b/gi,(m,a,b)=>a+' '+(b.toLowerCase()==='m'?'am':'are'))
   .replace(/\s+/g,' ').trim().replace(/[.!]+$/,'');
}
function findK(lw){
  if(PRON.includes(lw[0])&&lw[1]!=='and')return 1;
  for(let i=1;i<lw.length;i++){
    if(DET.includes(lw[i-1]))continue;
    if(AUXW.includes(lw[i])||MODAL.includes(lw[i])||ADV.includes(lw[i])||isVerb(lw[i]))return i;
  }
  return DET.includes(lw[0])?2:1;
}
function parseVG(tok){
  const t=tok.map(x=>x.toLowerCase());let i=0,neg=false,adv=[],verb=null;
  const sa=()=>{while(ADV.includes(t[i]))adv.push(t[i++])};
  const sn=()=>{if(t[i]==='not'||t[i]==='never'){neg=true;i++}};
  const pre=()=>{i++;sa();sn();sa()};
  const aB=()=>{
    if(t[i]==='being'){i++;verb='be'}
    else if(t[i]&&/ing$/.test(t[i])&&t[i].length>4&&isVerb(unIng(t[i]))){verb=unIng(t[i]);i++}
    else verb='be';
  };
  const aH=()=>{
    if(t[i]==='been'){i++;aB()}
    else if(isPP(t[i])){verb=baseOf(t[i]);i++}
    else verb='have';
  };
  sa();
  const w=t[i];
  if(!w||MODAL.includes(w))return null;
  if(['do','does','did'].includes(w)){
    const s=i;pre();
    if(neg||isVerb(t[i])){verb=baseOf(t[i]);i++}else{i=s+1;neg=false;verb='do'}
  }else if(w==='will'||w==='shall'){
    pre();
    if(t[i]==='be'){i++;aB()}
    else if(t[i]==='have'&&(t[i+1]==='been'||isPP(t[i+1]))){i++;aH()}
    else{verb=baseOf(t[i]);i++}
  }else if(['am','is','are','was','were'].includes(w)){pre();aB()}
  else if(['have','has','had'].includes(w)){pre();aH()}
  else{verb=baseOf(w);i++}
  if(!verb)return null;
  return{verb,neg,adv:adv.join(' '),rest:tok.slice(i).join(' ')};
}
function parse(raw){
  if(/\?\s*$/.test(raw))return{err:'Please write a statement, not a question. Example: She plays cricket'};
  const tok=norm(raw).split(' ').filter(Boolean),lw=tok.map(x=>x.toLowerCase());
  if(tok.length<2)return{err:'Please write a full sentence (subject + verb), e.g. I eat rice'};
  if(WH.includes(lw[0])||AUXW.includes(lw[0]))return{err:'Please write a statement, not a question. Example: She plays cricket'};
  const k=findK(lw),sTok=tok.slice(0,k),sl=lw.slice(0,k);
  const vg=parseVG(tok.slice(k));
  if(!vg)return{err:'Could not find a verb. Modal verbs (can, must, should…) are not supported yet.'};
  const one=k===1&&PRON.includes(sl[0]),last=sl[k-1];
  const pl=!one&&(sl.includes('and')||(/[^s]s$/.test(last)&&!/^[A-Z]/.test(sTok[k-1]))||['people','children','men','women'].includes(last));
  return{
    subj:sTok.map(x=>x.toLowerCase()==='i'?'I':x).join(' '),
    first:one&&sl[0]==='i',
    sg3:one?['he','she','it'].includes(sl[0]):!pl,
    pi:one?(['i','we'].includes(sl[0])?0:sl[0]==='you'?1:2):2,
    sbn:one?SUBJ_BN[sl[0]]:bnW(sTok),
    ...vg
  };
}
function build(p){
  const v=p.verb,be=v==='be',irr=IRR[v]||[ed(v),ed(v)];
  const bP=p.first?'am':p.sg3?'is':'are',bS=(p.first||p.sg3)?'was':'were',hv=p.sg3?'has':'have',dd=p.sg3?'does':'do';
  const N=p.neg?' not':'',pp=be?'been':irr[1],g=ing(v);
  const ex=/\b(for|since)\b/i.test(p.rest)?'':'for an hour';
  const T=[
   [be?[bP+N,'']:p.neg?[dd+' not',v]:['',p.sg3?sForm(v):v], be?[bS+N,'']:p.neg?['did not',v]:['',irr[0]], ['will'+N,v]],
   [[bP+N,g],[bS+N,g],['will'+N,'be '+g]],
   [[hv+N,pp],['had'+N,pp],['will'+N,'have '+pp]],
   [[hv+N,'been '+g],['had'+N,'been '+g],['will'+N,'have been '+g]]
  ];
  const S=(...a)=>{const s=a.filter(Boolean).join(' ').replace(/\s+/g,' ');return s.charAt(0).toUpperCase()+s.slice(1)+'.'};
  const en=T.map((r,ri)=>r.map(([a,m])=>S(p.subj,a,p.adv,m,p.rest,ri===3?ex:'')));
  const b=BN[v];
  if(!b||p.neg)return{en,bn:null};
  const i=p.pi,sb=p.sbn,ad=p.adv?p.adv.split(' ').map(x=>ADV_BN[x]||x).join(' '):'';
  const rr=bnRest(p.rest.split(' '));let rb=rr.t;
  if(b.place&&rb&&!rr.loc&&!/(গতকাল|আজ|আগামীকাল|এখন|দিন|সকাল|রাত|[A-Za-z])$/.test(rb))rb+=sfx(rb);
  const L=(...a)=>a.filter(Boolean).join(' '),h=/\b(for|since)\b/i.test(p.rest)?'':'এক ঘণ্টা ধরে';
  const bn=[
   [L(sb,ad,rb,b.pres[i]),L(sb,ad,rb,b.past+E.past[i]),L(sb,ad,rb,b.fut+E.fut[i])],
   [L(sb,ad,rb,b.ing+E.ing[i]),L(sb,ad,rb,b.ing+E.ingp[i]),L(sb,ad,rb,b.inf,E.th[i])],
   [L(sb,ad,rb,b.perf+E.perf[i]),L(sb,ad,rb,b.pp+E.pp[i]),L(sb,ad,rb,b.pp,E.th[i])],
   [L(sb,ad,h,rb,b.ing+E.ing[i]),L(sb,ad,h,rb,b.ing+E.ingp[i]),L(sb,ad,h,rb,b.inf,E.th[i])]
  ];
  if(v==='be'){
    bn[0]=[L(sb,ad,rb),L(sb,ad,rb,['ছিলাম','ছিলে','ছিল'][i]),L(sb,ad,rb,['হব','হবে','হবে'][i])];
  }
  return{en,bn};
}
const VF=new Set(['not','never','being','been',...AUXW,...ADV]);
for(const v of VERBS){VF.add(v);VF.add(sForm(v));VF.add(ing(v));const r=IRR[v];if(r){VF.add(r[0]);VF.add(r[1])}else VF.add(ed(v))}
const VFA=[...VF],NOUN=Object.keys(WORD_BN).filter(w=>WORD_BN[w]),SUBJ=[...DET,...PRON,...NOUN];
const KNOWN=new Set([...VFA,...NOUN,...SUBJ,...MODAL,...WH,'to','in','at','on','for','since','and','the','a','an','of','with']);
function esc(s){return s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}
// Bangla for names and extra words
const EXTRA=Object.fromEntries(('aminul:আমিনুল islam:ইসলাম rahim:রহিম karim:করিম rahman:রহমান hasan:হাসান hossain:হোসেন ahmed:আহমেদ mohammad:মোহাম্মদ sumon:সুমন dhaka:ঢাকা bangladesh:বাংলাদেশ chittagong:চট্টগ্রাম khulna:খুলনা sylhet:সিলেট rajshahi:রাজশাহী kachua:কচুয়া john:জন '
+'english:ইংরেজি bangla:বাংলা math:গণিত science:বিজ্ঞান lesson:পাঠ homework:বাড়ির_কাজ pen:কলম pencil:পেন্সিল table:টেবিল chair:চেয়ার car:গাড়ি bus:বাস train:ট্রেন flower:ফুল flowers:ফুল tree:গাছ sun:সূর্য moon:চাঁদ sky:আকাশ rain:বৃষ্টি country:দেশ people:মানুষ child:শিশু children:শিশুরা woman:মহিলা '
+'beautiful:সুন্দর nice:চমৎকার honest:সৎ intelligent:বুদ্ধিমান clever:চালাক kind:দয়ালু poor:গরিব rich:ধনী strong:শক্তিশালী tall:লম্বা young:তরুণ hungry:ক্ষুধার্ত busy:ব্যস্ত ill:অসুস্থ sick:অসুস্থ tasty:সুস্বাদু white:সাদা black:কালো blue:নীল green:সবুজ '
+'well:ভালোভাবে fast:দ্রুত slowly:ধীরে here:এখানে there:সেখানে with:সাথে of:এর one:এক three:তিন').split(' ').map(x=>{const [k,v]=x.split(':');return[k,v.replace(/_/g,' ')]}));
const CON={kh:'খ',gh:'ঘ',ch:'চ',jh:'ঝ',th:'থ',dh:'ধ',ph:'ফ',bh:'ভ',sh:'শ',ck:'ক',k:'ক',g:'গ',c:'ক',j:'জ',t:'ত',d:'দ',n:'ন',p:'প',f:'ফ',b:'ব',v:'ভ',m:'ম',y:'য়',r:'র',l:'ল',s:'স',h:'হ',z:'জ',q:'ক',x:'ক্স',w:'ও'};
const VOW={aa:['আ','া'],ee:['ই','ি'],oo:['উ','ু'],ai:['আই','াই'],ou:['আউ','াউ'],oi:['ঐ','ৈ'],a:['আ','া'],i:['ই','ি'],u:['উ','ু'],e:['এ','ে'],o:['ও','ো']};
// spells an English word with Bangla letters (approximate)
function translit(w){
  w=w.toLowerCase();let out='',i=0,prev='';
  while(i<w.length){
    const two=w.slice(i,i+2),key=(CON[two]||VOW[two])?two:w[i];
    if(VOW[key]){out+=VOW[key][prev?1:0];prev=''}
    else if(CON[key]){
      if(/^(st|nd|nt|kt|pr|tr|br|kr|gr|dr|sk|sp|mp|mb|ll|mm|nn|tt|ss)$/.test(prev+key))out+='্';
      out+=CON[key];prev=key;
    }
    i+=key.length;
  }
  return out;
}
const toBn=t=>t.replace(/[A-Za-z]+/g,w=>{const l=w.toLowerCase();return WORD_BN[l]??EXTRA[l]??translit(l)}).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]).replace(/\s+/g,' ').trim();
function render(auto,text){
  const msg=document.getElementById('msg'),body=document.getElementById('body');
  let p,r,raw,fixed;
  try{raw=text===undefined?document.getElementById('inp').value:text;fixed=raw;p=parse(fixed);if(!p.err)r=build(p)}
  catch(e){p={err:'Sorry, I could not understand this sentence. Try a simple one like: She plays cricket'}}
  if(p.err){msg.textContent=auto?'':p.err;return}
  msg.textContent=(r.bn?'':(BN[p.verb]&&p.neg?'Note: Bengali is shown for affirmative sentences only.':'Note: Bengali translation is not available for this verb yet.'));
  // use our own Bangla when every word is known (capitalised words are names)
  const local=!!r.bn&&r.bn.flat().every(t=>(t.match(/[A-Za-z]+/g)||[]).every(w=>/^[A-Z]/.test(w)||w.toLowerCase() in EXTRA));
  const result={fixed,en:r.en,local};
  body.innerHTML=ROWS.map((row,ri)=>`<tr><td class="row">${row[0]}<small>${row[1]}</small></td>`+
    row[2].map((f,ci)=>`<td class="cell" data-label="${['Present','Past','Future'][ci]}"><div class="f">${esc(f)}</div><div class="e">${esc(r.en[ri][ci])}</div><div class="b">${r.bn?esc(toBn(r.bn[ri][ci]))+'।':''}</div></td>`).join('')+`</tr>`).join('');
  return result;
}
/* Online help: Bangla translation (Google) */
let seq=0;
async function toBangla(lines){
  const url='https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=bn&dt=t&q='+encodeURIComponent(lines.join('\n'));
  const res=await fetch(url);
  if(!res.ok)throw new Error(res.status);
  const data=await res.json();
  const out=data[0].map(x=>x[0]).join('').trim().split('\n');
  if(out.length!==lines.length)throw new Error('line count');
  return out.map(x=>x.trim());
}
async function convert(auto){
  const id=++seq,inp=document.getElementById('inp'),msg=document.getElementById('msg');
  const raw=inp.value.trim();
  if(!raw)return;
  msg.textContent='Translating…';
  const shown=render(auto===true,raw);
  if(!shown)return;
  if(shown.local){msg.textContent='';return}
  msg.textContent='Translating…';
  const cells=[...document.querySelectorAll('#body .b')],offline=cells.map(el=>el.textContent);
  cells.forEach(el=>el.textContent='…');
  try{
    const bn=await toBangla(shown.en.flat());
    if(id!==seq)return;
    cells.forEach((el,i)=>el.textContent=bn[i]);
    msg.textContent='';
  }catch(_){
    if(id===seq){cells.forEach((el,i)=>el.textContent=offline[i]);msg.textContent='Online translation is unavailable. Please check your internet connection.'}
  }
}
document.getElementById('go').addEventListener('click',()=>{clearTimeout(tm);convert()});
let tm;
document.getElementById('inp').addEventListener('input',()=>{seq++;clearTimeout(tm);tm=setTimeout(()=>convert(true),900)});
document.getElementById('inp').addEventListener('keydown',e=>{if(e.key==='Enter'){clearTimeout(tm);convert()}});
render();
convert();
