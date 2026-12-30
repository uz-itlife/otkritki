import { SITE_URL } from "../lib/site";
import { BACK_RENDER, BACKS } from "./backs";
import { ORN_FRAMES, frontBand, ornFrontFrame } from "./ornaments";
export { BACKS, NIGHT_INKS } from "./backs";
// Canvas engine for the postcards. Ported from the single-file prototype.
// Every render function reads the module-level state S / IMG; call through `withState`.
/* eslint-disable */
/* ================= data ================= */
export const LANGS = [
 {id:"ru", label:"Русский", items:[
  "Пусть исполняются желанья,\nПусть происходят чудеса,\nВ новом году пусть наступает\nСчастливой жизни полоса.",
  "Новый год в окно стучится,\nПусть в ваш дом он принесёт\nРадость, счастье и богатство,\nЖизнь без грусти и забот.",
  "Наступает самый лучший,\nсамый добрый Новый год.\nОн проблемы все разрушит\nи удачу принесёт!",
  "Пожелаю в Новый год\nна все месяцы вперёд\nмира, счастья и достатка,\nчтоб жилось легко и сладко!",
  "Новый год — время чудес.\nСчастья вам огромный лес,\nИ уюта, и достатка,\nИ в душе всегда порядка!",
  "Снег кружится за окном,\nСказка входит в каждый дом.\nПусть подарит Новый год\nСчастье, радость без забот!",
  "Ёлка светится огнями,\nВ доме радость и уют.\nПусть удача будет с вами\nИ все планы оживут!",
  "Пусть в этот праздничный вечер\nв доме будет тепло и светло,\nа всё, что задумано в старом году,\nв новом сбудется легко!",
  "Дорогие мама и папа!\nС Новым годом!\nСпасибо вам за тепло и заботу.\nЖелаю здоровья, спокойствия\nи много радостных дней!",
  "Уважаемые коллеги!\nС наступающим Новым годом!\nПусть он принесёт новые успехи,\nинтересные проекты\nи больше времени для близких.",
  "Дорогой друг!\nПусть в Новом году будет\nбольше встреч, смеха\nи добрых новостей.\nС праздником!",
  "Любимая!\nС тобой каждый год — чудо.\nПусть Новый год подарит нам\nещё больше тёплых вечеров,\nсмеха и счастья на двоих.",
  "С Новым годом!\nЖелаю вашему дому мира,\nздоровья и достатка.",
  "Пусть Новый год принесёт вам радость!\nПусть улыбка не сходит с лица,\nа счастье не покидает ваш дом.",
  "Пусть в Новом году сбудутся\nвсе ваши мечты и исполнится\nвсё доброе, что вы задумали!",
  "Пусть в Новом году дороги\nбудут открыты, а дела удачны!\nПусть каждый день начинается\nс хорошей новости.",
  "Пусть Новый год принесёт\nизобилие на ваш стол\nи согласие в семью!\nПусть близкие всегда\nбудут здоровы.",
  "Пусть все трудности\nостанутся в старом году!\nА новый принесёт вам только\nдобро и новые надежды."
 ]},
 {id:"uzc", label:"Ўзбекча (кирилл)", items:[
  "Янги йилингиз муборак бўлсин!\nХонадонингизга барака,\nқалбингизга қувонч,\nоилангизга тинчлик ва\nфаровонлик тилайман!",
  "Кириб келаётган Янги йил\nсизга омад, бахт ва\nмустаҳкам соғлик олиб келсин!\nБарча орзуларингиз ушалсин!",
  "Азиз дўстим!\nЯнги йилда ҳар бир кунингиз\nқувончга тўла бўлсин,\nюзингиздан табассум аримасин!",
  "Қадрли ота-онажоним!\nЯнги йил муборак!\nСизларга узоқ умр,\nсиҳат-саломатлик тилайман.\nСиз борсиз — мен бахтлиман!",
  "Ҳурматли ҳамкасблар!\nЯнги йилда ишларингизда\nривож, оилангизда тинчлик,\nдастурхонингизда барака бўлсин!",
  "Севимли ёрим!\nСен билан ҳар бир кун байрам.\nЯнги йилда ҳам бахтимиз\nбундан-да зиёда бўлсин!",
  "Қор ёғди оппоқ,\nАрча безанди.\nЯнги йил келди —\nКўнгиллар шод бўлди!",
  "Янги йил — янги умидлар,\nянги орзулар демакдир.\nБарча эзгу ниятларингиз\nрўёбга чиқсин!",
  "Янги йилингиз қутлуғ бўлсин!\nХонадонингизга тинчлик,\nсоғлик ва барака тилайман.",
  "Янги йил сизга қувонч олиб келсин!\nЮзингиздан кулги,\nуйингиздан бахт аримасин.",
  "Янги йилда барча орзуларингиз ушалсин!\nЭзгу ниятларингиз амалга ошсин.",
  "Янги йилда йўлингиз очиқ,\nишларингиз омадли бўлсин!\nҲар кунингиз хуш хабар\nбилан бошлансин.",
  "Янги йил дастурхонингизга барака,\nоилангизга аҳиллик олиб келсин!\nЯқинларингиз доимо омон бўлсин.",
  "Эски йилнинг қийинчиликлари\nортда қолсин!\nЯнги йил сизга фақат яхшилик\nва янги умидлар олиб келсин."
 ]},
 {id:"uzl", label:"O‘zbekcha (lotin)", items:[
  "Yangi yilingiz muborak bo‘lsin!\nXonadoningizga baraka,\nqalbingizga quvonch,\noilangizga tinchlik va\nfarovonlik tilayman!",
  "Kirib kelayotgan Yangi yil\nsizga omad, baxt va\nmustahkam sog‘lik olib kelsin!\nBarcha orzularingiz ushalsin!",
  "Aziz do‘stim!\nYangi yilda har bir kuningiz\nquvonchga to‘la bo‘lsin,\nyuzingizdan tabassum arimasin!",
  "Qadrli ota-onajonim!\nYangi yil muborak!\nSizlarga uzoq umr,\nsihat-salomatlik tilayman.\nSiz borsiz — men baxtliman!",
  "Hurmatli hamkasblar!\nYangi yilda ishlaringizda\nrivoj, oilangizda tinchlik,\ndasturxoningizda baraka bo‘lsin!",
  "Sevimli yorim!\nSen bilan har bir kun bayram.\nYangi yilda ham baxtimiz\nbundan-da ziyoda bo‘lsin!",
  "Qor yog‘di oppoq,\nArcha bezandi.\nYangi yil keldi —\nKo‘ngillar shod bo‘ldi!",
  "Yangi yil — yangi umidlar,\nyangi orzular demakdir.\nBarcha ezgu niyatlaringiz\nro‘yobga chiqsin!"
 ]},
 {id:"kaac", label:"Қарақалпақша (кирилл)", items:[
  "Жаңа жылыңыз қутлы болсын!\nҮйлериңизге береке,\nжүрегиңизге муҳаббат,\nөмириңизге қуўаныш тилеймен!",
  "Жаңа жыл бәршеге тек жақсылықлар әкелсин!\nҲәр бир күнлериңиз қуўанышқа,\nаманлыққа, берекеге толсын.",
  "Әрманларыңыз орынланып,\nжолларыңыз ҳәр дайым ашық болсын.\nДен-саўлық, табыс, аманлық тилеймен!",
  "Қымбатлы дослар!\nЖаңа жылда аман-саў болайық,\nкеўилимиз ҳәрдайым көтериңки болсын.\nДослығымыз үзилмесин!",
  "Ата-анама:\nЖаңа жылыңыз қутлы болсын!\nСизлерге узақ өмир,\nбеккем ден-саўлық тилеймен.\nСизлер мениң бахытымсыз!",
  "Сүйикли ярым!\nСен менен ҳәр бир күн байрам.\nЖаңа жылда да бахтымыз\nбуннан да артық болсын!",
  "Ҳүрметли кәсиплеслер!\nЖаңа жылда исиңизге табыс,\nшаңарағыңызға тынышлық,\nдастурханыңызға береке тилеймен!",
  "Курдаслар, қымбатлы жан жолдасларым! Бәршеңизди Жаңа жылыңыз бенен шын кеўилден қутлықлайман! Өткен жылда бирге өткизген шад күнлеримиз, естеликлеримиз, күлкимиз бенен қыйыншылықларды бирге өткерген сәтлеримиз жүрегимде ҳәр дайым сақланады. Сизлер менен болған дослық мен ушын үлкен бақыт!\nЖаңа жыл бәршеге тек жақсылықлар әкелсин! Ҳәр бир күнлериңиз қуўанышқа, аманлыққа, берекеге толсын. Әрманларыңыз орынланып, жолларыңыз ҳәр дайым ашық болсын.\nЖаңа жылыңыз қутлы болсын, дослар!",
  "Шаңарағыңызға тынышлық,\nден-саўлық ҳәм береке тилеймен.\nЖаңа жылыңыз қутлы болсын!",
  "Жаңа жыл сизге қуўаныш алып келсин!\nЖүзиңизден күлки,\nүйиңизден бахыт кетпесин.",
  "Жаңа жылда барлық әрманларыңыз орынлансын!\nЖақсы нийетлериңиз әмелге ассын.",
  "Жаңа жылда жолыңыз ашық,\nислериңиз табыслы болсын!\nҲәр күниңиз жақсы хабар\nменен басталсын.",
  "Жаңа жыл дастурханыңызға береке,\nшаңарағыңызға татыўлық әкелсин!\nЖақынларыңыз барқулла аман болсын.",
  "Ески жылдың қыйыншылықлары\nартта қалсын!\nЖаңа жыл сизге тек жақсылық\nҳәм жаңа үмитлер алып келсин."
 ]},
 {id:"kaal", label:"Qaraqalpaqsha (latın)", items:[
  "Jańa jılıńız qutlı bolsın!\nÚylerińizge bereke,\njúregińizge muhabbat,\nómirińizge quwanısh tileymen!",
  "Jańa jıl bárshege tek jaqsılıqlar ákelsin!\nHár bir kúnlerińiz quwanıshqa,\namanlıqqa, berekege tolsın.",
  "Ármanlarıńız orınlanıp,\njollarıńız hár dayım ashıq bolsın.\nDen-sawlıq, tabıs, amanlıq tileymen!",
  "Qımbatlı doslar!\nJańa jılda aman-saw bolayıq,\nkewilimiz hárdayım kóterińki bolsın.\nDoslıǵımız úzilmesin!",
  "Ata-anama:\nJańa jılıńız qutlı bolsın!\nSizlerge uzaq ómir,\nbekkem den-sawlıq tileymen.\nSizler meniń baxıtımsız!",
  "Súyikli yarım!\nSen menen hár bir kún bayram.\nJańa jılda da baxtımız\nbunnan da artıq bolsın!",
  "Húrmetli kásiplesler!\nJańa jılda isińizge tabıs,\nshańaraǵıńızǵa tınıshlıq,\ndasturxanıńızǵa bereke tileymen!",
  "Qurdaslar, qımbatlı jan joldaslarım! Bársheńizdi Jańa jılıńız benen shın kewilden qutlıqlayman! Ótken jılda birge ótkizgen shad kúnlerimiz, esteliklerimiz, kúlkimiz benen qıyınshılıqlardı birge ótkergen sátlerimiz júregimde hár dayım saqlanadı. Sizler menen bolǵan doslıq men ushın úlken baqıt!\nJańa jıl bárshege tek jaqsılıqlar ákelsin! Hár bir kúnlerińiz quwanıshqa, amanlıqqa, berekege tolsın. Ármanlarıńız orınlanıp, jollarıńız hár dayım ashıq bolsın.\nJańa jılıńız qutlı bolsın, doslar!"
 ]}
];
export const HANDS = [
 {f:"Bad Script", n:"Школьный", s:1, w:400},
 {f:"Marck Script", n:"С наклоном", s:1, w:400},
 {f:"Caveat", n:"Быстрый", s:1.05, w:500},
 {f:"Neucha", n:"Печатными", s:.95, w:400},
 {f:"Pangolin", n:"Детский", s:.85, w:400},
 {f:"Amatic SC", n:"Узкий", s:1.25, w:700},
 {f:"Great Vibes", n:"Вензель", s:1.15, w:400},
 {f:"Comforter", n:"Росчерк", s:1.3, w:400},
 {f:"Shantell Sans", n:"Фломастер", s:.82, w:400},
 {f:"Kurale", n:"Аккуратный", s:.88, w:400}
];
export const INKS = [["#2747b8","Синие"],["#4b3aa8","Фиолетовые"],["#22252b","Чёрные"],["#b3262b","Красные"],["#1f6b4a","Зелёные"],["#127a8a","Бирюзовые"],["#6b4226","Сепия"],["#a8842a","Золотые"]];
export const TCOLORS = [["#d23a63","Малиновый"],["#c62828","Красный"],["gold","Золото"],["silver","Серебро"],["#2e86c9","Голубой"],["#1f4e9e","Синий"],["#2f6b3f","Хвойный"],["#6a3fa0","Фиолетовый"],["#e8711a","Мандариновый"],["#ffffff","Белый"]];
export const TONES = {white:"#f7f7f4", ivory:"#f3f0e6", yellowed:"#ede2c6", old:"#e3d1a8"};
export const STAMPS = [
 {n:"Ёлка", bg:"#566b5f", m:"tree", v:"4"}, {n:"Снежинка", bg:"#3d6aa8", m:"flake", v:"4"},
 {n:"Снеговик", bg:"#4b7fb3", m:"snowman", v:"5"}, {n:"Куранты", bg:"#7a2b2b", m:"clock", v:"6"},
 {n:"Ёлочный шар", bg:"#2f6b4c", m:"ball", v:"4"}, {n:"Подарок", bg:"#6a4a9c", m:"gift", v:"5"},
 {n:"Звезда", bg:"#b8322b", m:"star", v:"4"}, {n:"Месяц", bg:"#1f2f5c", m:"moon", v:"6"},
 {n:"Колокольчик", bg:"#8a6d1f", m:"bell", v:"5"}, {n:"Свеча", bg:"#5a5a5a", m:"candle", v:"4"}
];

