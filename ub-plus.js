/* =====================================================================
   Ugaa Mediye — ub-plus.js
   Extra family-tree features layered on top of index.html.
   Loaded after the main script, so the functions below replace the
   originals of the same name (nodeHTML, branch, renderTree, renderSide,
   openView, openEdit, delPerson).
   ===================================================================== */

/* ---------- text ---------- */
Object.assign(T.mn,{
  bAddRoot:"+ Өөрийгөө нэмэх",bAddNew:"+ Шинэ хүн нэмэх",mSelf:"Өөрийгөө нэмэх",
  emptyTree:"Ургийн бичиг хоосон байна. Эхлээд өөрийгөө нэмээд, дараа нь аав ээж, өвөө эмээ рүүгээ дээшлээрэй.",
  treeLead:"Өөрөөсөө эхлээд аав ээж, өвөө эмээ рүүгээ дээш нэмээрэй. Хүн дээр дарж эцэг/эх, хүүхэд, эхнэр/нөхөр, зураг, түүхийг нэмнэ.",
  sd1:"Өөрийгөө нэмнэ",sd2:"Өөр дээрээ дарж аав, ээжийгээ нэмнэ",sd3:"Тэднээс дээш өвөө эмээ рүүгээ үргэлжлүүлнэ",
  bStory:"Story зураг",stH:"Instagram story зураг",stShare:"Хуваалцах",stSave:"Зураг татах",stName:"Нэрээ харуулах",stDark:"Бараан өнгө",
  stHint:"Утсан дээр «Хуваалцах» дарж Instagram → Story-г сонгоно. @ugaa.mediye-г tag хийгээрэй ✦",stNeed:"Эхлээд «Би хэн бэ?» хэсгээс өөрийгөө сонгоно уу.",stSaved:"Зураг татагдлаа ✓",
  xTab1:"Энэ модноос",xTab2:"Хамтрагчийн модтой",xIntro:"Хамтрагч тань ugaamediye дээр модоо хуваалцах холбоосоо (🔗 Хуваалцах) эсвэл GEDCOM/JSON файлаа өгнө. Хоёр модноос ижил хүмүүсийг олж, нийтлэг өвөг байгаа эсэхийг шалгана.",
  xLink:"Хуваалцах холбоос",xLinkPh:"https://ugaamediye.github.io/?view=…",xLoad:"Ачаалах",xOr:"эсвэл",xFile:"Файл сонгох (.ged / .json)",
  xLoaded:"хүнтэй мод ачааллаа",xPick:"Хамтрагч (түүний модноос)",xMe:"Та (энэ модноос)",xBad:"Мод ачаалж чадсангүй. Холбоос эсвэл файлаа шалгана уу.",
  xMatch:"Хоёр модонд давхцсан хүмүүс",xNoMatch:"Хоёр модонд ижил хүн олдсонгүй (нэр, төрсөн он, овгоор харьцуулсан).",
  xSameOvog:"Хоёулаа «{o}» овогтой. Овог ижил байх нь заавал хамаатан гэсэн үг биш (жишээ нь 600 мянга гаруй хүн Боржигон овогтой), гэхдээ ахмадуудаасаа лавлаарай.",
  xPrivate:"Хамтрагчийн мод зөвхөн энэ шалгалтад ашиглагдана, хадгалагдахгүй.",
  mapH:"Удмын нутаг",mapNone:"Хүмүүсийн төрсөн газарт аймгийн нэр бичвэл энд газрын зураг дээр гарна (ж: Хэнтий, Батширээт).",mapBig:"Томоор харах →",mapAll:"Аймгаар",
  bCons:"Цус ойртолт шалгах",cH:"Цус ойртолтын шалгалт",cIntro:"Хоёр хүнийг сонгоход тэд хэдэн үеийн төрөл болохыг ургийн бичгээс тань тооцоолно.",
  cA:"1-р хүн",cB:"2-р хүн",cGo:"Шалгах",cSame:"Өөр өөр хоёр хүн сонгоно уу.",
  cNone:"Модонд нийтлэг өвөг олдсонгүй",cNoneP:"Бүртгэгдсэн өвөг дээдсээс нь хамаатан болох нь харагдсангүй. Гэхдээ модонд ороогүй өвөг дээдсийг тооцох боломжгүй тул хоёр талынхаа ахмадуудаас лавлаарай.",
  cDirect:"Шууд удам",cDirectP:"Нэг нь нөгөөгийнхөө шууд өвөг (эцэг/эх, өвөө/эмээ…). Шууд удмын болон ах дүүсийн хоорондох гэрлэлтийг хуулиар хориглодог.",
  cClose:"Ойрын төрөл — эрсдэл өндөр",cCloseP:"Өвөө эмээ нь нэг буюу түүнээс ойр (үеэл, ах дүү). Ийм ойрын төрлийн гэрлэлтээс төрөх хүүхдэд удамшлын өвчний эрсдэл мэдэгдэхүйц нэмэгддэг.",
  cNine:"Есөн үеийн дотор",cNineP:"Монголчууд уламжлалаар есөн үеийн дотор гэрлэхийг цээрлэдэг байжээ. Эрсдэл ойрын төрлөөс бага ч энэ уламжлалаар бол тохиромжгүй.",
  cFar:"Есөн үеэс цааш",cFarP:"Нийтлэг өвөг нь есөн үеэс цааш байна. Уламжлалт есөн үеийн хязгаараас гадуур.",
  cAnc:"Хамгийн ойрын нийтлэг өвөг",cUp:"үе дээш",cRel:"Хамаатан",cR:"Нийтлэг генийн хувь (r)",cF:"Хүүхдийн цус ойртолтын коэффициент (F)",
  cNote:"Энэ тооцоо зөвхөн модонд бүртгэсэн мэдээлэлд суурилна. Эрүүл мэндийн зөвлөгөөг эмч, генетикчээс авна уу.",cRead:"Цус ойртолтын тухай унших →",
  bParent:"+ Эцэг/эх нэмэх",bSpouse:"+ Эхнэр/нөхөр",bIsMe:"☺ Энэ бол би",bNotMe:"☺ Би биш",bBranch:"Энэ салааг харах",
  allTree:"Бүх модыг харах",branchOf:"Салаа:",zoomFit:"Багтаах",searchTree:"Модноос хайх…",found:"олдлоо",
  tlYear:"Он",tlAll:"Бүх он",rAdopt:"үрчлэгдсэн",rFoster:"асран хүмүүжүүлсэн",rBio:"төрсөн",fRel:"Эцэг/эхтэйгээ холбоо",
  fJob:"Ажил мэргэжил",phJob:"ж: багш, малчин, эмч",fBdate:"Төрсөн огноо",fDdate:"Нас барсан огноо",fMdate:"Гэрлэсэн огноо",
  fSepd:"Салсан",sepd:"салсан",medal1:"Эхийн алдар I зэрэг",medal2:"Эхийн алдар II зэрэг",vKids:"Хүүхдүүд",
  forYou:"Таны хувьд",son:"хүү",daughter:"охин",father:"аав",mother:"ээж",mParentOf:" — эцэг/эх нэмэх",
  sdMe:"Би хэн бэ?",sdMeHint:"Өөрийгөө сонговол хүн бүрт авга, нагац, үеэл гэх мэт ураг төрлийн нэр гарна.",sdMeNone:"— сонгох —",
  sdSoon:"Ойрын өдрүүд",sdSoonNone:"Огноо бүртгэгдээгүй. Хүний мэдээлэлд төрсөн огноо нэмээрэй.",bday:"төрсөн өдөр",memo:"дурсах өдөр",anniv:"гэрлэлтийн ой",
  inDays:"хоногийн дараа",today:"өнөөдөр",age:"нас",sdStats:"Статистик",stMen:"эрэгтэй",stWomen:"эмэгтэй",stLiving:"амьд",
  stLife:"дундаж наслалт",stPlaces:"төрсөн газар",stJobs:"Мэргэжлүүд",
  bBook:"Ургийн бичиг ном (PDF)",bGedOut:"GEDCOM татах",bGedIn:"GEDCOM оруулах",bIcs:"Хуанлид нэмэх",bHist:"Өөрчлөлтийн түүх",bTrash:"Хогийн сав",bInstall:"Апп болгох",
  histH:"Өөрчлөлтийн түүх",histNone:"Одоогоор өөрчлөлт алга.",histNote:"Түүх энэ төхөөрөмж дээр хадгалагдана.",
  aAdd:"нэмсэн",aEdit:"зассан",aDel:"устгасан",aRestore:"сэргээсэн",aImport:"GEDCOM оруулсан",
  trashH:"Хогийн сав",trashNone:"Хогийн сав хоосон.",trashNote:"Устгасан хүмүүс 30 хоног хадгалагдана (энэ төхөөрөмж дээр).",
  bRestore:"Сэргээх",people:"хүн",daysLeft:"хоног үлдсэн",tRestored:"Сэргээлээ ✓",
  gedConfirm:"Одоогийн модыг GEDCOM-оор солих уу? Дахин дарж баталгаажуулна уу.",gedBad:"GEDCOM файл уншигдсангүй",gedOk:"хүн орууллаа ✓",
  icsNone:"Хуанлид нэмэх огноо алга",popBlock:"Цонх хаагдсан байна. Pop-up зөвшөөрнө үү.",
  bookTitle:"ургийн бичиг",bookGen:"үе",bookMade:"Бүрдүүлсэн",bookParents:"Эцэг/эх",bookSpouse:"Эхнэр/нөхөр",bookKids:"Хүүхдүүд",bookContents:"Үе удмын хэлхээс",
  fH:"Ургийн бичгийн бүх хэрэгсэл нэг дор",fCta:"Ургийн бичгээ эхлүүлэх →",
  f1h:"Ураг төрлийн нэр",f1p:"Өөрийгөө сонгоход авга, нагац, үеэл, ач, зээ, бэр, хүргэн гэх мэт монгол нэрс автоматаар гарна.",
  f2h:"Гэр бүлээрээ хамтдаа",f2p:"Хуваалцах холбоосоор хамаатан садан бүр өөрийн салааг нэмнэ. Зөвхөн харах холбоос ч бий.",
  f3h:"Ургийн бичиг ном",f3p:"Удам, намтар, зураг бүхий хэвлэхэд бэлэн PDF номыг нэг товчоор бэлдэнэ.",
  f4h:"Он цагийн аялал",f4p:"Слайдераар он сонгоод тухайн үед гэр бүл хэрхэн байсныг харна. Томруулах, хайх боломжтой.",
  f5h:"Дурсах өдрүүд",f5p:"Төрсөн өдөр, ой, дурсах өдрүүдийг сануулж, утасныхаа хуанлид нэмнэ.",
  f6h:"Найдвартай хадгалалт",f6p:"Өөрчлөлтийн түүх, 30 хоногийн хогийн сав, GEDCOM экспорт — MyHeritage, Ancestry-тэй нийцтэй."
});
Object.assign(T.en,{
  bAddRoot:"+ Add yourself",bAddNew:"+ Add a person",mSelf:"Add yourself",
  emptyTree:"Your family tree is empty. Start by adding yourself, then work up to your parents and grandparents.",
  treeLead:"Start with yourself, then add your parents and grandparents. Click a person to add parents, children, a spouse, photos or stories.",
  sd1:"Add yourself",sd2:"Click yourself to add your father and mother",sd3:"Keep going up to your grandparents",
  bStory:"Story image",stH:"Instagram story image",stShare:"Share",stSave:"Download image",stName:"Show my name",stDark:"Dark colours",
  stHint:"On your phone tap Share and choose Instagram → Story. Tag @ugaa.mediye ✦",stNeed:"First choose yourself under “Who am I?”.",stSaved:"Image downloaded ✓",
  xTab1:"Within this tree",xTab2:"With a partner's tree",xIntro:"Your partner shares their ugaamediye tree link (🔗 Share) or a GEDCOM/JSON file. We find people who appear in both trees and check for a common ancestor.",
  xLink:"Share link",xLinkPh:"https://ugaamediye.github.io/?view=…",xLoad:"Load",xOr:"or",xFile:"Choose file (.ged / .json)",
  xLoaded:"people loaded",xPick:"Partner (from their tree)",xMe:"You (from this tree)",xBad:"Could not load the tree. Check the link or file.",
  xMatch:"People found in both trees",xNoMatch:"No person appears in both trees (compared by name, birth year and clan).",
  xSameOvog:"You both have the clan name “{o}”. Sharing a clan name does not by itself mean you are related (over 600,000 people are Borjigon), but ask your elders.",
  xPrivate:"Your partner's tree is only used for this check and is not saved.",
  mapH:"Family homelands",mapNone:"Write the province in each person's birthplace (e.g. Khentii, Batshireet) to see it on the map.",mapBig:"Open map →",mapAll:"By province",
  bCons:"Consanguinity check",cH:"Consanguinity check",cIntro:"Pick two people and your family record will show how closely they are related.",
  cA:"Person 1",cB:"Person 2",cGo:"Check",cSame:"Please choose two different people.",
  cNone:"No common ancestor in this tree",cNoneP:"No shared ancestor appears among the people recorded. Ancestors missing from the tree can't be checked, so ask the elders on both sides.",
  cDirect:"Direct line",cDirectP:"One is the other's direct ancestor (parent, grandparent…). Marriage in the direct line and between siblings is prohibited by law.",
  cClose:"Close relatives — high risk",cCloseP:"They share a grandparent or closer (first cousins, siblings). Children of such close-kin marriages have a noticeably higher risk of inherited disease.",
  cNine:"Within nine generations",cNineP:"Mongolians traditionally avoided marrying within nine generations. The risk is lower than for close kin, but by tradition this match is avoided.",
  cFar:"Beyond nine generations",cFarP:"Their common ancestor is more than nine generations back — outside the traditional limit.",
  cAnc:"Closest common ancestor",cUp:"generations up",cRel:"Relation",cR:"Shared genes (r)",cF:"Child's inbreeding coefficient (F)",
  cNote:"This uses only what is recorded in the tree. For medical advice, see a doctor or genetic counsellor.",cRead:"Read about consanguinity →",
  bParent:"+ Add parent",bSpouse:"+ Add spouse",bIsMe:"☺ This is me",bNotMe:"☺ Not me",bBranch:"Show this branch",
  allTree:"Show whole tree",branchOf:"Branch:",zoomFit:"Fit",searchTree:"Search the tree…",found:"found",
  tlYear:"Year",tlAll:"All years",rAdopt:"adopted",rFoster:"foster",rBio:"biological",fRel:"Relation to parent",
  fJob:"Occupation",phJob:"e.g. teacher, herder, doctor",fBdate:"Date of birth",fDdate:"Date of death",fMdate:"Wedding date",
  fSepd:"Separated",sepd:"separated",medal1:"Order of Maternal Glory, 1st class",medal2:"Order of Maternal Glory, 2nd class",vKids:"Children",
  forYou:"To you",son:"son",daughter:"daughter",father:"father",mother:"mother",mParentOf:" — add a parent",
  sdMe:"Who am I?",sdMeHint:"Pick yourself to see kinship names like uncle, aunt and cousin on every person.",sdMeNone:"— choose —",
  sdSoon:"Coming up",sdSoonNone:"No dates yet. Add a date of birth to a person.",bday:"birthday",memo:"memorial day",anniv:"wedding anniversary",
  inDays:"days",today:"today",age:"yrs",sdStats:"Statistics",stMen:"men",stWomen:"women",stLiving:"living",
  stLife:"avg. lifespan",stPlaces:"birthplaces",stJobs:"Occupations",
  bBook:"Family book (PDF)",bGedOut:"Export GEDCOM",bGedIn:"Import GEDCOM",bIcs:"Add to calendar",bHist:"Change history",bTrash:"Trash",bInstall:"Install app",
  histH:"Change history",histNone:"No changes yet.",histNote:"History is kept on this device.",
  aAdd:"added",aEdit:"edited",aDel:"deleted",aRestore:"restored",aImport:"imported GEDCOM",
  trashH:"Trash",trashNone:"Trash is empty.",trashNote:"Deleted people are kept for 30 days (on this device).",
  bRestore:"Restore",people:"people",daysLeft:"days left",tRestored:"Restored ✓",
  gedConfirm:"Replace the current tree with this GEDCOM? Click again to confirm.",gedBad:"Could not read the GEDCOM file",gedOk:"people imported ✓",
  icsNone:"No dates to add",popBlock:"The window was blocked. Please allow pop-ups.",
  bookTitle:"family record",bookGen:"Generation",bookMade:"Compiled",bookParents:"Parent",bookSpouse:"Spouse",bookKids:"Children",bookContents:"Lineage",
  fH:"Every family-tree tool in one place",fCta:"Start your family tree →",
  f1h:"Kinship names",f1p:"Pick yourself and every person shows Mongolian kinship terms: avga, nagats, üyeel, ach, zee and more.",
  f2h:"Build it together",f2p:"Send a link and each relative adds their own branch. View-only links too.",
  f3h:"A family book",f3p:"One click prepares a print-ready PDF with lineage, life stories and photos.",
  f4h:"Travel through time",f4p:"Slide through the years to see your family at any moment. Zoom and search the tree.",
  f5h:"Days to remember",f5p:"Birthdays, anniversaries and memorial days, added straight to your phone's calendar.",
  f6h:"Safe keeping",f6p:"Change history, a 30-day trash, and GEDCOM export that works with MyHeritage and Ancestry."
});
const ubL=r=>r?(lang==='en'?r.en:r.mn):'';

