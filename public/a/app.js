{
const F=window.FICHES,P=window.PORTES,APERCU=!!window.APERCU,A=APERCU?'a/':'/a/';
const lien=s=>APERCU?'#'+(s||'accueil'):'/'+s,main=document.getElementById('app');
const WA='https://whatsapp.com/channel/0029VbEYKtY8kyyIhGYgHa0q',YT='https://www.youtube.com/@lefildubac?sub_confirmation=1';
const ouverte=f=>Date.now()>=Date.parse(f.date);
const J=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],M=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const quand=d=>{d=new Date(d);return `${J[d.getUTCDay()]} ${d.getUTCDate()===1?'1er':d.getUTCDate()} ${M[d.getUTCMonth()]}`};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
const memo={get(){try{return JSON.parse(localStorage.getItem('fildubac'))||{}}catch{return {}}},set(v){try{localStorage.setItem('fildubac',JSON.stringify(v))}catch{}}};
const tir=t=>t.replace(/-/g,'\u2011');
const ico={wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>'};
// Un dessin par fiche
const cadre=(c,d)=>`<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="${c}"/>${d}</svg>`;
const lettre=(x,y,t,c,s=26)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="900" font-size="${s}" fill="${c}">${t}</text>`;
const ART={
portes:()=>cadre('#1f5bff','<circle cx="160" cy="142" r="82" fill="#ffc72c"/>'+P.map((p,i)=>{const x=26+i*39;return `<rect x="${x}" y="64" width="34" height="92" fill="#081640"/>`+(i<4?`<path d="M${x} 64l26 -7v106l-26 -7z" fill="#ffe08a"/>`+lettre(x+13,119,p[0],'#081640',22):`<rect x="${x}" y="64" width="34" height="92" fill="#8a5a33"/><rect x="${x+4}" y="69" width="26" height="82" fill="none" stroke="#6d4424" stroke-width="2.5"/>`+lettre(x+17,119,p[0],'#fff',22))}).join('')+'<rect y="156" width="320" height="24" fill="#081640"/>'),
portes2:()=>`<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="400" fill="#1f5bff"/><circle cx="160" cy="214" r="136" fill="#ffc72c"/>`+P.map((p,i)=>{const b=i>3,x=b?66+(i-4)*66:33+i*66,y=b?224:78;return `<rect x="${x}" y="${y}" width="56" height="122" fill="#081640"/>`+(i<4?`<path d="M${x} ${y}l44 -11v144l-44 -11z" fill="#ffe08a"/>`+lettre(x+22,y+75,p[0],'#081640',36):`<rect x="${x}" y="${y}" width="56" height="122" fill="#8a5a33"/><rect x="${x+6}" y="${y+7}" width="44" height="108" fill="none" stroke="#6d4424" stroke-width="4"/>`+lettre(x+28,y+75,p[0],'#fff',36))}).join('')+'<rect y="200" width="320" height="8" fill="#081640"/><rect y="346" width="320" height="54" fill="#081640"/></svg>',
marches:()=>cadre('#6fd3ff','<circle cx="262" cy="46" r="26" fill="#ff8a1f"/><path d="M262 6c10 18 22 24 22 42a22 22 0 0 1-44 0c0-10 6-14 10-22 4 6 6 8 8 8 4-8 2-18 4-28z" fill="#ffc72c"/>'+[['1919',30,122,'#3f86ff'],['1929',112,96,'#1f5bff'],['1939',194,70,'#0b1f5c']].map(([t,x,y,c])=>`<path d="M${x} ${y}h96v${180-y}h-96z" fill="${c}"/><path d="M${x} ${y}h96v8h-96z" fill="#fff" opacity=".35"/>`+lettre(x+42,y+38,t,'#fff',22)).join('')+'<path d="M30 122"/>'),
film:()=>cadre('#0b1f5c','<g transform="translate(160 92)"><rect x="-92" y="-22" width="184" height="86" rx="8" fill="#fff"/><g transform="rotate(-11 -92 -24)"><rect x="-92" y="-50" width="184" height="26" rx="5" fill="#ffc72c"/><path d="M-70 -50h24l-14 26h-24zM-22 -50h24l-14 26h-24zM26 -50h24l-14 26h-24zM74 -50h18v8l-10 18h-22z" fill="#081640"/></g><g fill="#1f5bff"><rect x="-78" y="0" width="46" height="44" rx="5"/><rect x="-23" y="0" width="46" height="44" rx="5" fill="#0e9f8e"/><rect x="32" y="0" width="46" height="44" rx="5" fill="#12a150"/></g></g>'+lettre(105,122,'1','#fff',24)+lettre(160,122,'2','#fff',24)+lettre(215,122,'3','#fff',24)),
bougie:()=>cadre('#081640','<defs><radialGradient id="hb"><stop offset="0" stop-color="#ffc72c" stop-opacity=".75"/><stop offset="1" stop-color="#ffc72c" stop-opacity="0"/></radialGradient></defs><circle cx="160" cy="70" r="88" fill="url(#hb)"/><rect x="143" y="96" width="34" height="84" rx="4" fill="#fff4d6"/><path d="M163 96h14v84h-14z" fill="#e6cf95"/><path d="M160 96v-12" stroke="#081640" stroke-width="3"/><path d="M160 34c10 17 17 25 17 36a17 17 0 0 1-34 0c0-11 7-19 17-36z" fill="#ffc72c"/><path d="M160 56c5 8 8 12 8 18a8 8 0 0 1-16 0c0-6 3-10 8-18z" fill="#fff"/>'),
or:()=>cadre('#0e7d50','<rect y="142" width="320" height="38" fill="#07452b"/>'+[[96,142],[160,142],[224,142],[128,108],[192,108],[160,74]].map(([x,y])=>`<path d="M${x-32} ${y}l9-30h46l9 30z" fill="#ffc72c"/><path d="M${x-23} ${y-30}h46l-5 8h-36z" fill="#ffe08a"/><path d="M${x+18} ${y-22}l5-8 9 30h-8z" fill="#d99a0a"/>`).join('')),
zone:()=>cadre('#6b4be8',['Z','O','N','E'].map((l,i)=>`<rect x="${22+i*71}" y="48" width="62" height="84" rx="10" fill="${['#ffc72c','#fff','#6fd3ff','#ff9a3c'][i]}"/>`+lettre(53+i*71,105,l,'#081640',44)).join('')+'<path d="M0 160h320v20H0z" fill="#081640"/>'),
onu:()=>cadre('#1f5bff','<path d="M160 0h160v180H160z" fill="#ff8a1f"/><path d="M168 0l-16 38 18 30-20 36 16 34-14 42" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><circle cx="82" cy="92" r="44" fill="#fff"/>'+lettre(82,108,'$','#0b1f5c',48)+'<circle cx="238" cy="92" r="44" fill="#fff"/><path d="M238 62l7.5 20.500h21.500l-17.500 13 6.500 21-18-12.700-18 12.700 6.500-21-17.500-13h21.500z" fill="#ff8a1f"/>')};
const carte=(f,gros)=>{return `<a class="fc${gros?' first':''}${ouverte(f)?'':' soon'}" href="${lien(f.slug)}">${ART[gros?'portes2':f.art]()}<div><small>${f.matiere} · ${f.classe} · ${f.ep}</small><h3>${tir(f.titre)}</h3><p>${f.carte}</p><span class="btn">${ouverte(f)?'Je veux cette fiche':'Disponible '+quand(f.date)}</span></div></a>`};
const top=(fiche)=>`<div class="top"><a href="${lien('')}"><img src="${A}logo.png" alt="" width="46" height="46">Le Fil du Bac</a>${fiche?`<a href="${lien('')}">Toutes les fiches</a>`:''}</div>`;
const fl='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const pied=`<section class="follow"><div class="wrap"><h2>Ne perds pas le fil</h2><p class="lead">On reprend chaque leçon depuis zéro, en français simple, pour la terminale et la 3e.</p><div class="links">
<a href="${WA}" target="_blank" rel="noopener">${ico.wa}<div><b>La chaîne WhatsApp</b><span>On te prévient à chaque nouvelle fiche.</span></div>${fl}</a>
<a href="https://www.tiktok.com/@fildubac.sn" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-tt"/></svg><div><b>TikTok @fildubac.sn</b><span>Une idée du programme en une minute.</span></div>${fl}</a>
<a href="${YT}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-yt"/></svg><div><b>YouTube @lefildubac</b><span>Les leçons complètes, comme un documentaire.</span></div>${fl}</a></div></div></section>
<div class="frise"></div><footer><div class="wrap"><img src="${A}logo.png" width="64" height="64" alt=""><p><b>Le Fil du Bac.</b> La lumière sur ta route vers le succès. Chaîne indépendante, faite au Sénégal, sans lien avec l'Office du Bac.</p></div></footer>`;
const note=APERCU?'<div class="apercu"><div class="wrap">Aperçu privé : toutes les fiches sont ouvertes ici. Sur le site, chacune s\'ouvre à sa date. Le bouton PDF marche seulement sur le site.</div></div>':'';

function accueil(){
  document.title='Fiches gratuites du Fil du Bac';
  main.innerHTML=note+`<header class="hero home"><div class="wrap">${top()}<h1 tabindex="-1">Toutes les fiches gratuites du Fil du Bac</h1><p class="sub">Écris un mot de ta leçon et retrouve ta fiche.</p>
  <div class="find"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15.500 15.500L21 21"/></svg><input type="search" id="cherche" aria-label="Chercher une fiche" placeholder="Exemple : Yalta, Thiaroye, ONU" autocomplete="off"></div></div></header>
  <section class="list"><div class="wrap"><div class="bar"><h2 id="combien" aria-live="polite"></h2><div class="pills" id="filtres">${['Tout','Terminale','3e'].map((c,i)=>`<button type="button" id="filtre-${i}" data-c="${c}" aria-pressed="${!i}">${c}</button>`).join('')}</div></div><div class="grid" id="grille"></div></div></section>`+pied;
  const q=document.getElementById('cherche'),g=document.getElementById('grille');let c='Tout';
  const maj=()=>{const m=norm(q.value).split(/\s+/).filter(Boolean);
    const r=F.filter(f=>(c==='Tout'||f.classe===c)&&m.every(w=>norm([f.titre,f.carte,f.ep,f.matiere,f.classe,f.mots].join(' ')).includes(w)));
    document.getElementById('combien').textContent=r.length+(r.length>1?' fiches':' fiche');
    g.innerHTML=(r.length?r.map((f,i)=>carte(f,!i&&r.length===F.length)).join('')+(r.length===F.length?`<a class="fc suite" href="${WA}" target="_blank" rel="noopener"><div><h3>La leçon 2 se prépare</h3><p>De nouvelles fiches arrivent, en terminale et en 3e.</p><span class="btn wa">${ico.wa}Me prévenir</span></div></a>`:''):'')||`<div class="none" style="grid-column:1/-1">${c==='3e'&&!m.length?'Les fiches de 3e se préparent.':'Pas encore de fiche sur ce mot.'} Rejoins la chaîne WhatsApp pour être prévenu.<br><a class="btn wa" href="${WA}" target="_blank" rel="noopener">${ico.wa}Rejoindre la chaîne</a></div>`};
  q.addEventListener('input',maj);
  document.getElementById('filtres').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;c=b.dataset.c;for(const x of e.currentTarget.children)x.setAttribute('aria-pressed',x===b);maj()});
  maj();
}
function fiche(f){
  const o=ouverte(f)||APERCU,m=memo.get(),i=F.indexOf(f),img=n=>`${A}${f.slug}-${n}.png`;
  document.title=f.titre+' | Fiche du Fil du Bac';
  const vq=f.videoDate||f.date;
  main.innerHTML=note+`<header class="hero page"><div class="wrap">${top(1)}<div class="cols"><div><span class="tag">Gratuit · PDF · 2 pages</span><h1 tabindex="-1">${tir(f.titre)}</h1><p class="sub">${f.sous}</p><div class="card">
  ${o?`<form id="form"><strong>Remplis ces deux lignes et reçois ta fiche.</strong><label class="f" for="prenom">Ton prénom</label><input type="text" id="prenom" autocomplete="given-name" maxlength="30" required placeholder="Awa">
  <fieldset><legend>Ta classe</legend><div class="seg">${[['tle','Terminale'],['3e','3e'],['autre','Autre']].map(([v,t])=>`<label><input type="radio" name="classe" id="cl-${v}" value="${v}"${(m.classe||'tle')===v?' checked':''}>${t}</label>`).join('')}</div></fieldset>
  <button class="btn" type="submit">Je veux ma fiche gratuite</button><p class="small">Accès immédiat. Ton prénom reste sur ton téléphone, il n'est envoyé à personne.</p></form>
  <div id="done" hidden><h2 id="bravo" tabindex="-1"></h2><p id="mot"></p>${APERCU?'':`<a class="btn" id="pdf" href="${A}${f.slug}.pdf" download="Fiche ${f.slug} - Le Fil du Bac.pdf">Télécharger le PDF</a>`}<button class="btn${APERCU?'':' wa'}" type="button" id="lire"${APERCU?'':' hidden'}>Lire la fiche ici</button><a class="btn wa" href="${WA}" target="_blank" rel="noopener">${ico.wa}Être prévenu des prochaines</a><p class="small"${APERCU?' hidden':''}>Pas assez de place sur ton téléphone ? La fiche se lit aussi plus bas.</p></div>`
  :`<div><strong>Cette fiche s'ouvre ${quand(f.date)} à 19 h.</strong><p>Rejoins la chaîne WhatsApp : on t'envoie le lien dès qu'elle est prête.</p><a class="btn wa" href="${WA}" target="_blank" rel="noopener">${ico.wa}Me prévenir sur WhatsApp</a></div>`}
  </div></div><div class="sheet"><img src="${img(1)}" width="1240" height="1754" alt="Première page de la fiche"></div></div></div></header>`
  +(f.quiz?`<section class="night"><div class="wrap"><h2>Teste-toi avant de lire</h2><p class="lead">Réponds à voix haute, puis touche la question pour voir la réponse.</p><div class="quiz">${f.quiz.map(q=>`<details><summary>${q[0]}<i>Voir</i></summary><p>${q[1]}</p></details>`).join('')}</div></div></section>`
  :`<section class="night"><div class="wrap"><h2>7 conférences à retenir, une seule phrase</h2><p class="lead">Chaque première lettre ouvre une porte. Touche les portes dans l'ordre, tu connais déjà la deuxième partie du devoir.</p><p class="magic">« <b>A</b>vec <b>t</b>on <b>b</b>ac, <b>y</b> a <b>s</b>ûrement <b>p</b>lusieurs <b>p</b>ortes. »</p><div class="row" id="portes" role="group" aria-label="Les sept conférences">${P.map((p,k)=>`<button class="door" type="button" id="porte-${k}" aria-pressed="${!k}" aria-label="Porte ${k+1}, ${p[1]}"><span>${p[0]}</span></button>`).join('')}</div><div class="sill"></div><div class="info" id="info" aria-live="polite"></div></div></section>`)
  +`<section class="pages" id="fiche" hidden><div class="wrap"><h2>Ta fiche</h2><div class="two"><img src="${img(1)}" width="1240" height="1754" alt="Page 1 de la fiche"><img data-src="${img(2)}" width="1240" height="1754" alt="Page 2 de la fiche"></div></div></section>
  <section class="in"><div class="wrap"><div><h2>Ce qu'il y a dedans</h2><ul>${f.dedans.map(l=>`<li><svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" fill="#12a150"/><path d="M8 14.500l4.200 4L20 10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${l[0]}</b><span>${l[1]}</span></li>`).join('')}</ul></div>
  <div class="vid"><h2>La vidéo qui va avec</h2><p>${f.video?'Regarde la leçon, puis garde la fiche pour réviser.':`La vidéo sort ${quand(vq)} à 19 h sur YouTube. Abonne-toi pour ne pas la rater.`}</p><a class="btn" href="${f.video||YT}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-yt"/></svg>${f.video?'Regarder la vidéo':"M'abonner sur YouTube"}</a></div></div></section>
  <section class="more"><div class="wrap"><h2>Les autres fiches de la leçon</h2><div class="grid">${[1,2,3].map(k=>carte(F[(i+k)%F.length])).join('')}</div></div></section>`+pied;
  const $=x=>document.getElementById(x);
  if($('portes')){const voir=k=>{const p=P[k];document.querySelectorAll('.door').forEach((d,n)=>d.setAttribute('aria-pressed',n<=k));$('info').innerHTML=`<div><strong>${p[1]}</strong><em>${p[2]}</em></div><p>${p[3]}</p>`};voir(0);$('portes').addEventListener('click',e=>{const b=e.target.closest('.door');if(b)voir(+b.id.slice(6))})}
  if(!$('form'))return;
  if(m.nom)$('prenom').value=m.nom;
  $('lire').addEventListener('click',()=>$('fiche').scrollIntoView({behavior:'smooth'}));
  $('form').addEventListener('submit',e=>{e.preventDefault();const n=$('prenom').value.trim();if(!n){$('prenom').value='';$('prenom').focus();return}
    const c=document.querySelector('[name=classe]:checked').value;memo.set({nom:n,classe:c});
    $('bravo').textContent=`Voilà ta fiche, ${n}`;
    $('mot').textContent=c==='3e'?'Cette fiche est de niveau terminale. Les leçons de 3e se préparent : rejoins la chaîne WhatsApp pour les recevoir.':'Garde-la dans ton téléphone et relis-la avant ton devoir.';
    const p2=document.querySelector('[data-src]');p2.src=p2.dataset.src;
    $('form').hidden=true;$('done').hidden=false;$('fiche').hidden=false;$('bravo').focus({preventScroll:true})});
}
function route(){const s=APERCU?location.hash.slice(1):(window.SLUG||''),f=F.find(x=>x.slug===s);f?fiche(f):accueil()}
if(APERCU)addEventListener('hashchange',()=>{route();scrollTo(0,0);main.querySelector('h1')?.focus({preventScroll:true})});
route();
}