export const DEFAULTS = {tab:"back", preset:"ru:0", text:LANGS[0].items[0], signPrefix:"", sign:"Бахром и Раушан", heart:true, signAlign:"left",
  to:"Азамат и Аксунгуль", addr:"", zip:"", stamp:0, stampLabel:"ПОЧТА", postmark:true, pmDate:"31.12.1987",
  scene:"forest", src:"scene", picCat:"drawn", orient:"auto", title:"С Новым годом!", titleFont:"Marck Script", titlePos:"top", titleArc:"line", titleSize:110, titleColor:"#d23a63", outline:"white", frame:"none",
  layout:"row", deskBg:"wood", nbTitle:"Қутлықлау", nbDate:"31 декабрь", nbRule:"grid",
  tone:"ivory", grain:35, aging:35, worn:false, font:"Bad Script", hand:100, ink:"#2747b8", seed:7, dlWhat:"back", siteMark:true, back:"classic"};
let S = {...DEFAULTS};
let IMG = null;

/* ================= helpers ================= */
export function rngFrom(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function hash(s){ let h=2166136261; for(const ch of s){ h^=ch.codePointAt(0); h=Math.imul(h,16777619);} return h>>>0; }
export function mk(w,h){ const c=document.createElement("canvas"); c.width=w; c.height=h; return c; }
const FALLBACK='"Caveat", "Marck Script", cursive';
function handMeta(){ return HANDS.find(h=>h.f===S.font)||HANDS[0]; }
function handFont(size){ const m=handMeta(); return `${m.w} ${Math.round(size*m.s)}px "${m.f}", ${FALLBACK}`; }
const tone=()=>TONES[S.tone]||TONES.ivory;

let NOISE;
function noise(){ if(NOISE) return NOISE; NOISE=mk(256,256); const x=NOISE.getContext("2d"); const d=x.createImageData(256,256); const r=rngFrom(99);
  for(let i=0;i<d.data.length;i+=4){ const v=128+(r()-.5)*70; d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=255; } x.putImageData(d,0,0); return NOISE; }
function age(x,W,H,rng){
  if(S.grain>0){ x.save(); x.globalAlpha=S.grain/100*.5; x.globalCompositeOperation="overlay"; x.fillStyle=x.createPattern(noise(),"repeat"); x.fillRect(0,0,W,H); x.restore(); }
  const a=S.aging/100;
  if(a>0){
    x.save();
    x.fillStyle=`rgba(255,226,170,${a*.12})`; x.globalCompositeOperation="multiply"; x.fillRect(0,0,W,H); x.globalCompositeOperation="source-over";
    const g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.38,W/2,H/2,Math.max(W,H)*.75);
    g.addColorStop(0,"rgba(0,0,0,0)"); g.addColorStop(1,`rgba(110,80,40,${a*.32})`); x.fillStyle=g; x.fillRect(0,0,W,H);
    const spots=Math.round(a*a*40);
    for(let i=0;i<spots;i++){ const r=2+rng()*7; x.fillStyle=`rgba(140,100,50,${.05+rng()*.1})`; x.beginPath(); x.arc(rng()*W,rng()*H,r,0,7); x.fill(); }
    x.restore();
  }
  if(S.worn){
    x.save(); x.strokeStyle="rgba(255,255,255,.55)"; x.lineCap="round";
    for(let i=0;i<260;i++){ const side=i%4, t=rng(); const len=4+rng()*16; x.lineWidth=1+rng()*2.5;
      let px,py; if(side===0){px=t*W;py=rng()*4;} else if(side===1){px=W-rng()*4;py=t*H;} else if(side===2){px=t*W;py=H-rng()*4;} else {px=rng()*4;py=t*H;}
      x.beginPath(); x.moveTo(px,py); x.lineTo(px+(side%2?0:len),py+(side%2?len:0)); x.stroke(); }
    [[0,0],[W,0],[0,H],[W,H]].forEach(([cx,cy])=>{ const g=x.createRadialGradient(cx,cy,0,cx,cy,70); g.addColorStop(0,"rgba(255,255,255,.55)"); g.addColorStop(1,"rgba(255,255,255,0)"); x.fillStyle=g; x.fillRect(cx-70,cy-70,140,140); });
    x.restore();
  }
}
function paper(x,W,H,rng){ x.fillStyle=tone(); x.fillRect(0,0,W,H); }