/* ---------- state ---------- */
let ubMe=null;try{ubMe=localStorage.getItem('ub-me')}catch(e){}
let ubFocus=null,ubZoom=1,ubYear=null,ubQ='';
try{ubZoom=+localStorage.getItem('ub-zoom')||1}catch(e){}
const ubPartner=s=>people.find(x=>x.spouse===s.id&&x.id!==s.id);

/* ---------- kinship ---------- */
function ubUp(p){const a=[];let c=p,g=0;while(c&&g<80){a.push(c);c=c.parent?byId(c.parent):null;g++}return a}
function ubAnc(up,f){
  const mn=['','аав|ээж','өвөө|эмээ','элэнц өвөө|элэнц эмээ','хуланц өвөө|хуланц эмээ','улуунц өвөө|улуунц эмээ','өлөнц өвөө|өлөнц эмээ'];
  const m=up<mn.length?mn[up].split('|')[f?1:0]:up+'-р үеийн '+(f?'эмэг эх':'өвөг');
  const en=up===1?(f?'mother':'father'):'great-'.repeat(Math.max(0,up-2))+(f?'grandmother':'grandfather');
  return {mn:m,en,up,dn:0};
}
function ubDesc(dn,f,via){
  const mn=['','хүү|охин','','гуч','жич','гуцай','жинчүүхэй','хойчийнхой'];
  let m=dn===1?mn[1].split('|')[f?1:0]:dn===2?(via&&via.sex==='f'?'зээ':'ач')+(f?' охин':' хүү'):(mn[dn]||dn+'-р үеийн удам');
  const en=dn===1?(f?'daughter':'son'):'great-'.repeat(Math.max(0,dn-2))+(f?'granddaughter':'grandson');
  return {mn:m,en,up:0,dn};
}
/* parents of p = its parent and that parent's spouse (so the mother's side counts too) */
function ubPar(p){const a=[],f=p.parent&&byId(p.parent);if(f){a.push(f);const s=f.spouse&&byId(f.spouse);if(s)a.push(s);else{const h=ubPartner(f);if(h)a.push(h)}}return a}
function ubAncMap(p){const m=new Map([[p.id,[p]]]),q=[p];while(q.length){const c=q.shift(),path=m.get(c.id);if(path.length>14)continue;
  for(const x of ubPar(c))if(!m.has(x.id)){m.set(x.id,[...path,x]);q.push(x)}}return m}
function ubBlood(me,o){
  const MA=ubAncMap(me),MB=ubAncMap(o);let A=null,B=null,best=1e9;
  for(const [k,pa] of MA){const pb=MB.get(k);if(!pb)continue;const sc=(pa.length-1)+(pb.length-1);if(sc<best||(sc===best&&pa.length-1<A.length-1)){best=sc;A=pa;B=pb}}
  if(!A)return null;
  const up=A.length-1,dn=B.length-1;
  const f=o.sex==='f',older=(+o.born&&+me.born&&+o.born!==+me.born)?(+o.born<+me.born):null;
  const r=(mn,en)=>({mn,en,up,dn});
  if(dn===0)return ubAnc(up,f);
  if(up===0)return ubDesc(dn,f,B[1]);
  if(up===1&&dn===1)return r(older===true?(f?'эгч':'ах'):older===false?'дүү':(f?'эгч дүү':'ах дүү'),f?'sister':'brother');
  if(up===2&&dn===1){const mat=A[1].sex==='f';return r((mat?'нагац ':'авга ')+(f?'эгч':'ах'),(f?'aunt':'uncle')+(mat?' (maternal)':' (paternal)'))}
  if(up===1&&dn===2){const z=B[1].sex==='f';return r((z?'зээ':'ач')+(f?' охин':' хүү'),f?'niece':'nephew')}
  if(up===2&&dn===2)return r('үеэл '+(older===true?(f?'эгч':'ах'):older===false?'дүү':(f?'эгч дүү':'ах дүү')),'cousin');
  if(up===3&&dn===1)return r((A[2].sex==='f'?'эмээгийн ':'өвөөгийн ')+(f?'эгч дүү':'ах дүү'),f?'great-aunt':'great-uncle');
  if(up===1&&dn===3)return r('ах дүүгийн '+(f?'ач охин':'ач хүү'),f?'grand-niece':'grand-nephew');
  if(up===2&&dn===3)return r('үеэлийн '+(f?'охин':'хүү'),"cousin's "+(f?'daughter':'son'));
  if(up===3&&dn===2)return r((A[1].sex==='f'?'ээжийн':'аавын')+' үеэл',"parent's cousin");
  if(up===3&&dn===3)return r('хоёрдугаар үеэл','second cousin');
  return r(`төрөл · ${up}↑ ${dn}↓`,`relative · ${up}↑ ${dn}↓`);
}
function ubRel(meId,oId,d){
  d=d||0;if(d>4)return null;
  const me=byId(meId),o=byId(oId);if(!me||!o)return null;
  if(me.id===o.id)return {mn:'Би',en:'Me',up:0,dn:0};
  const f=o.sex==='f';
  const bl=ubBlood(me,o);if(bl)return bl;
  if(o.isSpouse){
    const P=ubPartner(o);if(!P)return null;
    if(P.id===me.id)return {mn:f?'Эхнэр':'Нөхөр',en:f?'Wife':'Husband',up:0,dn:0,sp:1};
    const r=ubRel(me.id,P.id,d+1);if(!r)return null;
    if(r.dn===0&&r.up>=1&&!r.sp)return ubAnc(r.up,f);
    if(r.up===0&&r.dn===1)return {mn:f?'Бэр':'Хүргэн',en:f?'daughter-in-law':'son-in-law',up:0,dn:1,sp:1};
    if(r.up===1&&r.dn===1)return {mn:f?'Бэргэн':'Хүргэн ах',en:f?'sister-in-law':'brother-in-law',up:1,dn:1,sp:1};
    return {mn:r.mn+'ийн '+(f?'эхнэр':'нөхөр'),en:r.en+"'s "+(f?'wife':'husband'),up:r.up,dn:r.dn,sp:1};
  }
  if(me.isSpouse){
    const P=ubPartner(me);if(!P)return null;
    if(o.id===P.id)return {mn:f?'Эхнэр':'Нөхөр',en:f?'Wife':'Husband',up:0,dn:0,sp:1};
    const r=ubRel(P.id,o.id,d+1);if(!r)return null;
    if(r.up===0)return r;
    if(r.up===1&&r.dn===0)return {mn:'хадам '+r.mn,en:r.en+'-in-law',up:1,dn:0,sp:1};
    return {mn:r.mn+' (хадам тал)',en:r.en+' (in-law)',up:r.up,dn:r.dn,sp:1};
  }
  /* o married into a family that has its own parents recorded (e.g. the mother's side) */
  const S=o.spouse&&byId(o.spouse);
  if(S){const r=ubBlood(me,S);if(r){
    if(r.up===0&&r.dn===1)return {mn:f?'Бэр':'Хүргэн',en:f?'daughter-in-law':'son-in-law',up:0,dn:1,sp:1};
    if(r.up===1&&r.dn===1)return {mn:f?'Бэргэн':'Хүргэн ах',en:f?'sister-in-law':'brother-in-law',up:1,dn:1,sp:1};
    return {mn:r.mn+'ийн '+(f?'эхнэр':'нөхөр'),en:r.en+"'s "+(f?'wife':'husband'),up:r.up,dn:r.dn,sp:1}}}
  return null;
}

