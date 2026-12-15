/* Аватарки учеников Nihao Mickey: зверята (свои рисунки), эмодзи на градиенте, своё фото.
   Значение аватарки — строка:
     ""            → знак китайского зодиака (по умолчанию)
     "a:panda"     → зверёк из набора ANIMALS
     "e:🦄:3"      → эмодзи + номер градиента фона
     "p:data:..."  → своё фото (квадрат 256×256, JPEG)                                         */
(function(){
const INK="#2b1d24";
const eye=(x,y,s=1)=>`<ellipse cx="${x}" cy="${y}" rx="${4.2*s}" ry="${5*s}" fill="${INK}"/><circle cx="${x+1.5*s}" cy="${y-1.9*s}" r="${1.6*s}" fill="#fff"/>`;
const eyes=(y,d=12,s=1)=>eye(50-d,y,s)+eye(50+d,y,s);
const cheeks=(y,d=21,c="#ff8fb1",o=.6)=>`<ellipse cx="${50-d}" cy="${y}" rx="6" ry="3.6" fill="${c}" opacity="${o}"/><ellipse cx="${50+d}" cy="${y}" rx="6" ry="3.6" fill="${c}" opacity="${o}"/>`;
const smile=(y,c=INK)=>`<path d="M44.5 ${y}q2.75 3.2 5.5 0q2.75 3.2 5.5 0" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
const bg=c=>`<rect width="100" height="100" fill="${c}"/>`;
const svg=b=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b}</svg>`;

const ANIMALS=[
 ["panda","Панда",svg(bg("#d8f3e6")+
  `<circle cx="26" cy="30" r="12" fill="${INK}"/><circle cx="74" cy="30" r="12" fill="${INK}"/>`+
  `<circle cx="50" cy="57" r="33" fill="#fff"/>`+
  `<ellipse cx="37" cy="54" rx="8.5" ry="11" transform="rotate(30 37 54)" fill="${INK}"/><ellipse cx="63" cy="54" rx="8.5" ry="11" transform="rotate(-30 63 54)" fill="${INK}"/>`+
  `<circle cx="38" cy="53" r="3.6" fill="#fff"/><circle cx="62" cy="53" r="3.6" fill="#fff"/><circle cx="38.6" cy="53.4" r="1.9" fill="${INK}"/><circle cx="61.4" cy="53.4" r="1.9" fill="${INK}"/>`+
  `<ellipse cx="50" cy="66" rx="4.6" ry="3.2" fill="${INK}"/>`+smile(70)+cheeks(70,22))],
 ["fox","Лисёнок",svg(bg("#ffe4cf")+
  `<path d="M17 18 L42 36 L22 52 Z" fill="#ff8a3d"/><path d="M83 18 L58 36 L78 52 Z" fill="#ff8a3d"/>`+
  `<path d="M22 26 L35 36 L25 45 Z" fill="#ffd9bf"/><path d="M78 26 L65 36 L75 45 Z" fill="#ffd9bf"/>`+
  `<path d="M50 28 C74 28 86 44 84 60 C82 74 66 86 50 86 C34 86 18 74 16 60 C14 44 26 28 50 28Z" fill="#ff8a3d"/>`+
  `<path d="M16 60 C24 62 38 64 50 74 C62 64 76 62 84 60 C82 74 66 86 50 86 C34 86 18 74 16 60Z" fill="#fff"/>`+
  eyes(54,13)+`<ellipse cx="50" cy="70" rx="4.4" ry="3.2" fill="${INK}"/>`+cheeks(65,24))],
 ["cat","Котик",svg(bg("#ebe4ff")+
  `<path d="M18 16 L42 34 L20 50 Z" fill="#9b93b5"/><path d="M82 16 L58 34 L80 50 Z" fill="#9b93b5"/>`+
  `<path d="M23 25 L34 34 L24 42 Z" fill="#ffc4d6"/><path d="M77 25 L66 34 L76 42 Z" fill="#ffc4d6"/>`+
  `<ellipse cx="50" cy="59" rx="34" ry="30" fill="#9b93b5"/>`+
  `<path d="M44 31v8M50 30v9M56 31v8" stroke="#7a7296" stroke-width="3" stroke-linecap="round"/>`+
  eyes(55,13)+`<path d="M46.5 64h7l-3.5 4z" fill="#ff7aa2"/>`+smile(68)+
  `<path d="M12 62l16 2M12 70l16-2M88 62l-16 2M88 70l-16-2" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".9"/>`+cheeks(66,23))],
 ["bunny","Зайка",svg(bg("#ffe1ee")+
  `<ellipse cx="37" cy="26" rx="9" ry="22" transform="rotate(-10 37 26)" fill="#fff"/><ellipse cx="63" cy="26" rx="9" ry="22" transform="rotate(10 63 26)" fill="#fff"/>`+
  `<ellipse cx="37" cy="27" rx="4.5" ry="15" transform="rotate(-10 37 27)" fill="#ffb3cd"/><ellipse cx="63" cy="27" rx="4.5" ry="15" transform="rotate(10 63 27)" fill="#ffb3cd"/>`+
  `<circle cx="50" cy="64" r="29" fill="#fff"/>`+eyes(60,12)+
  `<ellipse cx="50" cy="69" rx="3.6" ry="2.6" fill="#ff7aa2"/><path d="M50 71.5v3" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`+smile(74.5)+
  `<rect x="47.5" y="76.5" width="5" height="4.5" rx="1" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`+cheeks(72,20))],
 ["bear","Мишка",svg(bg("#fff0d8")+
  `<circle cx="25" cy="32" r="12" fill="#b07a4f"/><circle cx="75" cy="32" r="12" fill="#b07a4f"/><circle cx="25" cy="32" r="6.5" fill="#e6bb90"/><circle cx="75" cy="32" r="6.5" fill="#e6bb90"/>`+
  `<circle cx="50" cy="58" r="32" fill="#b07a4f"/><ellipse cx="50" cy="69" rx="14" ry="11" fill="#ecc8a0"/>`+
  eyes(53,13)+`<ellipse cx="50" cy="64.5" rx="5" ry="3.6" fill="${INK}"/>`+smile(70)+cheeks(64,24,"#ff8f8f",.5))],
 ["tiger","Тигрёнок",svg(bg("#fff4c4")+
  `<circle cx="25" cy="31" r="11" fill="#ffa53a"/><circle cx="75" cy="31" r="11" fill="#ffa53a"/><circle cx="25" cy="31" r="5.5" fill="#fff"/><circle cx="75" cy="31" r="5.5" fill="#fff"/>`+
  `<ellipse cx="50" cy="58" rx="34" ry="31" fill="#ffa53a"/>`+
  `<path d="M42 35h16M43.5 41h13M42 47h16M50 35v12" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`+
  `<path d="M16 52h10M17 60h9M84 52h-10M83 60h-9" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`+
  `<ellipse cx="41" cy="72" rx="11" ry="9" fill="#fff"/><ellipse cx="59" cy="72" rx="11" ry="9" fill="#fff"/>`+
  eyes(55,13)+`<path d="M46 65h8l-4 4.2z" fill="${INK}"/>`+smile(71)+cheeks(64,25,"#ff7a7a",.45))],
 ["koala","Коала",svg(bg("#dcecfb")+
  `<circle cx="22" cy="42" r="16" fill="#a7b3c0"/><circle cx="78" cy="42" r="16" fill="#a7b3c0"/><circle cx="22" cy="43" r="9" fill="#eef1f5"/><circle cx="78" cy="43" r="9" fill="#eef1f5"/>`+
  `<circle cx="50" cy="60" r="29" fill="#a7b3c0"/>`+eyes(55,14,.9)+
  `<ellipse cx="50" cy="65" rx="7.5" ry="9.5" fill="#3d3640"/><ellipse cx="48" cy="61" rx="2.2" ry="3" fill="#fff" opacity=".35"/>`+smile(78)+cheeks(70,21))],
 ["frog","Лягушонок",svg(bg("#e1f7d4")+
  `<circle cx="33" cy="40" r="14" fill="#6cc24a"/><circle cx="67" cy="40" r="14" fill="#6cc24a"/>`+
  `<ellipse cx="50" cy="64" rx="36" ry="25" fill="#6cc24a"/>`+
  `<circle cx="33" cy="40" r="9" fill="#fff"/><circle cx="67" cy="40" r="9" fill="#fff"/>`+eyes(41,17,.95)+
  `<path d="M34 68 Q50 80 66 68" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`+
  `<circle cx="45" cy="58" r="1.4" fill="#3f8a2a"/><circle cx="55" cy="58" r="1.4" fill="#3f8a2a"/>`+cheeks(66,26))],
 ["pig","Свинка",svg(bg("#ffe5ea")+
  `<path d="M18 26 L38 30 L28 48 Z" fill="#ff9fb3"/><path d="M82 26 L62 30 L72 48 Z" fill="#ff9fb3"/>`+
  `<circle cx="50" cy="58" r="32" fill="#ffb8c6"/>`+eyes(50,14)+
  `<ellipse cx="50" cy="65" rx="13" ry="9" fill="#ff8fa6"/><ellipse cx="45.5" cy="65" rx="2.4" ry="3.4" fill="#c2506a"/><ellipse cx="54.5" cy="65" rx="2.4" ry="3.4" fill="#c2506a"/>`+
  smile(77.5)+cheeks(64,25,"#ff7b9a",.5))],
 ["penguin","Пингвин",svg(bg("#dff0ff")+
  `<circle cx="50" cy="56" r="33" fill="#2f3b4d"/>`+
  `<path d="M50 44 C38 32 22 40 24 58 C26 74 38 84 50 84 C62 84 74 74 76 58 C78 40 62 32 50 44Z" fill="#fff"/>`+
  eyes(56,12)+`<path d="M44 64 L56 64 L50 71Z" fill="#ffa53a" stroke="#ffa53a" stroke-width="2" stroke-linejoin="round"/>`+cheeks(66,21))],
 ["chick","Цыплёнок",svg(bg("#fff7cc")+
  `<path d="M48 26 C44 18 50 14 52 20 C54 14 60 18 54 27Z" fill="#ffc21f"/>`+
  `<circle cx="50" cy="58" r="31" fill="#ffd84a"/>`+eyes(54,12)+
  `<path d="M43.5 63 L56.5 63 L50 70Z" fill="#ff8a3d" stroke="#ff8a3d" stroke-width="2.5" stroke-linejoin="round"/>`+cheeks(64,22,"#ff8a6a",.55))],
 ["monkey","Обезьянка",svg(bg("#f3e6d6")+
  `<circle cx="19" cy="56" r="11" fill="#8d5a3b"/><circle cx="81" cy="56" r="11" fill="#8d5a3b"/><circle cx="19" cy="56" r="6" fill="#f3cfa6"/><circle cx="81" cy="56" r="6" fill="#f3cfa6"/>`+
  `<circle cx="50" cy="55" r="31" fill="#8d5a3b"/>`+
  `<circle cx="40.5" cy="51" r="11.5" fill="#f3cfa6"/><circle cx="59.5" cy="51" r="11.5" fill="#f3cfa6"/><ellipse cx="50" cy="68" rx="20" ry="14" fill="#f3cfa6"/>`+
  eyes(51,10,.9)+`<circle cx="47" cy="63" r="1.5" fill="${INK}"/><circle cx="53" cy="63" r="1.5" fill="${INK}"/>`+
  `<path d="M41 69 Q50 77 59 69" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`+cheeks(67,21))],
 ["unicorn","Единорог",svg(bg("#ffe2f4")+
  `<path d="M44 30 L50 4 L56 30Z" fill="#ffd166"/><path d="M45.5 24l9-3M47 16l6.5-2.2" stroke="#e8a92c" stroke-width="2" stroke-linecap="round"/>`+
  `<path d="M24 22 L40 34 L24 46Z" fill="#fff"/><path d="M76 22 L60 34 L76 46Z" fill="#fff"/>`+
  `<ellipse cx="50" cy="60" rx="31" ry="29" fill="#fff"/>`+
  `<path d="M22 50 C18 34 30 26 40 30 C44 24 56 22 62 30 C70 26 80 32 78 42 C70 34 60 38 54 34 C48 40 36 36 30 42 C26 44 24 48 22 50Z" fill="#c77dff"/>`+
  `<path d="M40 30 C44 24 56 22 62 30 C56 30 50 32 46 36Z" fill="#ff7ac0"/>`+
  eyes(58,12)+`<ellipse cx="50" cy="74" rx="13" ry="7" fill="#ffd6ea"/><circle cx="46" cy="73.5" r="1.4" fill="#d1709f"/><circle cx="54" cy="73.5" r="1.4" fill="#d1709f"/>`+cheeks(66,22))],
 ["dragon","Дракончик",svg(bg("#dcf4e8")+
  `<path d="M30 34 L22 12 L40 28Z" fill="#ffc94a"/><path d="M70 34 L78 12 L60 28Z" fill="#ffc94a"/>`+
  `<path d="M14 44 L28 40 L26 54Z" fill="#2fae74"/><path d="M86 44 L72 40 L74 54Z" fill="#2fae74"/>`+
  `<ellipse cx="50" cy="56" rx="31" ry="29" fill="#3cc48a"/>`+
  `<path d="M42 28 L46 20 L50 27 L54 20 L58 28" fill="#ff6b6b"/>`+
  `<ellipse cx="50" cy="70" rx="17" ry="11" fill="#a8ebc9"/>`+eyes(52,13)+
  `<circle cx="45" cy="67" r="1.6" fill="#1f7a52"/><circle cx="55" cy="67" r="1.6" fill="#1f7a52"/>`+smile(73)+cheeks(64,24,"#ff8f8f",.5))],
];
/* собаки-маскоты сайта — готовые картинки */
const DOGS=[["love","Лав"],["dolly","Долли"]];
const EMOJI=["😎","🤓","🥳","😺","🦄","🐼","🐉","🐯","🦊","🐸","🐧","🐰","🌸","🍜","🥟","🧋","🎧","🎮","⚽","🎨","📚","🚀","⭐","🌙","🔥","🍀","🌈","💖","🏮","🧧"];
const GRAD=[["#ff5fa8","#ffb36b"],["#7c5cff","#ff5fa8"],["#00a6a6","#5fe0a8"],["#ff7a45","#ffc83d"],["#3a7bd5","#00c6ff"],["#c2185b","#7c5cff"],["#1f9d6f","#b5e655"],["#ff4d6d","#ff9e7a"],["#5b4bdb","#00c2d1"],["#e0457b","#7a5cff"]];
const ZOD=[["鼠","Крыса"],["牛","Бык"],["虎","Тигр"],["兔","Кролик"],["龙","Дракон"],["蛇","Змея"],["马","Лошадь"],["羊","Коза"],["猴","Обезьяна"],["鸡","Петух"],["狗","Собака"],["猪","Свинья"]];
function zodiac(k){let h=5381;for(const c of String(k||""))h=(Math.imul(h,33)+c.charCodeAt(0))>>>0;const z=ZOD[h%12],g=GRAD[(h>>>7)%GRAD.length];return{ch:z[0],name:z[1],g1:g[0],g2:g[1],gi:(h>>>7)%GRAD.length}}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const AMAP=Object.fromEntries(ANIMALS.map(a=>[a[0],a]));

/* разбор значения: что нарисовать */
function parse(v,key){
  v=String(v||"");
  if(v.startsWith("a:")){const id=v.slice(2);if(AMAP[id])return{t:"a",id,name:AMAP[id][1],html:AMAP[id][2]};const d=DOGS.find(x=>x[0]===id);if(d)return{t:"a",id,name:d[1],html:`<img src="/img/${d[0]}.webp?v=2" alt="">`,dog:1}}
  if(v.startsWith("e:")){const p=v.slice(2).split(":");const em=p[0];const gi=+p[1];const g=GRAD[gi>=0&&gi<GRAD.length?gi:zodiac(key).gi];if(em)return{t:"e",em,gi:GRAD.indexOf(g),name:em,g1:g[0],g2:g[1]}}
  if(/^p:data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v))return{t:"p",src:v.slice(2),name:"Фото"};
  const Z=zodiac(key);return{t:"z",ch:Z.ch,name:Z.name,g1:Z.g1,g2:Z.g2};
}
/* HTML аватарки. cls: доп. классы ("sm", "round"…) */
function html(v,key,cls,title){
  const a=parse(v,key),c="avz"+(cls?" "+cls:"")+" av-"+a.t+(a.dog?" av-dog":""),t=title?` title="${esc(title)}"`:"";
  if(a.t==="z")return `<span class="${c}" style="--g1:${a.g1};--g2:${a.g2}"${t} aria-hidden="true">${a.ch}</span>`;
  if(a.t==="e")return `<span class="${c}" style="--g1:${a.g1};--g2:${a.g2}"${t} aria-hidden="true"><span class="em">${a.em}</span></span>`;
  if(a.t==="p")return `<span class="${c}"${t} aria-hidden="true"><img src="${a.src}" alt=""></span>`;
  return `<span class="${c}"${t} aria-hidden="true">${a.html}</span>`;
}
/* фото → квадрат 256×256 JPEG (обрезка по центру) */
function photo(file){return new Promise((res,rej)=>{
  if(!file||!/^image\//.test(file.type))return rej("type");
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{const S=256,c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d");
    const m=Math.min(img.naturalWidth,img.naturalHeight);x.fillStyle="#fff";x.fillRect(0,0,S,S);
    x.drawImage(img,(img.naturalWidth-m)/2,(img.naturalHeight-m)/2,m,m,0,0,S,S);URL.revokeObjectURL(url);
    let q=.85,d=c.toDataURL("image/jpeg",q);while(d.length>40000&&q>.4){q-=.1;d=c.toDataURL("image/jpeg",q)}res("p:"+d)};
  img.onerror=()=>{URL.revokeObjectURL(url);rej("read")};img.src=url})}
window.NMAva={ANIMALS,DOGS,EMOJI,GRAD,zodiac,parse,html,photo};
})();