export function wrap(x,text,maxW){
  const out=[];
  for(const para of text.split("\n")){
    const words=para.trim().split(/\s+/).filter(Boolean);
    if(!words.length){ out.push(""); continue; }
    let line="";
    for(const w of words){ const t=line?line+" "+w:w; if(line && x.measureText(t).width>maxW){ out.push(line); line=w; } else line=t; }
    out.push(line);
  }
  return out;
}
function handLine(x,line,x0,y,size,rng,color){
  x.save(); x.font=handFont(size); x.fillStyle=color; x.shadowColor=color; x.shadowBlur=.8;
  const slope=(rng()-.5)*.018; let cx=x0+(rng()-.5)*8; const space=x.measureText(" ").width;
  for(const w of line.split(" ")){
    if(!w) continue;
    const ww=x.measureText(w).width;
    x.save(); x.globalAlpha=.86+rng()*.12;
    x.translate(cx,y+(cx-x0)*slope+(rng()-.5)*3); x.rotate(slope+(rng()-.5)*.03);
    x.fillText(w,0,0); x.restore();
    cx+=ww+space*(.85+rng()*.4);
  }
  x.restore(); return cx;
}
function heart(x,cx,cy,s,color){ x.save(); x.fillStyle=color; x.translate(cx,cy); x.scale(s/20,s/20); x.beginPath();
  x.moveTo(0,6); x.bezierCurveTo(-14,-4,-10,-16,0,-8); x.bezierCurveTo(10,-16,14,-4,0,6); x.fill(); x.restore(); }
function signLines(x,maxW){
  const p=S.signPrefix.trim(), s=S.sign.trim();
  if(!p&&!s) return [];
  if(p && /[,:!]$/.test(p)) return [p,...(s?wrap(x,s,maxW):[])];
  return wrap(x,[p,s].filter(Boolean).join(" "),maxW);
}
function star(x,cx,cy,r1,r2,n=5){ x.beginPath(); for(let i=0;i<n*2;i++){ const r=i%2?r2:r1, a=-Math.PI/2+i*Math.PI/n; x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);} x.closePath(); }
function flake(x,cx,cy,r,color,lw){
  x.save(); x.strokeStyle=color; x.lineWidth=lw; x.lineCap="round"; x.translate(cx,cy);
  for(let k=0;k<6;k++){ x.rotate(Math.PI/3); x.beginPath(); x.moveTo(0,0); x.lineTo(0,-r);
    [.45,.72].forEach(t=>{ const b=r*.26*(1.1-t*.5); x.moveTo(0,-r*t); x.lineTo(-b,-r*t-b); x.moveTo(0,-r*t); x.lineTo(b,-r*t-b); }); x.stroke(); }
  x.restore();
}