/* ---------- helpers ---------- */
function ubMedal(p){
  if(p.sex!=='f')return 0;const host=p.isSpouse?ubPartner(p):p;if(!host)return 0;
  const n=people.filter(c=>c.parent===host.id&&!c.isSpouse).length;
  return n>=6?1:n>=4?2:0;
}
function ubYearCls(p){if(ubYear==null)return '';const b=+p.born,d=+p.died;if(b&&b>ubYear)return 'fut';if(d&&d<=ubYear)return 'gone';return ''}
function ubHit(p){return ubQ&&[p.name,p.ovog,p.job,p.place].join(' ').toLowerCase().includes(ubQ)}
function ubDates(p){
  const b=p.bdate||p.born||'',d=p.ddate||p.died||'';
  if(!b&&!d)return '';return esc(b||'?')+(d?' – '+esc(d):'');
}
function ubLS(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function ubLog(a,n,f){const L=ubLS('ub-log')||[];L.unshift({t:Date.now(),a,n,f:f||'',w:(window.ubUser&&window.ubUser.email)||''});ubLS('ub-log',L.slice(0,300))}
function ubDownload(name,text,type){
  const b=new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);
}
function ubFamName(){
  const c={};people.filter(p=>!p.isSpouse&&p.ovog).forEach(p=>c[p.ovog]=(c[p.ovog]||0)+1);
  return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||'';
}
function ubDepth(p){let d=1,c=p;while(c&&c.parent&&byId(c.parent)&&d<60){c=byId(c.parent);d++}return d}

/* ---------- tree rendering (replaces originals) ---------- */
const UB_AMP=`<svg viewBox="0 0 24 24" width="22" height="22"><g fill="none" stroke="#b8862b" stroke-width="1.6" transform="rotate(45 12 12)"><rect x="7" y="7" width="10" height="10"/><path d="M10 7V17M14 7V17M7 10H17M7 14H17M10 7c0-4 4-4 4 0M10 17c0 4 4 4 4 0M7 10c-4 0-4 4 0 4M17 10c4 0 4 4 0 4"/></g></svg>`;
function nodeHTML(p,spouse){
  const k=ubMe&&byId(ubMe)?ubRel(ubMe,p.id):null,md=ubMedal(p);
  const cls=['node',spouse?'spouse':'',p.id===ubMe?'me':'',ubYearCls(p),ubHit(p)?'hit':''].filter(Boolean).join(' ');
  const rt=!spouse&&(p.rel==='adopt'||p.rel==='foster')?`<div class="rt">${t(p.rel==='adopt'?'rAdopt':'rFoster')}</div>`:'';
  return `<div class="${cls}" data-id="${esc(p.id)}" onclick="openView('${esc(p.id)}')">${k?`<div class="kin">${esc(ubL(k))}</div>`:''}${ava(p)}${md?`<span class="medal-b" title="${t(md===1?'medal1':'medal2')}">${md===1?'I':'II'}</span>`:''}
    <div class="n">${esc(p.name)}</div><div class="o">${esc(p.ovog||t('noOvog'))}</div><div class="y">${years(p)}</div>${p.job?`<div class="jb">${esc(p.job)}</div>`:''}${rt}</div>`;
}
function branch(p,depth){
  if(depth>40)return '';
  if(p.isSpouse){const P=ubPartner(p);return `<li class="ref"><div class="couple">${nodeHTML(p)}</div>${P?`<div class="refn" onclick="ubJump('${esc(P.id)}')">↪ ${esc(P.name)}</div>`:''}</li>`}
  const kids=people.filter(c=>c.parent===p.id).sort((a,b)=>(+a.born||9999)-(+b.born||9999));
  const sp=p.spouse?byId(p.spouse):null;
  const ad=p.rel==='adopt'||p.rel==='foster';
  let h=`<li${ad?' class="adopt"':''}><div class="couple${p.sepd?' sep':''}">${nodeHTML(p)}${sp?`<span class="amp">${UB_AMP}</span>${nodeHTML(sp,true)}`:''}</div>`;
  if(kids.length)h+=`<ul>${kids.map(k=>branch(k,depth+1)).join('')}</ul>`;
  return h+'</li>';
}
function renderTree(){
  const el=document.getElementById('tree');if(!el)return;
  ubBarInit();
  if(!people.length){el.innerHTML=`<p class="empty empty-tree">${t('emptyTree')}</p>`;el.style.zoom='';renderSide([],{});ubBarUpdate();return}
  let roots=people.filter(p=>!p.isSpouse&&(!p.parent||!byId(p.parent)));
  if(ubFocus&&byId(ubFocus))roots=[byId(ubFocus)];else ubFocus=null;
  const real=people.filter(p=>!p.isSpouse);
  const fam=ubFamName();
  const gens=Math.max(...real.map(ubDepth),1);
  const yrs=people.map(p=>+p.born).filter(Boolean);const y0=yrs.length?Math.min(...yrs):'—';
  el.innerHTML=`<div class="cart"><div class="cart-k">${t('tCart')}</div><div class="cart-t">${fam?esc(fam)+' '+t('tCartOvog'):t('tCartNone')}</div></div>
  <div class="tstats"><div><b>${people.length}</b><span>${t('tsPeople')}</span></div><div><b>${gens}</b><span>${t('tsGens')}</span></div><div><b>${y0}</b><span>${t('tsEarliest')}</span></div></div>
  <ul>${roots.map(r=>branch(r,0)).join('')}</ul>`;
  el.style.zoom=ubZoom;
  const all={};people.forEach(p=>{if(p.ovog)all[p.ovog]=(all[p.ovog]||0)+1});
  renderSide(real,all);ubBarUpdate();
}

/* ---------- sidebar (replaces original) ---------- */
function ubNext(md){
  const now=new Date();now.setHours(0,0,0,0);const [y,m,d]=md.split('-').map(Number);if(!m||!d)return null;
  let n=new Date(now.getFullYear(),m-1,d);if(n<now)n=new Date(now.getFullYear()+1,m-1,d);
  return {days:Math.round((n-now)/864e5),yrs:y?n.getFullYear()-y:null,m,d};
}
function ubEvents(){
  const ev=[];
  people.forEach(p=>{
    if(p.bdate&&!p.died&&!p.ddate){const n=ubNext(p.bdate);if(n)ev.push({...n,p,k:'bday',src:p.bdate})}
    if(p.ddate){const n=ubNext(p.ddate);if(n)ev.push({...n,p,k:'memo',src:p.ddate})}
    if(p.mdate&&!p.sepd){const n=ubNext(p.mdate);if(n)ev.push({...n,p,k:'anniv',src:p.mdate})}
  });
  return ev.sort((a,b)=>a.days-b.days);
}
function renderSide(real,cnt){
  const sd=document.getElementById('tside');if(!sd)return;
  if(!people.length){sd.innerHTML=`<div class="sbox"><h4>${t('sdStart')}</h4><ol class="steps"><li>${t('sd1')}</li><li>${t('sd2')}</li><li>${t('sd3')}</li></ol></div>`+tips();return}
  const opts=people.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||'')).map(p=>`<option value="${esc(p.id)}"${p.id===ubMe?' selected':''}>${esc(p.name)}</option>`).join('');
  const meBox=`<div class="sbox"><h4>${t('sdMe')}</h4><select class="mesel" onchange="ubSetMe(this.value,1)"><option value="">${t('sdMeNone')}</option>${opts}</select><p class="pctl">${t('sdMeHint')}</p></div>`;
  const ev=ubEvents().filter(e=>e.days<=60).slice(0,6);
  const soon=`<div class="sbox"><h4>${t('sdSoon')}</h4>${ev.length?`<ul class="soon">${ev.map(e=>`<li onclick="openView('${esc(e.p.id)}')"><b>${String(e.m).padStart(2,'0')}/${String(e.d).padStart(2,'0')}</b><span>${esc(e.p.name)} — ${t(e.k)}${e.k==='bday'&&e.yrs?` (${e.yrs} ${t('age')})`:''}<i>${e.days?e.days+' '+t('inDays'):t('today')}</i></span></li>`).join('')}</ul>`:`<p class="mut pctl">${t('sdSoonNone')}</p>`}</div>`;
  const cl=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(([o,n])=>{const i=clans.findIndex(c=>c.mn===o||c.en===o);
    return `<li>${i>=0?`<a href="#clan${i}">${esc(o)}</a>`:esc(o)}<span>${n}</span></li>`}).join('')||`<li class="mut">${t('sdNoClan')}</li>`;
  const tl=people.filter(p=>+p.born).sort((a,b)=>a.born-b.born).map(p=>`<li><b>${esc(p.born)}</b><span>${esc(p.name)}</span></li>`).join('')||`<li class="mut">${t('sdNoYear')}</li>`;
  const noStory=real.filter(p=>!p.story).length,noPhoto=people.filter(p=>!p.photo).length;
  const pct=Math.round(100*people.filter(p=>p.born&&p.ovog&&(p.story||p.photo)).length/people.length);
  const men=people.filter(p=>p.sex!=='f').length,liv=people.filter(p=>!p.died&&!p.ddate).length;
  const ls=people.filter(p=>+p.born&&+p.died&&+p.died>=+p.born).map(p=>p.died-p.born);
  const avg=ls.length?Math.round(ls.reduce((a,b)=>a+b,0)/ls.length):'—';
  const places=new Set(people.map(p=>(p.place||'').split(',')[0].trim().toLowerCase()).filter(Boolean)).size;
  const jc={};people.forEach(p=>{const j=(p.job||'').trim().toLowerCase();if(j)jc[j]=(jc[j]||0)+1});
  const jobs=Object.entries(jc).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const stats=`<div class="sbox"><h4>${t('sdStats')}</h4><div class="stg">
    <div><b>${men}</b><span>${t('stMen')}</span></div><div><b>${people.length-men}</b><span>${t('stWomen')}</span></div>
    <div><b>${liv}</b><span>${t('stLiving')}</span></div><div><b>${avg}</b><span>${t('stLife')}</span></div>
    <div><b>${places}</b><span>${t('stPlaces')}</span></div><div><b>${Object.keys(cnt).length}</b><span>${t('sdClans')}</span></div></div>
    ${jobs.length?`<ul class="clist" style="margin-top:10px">${jobs.map(([j,n])=>`<li>${esc(j)}<span>${n}</span></li>`).join('')}</ul>`:''}</div>`;
  sd.innerHTML=meBox+soon+`<div class="sbox"><h4>${t('sdDone')}</h4><div class="bar"><i style="width:${pct}%"></i></div><p class="pctl">${pct}% · ${t('sdDoneHint')}</p>
    <ul class="todo">${noStory?`<li>✎ ${noStory} ${t('sdNoStory')}</li>`:''}${noPhoto?`<li>◐ ${noPhoto} ${t('sdNoPhoto')}</li>`:''}</ul></div>`+stats+ubMapBox()+
  `<div class="sbox"><h4>${t('sdClans')}</h4><ul class="clist">${cl}</ul></div>
  <div class="sbox"><h4>${t('sdTimeline')}</h4><ul class="tline">${tl}</ul></div>`+tips();
}
function ubSetMe(id,sel){
  ubMe=sel?(id||null):(ubMe===id?null:id);
  try{ubMe?localStorage.setItem('ub-me',ubMe):localStorage.removeItem('ub-me')}catch(e){}
  closeModal();renderTree();
}
function ubJump(id){const n=document.querySelector(`#tree .couple .node[data-id="${CSS.escape(id)}"]`);if(n){n.scrollIntoView({block:'center',inline:'center',behavior:'smooth'});n.classList.add('hit');setTimeout(()=>n.classList.remove('hit'),1600)}}
function ubFocusOn(id){ubFocus=id;closeModal();renderTree();document.querySelector('.tree-wrap')?.scrollIntoView({block:'start',behavior:'smooth'})}

