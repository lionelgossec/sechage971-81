/* V7.0 — Styles « Séchoir » et « Frise » : dessins des pièces, barre du séchoir, calendrier, pesées en barres.
   Chargé avant le script principal ; utilise ses fonctions (pieceInfo, esc, fmtW…) au moment du rendu. */
const STYLES={sechoir:{label:'Séchoir',hint:'Sombre, avec tes pièces suspendues',theme:'#191210'},frise:{label:'Frise',hint:'Clair, avec le calendrier des pièces',theme:'#7c1229'}};
function currentStyle(){return document.documentElement.dataset.style==='frise'?'frise':'sechoir';}
function applyStyle(s){
  document.documentElement.dataset.style=s;
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=STYLES[s].theme;
}
function setStyle(s){
  if(!STYLES[s])return;
  try{localStorage.setItem('charcutStyle',s);}catch(e){}
  applyStyle(s);renderAll();renderStyleChoice();showToast('Style '+STYLES[s].label+' activé');
}
function renderStyleChoice(){
  const box=document.getElementById('styleChoice');if(!box)return;const cur=currentStyle();
  box.innerHTML=Object.entries(STYLES).map(([k,v])=>`<label class="style-opt"><input type="radio" name="style" value="${k}" ${k===cur?'checked':''} onchange="setStyle('${k}')"><span><b>${v.label}</b><small>${v.hint}</small></span></label>`).join('');
}

/* ---------- Dessin des pièces (boîte 100 × 200) ---------- */
const SHAPES={
  'Coppa':{d:'M50 4C66 4 78 16 84 40C91 70 92 118 84 152C78 180 66 196 50 196C34 196 22 180 16 152C8 118 9 70 16 40C22 16 34 4 50 4Z',ratio:.5,net:22},
  'Magret':{d:'M46 4C70 2 88 24 92 62C96 104 86 150 66 182C58 195 44 198 36 186C18 158 6 112 8 68C10 30 24 6 46 4Z',ratio:.5,fat:true},
  'Filet mignon':{d:'M50 3C62 3 68 18 70 44C73 84 72 128 66 164C62 186 57 197 50 197C43 197 37 186 34 164C27 128 27 84 31 44C33 18 38 3 50 3Z',ratio:.46},
  'Bœuf':{d:'M48 4C72 2 90 18 94 52C98 92 95 132 88 162C82 188 66 197 48 196C28 195 14 184 9 156C3 120 4 78 9 46C14 16 28 5 48 4Z',ratio:.6,net:46},
  'Autre':{d:'M50 4C68 4 80 20 82 50C84 90 84 124 80 154C76 184 66 196 50 196C34 196 24 184 20 154C16 124 16 90 18 50C20 20 32 4 50 4Z',ratio:.46}
};
function shapeOf(type){return SHAPES[type]||SHAPES['Autre'];}
function mixHex(a,b,t){const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}
let meatUid=0;
/* La couleur fonce avec la perte : rouge frais à 0 %, brun sombre vers 40 %. */
function meatInner(type,loss){
  const s=shapeOf(type),u='mt'+(++meatUid),t=Math.max(0,Math.min(1,(loss||0)/40));
  const c1=mixHex('#d9756c','#8a3b31',t),c2=mixHex('#b34f4a','#5f1f1a',t),c3=mixHex('#732829','#320d0b',t);
  let o=`<defs><radialGradient id="${u}g" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${c1}"/><stop offset=".5" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient><clipPath id="${u}c"><path d="${s.d}"/></clipPath></defs><path d="${s.d}" fill="url(#${u}g)"/><g clip-path="url(#${u}c)" fill="none" stroke-linecap="round">`;
  o+='<path d="M44 24C40 62 48 92 42 132M60 34C64 74 56 112 60 160" stroke="#f1d3c4" stroke-opacity=".18" stroke-width="2"/>';
  if(s.fat)o+='<path d="M58-4C34 14 28 48 30 84C32 128 40 164 54 206L-20 206V-10Z" fill="#e6c9a3"/><path d="M44 10C24 34 20 70 22 104C24 136 32 160 42 186" stroke="#fff3df" stroke-width="5" stroke-opacity=".35"/><path d="M58-4C34 14 28 48 30 84C32 128 40 164 54 206" stroke="#b98260" stroke-width="2.5"/>';
  if(s.net){
    let n='';for(let y=18;y<196;y+=s.net)n+=`M2 ${y}Q50 ${y+13} 98 ${y}`;
    n+=s.net<30?'M36 0Q22 100 38 200M66 0Q80 100 64 200':'M50 0V200';
    o+=`<path d="${n}" stroke="#ecdcc6" stroke-width="2" stroke-opacity=".9"/>`;
  }
  return o+'<path d="M100 0C88 60 92 150 60 200H110V0Z" fill="#000" fill-opacity=".22"/></g>';
}
function hookPath(x,y0,y1){return `<line x1="${x}" x2="${x}" y1="${y0}" y2="${y1}" stroke="#dcc8b2" stroke-width="2"/><path d="M${x-6} ${y1+1}Q${x} ${y1-9} ${x+6} ${y1+1}" fill="none" stroke="#dcc8b2" stroke-width="2"/>`;}