/* ================= stamps ================= */
const LT="#f6f1e3", GD="#f2c14e", RD="#e2574c";
function motif(x,m,cx,cy,s,bg){
  x.save();
  const tri=(ay,by,hw)=>{ x.beginPath(); x.moveTo(cx,ay); x.lineTo(cx-hw,by); x.lineTo(cx+hw,by); x.closePath(); x.fill(); };
  if(m==="tree"){ x.fillStyle=LT; tri(cy-.42*s,cy-.1*s,.2*s); tri(cy-.27*s,cy+.1*s,.28*s); tri(cy-.08*s,cy+.32*s,.37*s); x.fillRect(cx-.05*s,cy+.32*s,.1*s,.08*s);
    x.fillStyle=GD; star(x,cx,cy-.45*s,.09*s,.04*s); x.fill(); x.fillStyle=RD; [[-.08,-.15],[.1,-.02],[-.15,.12],[.06,.2],[.2,.25],[-.24,.27]].forEach(([dx,dy])=>{x.beginPath();x.arc(cx+dx*s,cy+dy*s,.035*s,0,7);x.fill();}); }
  else if(m==="flake"){ flake(x,cx,cy,.36*s,LT,.045*s); x.fillStyle=LT; x.beginPath(); x.arc(cx,cy,.05*s,0,7); x.fill(); }
  else if(m==="snowman"){ x.fillStyle=LT; [[.25,.2],[0,.15],[-.2,.11]].forEach(([dy,r])=>{x.beginPath();x.arc(cx,cy+dy*s,r*s,0,7);x.fill();});
    x.fillStyle="#2b2b2b"; x.fillRect(cx-.09*s,cy-.42*s,.18*s,.13*s); x.fillRect(cx-.14*s,cy-.3*s,.28*s,.03*s);
    x.beginPath(); x.arc(cx-.04*s,cy-.22*s,.017*s,0,7); x.arc(cx+.04*s,cy-.22*s,.017*s,0,7); x.fill();
    [0,.08].forEach(d=>{x.beginPath();x.arc(cx,cy-.02*s+d*s,.02*s,0,7);x.fill();});
    x.fillStyle="#f08a24"; x.beginPath(); x.moveTo(cx,cy-.2*s); x.lineTo(cx+.15*s,cy-.18*s); x.lineTo(cx,cy-.16*s); x.fill();
    x.fillStyle=RD; x.fillRect(cx-.13*s,cy-.11*s,.26*s,.05*s); x.fillRect(cx+.05*s,cy-.1*s,.05*s,.15*s); }
  else if(m==="clock"){ x.fillStyle=LT; x.beginPath(); x.arc(cx,cy,.36*s,0,7); x.fill(); x.strokeStyle=GD; x.lineWidth=.04*s; x.stroke();
    x.strokeStyle=bg; x.lineWidth=.025*s; for(let i=0;i<12;i++){ const a=i*Math.PI/6; x.beginPath(); x.moveTo(cx+Math.cos(a)*.27*s,cy+Math.sin(a)*.27*s); x.lineTo(cx+Math.cos(a)*.32*s,cy+Math.sin(a)*.32*s); x.stroke(); }
    x.lineCap="round"; x.lineWidth=.045*s; x.beginPath(); x.moveTo(cx,cy); x.lineTo(cx-.02*s,cy-.18*s); x.stroke();
    x.lineWidth=.03*s; x.beginPath(); x.moveTo(cx,cy); x.lineTo(cx-.06*s,cy-.27*s); x.stroke();
    x.fillStyle=GD; star(x,cx,cy-.46*s,.07*s,.03*s); x.fill(); }
  else if(m==="ball"){ x.strokeStyle="#3d8b5a"; x.lineWidth=.03*s; for(let i=-3;i<=3;i++){ x.beginPath(); x.moveTo(cx-.4*s,cy-.4*s+i*.02*s); x.lineTo(cx+.4*s,cy-.36*s-i*.04*s); x.stroke(); }
    x.strokeStyle=LT; x.lineWidth=.012*s; x.beginPath(); x.moveTo(cx,cy-.38*s); x.lineTo(cx,cy-.25*s); x.stroke();
    x.fillStyle=GD; x.fillRect(cx-.06*s,cy-.27*s,.12*s,.07*s);
    const g=x.createRadialGradient(cx-.08*s,cy-.02*s,.02*s,cx,cy+.08*s,.3*s); g.addColorStop(0,"#ff8a7a"); g.addColorStop(1,"#a8231c");
    x.fillStyle=g; x.beginPath(); x.arc(cx,cy+.08*s,.28*s,0,7); x.fill();
    flake(x,cx,cy+.08*s,.12*s,"rgba(255,255,255,.8)",.015*s); }
  else if(m==="gift"){ x.fillStyle=LT; x.fillRect(cx-.3*s,cy-.1*s,.6*s,.42*s); x.fillRect(cx-.34*s,cy-.2*s,.68*s,.12*s);
    x.fillStyle=RD; x.fillRect(cx-.05*s,cy-.2*s,.1*s,.52*s); x.fillRect(cx-.3*s,cy+.06*s,.6*s,.07*s);
    x.beginPath(); x.ellipse(cx-.1*s,cy-.27*s,.11*s,.06*s,-.4,0,7); x.ellipse(cx+.1*s,cy-.27*s,.11*s,.06*s,.4,0,7); x.fill(); }
  else if(m==="star"){ x.strokeStyle="rgba(242,193,78,.55)"; x.lineWidth=.02*s; for(let i=0;i<16;i++){ const a=i*Math.PI/8; x.beginPath(); x.moveTo(cx+Math.cos(a)*.38*s,cy+Math.sin(a)*.38*s); x.lineTo(cx+Math.cos(a)*.46*s,cy+Math.sin(a)*.46*s); x.stroke(); }
    x.fillStyle=GD; star(x,cx,cy,.34*s,.14*s); x.fill(); x.fillStyle="rgba(255,255,255,.35)"; star(x,cx,cy,.18*s,.07*s); x.fill(); }
  else if(m==="moon"){ x.fillStyle=GD; x.beginPath(); x.arc(cx-.04*s,cy-.06*s,.28*s,0,7); x.fill(); x.fillStyle=bg; x.beginPath(); x.arc(cx+.08*s,cy-.13*s,.25*s,0,7); x.fill();
    x.fillStyle=LT; [[.25,-.3],[.3,.05],[-.3,-.35],[.15,.22]].forEach(([dx,dy])=>{ star(x,cx+dx*s,cy+dy*s,.05*s,.02*s,4); x.fill(); });
    x.beginPath(); x.moveTo(cx-.45*s,cy+.42*s); x.quadraticCurveTo(cx-.1*s,cy+.22*s,cx+.45*s,cy+.36*s); x.lineTo(cx+.45*s,cy+.5*s); x.lineTo(cx-.45*s,cy+.5*s); x.fill(); }
  else if(m==="bell"){ x.fillStyle=GD; x.beginPath(); x.moveTo(cx-.3*s,cy+.22*s); x.quadraticCurveTo(cx-.22*s,cy+.12*s,cx-.2*s,cy-.08*s); x.quadraticCurveTo(cx-.18*s,cy-.34*s,cx,cy-.34*s);
    x.quadraticCurveTo(cx+.18*s,cy-.34*s,cx+.2*s,cy-.08*s); x.quadraticCurveTo(cx+.22*s,cy+.12*s,cx+.3*s,cy+.22*s); x.closePath(); x.fill();
    x.beginPath(); x.arc(cx,cy+.28*s,.06*s,0,7); x.fill(); x.fillStyle=RD; x.beginPath(); x.ellipse(cx-.09*s,cy-.4*s,.1*s,.05*s,-.3,0,7); x.ellipse(cx+.09*s,cy-.4*s,.1*s,.05*s,.3,0,7); x.fill(); }
  else if(m==="candle"){ const g=x.createRadialGradient(cx,cy-.24*s,0,cx,cy-.24*s,.35*s); g.addColorStop(0,"rgba(255,220,120,.55)"); g.addColorStop(1,"rgba(255,220,120,0)"); x.fillStyle=g; x.fillRect(cx-.5*s,cy-.6*s,s,s);
    x.fillStyle=LT; x.fillRect(cx-.09*s,cy-.1*s,.18*s,.45*s); x.fillStyle=GD; x.beginPath(); x.moveTo(cx,cy-.36*s); x.quadraticCurveTo(cx+.08*s,cy-.2*s,cx,cy-.14*s); x.quadraticCurveTo(cx-.08*s,cy-.2*s,cx,cy-.36*s); x.fill();
    x.fillStyle="#3d8b5a"; x.beginPath(); x.ellipse(cx-.17*s,cy+.36*s,.15*s,.06*s,.3,0,7); x.ellipse(cx+.17*s,cy+.36*s,.15*s,.06*s,-.3,0,7); x.fill(); x.fillStyle=RD; x.beginPath(); x.arc(cx,cy+.37*s,.04*s,0,7); x.fill(); }
  x.restore();
}
export function drawStamp(x,idx,X,Y,w,h,label,holeColor){
  const st=STAMPS[idx]||STAMPS[0];
  x.save();
  x.shadowColor="rgba(0,0,0,.25)"; x.shadowBlur=w*.04; x.shadowOffsetY=w*.02;
  x.fillStyle="#fbfaf5"; x.fillRect(X,Y,w,h); x.shadowColor="transparent";
  if(holeColor){ x.fillStyle=holeColor; const r=w*.028, step=w*.08;
    for(let px=X;px<=X+w;px+=step){ x.beginPath(); x.arc(px,Y,r,0,7); x.arc(px,Y+h,r,0,7); x.fill(); }
    for(let py=Y;py<=Y+h;py+=step){ x.beginPath(); x.arc(X,py,r,0,7); x.arc(X+w,py,r,0,7); x.fill(); } }
  const p=w*.08, ix=X+p, iy=Y+p, iw=w-2*p, ih=h-2*p;
  x.fillStyle=st.bg; x.fillRect(ix,iy,iw,ih);
  x.save(); x.beginPath(); x.rect(ix,iy,iw,ih); x.clip(); motif(x,st.m,ix+iw/2,iy+ih*.42,iw*.95,st.bg); x.restore();
  x.fillStyle=LT; x.textAlign="center"; let fs=iw*.15; x.font=`700 ${fs}px "PT Sans", sans-serif`;
  while(x.measureText(label).width>iw*.62 && fs>6){ fs-=1; x.font=`700 ${fs}px "PT Sans", sans-serif`; }
  x.fillText(label,ix+iw*.36,iy+ih*.93);
  x.strokeStyle=LT; x.lineWidth=Math.max(1,iw*.012); const bx=ix+iw*.74, by=iy+ih*.78; x.strokeRect(bx,by,iw*.2,ih*.17);
  x.font=`700 ${iw*.15}px "PT Sans"`; x.fillText(st.v,bx+iw*.1,by+ih*.11); x.font=`${iw*.07}px "PT Sans"`; x.fillText("коп",bx+iw*.1,by+ih*.155);
  x.restore();
}
function postmark(x,cx,cy,date,rng,col="#2c2f5a"){
  const c=mk(520,200), p=c.getContext("2d");
  p.translate(400,100); p.strokeStyle=col; p.fillStyle=col; p.lineWidth=3;
  p.beginPath(); p.arc(0,0,64,0,7); p.stroke(); p.lineWidth=2; p.beginPath(); p.arc(0,0,44,0,7); p.stroke();
  p.font='700 13px "PT Sans", sans-serif'; p.textAlign="center"; const txt="НОВОГОДНЯЯ ПОЧТА"; const span=Math.PI*.95;
  [...txt].forEach((ch,i)=>{ const a=-Math.PI/2-span/2+span*(i+.5)/txt.length; p.save(); p.rotate(a+Math.PI/2); p.fillText(ch,0,-50); p.restore(); });
  p.font='700 12px "PT Sans"'; p.fillText("★  ★  ★",0,58);
  p.beginPath(); p.moveTo(-44,-13); p.lineTo(44,-13); p.moveTo(-44,13); p.lineTo(44,13); p.stroke();
  p.font='700 17px "PT Sans"'; p.fillText(date.slice(0,11),0,6);
  p.lineWidth=3; for(let k=-1.5;k<=1.5;k++){ p.beginPath(); for(let xx=-70;xx>=-330;xx-=4){ const yy=k*16+Math.sin(xx/14)*5; xx===-70?p.moveTo(xx,yy):p.lineTo(xx,yy);} p.stroke(); }
  p.setTransform(1,0,0,1,0,0); p.globalCompositeOperation="destination-out";
  for(let i=0;i<500;i++){ p.fillStyle=`rgba(0,0,0,${.3+rng()*.7})`; p.beginPath(); p.arc(rng()*520,rng()*200,.5+rng()*2.2,0,7); p.fill(); }
  x.save(); x.globalAlpha=.62; x.translate(cx,cy); x.rotate(.08); x.drawImage(c,-400,-100); x.restore();
}

/* ================= postal index stencil ================= */
const P={TL:[0,0],TR:[1,0],ML:[0,.5],MR:[1,.5],BL:[0,1],BR:[1,1]};
const SEG={t:["TL","TR"],m:["ML","MR"],b:["BL","BR"],lt:["TL","ML"],rt:["TR","MR"],lb:["ML","BL"],rb:["MR","BR"],dt:["TR","ML"],db:["MR","BL"]};
const DIG={0:"t b lt lb rt rb",1:"dt rt rb",2:"t rt db b",3:"t dt m rb b",4:"lt m rt rb",5:"t lt m rb b",6:"dt lb b rb m",7:"t dt lb",8:"t b m lt lb rt rb",9:"t lt rt m db"};
function stencil(x,X,Y,w,h){ x.save(); x.fillStyle="#777";
  const dots=(a,b)=>{ const n=Math.round(Math.hypot((b[0]-a[0])*w,(b[1]-a[1])*h)/7); for(let i=0;i<=n;i++){ x.beginPath(); x.arc(X+(a[0]+(b[0]-a[0])*i/n)*w,Y+(a[1]+(b[1]-a[1])*i/n)*h,1.1,0,7); x.fill(); } };
  for(const k in SEG) dots(P[SEG[k][0]],P[SEG[k][1]]); x.restore(); }