/* ---------- control bar: zoom, search, timeline ---------- */
function ubBarInit(){
  if(document.getElementById('ubBar'))return;
  const lay=document.querySelector('#p-tree .tlayout');if(!lay)return;
  const bar=document.createElement('div');bar.id='ubBar';bar.className='ubbar';
  const y=new Date().getFullYear();
  bar.innerHTML=`<div class="zm"><button class="ghost" onclick="ubSetZoom(ubZoom-.1)" aria-label="−">−</button><span id="ubZv">100%</span><button class="ghost" onclick="ubSetZoom(ubZoom+.1)" aria-label="+">+</button><button class="ghost fit" onclick="ubFit()" data-i="zoomFit">${t('zoomFit')}</button></div>
    <div class="sr"><input id="ubQ" type="search" data-ip="searchTree" placeholder="${t('searchTree')}" autocomplete="off"><span id="ubQn"></span></div>
    <div class="tl"><span id="ubYl">${t('tlAll')}</span><input id="ubY" type="range" min="1900" max="${y}" value="${y}" step="1" aria-label="${t('tlYear')}"></div>
    <div id="ubFoc"></div>`;
  lay.parentNode.insertBefore(bar,lay);
  const q=bar.querySelector('#ubQ');
  q.addEventListener('input',()=>{ubQ=q.value.trim().toLowerCase();renderTree()});
  q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const h=document.querySelector('#tree .node.hit');if(h)h.scrollIntoView({block:'center',inline:'center',behavior:'smooth'})}});
  const r=bar.querySelector('#ubY');
  r.addEventListener('input',()=>{ubYear=+r.value>=+r.max?null:+r.value;renderTree()});
  ubPanZoom();
}
function ubMainBtn(){
  const b=document.querySelector('[data-i="bAddRoot"],[data-i="bAddNew"]');if(!b)return;
  const me=ubMe&&byId(ubMe);b.dataset.i=me?'bAddNew':'bAddRoot';b.textContent=t(b.dataset.i);
  b.onclick=()=>me?openEdit(null,null):openEdit(null,null,null,true);
}
function ubBarUpdate(){ubMainBtn();
  const z=document.getElementById('ubZv');if(!z)return;
  z.textContent=Math.round(ubZoom*100)+'%';
  const r=document.getElementById('ubY'),yl=document.getElementById('ubYl');
  const yrs=people.map(p=>+p.born).filter(Boolean);
  if(r){r.min=yrs.length?Math.min(...yrs):1900;yl.textContent=ubYear==null?t('tlAll'):t('tlYear')+' '+ubYear}
  const n=ubQ?document.querySelectorAll('#tree .node.hit').length:0;
  document.getElementById('ubQn').textContent=ubQ?n+' '+t('found'):'';
  const f=document.getElementById('ubFoc');
  f.innerHTML=ubFocus&&byId(ubFocus)?`<div class="foc">${t('branchOf')} <b>${esc(byId(ubFocus).name)}</b> <button class="linkbtn" onclick="ubFocus=null;renderTree()">${t('allTree')}</button></div>`:'';
}
function ubSetZoom(z){
  ubZoom=Math.min(1.8,Math.max(.3,Math.round(z*100)/100));try{localStorage.setItem('ub-zoom',ubZoom)}catch(e){}
  const el=document.getElementById('tree');if(el)el.style.zoom=ubZoom;ubBarUpdate();
}
function ubFit(){
  const el=document.getElementById('tree'),w=document.querySelector('.tree-wrap');if(!el||!w)return;
  el.style.zoom=1;const need=el.scrollWidth,have=w.clientWidth-60;
  ubSetZoom(need>have?have/need:1);
}
function ubPanZoom(){
  const w=document.querySelector('#p-tree .tree-wrap');if(!w||w._ub)return;w._ub=1;
  w.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();ubSetZoom(ubZoom*(e.deltaY<0?1.08:.93))},{passive:false});
  let pinch=null;
  w.addEventListener('touchstart',e=>{if(e.touches.length===2){const[a,b]=e.touches;pinch={d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),z:ubZoom}}},{passive:true});
  w.addEventListener('touchmove',e=>{if(pinch&&e.touches.length===2){e.preventDefault();const[a,b]=e.touches;ubSetZoom(pinch.z*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/pinch.d)}},{passive:false});
  w.addEventListener('touchend',()=>{pinch=null});
  let drag=null;
  w.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('.node,button,input'))return;drag={x:e.clientX,y:e.clientY,l:w.scrollLeft};w.classList.add('grab')});
  window.addEventListener('pointermove',e=>{if(!drag)return;w.scrollLeft=drag.l-(e.clientX-drag.x);window.scrollBy(0,drag.y-e.clientY);drag.y=e.clientY});
  window.addEventListener('pointerup',()=>{drag=null;w.classList.remove('grab')});
}

/* ---------- person card (replaces original) ---------- */
function openView(id){
  const p=byId(id);if(!p)return;delArmed=false;
  mTitle.textContent=p.name;
  const sp=p.spouse&&byId(p.spouse),partner=p.isSpouse?ubPartner(p):null;
  const k=ubMe&&ubMe!==p.id&&byId(ubMe)?ubRel(ubMe,p.id):null,md=ubMedal(p);
  const host=p.isSpouse?partner:p;
  const kids=host?people.filter(c=>c.parent===host.id&&!c.isSpouse):[];
  const par=p.parent&&byId(p.parent);
  const pid=esc(p.id);
  mBody.innerHTML=`<div class="photo-row">${ava(p)}<div>
      ${k?`<div class="kin-l">${esc(ubL(k))}</div>`:''}
      <div><b>${esc(p.ovog||t('noOvog'))}</b></div>
      <div>${ubDates(p)}</div>
      <div class="mut-s">${esc(p.place||'')}${p.place&&p.job?' · ':''}${esc(p.job||'')}</div>
      ${sp?`<div class="mut-s">&amp; ${esc(sp.name)}${p.sepd?' ('+t('sepd')+')':''}</div>`:''}
      ${partner?`<div class="mut-s">&amp; ${esc(partner.name)}${partner.sepd?' ('+t('sepd')+')':''}</div>`:''}
      ${par?`<div class="mut-s">${t('bookParents')}: <a class="lnk" onclick="openView('${esc(par.id)}')">${esc(par.name)}</a>${p.rel&&p.rel!=='bio'?' · '+t(p.rel==='adopt'?'rAdopt':'rFoster'):''}</div>`:''}
      ${md?`<div class="medal-l">✦ ${t(md===1?'medal1':'medal2')}</div>`:''}
    </div></div>
    ${kids.length?`<label>${t('vKids')}</label><div class="kidl">${kids.map(c=>`<a class="lnk" onclick="openView('${esc(c.id)}')">${esc(c.name)}</a>`).join(' · ')}</div>`:''}
    ${p.story?`<label>${t('fStory')}</label><div class="story-view">${esc(p.story)}</div>`:''}
    <div class="actions">
      ${VIEW?'':`<button onclick="openEdit('${pid}')">${t('mEdit')}</button>`}
      ${VIEW||p.isSpouse?'':`<button class="ghost" onclick="openEdit(null,'${pid}')">${t('bChild')}</button>`}
      ${VIEW||(par&&(byId(par.spouse)||ubPartner(par)))?'':`<button class="ghost" onclick="openEdit(null,null,'${pid}')">${t('bParent')}</button>`}
      ${VIEW||p.isSpouse||sp?'':`<button class="ghost" onclick="openEdit('${pid}');setTimeout(()=>window.fSpouse&&fSpouse.focus(),90)">${t('bSpouse')}</button>`}
    </div>
    <div class="actions sm">
      <button class="ghost" onclick="ubSetMe('${pid}')">${ubMe===p.id?t('bNotMe'):t('bIsMe')}</button>
      ${p.isSpouse?'':`<button class="ghost" onclick="ubFocusOn('${pid}')">${t('bBranch')}</button>`}
      <button class="ghost" onclick="ubOpenCons('${pid}')">${t('bCons')}</button>
      ${VIEW?'':`<button class="danger" id="delBtn" onclick="delPerson('${pid}')">${t('bDel')}</button>`}
    </div>`;
  modal.classList.add('show');
}

/* ---------- add / edit form (replaces original) ---------- */
function openEdit(id,parentId,childOf,self){
  const ch=childOf&&byId(childOf);
  const chPar=ch&&ch.parent&&byId(ch.parent);   /* child already has one parent → add the other as that parent's spouse */
  const p=id?byId(id):(chPar?{sex:chPar.sex==='f'?'m':'f',isSpouse:true}:{sex:'m'});pendingPhoto=p.photo||null;
  const par=parentId&&byId(parentId);
  const sp=p.spouse&&byId(p.spouse);
  const hasPar=par||(id&&p.parent&&byId(p.parent));
  mTitle.textContent=id?t('mEdit')+': '+p.name:(par?par.name+t('mChildOf'):ch?ch.name+t('mParentOf'):self?t('mSelf'):t('mNew'));
  const ov=p.ovog??(par?par.ovog:(ch&&!chPar)?ch.ovog:'');
  mBody.innerHTML=`<form id="pf">
    ${id?'':`<p class="relprev" id="pRelPrev"></p>`}
    <div class="photo-row"><div id="pPrev">${ava({...p,name:p.name||'?'})}</div>
      <div><input type="file" accept="image/*" id="pFile" style="display:none"><button type="button" class="ghost" onclick="pFile.click()">${t('choose')}</button></div></div>
    <div class="row"><div><label>${t('fName')}</label><input id="fName" required value="${esc(p.name)}" placeholder="${t('phName')}"></div>
      <div><label>${t('fOvog')}</label><input id="fOvog" value="${esc(ov)}" placeholder="${t('phOvog')}"></div></div>
    <div class="row"><div><label>${t('fBorn')}</label><input id="fBorn" inputmode="numeric" value="${esc(p.born)}" placeholder="1950"></div>
      <div><label>${t('fDied')}</label><input id="fDied" inputmode="numeric" value="${esc(p.died)}"></div>
      <div><label>${t('fSex')}</label><select id="fSex"><option value="m" ${p.sex!=='f'?'selected':''}>${t('male')}</option><option value="f" ${p.sex==='f'?'selected':''}>${t('female')}</option></select></div></div>
    <div class="row"><div><label>${t('fBdate')}</label><input id="fBdate" type="date" value="${esc(p.bdate)}"></div>
      <div><label>${t('fDdate')}</label><input id="fDdate" type="date" value="${esc(p.ddate)}"></div></div>
    <div class="row"><div><label>${t('fPlace')}</label><input id="fPlace" value="${esc(p.place)}" placeholder="${t('phPlace')}"></div>
      <div><label>${t('fJob')}</label><input id="fJob" value="${esc(p.job)}" placeholder="${t('phJob')}"></div></div>
    ${hasPar?`<label>${t('fRel')}</label><select id="fRel"><option value="bio">${t('rBio')}</option><option value="adopt" ${p.rel==='adopt'?'selected':''}>${t('rAdopt')}</option><option value="foster" ${p.rel==='foster'?'selected':''}>${t('rFoster')}</option></select>`:''}
    ${p.isSpouse?'':`<label>${t('fSpouse')}</label><input id="fSpouse" value="${esc(sp?sp.name:'')}">
      <div class="row"><div><label>${t('fMdate')}</label><input id="fMdate" type="date" value="${esc(p.mdate)}"></div>
      <div><label class="chk"><input type="checkbox" id="fSepd" ${p.sepd?'checked':''}> ${t('fSepd')}</label></div></div>`}
    <label>${t('fStory')}</label><textarea id="fStory" placeholder="${t('phStory')}">${esc(p.story)}</textarea>
    <div class="actions"><button type="submit">${t('bSave')}</button><button type="button" class="ghost" onclick="closeModal()">${t('bCancel')}</button></div>
  </form>`;
  const prev=()=>{
    const el=document.getElementById('pRelPrev');if(!el)return;const sex=fSex.value;let txt='';
    if(par)txt=`${par.name} → ${t(sex==='f'?'daughter':'son')}`;
    if(ch)txt=`${ch.name} ← ${t(sex==='f'?'mother':'father')}`;
    if(ubMe&&byId(ubMe)&&(par||ch)){
      const tmp={id:'__tmp',sex,name:'?',parent:par?par.id:null,isSpouse:!!chPar};const old=ch?ch.parent:null,oldSp=chPar?chPar.spouse:null;
      people.push(tmp);if(chPar)chPar.spouse='__tmp';else if(ch)ch.parent='__tmp';
      const r=ubRel(ubMe,'__tmp');
      people=people.filter(x=>x.id!=='__tmp');if(chPar)chPar.spouse=oldSp;else if(ch)ch.parent=old;
      if(r)txt+=` · ${t('forYou')}: ${ubL(r)}`;
    }
    el.textContent=txt;el.style.display=txt?'':'none';
  };
  prev();fSex.onchange=prev;
  pFile.onchange=e=>{const f=e.target.files[0];if(!f)return;resizeImg(f,220,u=>{pendingPhoto=u;pPrev.innerHTML=`<div class="ava"><img src="${u}"></div>`})};
  pf.onsubmit=e=>{e.preventDefault();
    const name=fName.value.trim();if(!name)return;
    const bd=fBdate.value,dd=fDdate.value;
    const d={name,ovog:fOvog.value.trim(),born:fBorn.value.trim()||(bd?bd.slice(0,4):''),died:fDied.value.trim()||(dd?dd.slice(0,4):''),
      sex:fSex.value,place:fPlace.value.trim(),job:fJob.value.trim(),bdate:bd,ddate:dd,story:fStory.value.trim(),photo:pendingPhoto};
    if(document.getElementById('fRel'))d.rel=fRel.value;
    if(document.getElementById('fMdate')){d.mdate=fMdate.value;d.sepd=fSepd.checked}
    let target,changed=[];
    if(id){target=byId(id);changed=Object.keys(d).filter(k=>k!=='photo'&&String(target[k]??'')!==String(d[k]??''));if(target.photo!==d.photo)changed.push('photo');Object.assign(target,d)}
    else{target={id:(chPar?'s':'p')+Date.now()+Math.random().toString(36).slice(2,6),parent:parentId||null,...d};
      if(chPar){target.isSpouse=true;target.parent=null;chPar.spouse=target.id}else if(ch)ch.parent=target.id;
      people.push(target);
      if(self){ubMe=target.id;try{localStorage.setItem('ub-me',ubMe)}catch(e){}}}
    if(!target.isSpouse&&document.getElementById('fSpouse')){
      const sn=fSpouse.value.trim();let s=target.spouse&&byId(target.spouse);
      if(sn&&!s){s={id:'s'+Date.now(),name:sn,isSpouse:true,sex:target.sex==='m'?'f':'m',ovog:''};people.push(s);target.spouse=s.id;changed.push('spouse')}
      else if(sn&&s){if(s.name!==sn)changed.push('spouse');s.name=sn}
      else if(!sn&&s){people=people.filter(x=>x.id!==s.id);target.spouse=null;changed.push('spouse')}
    }
    if(id){if(changed.length)ubLog('edit',name,changed.join(', '))}else ubLog('add',name);
    if(save()){closeModal();renderTree();toast(t('tSaved'))}
  };
  modal.classList.add('show');setTimeout(()=>fName.focus(),50);
}