function lossTxt(l){return l>=.05?'−'+fmtPct(l):fmtPct(Math.abs(l)<.05?0:-l).replace(/^/,l<=-.05?'+':'');}

/* ---------- Séchoir : barre du tableau ---------- */
function rackHtml(list,infos){
  if(!list.length)return '';
  return `<div class="rack" role="group" aria-label="Pièces au séchoir"><div class="rack-in">${list.map(p=>{
    const i=infos.get(p),s=shapeOf(p.type),shrink=Math.sqrt(Math.max(.3,Math.min(1,i.w/(i.p0||i.w||1))));
    const h=Math.round((95+140*Math.min(1,Math.cbrt((i.p0||i.w||500)/2000)))*shrink),w=Math.round(h*s.ratio),top=250-h-8;
    const cord=Math.max(18,Math.round(top*.55));
    return `<button type="button" class="rack-item ${i.state}" onclick="openPiece(${p.id})"><svg aria-hidden="true" width="124" height="256" viewBox="0 0 124 256">${hookPath(62,0,cord)}<svg x="${62-w/2}" y="${cord-1}" width="${w}" height="${h}" viewBox="0 0 100 200" preserveAspectRatio="none">${meatInner(p.type,i.loss)}</svg></svg><b class="rk-pct">${i.loss===null?'—':Math.round(i.loss)+' %'}</b><span class="rk-name">${esc(p.name)}</span><span class="rk-sub">${p.dryTarget?'sur '+p.dryTarget+' % visés':fmtW(i.w)}</span></button>`;
  }).join('')}</div></div>`;
}
function saltIcon(type){
  return `<svg aria-hidden="true" class="salt-ic" width="72" height="48" viewBox="0 0 84 56"><path d="M12 38C10 20 24 10 42 10S74 18 72 38Z" fill="#a2322f"/><path d="M24 30C34 20 48 26 60 20" stroke="#f1d3c4" stroke-opacity=".5" stroke-width="2.5" fill="none"/><path d="M1 38Q10 28 20 34T40 32T62 34T83 36V55H1Z" fill="#f4f0ec"/><g fill="#b9b0a8"><circle cx="14" cy="44" r="1.3"/><circle cx="30" cy="40" r="1.3"/><circle cx="44" cy="47" r="1.3"/><circle cx="58" cy="41" r="1.3"/><circle cx="72" cy="46" r="1.3"/></g></svg>`;
}

/* ---------- Séchoir : fiche, contour de départ et règle de poids ---------- */
function gaugeHtml(p,i){
  const s=shapeOf(p.type),p0=i.p0||i.w,shrink=Math.sqrt(Math.max(.3,Math.min(1,i.w/p0)));
  const H=390,W=Math.min(210,H*s.ratio*1.04),cx=122,y0=54,w=W*shrink,h=H*shrink;
  const low=Math.min(i.targetW??p0*.65,i.w),a=70,b=410,Y=v=>a+(p0-v)/((p0-low)||1)*(b-a);
  const yc=Y(i.w);
  const lab=[{y:a,t:fmtW(p0),s:'sortie du sel',c:'g-sub'}];
  if(i.targetW!==null)lab.push({y:Y(i.targetW),t:fmtW(Math.round(i.targetW)),s:'objectif '+p.dryTarget+' %',c:'g-sub'});
  /* Le poids actuel garde sa place ; les repères trop proches s'écartent. */
  lab.forEach(l=>{if(Math.abs(l.y-yc)<56)l.y=l.y<yc||l.y===a&&yc>=a?yc-56:yc+56;});
  if(lab[0].y<yc&&lab[0].y<24)lab[0].hide=true;
  const ticks=p.weighings.filter(x=>x.date>=(p.dryingStartDate||'')&&Number(x.weight)<p0&&Number(x.weight)>i.w).map(x=>`<line x1="272" x2="282" y1="${Y(x.weight)}" y2="${Y(x.weight)}" class="g-tick"/>`).join('');
  const alt=`${p.name} : ${fmtW(i.w)}, perte ${fmtPct(i.loss)}${i.targetW!==null?', objectif '+fmtW(Math.round(i.targetW)):''}. Le contour montre la taille au départ.`;
  return `<svg class="gauge" role="img" aria-label="${esc(alt)}" viewBox="0 0 412 470"><rect class="g-bar" x="0" y="10" width="412" height="9"/><rect x="0" y="10" width="412" height="3" fill="#c8b4a3"/>
  <svg x="${cx-W/2}" y="${y0}" width="${W}" height="${H}" viewBox="0 0 100 200" preserveAspectRatio="none" overflow="visible"><path d="${s.d}" class="g-ghost" vector-effect="non-scaling-stroke"/></svg>
  ${hookPath(cx,14,y0+2)}<svg x="${cx-w/2}" y="${y0}" width="${w}" height="${h}" viewBox="0 0 100 200" preserveAspectRatio="none">${meatInner(p.type,i.loss)}</svg>
  <line x1="262" x2="262" y1="${a}" y2="${b}" class="g-rail"/><line x1="262" x2="262" y1="${a}" y2="${Math.max(a+.1,yc)}" class="g-done"/>${ticks}<circle cx="262" cy="${yc}" r="9" class="g-dot"/>
  <text x="288" y="${yc+7}" class="g-big">${fmtW(i.w)}</text><text x="288" y="${yc+27}" class="g-sub">${lossTxt(i.loss)}</text>
  ${lab.filter(l=>!l.hide).map(l=>`<text x="288" y="${l.y+4}" class="g-mid">${l.t}</text><text x="288" y="${l.y+21}" class="g-sub">${l.s}</text>`).join('')}</svg>`;
}