function digit(x,d,X,Y,w,h,rng,color){ x.save(); x.strokeStyle=color; x.lineWidth=3.2; x.lineCap="round"; x.globalAlpha=.9;
  for(const k of DIG[d].split(" ")){ const [a,b]=SEG[k].map(n=>P[n]); const j=()=>(rng()-.5)*3;
    x.beginPath(); x.moveTo(X+a[0]*w+j(),Y+a[1]*h+j()); x.lineTo(X+b[0]*w+j(),Y+b[1]*h+j()); x.stroke(); } x.restore(); }

/* ================= back ================= */
const backImprint=()=>S.siteMark?`© Новогодняя почта · ${SITE_URL}`:"© Новогодняя почта, 1987.  Т. 12 млн.  Ц. 5 к.";
/* Where the vertical imprint sits on the back (canvas px), for a clickable link in the PDF. */
function backLinkSpot(){ if(!S.siteMark||backId()!=="classic") return null; const m=mk(10,10).getContext("2d"); m.font='14px "PT Serif", serif'; const w=m.measureText(backImprint()).width; return {x:686,y:880-w,w:18,h:w}; }
/* Small site address in a corner, drawn last so aging doesn't hide it. */
function siteCorner(x,W,H,size,color,alpha){ if(!S.siteMark) return; x.save(); x.globalAlpha=alpha; x.fillStyle=color; x.font=`${size}px "PT Sans", sans-serif`; x.textAlign="right"; x.textBaseline="bottom"; x.fillText(SITE_URL,W-size,H-size*.6); x.restore(); }
const backId=()=>BACKS.some(b=>b.id===S.back)?S.back:"classic";
const kit=()=>({S,mk,rngFrom,paper,age,wrap,handLine,handFont,heart,signLines,star,flake,drawStamp,postmark,tone,SITE_URL});
function renderBack(){ const id=backId(); return id==="classic"?renderClassic():BACK_RENDER[id](kit()); }
function renderClassic(){
  const W=1280,H=918,c=mk(W,H),x=c.getContext("2d"),rng=rngFrom(S.seed*31+hash(S.text+S.to));
  paper(x,W,H,rng);
  const PR="#2e2e2e"; x.fillStyle=PR; x.strokeStyle=PR;
  const hl=(x1,x2,y,lw=1.6)=>{ x.lineWidth=lw; x.beginPath(); x.moveTo(x1,y); x.lineTo(x2,y); x.stroke(); };
  x.font='italic 700 22px "PT Serif", serif'; x.fillText("Куда",712,290); hl(778,1232,292);
  [350,412,472].forEach(y=>hl(712,1232,y));
  x.fillText("Кому",712,532); hl(780,1232,534); hl(712,1232,598,4);
  x.font='15px "PT Sans", sans-serif'; x.fillText("Индекс предприятия связи и адрес отправителя",712,622);
  [692,754,816,878].forEach(y=>hl(712,1232,y));
  hl(15,670,627); x.lineWidth=1.6; x.beginPath(); x.moveTo(670,627); x.lineTo(670,885); x.stroke();
  x.save(); x.translate(700,880); x.rotate(-Math.PI/2); x.font='14px "PT Serif", serif'; x.fillText(backImprint(),0,0); x.restore();
  for(let i=0;i<7;i++) x.fillRect(58+i*80,712,64,16); x.fillRect(58,738,64,8);
  const zip=(S.zip||"").replace(/\D/g,"").slice(0,6);
  for(let i=0;i<6;i++){ stencil(x,148+i*80,752,46,80); if(zip[i]) digit(x,zip[i],148+i*80,752,46,80,rng,S.ink); }
  x.font='15px "PT Sans", sans-serif'; x.textAlign="center"; x.fillText("Пишите индекс предприятия связи места назначения",330,896); x.textAlign="left";
  drawStamp(x,S.stamp,1058,40,135,200,S.stampLabel,tone());
  if(S.postmark) postmark(x,1045,190,S.pmDate||"",rng);
  if(S.to.trim()){ x.font=handFont(38); const tw=Math.min(430,x.measureText(S.to).width); handLine(x,S.to,800+(430-tw)/2*.4,526,38,rng,S.ink); }
  if(S.addr.trim()){ x.font=handFont(32); const ys=[[790,284],[716,343],[716,405],[716,465]];
    wrap(x,S.addr,440).slice(0,4).forEach((l,i)=>handLine(x,l,ys[i][0],ys[i][1],32,rng,S.ink)); }
  const X0=28,MAXW=620,TOP=30,BOTTOM=600;
  let size=Math.round(44*S.hand/100), lines, sig, lh;
  for(;size>=16;size-=2){ x.font=handFont(size); lines=wrap(x,S.text,MAXW); sig=signLines(x,MAXW-40); lh=size*1.6;
    if((lines.length+(sig.length?1.2+sig.length:0))*lh<=BOTTOM-TOP) break; }
  let y=TOP+size*1.15;
  for(const l of lines){ if(l) handLine(x,l,X0,y,size,rng,S.ink); y+=lh; }
  if(sig.length){ y+=lh*1.2; let endX=0;
    sig.forEach((l,i)=>{ x.font=handFont(size); const w=x.measureText(l).width; const sx=S.signAlign==="right"?X0+MAXW-w-(S.heart&&i===sig.length-1?size:0):X0+4;
      endX=handLine(x,l,sx,y,size,rng,S.ink); if(i<sig.length-1) y+=lh; });
    if(S.heart) heart(x,endX+size*.5,y-size*.32,size*.9,S.ink); }
  age(x,W,H,rng);
  return c;
}