/* ---------- delete → trash (replaces original) ---------- */
function ubTrash(){const now=Date.now();const L=(ubLS('ub-trash')||[]).filter(x=>now-x.t<30*864e5);ubLS('ub-trash',L);return L}
function delPerson(id){
  if(!delArmed){delArmed=true;toast(t('delConfirm'));document.getElementById('delBtn').textContent='⚠ '+t('bDel');return}
  const root=byId(id);const kill=new Set([id]);let ch=true;
  while(ch){ch=false;people.forEach(p=>{if(!p.isSpouse&&p.parent&&kill.has(p.parent)&&!kill.has(p.id)){kill.add(p.id);ch=true}})}
  people.forEach(p=>{if(kill.has(p.id)&&p.spouse)kill.add(p.spouse)});
  const fix=[];
  people.forEach(p=>{if(p.spouse&&kill.has(p.spouse)&&!kill.has(p.id)){fix.push([p.id,p.spouse]);p.spouse=null}});
  people.forEach(p=>{if(p.parent&&kill.has(p.parent)&&!kill.has(p.id)){fix.push(['P',p.id,p.parent]);p.parent=null}});
  const items=people.filter(p=>kill.has(p.id));
  const L=ubTrash();L.unshift({t:Date.now(),n:root?root.name:'?',items,fix});ubLS('ub-trash',L.slice(0,40));
  ubLog('del',root?root.name:'?',items.length>1?items.length+' '+t('people'):'');
  if(ubFocus&&kill.has(ubFocus))ubFocus=null;
  people=people.filter(p=>!kill.has(p.id));save();closeModal();renderTree();toast(t('tDeleted'));
}
function ubOpenTrash(){
  const L=ubTrash();mTitle.textContent=t('trashH');
  mBody.innerHTML=`<p class="pctl">${t('trashNote')}</p>${L.length?`<ul class="hlist">${L.map((x,i)=>`<li><div><b>${esc(x.n)}</b> · ${x.items.length} ${t('people')}<br><small>${new Date(x.t).toLocaleString()} · ${30-Math.floor((Date.now()-x.t)/864e5)} ${t('daysLeft')}</small></div>${VIEW?'':`<button class="ghost" onclick="ubRestore(${i})">${t('bRestore')}</button>`}</li>`).join('')}</ul>`:`<p class="mut">${t('trashNone')}</p>`}`;
  modal.classList.add('show');
}
function ubRestore(i){
  const L=ubTrash(),x=L[i];if(!x)return;
  x.items.forEach(p=>{if(!byId(p.id))people.push(p)});
  x.fix.forEach(f=>{if(f[0]==='P'){const p=byId(f[1]);if(p&&!p.parent&&byId(f[2]))p.parent=f[2];return}const p=byId(f[0]);if(p&&!p.spouse&&byId(f[1]))p.spouse=f[1]});
  L.splice(i,1);ubLS('ub-trash',L);ubLog('restore',x.n);
  save();renderTree();toast(t('tRestored'));ubOpenTrash();
}
function ubOpenHist(){
  const L=ubLS('ub-log')||[];mTitle.textContent=t('histH');
  const A={add:'aAdd',edit:'aEdit',del:'aDel',restore:'aRestore',import:'aImport'};
  mBody.innerHTML=`<p class="pctl">${t('histNote')}</p>${L.length?`<ul class="hlist">${L.slice(0,120).map(x=>`<li><div><b>${esc(x.n)}</b> — ${t(A[x.a]||x.a)}${x.f?` <small>(${esc(x.f)})</small>`:''}<br><small>${new Date(x.t).toLocaleString()}${x.w?' · '+esc(x.w):''}</small></div></li>`).join('')}</ul>`:`<p class="mut">${t('histNone')}</p>`}`;
  modal.classList.add('show');
}

/* ---------- consanguinity check ---------- */
function ubCons(aId,bId){
  const a=byId(aId),b=byId(bId);if(!a||!b)return null;
  const MA=ubAncMap(a),MB=ubAncMap(b);
  const com=[...MA.keys()].filter(k=>MB.has(k));
  const close=com.filter(k=>!com.some(c=>c!==k&&ubAncMap(byId(c)).has(k)));
  const list=close.map(k=>({p:byId(k),up:MA.get(k).length-1,dn:MB.get(k).length-1,pa:MA.get(k),pb:MB.get(k)}))
    .sort((x,y)=>(x.up+x.dn)-(y.up+y.dn)||Math.max(x.up,x.dn)-Math.max(y.up,y.dn));
  const r=Math.min(1,list.reduce((s,x)=>s+Math.pow(.5,x.up+x.dn),0));
  return {list,r,F:r/2};
}
function ubOpenCons(aId,bId){
  aId=aId||ubMe||'';
  const opts=sel=>people.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||'')).map(p=>`<option value="${esc(p.id)}"${p.id===sel?' selected':''}>${esc(p.name)}${p.born?' ('+esc(p.born)+')':''}</option>`).join('');
  mTitle.textContent=t('cH');
  mBody.innerHTML=`<div class="ctabs"><button class="on">${t('xTab1')}</button><button class="ghost" onclick="ubOpenCompare()">${t('xTab2')}</button></div><p class="pctl">${t('cIntro')}</p>
    <div class="row"><div><label>${t('cA')}</label><select id="cSelA"><option value="">—</option>${opts(aId)}</select></div>
    <div><label>${t('cB')}</label><select id="cSelB"><option value="">—</option>${opts(bId||'')}</select></div></div>
    <div id="cOut"></div>`;
  const run=()=>{const A=cSelA.value,B=cSelB.value,o=document.getElementById('cOut');
    if(!A||!B){o.innerHTML='';return}
    if(A===B){o.innerHTML=`<p class="mut pctl">${t('cSame')}</p>`;return}
    o.innerHTML=ubConsHTML(A,B)};
  cSelA.onchange=run;cSelB.onchange=run;run();
  modal.classList.add('show');
}
function ubConsHTML(A,B){
    const c=ubCons(A,B),pa=byId(A),pb=byId(B);let html='';const o={set innerHTML(v){html=v}};
    (()=>{
    if(!c.list.length){o.innerHTML=`<div class="cres ok"><b>${t('cNone')}</b><p>${t('cNoneP')}</p></div><p class="cnote2">${t('cNote')}</p>`;return}
    const x=c.list[0],g=Math.max(x.up,x.dn);
    const lv=x.up===0||x.dn===0?['bad','cDirect']:g<=2?['bad','cClose']:g<=9?['warn','cNine']:['ok','cFar'];
    const rel=ubRel(A,B);
    const chain=path=>path.slice().reverse().map((p,i)=>`<span class="cch${i===0?' a':''}">${esc(p.name)}</span>`).join('<i>↓</i>');
    o.innerHTML=`<div class="cres ${lv[0]}"><b>${t(lv[1])}</b><p>${t(lv[1]+'P')}</p></div>
      <div class="cgrid2"><div><span>${t('cRel')}</span><b>${rel?esc(ubL(rel)):'—'}</b></div>
        <div><span>${t('cR')}</span><b>${(c.r*100).toFixed(c.r<.01?2:1)}%</b></div>
        <div><span>${t('cF')}</span><b>${c.F.toFixed(4)}</b></div></div>
      <label>${t('cAnc')}: ${c.list.slice(0,2).map(y=>esc(y.p.name)).join(' & ')}</label>
      <div class="cpaths"><div><small>${esc(pa.name)} — ${x.up} ${t('cUp')}</small>${chain(x.pa)}</div><div><small>${esc(pb.name)} — ${x.dn} ${t('cUp')}</small>${chain(x.pb)}</div></div>
      <p class="cnote2">${t('cNote')} <a class="lnk" href="#post1" onclick="closeModal()">${t('cRead')}</a></p>`;
    })();
    return html;
}

/* ---------- homeland map ---------- */
const UB_AIM=[['Улаанбаатар','Ulaanbaatar',['улаанбаатар','улсынхот','уб','ulaanbaatar','ulanbator','ub']],['Баян-Өлгий','Bayan-Ölgii',['баянөлгий','bayanölgii','bayanolgii','bayan-ulgii','bayanulgii']],
 ['Говь-Алтай','Govi-Altai',['говьалтай','govialtai','gobialtai']],['Дорноговь','Dornogovi',['дорноговь','dornogovi']],['Өмнөговь','Ömnögovi',['өмнөговь','ömnögovi','omnogovi','umnugovi']],
 ['Дундговь','Dundgovi',['дундговь','dundgovi']],['Говьсүмбэр','Govisumber',['говьсүмбэр','govisumber','govisümber']],['Өвөрхангай','Övörkhangai',['өвөрхангай','övörkhangai','uvurkhangai','ovorkhangai']],
 ['Архангай','Arkhangai',['архангай','arkhangai']],['Баянхонгор','Bayankhongor',['баянхонгор','bayankhongor']],['Сүхбаатар','Sükhbaatar',['сүхбаатар','sükhbaatar','sukhbaatar']],
 ['Дархан-Уул','Darkhan-Uul',['дархан','darkhan']],['Орхон','Orkhon',['орхон','эрдэнэт','orkhon','erdenet']],['Хөвсгөл','Hovsgel',['хөвсгөл','khövsgöl','khuvsgul','hovsgol','khovsgol']],
 ['Сэлэнгэ','Selenge',['сэлэнгэ','selenge']],['Булган','Bulgan',['булган','bulgan']],['Завхан','Zavkhan',['завхан','zavkhan']],['Ховд','Khovd',['ховд','khovd','hovd']],
 ['Увс','Uvs',['увс','uvs']],['Хэнтий','Khentii',['хэнтий','khentii','hentii']],['Дорнод','Dornod',['дорнод','dornod']],['Төв','Töv',['төв','töv','tuv','tov']]];