/* ---------- Fin estimée ----------
   Le séchage ralentit : on ajuste perte = a × jours^b sur les pesées de la pièce, à partir de 2 pesées après la sortie du sel.
   C'est un repère de calendrier, jamais une validation. */
function estimateEnd(p,i){
  if(!p.dryingStarted||p.completed||!p.dryTarget||i.reached||!i.p0)return null;
  const pts=p.weighings.map(x=>({t:daysBetween(p.dryingStartDate,x.date),l:pct(p,Number(x.weight))})).filter(x=>x.t>0&&x.l>0);
  if(pts.length<2)return null;
  const X=pts.map(x=>Math.log(x.t)),Yv=pts.map(x=>Math.log(x.l)),mx=X.reduce((a,b)=>a+b)/X.length,my=Yv.reduce((a,b)=>a+b)/X.length;
  const den=X.reduce((s,x)=>s+(x-mx)**2,0);if(!den)return null;
  const b=Math.max(.4,Math.min(1,X.reduce((s,x,k)=>s+(x-mx)*(Yv[k]-my),0)/den));
  const last=pts.at(-1),t=last.t*Math.pow(p.dryTarget/last.l,1/b);
  const end=addDays(p.dryingStartDate,Math.round(t)),left=daysBetween(today(),end);
  return Number.isFinite(t)&&left>0&&left<=180?end:null;
}
function dayMonth(d){return new Date(d+'T00:00:00Z').toLocaleDateString('fr-FR',{day:'numeric',month:'long',timeZone:'UTC'});}