/* ================= front ================= */
function fir(x,cx,base,h,col,rng,snow=true){
  for(let i=0;i<4;i++){
    const top=base-h+i*h*.2, bot=base-h*.18-(3-i)*h*.18+h*.06, hw=h*(.16+i*.08);
    x.fillStyle=col; x.beginPath(); x.moveTo(cx,top); x.lineTo(cx-hw,bot); x.lineTo(cx+hw,bot); x.closePath(); x.fill();
    if(snow){ x.fillStyle="rgba(255,255,255,.92)"; x.beginPath(); x.moveTo(cx-hw,bot);
      for(let k=0;k<=6;k++){ const px=cx-hw+2*hw*k/6; x.quadraticCurveTo(px-hw/6,bot-6-rng()*8,px,bot-3); } x.lineTo(cx+hw,bot); x.closePath(); x.fill(); }
  }
  x.fillStyle="#5a3d2b"; x.fillRect(cx-h*.03,base-h*.12,h*.06,h*.12);
}
function forestRows(x,W,H,rng,rows){ rows.forEach(([base,h,col,n])=>{ for(let i=0;i<n;i++) fir(x,i*W/(n-1)+(rng()-.5)*30,base+(rng()-.5)*14,h*(.7+rng()*.5),col,rng); }); }
function snowGround(x,W,H,col,y0=.74){ x.fillStyle=col; x.beginPath(); x.moveTo(0,H*y0); x.quadraticCurveTo(W*.3,H*(y0-.08),W*.6,H*(y0+.01)); x.quadraticCurveTo(W*.85,H*(y0+.08),W,H*(y0-.01)); x.lineTo(W,H); x.lineTo(0,H); x.closePath(); x.fill(); }
function snowfall(x,W,H,rng,n,col="#fff"){ x.fillStyle=col; for(let i=0;i<n;i++){ x.globalAlpha=.5+rng()*.5; x.beginPath(); x.arc(rng()*W,rng()*H*.9,1+rng()*3,0,7); x.fill(); } x.globalAlpha=1; }
function scene(x,W,H,rng){
  const sc=S.scene;
  if(sc==="night"){
    const g=x.createLinearGradient(0,0,0,H*.75); g.addColorStop(0,"#0b1838"); g.addColorStop(1,"#35588f"); x.fillStyle=g; x.fillRect(0,0,W,H);
    for(let i=0;i<220;i++){ x.fillStyle=`rgba(255,255,240,${.3+rng()*.7})`; x.beginPath(); x.arc(rng()*W,rng()*H*.55,.6+rng()*1.6,0,7); x.fill(); }
    const mg=x.createRadialGradient(W*.8,H*.18,40,W*.8,H*.18,180); mg.addColorStop(0,"rgba(255,246,208,.45)"); mg.addColorStop(1,"rgba(255,246,208,0)"); x.fillStyle=mg; x.fillRect(0,0,W,H);
    x.fillStyle="#fff6d0"; x.beginPath(); x.arc(W*.8,H*.18,58,0,7); x.fill();
    forestRows(x,W,H,rng,[[H*.55,130,"#20386a",40],[H*.67,190,"#172c57",26]]);
    snowGround(x,W,H,"#dfe9f7",.75);
    const hx=W*.6, hy=H*.86; x.fillStyle="#5b3a29"; x.fillRect(hx,hy-120,200,120);
    x.fillStyle="#fbfdff"; x.beginPath(); x.moveTo(hx-25,hy-115); x.lineTo(hx+100,hy-200); x.lineTo(hx+225,hy-115); x.closePath(); x.fill();
    const wg=x.createRadialGradient(hx+100,hy-60,5,hx+100,hy-60,110); wg.addColorStop(0,"rgba(255,213,107,.6)"); wg.addColorStop(1,"rgba(255,213,107,0)"); x.fillStyle=wg; x.fillRect(hx-60,hy-180,320,240);
    x.fillStyle="#ffd56b"; x.fillRect(hx+70,hy-90,60,50); x.strokeStyle="#5b3a29"; x.lineWidth=4; x.beginPath(); x.moveTo(hx+100,hy-90); x.lineTo(hx+100,hy-40); x.moveTo(hx+70,hy-65); x.lineTo(hx+130,hy-65); x.stroke();
    fir(x,160,H*.97,300,"#1f4a3a",rng); fir(x,W-110,H*.96,230,"#1f4a3a",rng);
    snowfall(x,W,H,rng,150);
  } else if(sc==="tree"){
    const g=x.createRadialGradient(W/2,H*.45,50,W/2,H*.5,W*.7); g.addColorStop(0,"#fff8e8"); g.addColorStop(1,"#efcf98"); x.fillStyle=g; x.fillRect(0,0,W,H);
    for(let i=0;i<26;i++) flake(x,rng()*W,rng()*H,10+rng()*28,`rgba(120,160,210,${.25+rng()*.3})`,2);
    x.fillStyle="#f6efe0"; x.fillRect(0,H*.88,W,H*.12);
    const base=H*.9, h=H*.8, top=base-h;
    fir(x,W/2,base,h,"#2f6b4c",rng,false);
    const cols=["#d33b3b","#f2c14e","#3a7bd5","#e86fa8","#ffffff","#8e5cc9"];
    for(let k=0;k<4;k++){ const y0=top+h*(.28+k*.16); const hw=(y0-top)/h*.38*h*.95; x.strokeStyle="#c9a227"; x.lineWidth=2; x.beginPath(); x.moveTo(W/2-hw,y0-10); x.quadraticCurveTo(W/2,y0+30,W/2+hw,y0+4); x.stroke();
      for(let t=0;t<=1;t+=.1){ const px=(1-t)*(1-t)*(W/2-hw)+2*t*(1-t)*W/2+t*t*(W/2+hw), py=(1-t)*(1-t)*(y0-10)+2*t*(1-t)*(y0+30)+t*t*(y0+4);
        x.fillStyle=cols[(k+Math.round(t*10))%cols.length]; x.beginPath(); x.arc(px,py,5,0,7); x.fill(); } }
    for(let i=0;i<30;i++){ const y=top+h*(.18+rng()*.66); const hw=(y-top)/h*.4*h*.82; const px=W/2+(rng()*2-1)*hw; const r=10+rng()*9;
      const bg=x.createRadialGradient(px-r*.3,y-r*.3,1,px,y,r); const cc=cols[Math.floor(rng()*cols.length)]; bg.addColorStop(0,"#fff"); bg.addColorStop(.35,cc); bg.addColorStop(1,cc);
      x.fillStyle=bg; x.beginPath(); x.arc(px,y,r,0,7); x.fill(); }
    x.fillStyle="#f2c14e"; star(x,W/2,top+6,48,20); x.fill(); x.strokeStyle="#c98f1c"; x.lineWidth=3; x.stroke();
    [[W/2-250,150,"#c62828","#f2c14e"],[W/2+150,120,"#3a7bd5","#ffffff"],[W/2-60,100,"#8e5cc9","#f2c14e"]].forEach(([gx,s,c1,c2])=>{
      const gy=base-s*.75+20; x.fillStyle=c1; x.fillRect(gx,gy,s,s*.75); x.fillStyle=c2; x.fillRect(gx+s*.44,gy,s*.12,s*.75); x.fillRect(gx,gy+s*.3,s,s*.1);
      x.beginPath(); x.ellipse(gx+s*.4,gy-8,s*.14,s*.07,-.4,0,7); x.ellipse(gx+s*.6,gy-8,s*.14,s*.07,.4,0,7); x.fill(); });
  } else if(sc==="snowman"){
    const g=x.createLinearGradient(0,0,0,H*.6); g.addColorStop(0,"#bcd5ec"); g.addColorStop(.8,"#eef2c4"); x.fillStyle=g; x.fillRect(0,0,W,H);
    forestRows(x,W,H,rng,[[H*.5,120,"#8db0dc",40],[H*.63,180,"#5d8bc8",26]]);
    snowGround(x,W,H,"#fbfdff",.7);
    const sx=W*.34, sy=H*.93;
    [[0,150],[-220,112],[-380,78]].forEach(([dy,r])=>{ const gg=x.createRadialGradient(sx-r*.3,sy+dy-r-r*.3,r*.2,sx,sy+dy-r,r); gg.addColorStop(0,"#ffffff"); gg.addColorStop(1,"#cfe0f2"); x.fillStyle=gg; x.beginPath(); x.arc(sx,sy+dy-r,r,0,7); x.fill(); });
    x.save(); x.translate(sx+8,sy-552); x.rotate(-.15); x.fillStyle="#b5652e"; x.beginPath(); x.moveTo(-55,30); x.lineTo(-42,-50); x.lineTo(42,-50); x.lineTo(55,30); x.closePath(); x.fill();
    x.strokeStyle="#7c3f17"; x.lineWidth=4; for(let i=-30;i<=30;i+=20){ x.beginPath(); x.moveTo(i,28); x.lineTo(i*.8,-48); x.stroke(); } x.restore();
    x.fillStyle="#222"; [[-26,-478],[26,-478]].forEach(([dx,dy])=>{ x.beginPath(); x.arc(sx+dx,sy+dy,9,0,7); x.fill(); });
    for(let i=-3;i<=3;i++){ x.beginPath(); x.arc(sx+i*12,sy-436+i*i*1.4,5,0,7); x.fill(); }
    [-370,-325,-280].forEach(dy=>{ x.beginPath(); x.arc(sx,sy+dy,10,0,7); x.fill(); });
    x.fillStyle="#f08a24"; x.beginPath(); x.moveTo(sx,sy-468); x.lineTo(sx+90,sy-458); x.lineTo(sx,sy-450); x.fill();
    x.fillStyle="#c62828"; x.fillRect(sx-80,sy-410,160,30); x.fillRect(sx+30,sy-392,34,100); x.fillStyle="#f2c14e"; for(let i=0;i<5;i++) x.fillRect(sx-68+i*32,sy-410,12,30);
    x.strokeStyle="#5a3d2b"; x.lineWidth=8; x.lineCap="round"; x.beginPath(); x.moveTo(sx-100,sy-350); x.lineTo(sx-240,sy-440); x.moveTo(sx-200,sy-414); x.lineTo(sx-230,sy-480); x.moveTo(sx+100,sy-350); x.lineTo(sx+240,sy-430); x.moveTo(sx+200,sy-405); x.lineTo(sx+250,sy-465); x.stroke();
    fir(x,W-180,H*.95,300,"#2f6b4c",rng);
    snowfall(x,W,H,rng,160);
  } else if(sc==="flakes"){
    const g=x.createLinearGradient(0,0,W,H); g.addColorStop(0,"#1b3f7a"); g.addColorStop(1,"#4b7fc4"); x.fillStyle=g; x.fillRect(0,0,W,H);
    for(let i=0;i<46;i++) flake(x,rng()*W,rng()*H,14+rng()*80,`rgba(255,255,255,${.25+rng()*.6})`,2+rng()*4);
    snowfall(x,W,H,rng,120);
  } else {
    const g=x.createLinearGradient(0,0,0,H*.6); g.addColorStop(0,"#c3d8ec"); g.addColorStop(.75,"#f3efb4"); x.fillStyle=g; x.fillRect(0,0,W,H);
    forestRows(x,W,H,rng,[[H*.48,110,"#8db0dc",44],[H*.6,170,"#5d8bc8",30],[H*.73,230,"#3463ab",20]]);
    snowGround(x,W,H,"#fbfdff",.74);
    x.strokeStyle="#d3e2f2"; x.lineWidth=3; for(let i=0;i<14;i++){ const yy=H*.82+rng()*H*.15, xx=rng()*W; x.beginPath(); x.moveTo(xx,yy); x.quadraticCurveTo(xx+60,yy-6,xx+140,yy); x.stroke(); }
    fir(x,150,H*.97,300,"#2f6b4c",rng); fir(x,W-130,H*.95,240,"#2f6b4c",rng);
    snowfall(x,W,H,rng,180);
  }
}
function frame(x,W,H,rng){
  const f=S.frame;
  if(f==="white"){ x.save(); x.strokeStyle=tone(); x.lineWidth=60; x.strokeRect(0,0,W,H); x.strokeStyle="rgba(90,70,50,.45)"; x.lineWidth=1.5; x.strokeRect(36,36,W-72,H-72); x.restore(); }
  else if(f==="gold"){ x.save(); const g=x.createLinearGradient(0,0,W,H); g.addColorStop(0,"#a87a1c"); g.addColorStop(.5,"#ffe08a"); g.addColorStop(1,"#a87a1c");
    x.strokeStyle=g; x.lineWidth=8; x.strokeRect(22,22,W-44,H-44); x.lineWidth=2.5; x.strokeRect(38,38,W-76,H-76);
    x.fillStyle=g; [[38,38],[W-38,38],[38,H-38],[W-38,H-38]].forEach(([cx,cy])=>{ star(x,cx,cy,22,8,4); x.fill(); }); x.restore(); }
  else if(f==="flakes"){ [[70,70],[W-70,70],[70,H-70],[W-70,H-70]].forEach(([cx,cy])=>{ flake(x,cx,cy,60,"rgba(255,255,255,.95)",6); flake(x,cx+(cx<W/2?80:-80),cy+(cy<H/2?30:-30),24,"rgba(255,255,255,.85)",3); flake(x,cx+(cx<W/2?25:-25),cy+(cy<H/2?95:-95),20,"rgba(255,255,255,.85)",3); }); }
  else if(f==="garland"){ x.save(); const cols=["#e53935","#fdd835","#43a047","#1e88e5","#ec407a"]; let i=0;
    for(let s=0;s<5;s++){ const x0=s*W/5, x1=(s+1)*W/5; x.strokeStyle="#2a3b2a"; x.lineWidth=3; x.beginPath(); x.moveTo(x0,8); x.quadraticCurveTo((x0+x1)/2,90,x1,8); x.stroke();
      for(let t=.08;t<1;t+=.14){ const px=(1-t)*(1-t)*x0+2*t*(1-t)*(x0+x1)/2+t*t*x1, py=(1-t)*(1-t)*8+2*t*(1-t)*90+t*t*8; const c=cols[i++%cols.length];
        const gl=x.createRadialGradient(px,py+12,2,px,py+12,30); gl.addColorStop(0,c+"aa"); gl.addColorStop(1,c+"00"); x.fillStyle=gl; x.fillRect(px-30,py-18,60,60);
        x.fillStyle=c; x.beginPath(); x.ellipse(px,py+12,8,13,0,0,7); x.fill(); x.fillStyle="#444"; x.fillRect(px-5,py-2,10,6); } }
    x.restore(); }
  else if(ORN_FRAMES.includes(f)) ornFrontFrame(kit(),f,x,W,H);
}
function titlePaint(x,box){
  const c=S.titleColor;
  if(c==="gold"||c==="silver"){ const g=x.createLinearGradient(0,box.y0,0,box.y1); const s=c==="gold"?["#a87a1c","#ffe08a","#b8860b"]:["#7c8895","#f4f7fa","#8a96a3"];
    g.addColorStop(0,s[0]); g.addColorStop(.5,s[1]); g.addColorStop(1,s[2]); return g; }
  return c;
}
function drawTitle(x,W,H){
  const t=S.title.trim(); if(!t) return;
  const fam=S.titleFont, wgt=fam==="PT Sans"?"700 ":"";
  let size=S.titleSize; const setF=()=>{ x.font=`${wgt}${size}px "${fam}", "Marck Script", cursive`; }; setF();
  const pos=S.titlePos, side=/left|right/.test(pos);
  const maxW=side?W*.55:W*.86;
  while(x.measureText(t).width>maxW && size>28){ size-=4; setF(); }
  const tw=x.measureText(t).width, pad=(ORN_FRAMES.includes(S.frame)?frontBand(W,H)+30:S.frame==="white"||S.frame==="gold"?70:40)+(S.frame==="garland"&&pos.startsWith("top")?60:0);
  const cx=pos.endsWith("left")?pad+tw/2:pos.endsWith("right")?W-pad-tw/2:W/2;
  const cy=pos.startsWith("top")?pad+size*.85:pos.startsWith("bottom")?H-pad-size*.15:H/2+size*.3;
  const fill=titlePaint(x,{y0:cy-size,y1:cy+size*.2});
  const ol={white:"rgba(255,255,255,.95)",dark:"rgba(30,30,40,.85)",gold:"#d8a93a",none:null}[S.outline];
  x.save(); x.lineJoin="round"; x.textAlign="center";
  const paint=(str,px,py)=>{ if(ol){ x.strokeStyle=ol; x.lineWidth=size*.12; x.strokeText(str,px,py);} x.shadowColor="rgba(0,0,0,.25)"; x.shadowBlur=6; x.shadowOffsetY=2; x.fillStyle=fill; x.fillText(str,px,py); x.shadowColor="transparent"; };
  if(S.titleArc==="arc"){
    const R=Math.max(tw*.95,520), down=pos.startsWith("bottom"); const span=tw/R; let acc=0;
    const ccy=down?cy-size*.3-R:cy+R;
    for(const ch of t){ const cw=x.measureText(ch).width; const mid=acc+cw/2; acc+=cw;
      const a=down? Math.PI/2+span/2-mid/R : -Math.PI/2-span/2+mid/R;
      x.save(); x.translate(cx+Math.cos(a)*R, ccy+Math.sin(a)*R); x.rotate(down?a-Math.PI/2:a+Math.PI/2); paint(ch,0,0); x.restore(); }
  } else paint(t,cx,cy);
  x.restore();
}
export function isPortrait(){ if(S.orient==="port") return true; if(S.orient==="land") return false; return !!IMG && IMG.height>IMG.width; }
function renderFront(){
  const port=isPortrait(), W=port?918:1280, H=port?1280:918, c=mk(W,H),x=c.getContext("2d"),rng=rngFrom(S.seed*17+hash(S.scene));
  const a=S.aging/100; x.filter=a>0?`sepia(${a*.35}) saturate(${1+a*.1}) contrast(1.03)`:"none";
  if(IMG){ const r=Math.max(W/IMG.width,H/IMG.height), w=IMG.width*r, h=IMG.height*r; x.drawImage(IMG,(W-w)/2,(H-h)/2,w,h); } else scene(x,W,H,rng);
  x.filter="none";
  frame(x,W,H,rng); drawTitle(x,W,H); age(x,W,H,rng);
  return c;
}