function ubAimag(place){
  const parts=String(place||'').toLowerCase().split(/[,;/]/).map(x=>x.replace(/[\s\-.]/g,'')).filter(Boolean);
  for(const part of parts)for(const a of UB_AIM)if(a[2].some(k=>part===k||(k.length>3&&part.startsWith(k))))return a;
  return null;
}
function ubPlaces(){const m={};people.forEach(p=>{const a=ubAimag(p.place);if(a)(m[a[1]]=m[a[1]]||{a,ps:[]}).ps.push(p)});return m}
function ubMapSVG(m,big){
  if(typeof MAP==='undefined')return '';
  const mx=Math.max(1,...Object.values(m).map(v=>v.ps.length));
  let h='';for(const [n,d] of Object.entries(MAP.paths)){const v=m[n],k=v?v.ps.length:0;
    const fill=k?`rgba(184,134,43,${.3+.7*k/mx})`:'#efe4cf';
    h+=`<path d="${d}" fill="${fill}" stroke="#9c8569" stroke-width="${big?1:1.4}" ${k?`class="ubaim" onclick="ubMapPick('${n}')"`:''}><title>${esc(v?(lang==='en'?v.a[1]:v.a[0])+' · '+k:n)}</title></path>`}
  return `<svg viewBox="0 0 ${MAP.W} ${MAP.H}" class="ubmap" role="img" aria-label="${t('mapH')}">${h}</svg>`;
}
function ubMapBox(){
  const m=ubPlaces(),rows=Object.values(m).sort((a,b)=>b.ps.length-a.ps.length);
  if(!rows.length)return `<div class="sbox"><h4>${t('mapH')}</h4><p class="mut pctl">${t('mapNone')}</p></div>`;
  return `<div class="sbox"><h4>${t('mapH')}</h4><div onclick="ubOpenMap()" style="cursor:pointer">${ubMapSVG(m)}</div>
    <ul class="clist">${rows.slice(0,4).map(r=>`<li>${esc(lang==='en'?r.a[1]:r.a[0])}<span>${r.ps.length}</span></li>`).join('')}</ul>
    <button class="linkbtn" style="margin-top:8px" onclick="ubOpenMap()">${t('mapBig')}</button></div>`;
}
function ubOpenMap(sel){
  const m=ubPlaces(),rows=Object.values(m).sort((a,b)=>b.ps.length-a.ps.length);
  mTitle.textContent=t('mapH');
  const list=rows.filter(r=>!sel||r.a[1]===sel).map(r=>`<div class="maprow"><b>${esc(lang==='en'?r.a[1]:r.a[0])} <span>${r.ps.length}</span></b>
    <div>${r.ps.sort((x,y)=>(+x.born||9999)-(+y.born||9999)).map(p=>`<a class="lnk" onclick="openView('${esc(p.id)}')">${esc(p.name)}${p.born?' ('+esc(p.born)+')':''}</a>`).join(' · ')}</div></div>`).join('');
  mBody.innerHTML=`${ubMapSVG(m,1)}${sel?`<p><button class="linkbtn" onclick="ubOpenMap()">← ${t('mapAll')}</button></p>`:''}<div class="maplist">${list||`<p class="mut pctl">${t('mapNone')}</p>`}</div>`;
  modal.classList.add('show');
}
function ubMapPick(n){ubOpenMap(n)}

/* ---------- compare with a partner's tree ---------- */
let ubOther=null;
function ubNorm(s){return String(s||'').toLowerCase().replace(/[\s\-.,'’]/g,'')}
function ubMerged(other){
  const mine=people.map(p=>({...p}));const byM=Object.fromEntries(mine.map(p=>[p.id,p]));
  const map={},matches=[];
  other.forEach(o=>{
    const m=mine.find(p=>ubNorm(p.name)&&ubNorm(p.name)===ubNorm(o.name)&&(p.sex==='f')===(o.sex==='f')&&
      ((p.born&&o.born)?String(p.born)===String(o.born):(ubNorm(p.ovog)&&ubNorm(p.ovog)===ubNorm(o.ovog))));
    if(m&&!matches.some(x=>x[0]===m)){map[o.id]=m.id;matches.push([m,o])}else map[o.id]='x:'+o.id;
  });
  const add=other.filter(o=>map[o.id].startsWith('x:')).map(o=>({...o,id:map[o.id],parent:o.parent&&map[o.parent]||null,spouse:o.spouse&&map[o.spouse]||null}));
  /* the partner may know more ancestors of a shared person */
  matches.forEach(([m,o])=>{const mm=byM[m.id];if(!mm.parent&&o.parent&&map[o.parent])mm.parent=map[o.parent];if(!mm.spouse&&o.spouse&&map[o.spouse])mm.spouse=map[o.spouse]});
  return {all:mine.concat(add),map,matches};
}
function ubOpenCompare(){
  mTitle.textContent=t('cH');
  mBody.innerHTML=`<div class="ctabs"><button class="ghost" onclick="ubOpenCons()">${t('xTab1')}</button><button class="on">${t('xTab2')}</button></div>
    <p class="pctl">${t('xIntro')}</p>
    <label>${t('xLink')}</label><div class="xrow"><input id="xLink" placeholder="${t('xLinkPh')}" inputmode="url"><button onclick="ubLoadOther()">${t('xLoad')}</button></div>
    <p class="pctl" style="text-align:center">— ${t('xOr')} —</p>
    <input type="file" id="xFile" accept=".ged,.gedcom,.json,text/plain,application/json" style="display:none"><button class="ghost" style="width:100%" onclick="xFile.click()">${t('xFile')}</button>
    <div id="xOut"></div><p class="cnote2">${t('xPrivate')}</p>`;
  xFile.onchange=()=>{const f=xFile.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const txt=String(r.result);let arr=null;
    try{arr=/^\s*\[/.test(txt)?JSON.parse(txt):ubGedParse(txt)}catch(e){arr=null}ubSetOther(arr)};r.readAsText(f)};
  modal.classList.add('show');
  if(ubOther)ubSetOther(ubOther);
}
async function ubLoadOther(){
  const v=(document.getElementById('xLink').value||'').trim();let uid=null;
  try{uid=new URL(v).searchParams.get('view')}catch(e){uid=/^[A-Za-z0-9]{20,}$/.test(v)?v:null}
  if(!uid||!window.ubGetShared){toast(t('xBad'));return}
  try{ubSetOther(await window.ubGetShared(uid))}catch(e){console.warn(e);ubSetOther(null)}
}
function ubSetOther(arr){
  const out=document.getElementById('xOut');
  if(!Array.isArray(arr)||!arr.length){ubOther=null;if(out)out.innerHTML=`<p class="mut pctl">${t('xBad')}</p>`;return}
  ubOther=arr.filter(p=>p&&p.id&&p.name);
  const opt=(list,sel)=>list.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||'')).map(p=>`<option value="${esc(p.id)}"${p.id===sel?' selected':''}>${esc(p.name)}${p.born?' ('+esc(p.born)+')':''}</option>`).join('');
  out.innerHTML=`<p class="xok">✓ ${ubOther.length} ${t('xLoaded')}</p>
    <div class="row"><div><label>${t('xMe')}</label><select id="xA"><option value="">—</option>${opt(people,ubMe)}</select></div>
    <div><label>${t('xPick')}</label><select id="xB"><option value="">—</option>${opt(ubOther,'')}</select></div></div><div id="xRes"></div>`;
  const run=()=>{const A=xA.value,B=xB.value,r=document.getElementById('xRes');if(!A||!B){r.innerHTML='';return}
    const M=ubMerged(ubOther),Bid=M.map[B];const keep=people;let html='';
    try{people=M.all;
      html=A===Bid?`<p class="mut pctl">${t('cSame')}</p>`:ubConsHTML(A,Bid);
      const pa=byId(A),pb=byId(Bid);
      if(pa&&pb&&pa.ovog&&ubNorm(pa.ovog)===ubNorm(pb.ovog))html+=`<p class="xnote">${esc(t('xSameOvog')).replace('{o}',esc(pa.ovog))}</p>`;
    }finally{people=keep}
    html+=`<label>${t('xMatch')}</label>`+(M.matches.length?`<ul class="xm">${M.matches.map(([m])=>`<li>${esc(m.name)}${m.born?' · '+esc(m.born):''}${m.ovog?' · '+esc(m.ovog):''}</li>`).join('')}</ul>`:`<p class="mut pctl">${t('xNoMatch')}</p>`);
    r.innerHTML=html};
  xA.onchange=run;xB.onchange=run;run();
}

/* ---------- Instagram story card ---------- */
const UB_GEN_MN=['би','аав ээж','өвөө эмээ','элэнц','хуланц','улуунц','өлөнц'];
const UB_GEN_EN=['me','parents','grandparents','great','2× great','3× great','4× great'];
let ubStoryBlob=null,ubStoryOpt={name:false,dark:false};
function ubStoryData(){
  const me=byId(ubMe);
  let gens=0;const M=ubAncMap(me);M.forEach(pa=>{gens=Math.max(gens,pa.length)});
  const anc=[...M.values()].map(pa=>pa[pa.length-1]);
  const oc={};anc.forEach(p=>{if(p.ovog)oc[p.ovog]=(oc[p.ovog]||0)+1});
  const ovog=me.isSpouse?(me.ovog||''):(me.ovog||Object.keys(oc).sort((a,b)=>oc[b]-oc[a])[0]||'');
  const yrs=anc.map(p=>+p.born).filter(Boolean);
  return {me,gens,ovog,count:people.length,y0:yrs.length?Math.min(...yrs):null,clans:new Set(people.map(p=>p.ovog).filter(Boolean)).size};
}
async function ubStoryDraw(){
  const d=ubStoryData(),en=lang==='en',dk=ubStoryOpt.dark;
  const C={bg:dk?'#2f241d':'#ece6db',bg2:dk?'#3a2a20':'#f6eedf',ink:dk?'#f3ece0':'#2f241d',soft:dk?'#c9b79c':'#6b5747',gold:'#b8862b',gold2:dk?'#f1c56a':'#b8862b',acc:dk?'#f1c56a':'#8b3a2b',dot:dk?'#5a4536':'#d8c9ae'};
  try{await Promise.all(['600 120px "Playfair Display"','italic 500 60px "Cormorant Garamond"','500 30px "Oswald"'].map(f=>document.fonts.load(f)))}catch(e){}
  const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  /* paper */
  x.fillStyle=C.bg;x.fillRect(0,0,W,H);
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<5000;i++){x.fillStyle=dk?`rgba(255,240,220,${rnd()*.035})`:`rgba(90,60,30,${rnd()*.05})`;x.fillRect(rnd()*W,rnd()*H,1+rnd()*2,1+rnd()*2)}
  /* frame */
  x.strokeStyle=C.gold;x.globalAlpha=.6;x.lineWidth=2;x.strokeRect(48,48,W-96,H-96);
  x.setLineDash([8,8]);x.globalAlpha=.45;x.strokeRect(62,62,W-124,H-124);x.setLineDash([]);x.globalAlpha=1;
  const T=(txt,y,font,col,al='center',ls=0)=>{x.font=font;x.fillStyle=col;x.textAlign=al;if('letterSpacing' in x)x.letterSpacing=ls+'px';x.fillText(txt,al==='center'?W/2:al==='left'?110:W-110,y);if('letterSpacing' in x)x.letterSpacing='0px'};
  const star=(cx,cy,r,col)=>{x.fillStyle=col;x.beginPath();for(let i=0;i<8;i++){const a=Math.PI/4*i-Math.PI/2,rr=i%2?r*.28:r;x.lineTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a))}x.closePath();x.fill()};
  /* header */
  T('UGAA MEDIYE  ·  UGIIN BICHIG',150,'500 28px "Oswald", sans-serif',C.acc,'center',8);
  x.fillStyle=C.gold;for(let i=0;i<9;i++){x.beginPath();x.arc(W/2-120+i*30,190,4,0,7);x.fill()}
  /* headline */
  const nm=ubStoryOpt.name&&d.me.name?d.me.name:'';
  let y=330;
  if(nm){T(nm,y,'italic 500 64px "Cormorant Garamond", serif',C.soft);y+=90}
  T(en?'I know':'Би',y,'italic 500 78px "Cormorant Garamond", serif',C.ink);y+=150;
  if(d.ovog){
    let fs=130;x.font=`600 ${fs}px "Playfair Display", serif`;while(x.measureText(d.ovog).width>W-200&&fs>60){fs-=6;x.font=`600 ${fs}px "Playfair Display", serif`}
    if(en){T('my',y-30,'italic 500 64px "Cormorant Garamond", serif',C.soft);y+=40}
    T(d.ovog,y+20,`600 ${fs}px "Playfair Display", serif`,C.ink);y+=110;
    T(en?'clan’s':'овгийн',y,'italic 500 70px "Cormorant Garamond", serif',C.soft);y+=40;
  }
  /* big number */
  y+=250;T(String(d.gens),y,'600 330px "Playfair Display", serif',C.acc);
  y+=110;T(en?'generations':'үеэ мэднэ',y,'italic 500 92px "Cormorant Garamond", serif',C.ink);
  /* seven-generation ladder */
  y+=110;const n=7,gap=118,x0=W/2-gap*3;
  x.strokeStyle=C.gold;x.lineWidth=3;x.globalAlpha=.6;x.beginPath();x.moveTo(x0,y);x.lineTo(x0+gap*6,y);x.stroke();x.globalAlpha=1;
  for(let i=0;i<n;i++){const cx=x0+gap*i,on=i<d.gens;
    x.beginPath();x.arc(cx,y,on?34:28,0,7);x.fillStyle=on?(dk?'#f1c56a':'#3a2a20'):C.bg;x.fill();x.lineWidth=3;x.strokeStyle=on?C.gold:C.dot;x.stroke();
    if(on)star(cx,y,20,dk?'#3a2a20':'#f1c56a');
    x.textAlign='center';x.font='500 21px "Oswald", sans-serif';x.fillStyle=on?C.ink:C.soft;x.fillText((en?UB_GEN_EN:UB_GEN_MN)[i],cx,y+78);
  }
  y+=150;T(en?'of seven generations':'долоон үеэс',y,'500 26px "Oswald", sans-serif',C.soft,'center',6);
  /* stats */
  y+=90;const st=[[d.count,en?'people':'хүн'],[d.y0||'—',en?'earliest year':'хамгийн эрт он'],[d.clans,en?'clans':'овог']];
  const bw=270,bx=W/2-bw*1.5;
  st.forEach(([v,l],i)=>{const cx=bx+bw*i+bw/2;
    if(i){x.strokeStyle=C.dot;x.lineWidth=2;x.beginPath();x.moveTo(bx+bw*i,y-10);x.lineTo(bx+bw*i,y+110);x.stroke()}
    x.textAlign='center';x.font='600 72px "Playfair Display", serif';x.fillStyle=C.acc;x.fillText(String(v),cx,y+65);
    x.font='500 22px "Oswald", sans-serif';x.fillStyle=C.soft;if('letterSpacing' in x)x.letterSpacing='3px';x.fillText(l.toUpperCase(),cx,y+108);if('letterSpacing' in x)x.letterSpacing='0px'});
  /* CTA card */
  const cy=H-330;x.fillStyle=dk?'#f1c56a':'#3a2a20';
  const rr=(X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()};
  rr(130,cy,W-260,190,26);x.fill();
  const ci=dk?'#2f241d':'#f3ece0';
  x.textAlign='center';x.fillStyle=ci;x.font='italic 500 58px "Cormorant Garamond", serif';x.fillText(en?'How many do you know?':'Чи хэдэн үеэ мэдэх вэ?',W/2,cy+82);
  x.font='500 30px "Oswald", sans-serif';x.fillStyle=dk?'#8b3a2b':'#f1c56a';if('letterSpacing' in x)x.letterSpacing='4px';x.fillText('UGAAMEDIYE.GITHUB.IO',W/2,cy+145);if('letterSpacing' in x)x.letterSpacing='0px';
  T('@ugaa.mediye',H-90,'500 32px "Oswald", sans-serif',C.acc,'center',4);
  star(170,260,26,C.gold2);star(W-170,700,20,C.gold2);star(140,1530,16,C.gold2);star(W-150,1420,22,C.gold2);
  return new Promise(r=>cv.toBlob(b=>r(b),'image/png'));
}
async function ubOpenStory(){
  if(!ubMe||!byId(ubMe)){toast(t('stNeed'));return}
  mTitle.textContent=t('stH');
  mBody.innerHTML=`<div class="stbox"><div class="stprev" id="stPrev"><span>…</span></div><div class="stside">
    <label class="chk2"><input type="checkbox" id="stName" ${ubStoryOpt.name?'checked':''}> ${t('stName')}</label>
    <label class="chk2"><input type="checkbox" id="stDark" ${ubStoryOpt.dark?'checked':''}> ${t('stDark')}</label>
    <div class="actions" style="flex-direction:column"><button id="stShareB" onclick="ubStoryShare()">${t('stShare')}</button><button class="ghost" onclick="ubStorySave()">${t('stSave')}</button></div>
    <p class="pctl">${t('stHint')}</p></div></div>`;
  modal.classList.add('show');
  const redraw=async()=>{ubStoryOpt={name:stName.checked,dark:stDark.checked};ubStoryBlob=await ubStoryDraw();
    const u=URL.createObjectURL(ubStoryBlob);const el=document.getElementById('stPrev');if(el)el.innerHTML=`<img src="${u}" alt="">`};
  stName.onchange=redraw;stDark.onchange=redraw;redraw();
}
function ubStoryFile(){return new File([ubStoryBlob],'ugaa-mediye-story.png',{type:'image/png'})}
async function ubStoryShare(){
  if(!ubStoryBlob)return;const f=ubStoryFile();
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:'@ugaa.mediye ✦ ugaamediye.github.io'});return}catch(e){if(e&&e.name==='AbortError')return}}
  ubStorySave();
}
function ubStorySave(){if(!ubStoryBlob)return;const a=document.createElement('a');a.href=URL.createObjectURL(ubStoryBlob);a.download='ugaa-mediye-story.png';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);toast(t('stSaved'))}