/* ---------- Frise : bandeau et calendrier ---------- */
function friseHero(todo){
  const d=new Date(),wd=d.toLocaleDateString('fr-FR',{weekday:'long'}),day=d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
  return `<div class="fz-hero"><div class="fz-wd">${wd}</div><div class="fz-line"><h2 class="fz-day">${day}</h2><p class="fz-count">${todo.length?`${todo.length} action${todo.length>1?'s':''}<br>à faire`:'Rien<br>à faire'}</p></div></div>`;
}
function friseHtml(list,infos){
  if(!list.length)return '';
  const now=today(),n=d=>daysBetween(now,d);
  const ends=new Map(list.map(p=>[p,estimateEnd(p,infos.get(p))]));
  let lo=-14,hi=14;
  list.forEach(p=>{if(p.date)lo=Math.min(lo,n(p.date)-1);[p.dryingStarted?null:p.deadline,ends.get(p)].forEach(d=>{if(d)hi=Math.max(hi,n(d)+2);});});
  lo=Math.max(lo,-60);hi=Math.min(Math.max(hi,-lo*.55),60); /* garder « aujourd’hui » à gauche des poids */
  const X=v=>Math.max(0,Math.min(100,(v-lo)/(hi-lo)*100)),bar=(a,b,c)=>X(b)>X(a)?`<i class="${c}" style="left:${X(a).toFixed(2)}%;width:${(X(b)-X(a)).toFixed(2)}%"></i>`:'';
  let months='',m=new Date(addDays(now,lo)+'T00:00:00Z');m.setUTCDate(1);
  for(let k=0;k<6;k++){m.setUTCMonth(m.getUTCMonth()+1);const iso=m.toISOString().slice(0,10),v=n(iso);if(v>=hi)break;const x=X(v);months+=`<span class="fz-month" style="left:${x.toFixed(2)}%">${x<82?m.toLocaleDateString('fr-FR',{month:'long',timeZone:'UTC'}):''}</span>`;}
  const rows=list.map(p=>{
    const i=infos.get(p),s=i.state,late=i.late,dry=p.dryingStarted;
    const what=s==='target'?'Objectif atteint, à terminer':s==='late'?`${dry?'Peser':'Sortir du sel'}, ${late} jour${late>1?'s':''} de retard`:s==='today'?(dry?'Peser aujourd’hui':'Sortir du sel aujourd’hui'):!i.next?'Date à planifier':dry?`Pesée ${rel(i.next)}`:`Sortie du sel ${rel(i.next)}`;
    const end=ends.get(p),a=n(p.date||now),out=dry?n(p.dryingStartDate||p.date||now):(p.deadline?n(p.deadline):1);
    let g=bar(a,dry?out:Math.max(out,1),'salt');
    if(dry){g+=bar(out,0,'dry');if(end)g+=bar(0,n(end),'est');
      p.weighings.forEach((x,k)=>{const v=n(x.date);if(weighingStage(p,x,k)!=='salt'&&v>=lo&&v<0)g+=`<u style="left:${X(v).toFixed(2)}%"></u>`;});}
    return `<button type="button" class="fz-row ${s}" onclick="openPiece(${p.id}${['late','today','target'].includes(s)?',{focus:true}':''})"><span class="fz-top"><b>${esc(p.name)}</b><b class="fz-w">${fmtW(i.w)}</b></span><span class="fz-what">${what}</span><span class="fz-bar" aria-hidden="true">${g}</span>${end?`<span class="fz-end">fin estimée vers le ${dayMonth(end)}</span>`:''}</button>`;
  }).join('');
  return `<div class="frise"><div class="fz-grid" aria-hidden="true">${months}<span class="fz-now" style="left:${X(0).toFixed(2)}%"></span></div>${rows}<div class="fz-legend"><span><i class="salt"></i>au sel</span><span><i class="dry"></i>au séchage</span><span><i class="est"></i>fin estimée</span></div></div>`;
}

/* ---------- Frise : fiche ---------- */
function friseSheetHero(p,i){
  const end=estimateEnd(p,i),days=p.dryingStartDate?daysBetween(p.dryingStartDate,p.completed&&p.completedDate?p.completedDate:today()):null;
  return `<div class="fz-hero sheet"><div class="fz-wd">${p.completed?'Séchage terminé':'Séchage'}${days!==null?`, ${days} jour${days>1?'s':''}`:''}</div><div class="fz-line"><p class="fz-day">${fmtW(i.w)}</p><p class="fz-count">${lossTxt(i.loss)}</p></div>${end?`<div class="fz-wd2">Fin estimée vers le ${dayMonth(end)}</div>`:''}</div>`;
}
function barsHtml(p){
  const i=pieceInfo(p),max=Math.max(...p.weighings.map(x=>Number(x.weight)||0),1);
  const rows=p.weighings.map((x,k)=>{
    const st=weighingStage(p,x,k),loss=st!=='salt'&&p.dryingStartWeight?pct(p,x.weight):null;
    const name={salt:'Mise en sel',p0:'P0',weigh:'',final:'Fin'}[st];
    return `<button type="button" class="wb ${st}" onclick="editWeighing(${p.id},${k})" aria-label="Modifier la pesée du ${formatDate(x.date)}, ${fmtW(x.weight)}${loss!==null?', perte '+fmtPct(loss):''}"><span class="wb-bar" style="width:${(Number(x.weight)/max*100).toFixed(1)}%"><span class="wb-d">${shortDate(x.date)}${name?' '+name:''}${x.editedAt?' (corrigée)':''}</span><b>${fmtW(x.weight)}</b></span></button>`;
  }).join('');
  const tg=i.targetW!==null?`<div class="wb-tl" style="left:${(i.targetW/max*100).toFixed(1)}%"><span>objectif ${fmtW(Math.round(i.targetW))}</span></div>`:'';
  return `<h3>Pesées</h3><p class="hint" style="margin-top:0">P0 = poids à la sortie de salaison : c’est la base du pourcentage de perte. Touche une ligne pour la corriger.</p><div class="wbars ${tg?'has-t':''}">${tg}${rows}</div>`;
}