/* ================= notebook ================= */
function renderNotebook(){
  const A4=S.nbRule==="a4"; /* blank A4 sheet: no rules, no spiral, 210:297 */
  const W=731,H=A4?1034:928,CELL=23,out=[];
  const lay=k=>{ const SIZE=Math.round(30*k*S.hand/100), meas=mk(10,10).getContext("2d"); meas.font=handFont(SIZE);
    const items=wrap(meas,S.text,560).map(t=>({t}));
    const sig=signLines(meas,520); sig.forEach((t,i)=>items.push({t,heart:S.heart&&i===sig.length-1,sign:true}));
    if(S.nbDate.trim()) items.push({t:S.nbDate});
    return {SIZE,LH:46*k,items,k}; };
  /* A short text gets bigger handwriting on 3 cells instead of 2, filling ~2/3 of the sheet. */
  const big=lay(1.5), rows=big.items.length+(S.nbTitle.trim()?1:0);
  const {SIZE,LH,items,k}=CELL/2+big.LH-10+(rows-1)*big.LH<=H*.72?big:lay(1);
  const rng=rngFrom(S.seed*13+hash(S.text));
  let page=0,idx=0;
  while(idx<items.length||page===0){
    const c=mk(W,H),x=c.getContext("2d"); out.push(c);
    paper(x,W,H,rng);
    x.strokeStyle="rgba(90,140,200,.42)"; x.lineWidth=1;
    if(S.nbRule==="grid") for(let gx=CELL/2;gx<W;gx+=CELL){ x.beginPath(); x.moveTo(gx+.5,0); x.lineTo(gx+.5,H); x.stroke(); }
    if(!A4) for(let gy=S.nbRule==="lines"?(CELL/2+LH-10-11*k)%LH:CELL/2;gy<H;gy+=S.nbRule==="lines"?LH:CELL){ x.beginPath(); x.moveTo(0,gy+.5); x.lineTo(W,gy+.5); x.stroke(); }
    const left=page%2===0, sx=left?0:W-22;
    if(S.nbRule==="lines"){ x.strokeStyle="rgba(210,60,60,.55)"; x.lineWidth=1.5; const mx=left?W-60:60; x.beginPath(); x.moveTo(mx,0); x.lineTo(mx,H); x.stroke(); }
    if(!A4){ x.fillStyle=tone(); x.fillRect(sx,0,22,H); }
    if(!A4) for(let sy=14;sy<H;sy+=30){ x.fillStyle="#3b3b3b"; x.beginPath(); x.moveTo(sx+4,sy); x.lineTo(sx+18,sy+3); x.lineTo(sx+14,sy+12); x.lineTo(sx+3,sy+7); x.closePath(); x.fill(); x.fillStyle="#9a9a9a"; x.fillRect(sx+6,sy+4,7,3); }
    const tx=A4?60:left?36:(S.nbRule==="lines"?72:18);
    let y=CELL/2+LH-10;
    if(page===0&&S.nbTitle.trim()){ x.font=handFont(SIZE); const w=x.measureText(S.nbTitle).width; handLine(x,S.nbTitle,(W-w)/2,y-14,SIZE,rng,S.ink); y+=LH; }
    for(;idx<items.length&&y<H-12;idx++,y+=LH){
      const it=items[idx]; if(!it.t) continue;
      let px=tx; if(it.sign&&S.signAlign==="right"){ x.font=handFont(SIZE); px=Math.max(tx,620-x.measureText(it.t).width); }
      const end=handLine(x,it.t,px+(rng()-.5)*6,y,SIZE,rng,S.ink);
      if(it.heart) heart(x,end+18,y-10,26,S.ink);
    }
    age(x,W,H,rng);
    page++; if(page>6) break;
  }
  { const c=out[out.length-1]; siteCorner(c.getContext("2d"),c.width-(A4?0:22),c.height,15,"#3a3a3a",.35); }
  return out;
}