/* ---------- GEDCOM ---------- */
const UB_MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
function ubGDate(full,y){if(full){const[a,b,c]=full.split('-');return `${+c} ${UB_MON[+b-1]} ${a}`}return y||''}
function ubGedOut(){
  if(!people.length)return;
  const ix={};people.forEach((p,i)=>ix[p.id]='@I'+(i+1)+'@');
  const L=['0 HEAD','1 SOUR UGAA_MEDIYE','2 NAME Ugaa Mediye — Ugiin Bichig','1 GEDC','2 VERS 5.5.1','2 FORM LINEAGE-LINKED','1 CHAR UTF-8'];
  const fams=[];
  people.filter(p=>!p.isSpouse).forEach(p=>{
    const kids=people.filter(c=>c.parent===p.id),sp=p.spouse&&byId(p.spouse);
    if(!kids.length&&!sp)return;
    fams.push({id:'@F'+(fams.length+1)+'@',a:p,b:sp,kids});
  });
  const famS={},famC={};
  fams.forEach(f=>{[f.a,f.b].filter(Boolean).forEach(x=>(famS[x.id]=famS[x.id]||[]).push(f.id));f.kids.forEach(k=>famC[k.id]=f.id)});
  people.forEach(p=>{
    L.push(`0 ${ix[p.id]} INDI`,`1 NAME ${(p.name||'').replace(/\//g,'')} /${(p.ovog||'').replace(/\//g,'')}/`,`1 SEX ${p.sex==='f'?'F':'M'}`);
    if(p.born||p.bdate||p.place){L.push('1 BIRT');const dt=ubGDate(p.bdate,p.born);if(dt)L.push('2 DATE '+dt);if(p.place)L.push('2 PLAC '+p.place)}
    if(p.died||p.ddate){L.push('1 DEAT');const dt=ubGDate(p.ddate,p.died);if(dt)L.push('2 DATE '+dt)}
    if(p.job)L.push('1 OCCU '+p.job);
    if(p.story){const s=p.story.split('\n');L.push('1 NOTE '+s[0]);s.slice(1).forEach(x=>L.push('2 CONT '+x))}
    if(famC[p.id]){L.push('1 FAMC '+famC[p.id]);if(p.rel==='adopt')L.push('2 PEDI adopted');else if(p.rel==='foster')L.push('2 PEDI foster')}
    (famS[p.id]||[]).forEach(f=>L.push('1 FAMS '+f));
  });
  fams.forEach(f=>{
    L.push(`0 ${f.id} FAM`);
    const h=[f.a,f.b].filter(Boolean);
    const hus=h.find(x=>x.sex!=='f'),wif=h.find(x=>x.sex==='f'&&x!==hus);
    if(hus)L.push('1 HUSB '+ix[hus.id]);if(wif)L.push('1 WIFE '+ix[wif.id]);
    if(f.b&&f.a.mdate)L.push('1 MARR','2 DATE '+ubGDate(f.a.mdate));
    if(f.b&&f.a.sepd)L.push('1 DIV Y');
    f.kids.forEach(k=>L.push('1 CHIL '+ix[k.id]));
  });
  L.push('0 TRLR');
  ubDownload((ubFamName()||'ugiin-bichig')+'.ged',L.join('\r\n'),'text/plain;charset=utf-8');
}
function ubGParseDate(s){
  s=(s||'').trim().toUpperCase().replace(/^(ABT|EST|CAL|BEF|AFT)\s+/,'');
  const m=s.match(/^(\d{1,2})\s+([A-Z]{3})\s+(\d{3,4})$/);
  if(m){const mo=UB_MON.indexOf(m[2])+1;if(mo)return {y:m[3],full:`${m[3].padStart(4,'0')}-${String(mo).padStart(2,'0')}-${m[1].padStart(2,'0')}`}}
  const y=s.match(/(\d{4})/);return {y:y?y[1]:'',full:''};
}
function ubGedParse(txt){
  const recs={};let cur=null,l1=null,l2=null;
  txt.replace(/^﻿/,'').split(/\r?\n/).forEach(line=>{
    const m=line.match(/^\s*(\d+)\s+(@[^@]+@\s+)?(\w+)\s?(.*)$/);if(!m)return;
    const lv=+m[1],xref=m[2]&&m[2].trim(),tag=m[3],val=m[4]||'';
    if(lv===0){cur=xref&&(tag==='INDI'||tag==='FAM')?(recs[xref]={type:tag,tags:[]}):null;return}
    if(!cur)return;
    if(lv===1){l1={tag,val,sub:[]};cur.tags.push(l1)}
    else if(lv===2&&l1){l2={tag,val};l1.sub.push(l2)}
    if(lv===2&&l1&&(tag==='CONT'||tag==='CONC'))l1.val+=(tag==='CONT'?'\n':'')+val;
  });
  const P={},famc={};
  Object.entries(recs).filter(([,r])=>r.type==='INDI').forEach(([x,r],i)=>{
    const g=k=>r.tags.find(q=>q.tag===k),sub=(q,k)=>q&&(q.sub.find(s=>s.tag===k)||{}).val;
    const nm=(g('NAME')||{}).val||'';const sm=nm.match(/\/([^\/]*)\//);
    const p={id:'g'+(i+1)+Date.now().toString(36),name:nm.replace(/\/[^\/]*\//,'').trim()||(sm?sm[1]:'?'),ovog:sm?sm[1].trim():'',sex:(g('SEX')||{}).val==='F'?'f':'m',parent:null};
    const b=g('BIRT'),d=g('DEAT');
    if(b){const dt=ubGParseDate(sub(b,'DATE'));p.born=dt.y;if(dt.full)p.bdate=dt.full;const pl=sub(b,'PLAC');if(pl)p.place=pl}
    if(d){const dt=ubGParseDate(sub(d,'DATE'));p.died=dt.y||'?';if(dt.full)p.ddate=dt.full}
    if(g('OCCU'))p.job=g('OCCU').val;
    const notes=r.tags.filter(q=>q.tag==='NOTE'&&!q.val.startsWith('@')).map(q=>q.val);if(notes.length)p.story=notes.join('\n');
    const fc=g('FAMC');if(fc){famc[x]={f:fc.val,pedi:(sub(fc,'PEDI')||'').toLowerCase()}}
    P[x]=p;
  });
  Object.values(recs).filter(r=>r.type==='FAM').forEach(r=>{
    const v=k=>(r.tags.find(q=>q.tag===k)||{}).val;
    const h=P[v('HUSB')],w=P[v('WIFE')];
    const hx=v('HUSB'),wx=v('WIFE');
    let blood=h,other=w,bx=hx,ox=wx;
    if(!h||(w&&famc[wx]&&!famc[hx])){blood=w;other=h;bx=wx;ox=hx}
    if(!blood)return;
    if(other&&!blood.spouse&&!other.isSpouse&&!other.spouse){other.isSpouse=true;blood.spouse=other.id;
      const mr=r.tags.find(q=>q.tag==='MARR');if(mr){const dt=ubGParseDate((mr.sub.find(s=>s.tag==='DATE')||{}).val);if(dt.full)blood.mdate=dt.full}
      if(r.tags.find(q=>q.tag==='DIV'))blood.sepd=true}
    r.tags.filter(q=>q.tag==='CHIL').forEach(q=>{const c=P[q.val];if(!c||c.parent)return;c.parent=blood.id;
      const pe=famc[q.val]&&famc[q.val].pedi;if(pe==='adopted')c.rel='adopt';else if(pe==='foster')c.rel='foster'});
  });
  return Object.values(P);
}
let ubGedPending=null,ubGedArm=false;
function ubGedIn(){
  let inp=document.getElementById('ubGedFile');
  if(!inp){inp=document.createElement('input');inp.type='file';inp.accept='.ged,.gedcom,text/plain';inp.id='ubGedFile';inp.style.display='none';document.body.appendChild(inp);
    inp.onchange=()=>{const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{
      try{const arr=ubGedParse(String(r.result));if(!arr.length)throw 0;ubGedPending=arr;
        if(people.length){ubGedArm=true;toast(t('gedConfirm'));ubGedConfirmBtn()}else ubGedApply()}
      catch(e){console.warn(e);toast(t('gedBad'))}
      inp.value=''};r.readAsText(f)}}
  if(ubGedArm&&ubGedPending){ubGedApply();return}
  inp.click();
}
function ubGedConfirmBtn(){const b=document.querySelector('[data-i="bGedIn"]');if(b)b.textContent='⚠ '+t('bGedIn');setTimeout(()=>{ubGedArm=false;ubGedPending=null;if(b)b.textContent=t('bGedIn')},6000)}
function ubGedApply(){
  people=ubGedPending;ubGedPending=null;ubGedArm=false;ubFocus=null;
  ubLog('import',people.length+' '+t('people'));save();renderTree();toast(people.length+' '+t('gedOk'));
  const b=document.querySelector('[data-i="bGedIn"]');if(b)b.textContent=t('bGedIn');
}

/* ---------- calendar (.ics) ---------- */
function ubIcs(){
  const ev=ubEvents();if(!ev.length){toast(t('icsNone'));return}
  const st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ugaa Mediye//Ugiin Bichig//MN','CALSCALE:GREGORIAN'];
  ev.forEach((e,i)=>{
    const y=Math.max(1970,+e.src.slice(0,4)||1970),dt=`${y}${String(e.m).padStart(2,'0')}${String(e.d).padStart(2,'0')}`;
    const title=`${e.p.name} — ${t(e.k)}`.replace(/[,;]/g,' ');
    L.push('BEGIN:VEVENT',`UID:ub-${e.k}-${e.p.id}-${i}@ugaamediye`,`DTSTAMP:${st}`,`DTSTART;VALUE=DATE:${dt}`,'RRULE:FREQ=YEARLY',`SUMMARY:${title}`,
      'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${title}`,'TRIGGER:-P1D','END:VALARM','END:VEVENT');
  });
  L.push('END:VCALENDAR');
  ubDownload('ugiin-bichig-odruud.ics',L.join('\r\n'),'text/calendar;charset=utf-8');
}

/* ---------- printable family book ---------- */
function ubBook(){
  if(!people.length)return;
  const w=window.open('','_blank');if(!w){toast(t('popBlock'));return}
  const fam=ubFamName(),en=lang==='en';
  const blood=people.filter(p=>!p.isSpouse);
  const gens={};blood.forEach(p=>{const g=ubDepth(p);(gens[g]=gens[g]||[]).push(p)});
  const num={};let n=0;
  Object.keys(gens).sort((a,b)=>a-b).forEach(g=>{gens[g].sort((a,b)=>(+a.born||9999)-(+b.born||9999));gens[g].forEach(p=>{num[p.id]=++n;if(p.spouse&&byId(p.spouse))num[p.spouse]=n+'a'})});
  const roman=i=>['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i]||i;
  const outline=p=>{if(p.isSpouse){const P=ubPartner(p);return `<li><b>${esc(p.name)}</b> <span>${years(p)}</span>${P?` — ${esc(P.name)} ↪`:''}</li>`}
    const kids=people.filter(c=>c.parent===p.id).sort((a,b)=>(+a.born||9999)-(+b.born||9999));const sp=p.spouse&&byId(p.spouse);
    return `<li><b>${esc(p.name)}</b> <span>${years(p)}</span>${sp?` &amp; ${esc(sp.name)}`:''}${kids.length?`<ul>${kids.map(outline).join('')}</ul>`:''}</li>`};
  const roots=blood.filter(p=>!p.parent||!byId(p.parent));
  const bio=p=>{const sp=p.spouse&&byId(p.spouse),par=p.parent&&byId(p.parent),kids=people.filter(c=>c.parent===p.id&&!c.isSpouse);
    return `<article><div class="ph">${p.photo?`<img src="${p.photo}" alt="">`:`<span>${esc((p.name||'?')[0])}</span>`}</div><div>
      <h3><i>${num[p.id]}.</i> ${esc(p.name)}</h3><p class="m">${esc(p.ovog||'')}${p.ovog?' · ':''}${ubDates(p)}${p.place?' · '+esc(p.place):''}${p.job?' · '+esc(p.job):''}</p>
      ${par?`<p class="r"><b>${t('bookParents')}:</b> ${esc(par.name)} (${num[par.id]})${p.rel&&p.rel!=='bio'?' — '+t(p.rel==='adopt'?'rAdopt':'rFoster'):''}</p>`:''}
      ${sp?`<p class="r"><b>${t('bookSpouse')}:</b> ${esc(sp.name)}${sp.ovog?', '+esc(sp.ovog):''} ${years(sp)?'('+years(sp)+')':''}${p.sepd?' — '+t('sepd'):''}</p>`:''}
      ${kids.length?`<p class="r"><b>${t('bookKids')}:</b> ${kids.map(k=>esc(k.name)+' ('+num[k.id]+')').join(', ')}</p>`:''}
      ${p.story?`<p class="s">${esc(p.story).replace(/\n/g,'<br>')}</p>`:''}${sp&&sp.story?`<p class="s"><b>${esc(sp.name)}:</b> ${esc(sp.story).replace(/\n/g,'<br>')}</p>`:''}
    </div></article>`};
  const title=(fam?fam+' ':'')+(en?'family record':'ургийн бичиг');
  w.document.write(`<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:18mm 16mm}
*{box-sizing:border-box}body{margin:0;font:12pt/1.55 'Cormorant Garamond',Georgia,serif;color:#2f241d;background:#fff}
h1,h2,h3{font-family:'Playfair Display',Georgia,serif;font-weight:600;margin:0}
.cover{height:250mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:1px solid #b8862b;outline:1px dashed rgba(184,134,43,.5);outline-offset:-8px;page-break-after:always}
.cover .k{letter-spacing:.3em;text-transform:uppercase;font-size:10pt;color:#8b3a2b}.cover h1{font-size:34pt;margin:14px 0 8px}
.cover .sp{color:#b8862b;font-size:18pt;margin:10px 0}.cover p{margin:2px 0;color:#6b5747}
h2{font-size:18pt;margin:0 0 10px;padding-bottom:6px;border-bottom:1px solid #c9a86a}
.toc{page-break-after:always}.toc ul{list-style:none;padding-left:18px;border-left:1px solid #c9a86a;margin:4px 0}.toc>ul{border:0;padding:0}
.toc li{margin:3px 0}.toc span{color:#8b3a2b;font-size:10.5pt}
.gen{margin-top:18px}.gen h2 small{font-family:'Cormorant Garamond',serif;font-weight:500;color:#8b3a2b;font-size:12pt;margin-left:8px}
article{display:grid;grid-template-columns:28mm 1fr;gap:6mm;padding:5mm 0;border-bottom:1px dotted #c9a86a;page-break-inside:avoid}
.ph{width:28mm;height:28mm;border-radius:50%;overflow:hidden;background:#3a2a20;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #fff,0 0 0 3px #b8862b}
.ph img{width:100%;height:100%;object-fit:cover}.ph span{color:#f1c56a;font:600 20pt 'Playfair Display',serif}
h3{font-size:14pt}h3 i{color:#b8862b;font-style:normal;font-size:11pt}.m{margin:2px 0 4px;color:#8b3a2b;font-size:11pt}
.r{margin:1px 0;font-size:11pt}.s{margin:6px 0 0;font-size:11.5pt}
.foot{text-align:center;color:#6b5747;font-size:10pt;margin-top:12mm}
</style></head><body>
<section class="cover"><div class="k">ugaa mediye · ugiin bichig</div><h1>${esc(title)}</h1><div class="sp">✦</div>
<p>${blood.length+people.filter(p=>p.isSpouse).length} ${t('people')} · ${Object.keys(gens).length} ${en?'generations':'үе'}</p>
<p>${t('bookMade')}: ${new Date().toLocaleDateString(en?'en-GB':'mn-MN')}</p></section>
<section class="toc"><h2>${t('bookContents')}</h2><ul>${roots.map(outline).join('')}</ul></section>
${Object.keys(gens).sort((a,b)=>a-b).map(g=>`<section class="gen"><h2>${roman(+g)} ${en?'generation':'үе'}<small>${gens[g].length} ${t('people')}</small></h2>${gens[g].map(bio).join('')}</section>`).join('')}
<p class="foot">ugaamediye.github.io — ${esc(T[lang].footer||'')}</p>
<script>(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>print(),300))<\/script>
</body></html>`);
  w.document.close();
}

/* ---------- extra toolbar ---------- */
let ubInstallEvt=null;
function ubTools(){
  const tt=document.querySelector('#p-tree .tree-tools');if(!tt||document.getElementById('ubTools'))return;
  const d=document.createElement('div');d.className='tt-sub';d.id='ubTools';
  d.innerHTML=`<button class="mini cbtn" onclick="ubOpenCons()" data-i="bCons">${t('bCons')}</button><span class="sep"></span>
    <button class="mini cbtn" onclick="ubOpenStory()" data-i="bStory">${t('bStory')}</button><span class="sep"></span>
    <button class="mini" onclick="ubBook()" data-i="bBook">${t('bBook')}</button><span class="sep"></span>
    <button class="mini" onclick="ubGedOut()" data-i="bGedOut">${t('bGedOut')}</button><span class="sep"></span>
    <button class="mini" onclick="ubGedIn()" data-i="bGedIn">${t('bGedIn')}</button><span class="sep"></span>
    <button class="mini" onclick="ubIcs()" data-i="bIcs">${t('bIcs')}</button><span class="sep"></span>
    <button class="mini" onclick="ubOpenHist()" data-i="bHist">${t('bHist')}</button><span class="sep"></span>
    <button class="mini" onclick="ubOpenTrash()" data-i="bTrash">${t('bTrash')}</button>
    <span class="sep ubi" hidden></span><button class="mini ubi" hidden onclick="ubInstall()" data-i="bInstall">${t('bInstall')}</button>`;
  tt.appendChild(d);
  if(ubInstallEvt)d.querySelectorAll('.ubi').forEach(x=>x.hidden=false);
}
function ubInstall(){if(!ubInstallEvt)return;ubInstallEvt.prompt();ubInstallEvt.userChoice.finally(()=>{ubInstallEvt=null;document.querySelectorAll('.ubi').forEach(x=>x.hidden=true)})}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ubInstallEvt=e;document.querySelectorAll('.ubi').forEach(x=>x.hidden=false)});
if('serviceWorker' in navigator&&location.protocol==='https:'){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}

/* ---------- start ---------- */
ubTools();
setLang(lang);