/* ================= desk, spread, video ================= */
export function deskBg(x,W,H,rng){
  const d=S.deskBg;
  if(d==="wood"){ const g=x.createLinearGradient(0,0,W,0); g.addColorStop(0,"#7a4a26"); g.addColorStop(.5,"#8f5a30"); g.addColorStop(1,"#6e4220"); x.fillStyle=g; x.fillRect(0,0,W,H);
    for(let i=0;i<90;i++){ x.strokeStyle=`rgba(${rng()<.5?"60,30,10":"170,110,60"},${.12+rng()*.18})`; x.lineWidth=1+rng()*3; const y=rng()*H; x.beginPath(); x.moveTo(0,y); x.bezierCurveTo(W*.3,y+(rng()-.5)*30,W*.6,y+(rng()-.5)*30,W,y+(rng()-.5)*20); x.stroke(); } }
  else if(d==="cloth"){ x.fillStyle="#8e1f22"; x.fillRect(0,0,W,H); x.save(); x.globalAlpha=.25; x.globalCompositeOperation="overlay"; x.fillStyle=x.createPattern(noise(),"repeat"); x.fillRect(0,0,W,H); x.restore();
    x.strokeStyle="rgba(255,255,255,.07)"; x.lineWidth=2; for(let i=-H;i<W;i+=14){ x.beginPath(); x.moveTo(i,0); x.lineTo(i+H,H); x.stroke(); } }
  else if(d==="white"){ x.fillStyle="#f3f4f6"; x.fillRect(0,0,W,H); }
  else if(d==="dark"){ const g=x.createRadialGradient(W/2,H/2,50,W/2,H/2,Math.max(W,H)*.7); g.addColorStop(0,"#2a3442"); g.addColorStop(1,"#141a22"); x.fillStyle=g; x.fillRect(0,0,W,H); }
  else { const g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,"#dfe9f3"); g.addColorStop(1,"#c6d6e8"); x.fillStyle=g; x.fillRect(0,0,W,H);
    for(let i=0;i<24;i++) flake(x,rng()*W,rng()*H,8+rng()*24,`rgba(255,255,255,${.4+rng()*.5})`,2); }
}
function placeCard(x,img,cx,cy,bw,bh,rot){
  const k=Math.min(bw/img.width,bh/img.height), w=img.width*k, h=img.height*k; x.save(); x.translate(cx,cy); x.rotate(rot);
  x.shadowColor="rgba(0,0,0,.35)"; x.shadowBlur=w*.04; x.shadowOffsetY=w*.015; x.drawImage(img,-w/2,-h/2,w,h); x.restore();
}
function renderSpread(front,back){
  const row=S.layout==="row"; const W=row?1600:900, H=row?720:1300;
  const c=mk(W,H),x=c.getContext("2d"),rng=rngFrom(S.seed*5+1); deskBg(x,W,H,rng);
  if(row){ placeCard(x,front,W*.27,H*.5,680,600,-.045); placeCard(x,back,W*.73,H*.5,680,600,.035); }
  else { placeCard(x,front,W*.5,H*.27,760,560,-.03); placeCard(x,back,W*.5,H*.73,760,560,.025); }
  siteCorner(x,W,H,18,S.deskBg==="white"||S.deskBg==="snow"?"#55606e":"#ffffff",.6);
  return c;
}
/* true-perspective flip by vertical strips */
export function drawFlip(x,front,back,cx,cy,bw,bh,theta){
  const c=Math.cos(theta), s=Math.sin(theta), N=72, face=c>=0?front:back;
  const fk=Math.min(bw/face.width,bh/face.height), w=face.width*fk, h=face.height*fk, f=bw*2.4;
  const shade=(1-Math.abs(c))*.35;
  x.save(); x.fillStyle="rgba(0,0,0,.25)"; x.filter="blur(14px)"; x.beginPath(); x.ellipse(cx,cy+h*.52,w*.48*Math.max(.15,Math.abs(c)),18,0,0,7); x.fill(); x.restore();
  for(let i=0;i<N;i++){
    const u0=-1+2*i/N, u1=u0+2/N;
    const p=u=>{ const z=u*s*w/2; const k=f/(f+z); return [cx+u*c*w/2*k,k]; };
    const [x0,k0]=p(u0),[x1,k1]=p(u1); const k=(k0+k1)/2, hh=h*k;
    let frac0=(u0+1)/2, frac1=(u1+1)/2; if(c<0){ frac0=1-frac0; frac1=1-frac1; }
    const sx=Math.min(frac0,frac1)*face.width, sw=Math.abs(frac1-frac0)*face.width;
    const dx=Math.min(x0,x1), dw=Math.abs(x1-x0)+.8;
    x.drawImage(face,sx,0,sw,face.height,dx,cy-hh/2,dw,hh);
    if(shade>0){ x.fillStyle=`rgba(0,0,0,${shade*(.6+.4*((c>=0?u0:-u0)*Math.sign(s)+1)/2)})`; x.fillRect(dx,cy-hh/2,dw,hh); }
  }
}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export function thetaAt(t){ if(t<1.2) return 0; if(t<2.4) return ease((t-1.2)/1.2)*Math.PI; if(t<4.8) return Math.PI; if(t<6) return Math.PI+ease((t-4.8)/1.2)*Math.PI; return 0; }
export const VIDEO_LEN=8;
/* The last seconds of the clip: the card shrinks and the site address shows. */
export const VIDEO_OUTRO=1.2;


/* ================= public API ================= */
export function sanitize(state){
  const out={...DEFAULTS};
  if(state && typeof state==="object") for(const k in DEFAULTS) if(k in state && typeof state[k]===typeof DEFAULTS[k]) out[k]=state[k];
  if(!BACKS.some(b=>b.id===out.back)) out.back="classic";
  return out;
}
function withState(state,image,fn){ S=sanitize(state); IMG=image||null; return fn(); }
/* Diagonal "ОБРАЗЕЦ" marks for unpaid downloads. */
export function watermark(c){
  const x=c.getContext("2d"), W=c.width, H=c.height;
  x.save(); x.globalAlpha=.16; x.fillStyle="#000"; x.font=`700 ${Math.round(W/14)}px "PT Sans", sans-serif`; x.textAlign="center";
  x.translate(W/2,H/2); x.rotate(-Math.atan2(H,W));
  for(let i=-2;i<=2;i++) x.fillText("ОБРАЗЕЦ · OTKRITKI",0,i*W/7);
  x.restore(); return c;
}
export const render={
  portrait:(st,img)=>withState(st,img,isPortrait),
  front:(st,img)=>withState(st,img,renderFront),
  back:(st,img)=>withState(st,img,renderBack),
  backLink:(st)=>withState(st,null,backLinkSpot),
  notebook:(st,img)=>withState(st,img,renderNotebook),
  spread:(st,img)=>withState(st,img,()=>renderSpread(renderFront(),renderBack())),
  desk:(st,W,H)=>withState(st,null,()=>{ const c=mk(W,H); deskBg(c.getContext("2d"),W,H,rngFrom(S.seed*5+1)); return c; }),
  /* Small preview of a back template, with its recommended ink. */
  backThumb:(st,canvas,id)=>withState({...st,back:id,ink:BACKS.find(b=>b.id===id)?.ink||st.ink},null,()=>{ const x=canvas.getContext("2d"); x.drawImage(renderBack(),0,0,canvas.width,canvas.height); }),
  stampThumb:(st,canvas,idx)=>withState(st,null,()=>{ const x=canvas.getContext("2d"); x.clearRect(0,0,canvas.width,canvas.height); drawStamp(x,idx,8,8,canvas.width-16,canvas.height-16,S.stampLabel,null); })
};
