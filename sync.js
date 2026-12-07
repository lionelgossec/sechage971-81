/* Charcut' Tracker V6.12 — synchronisation multi-appareils (Supabase)
 * Principe :
 *  - Les données restent d'abord locales (localStorage + IndexedDB), l'app marche hors ligne.
 *  - Chaque pièce / recette est une ligne distincte côté serveur : la fusion se fait élément par élément.
 *  - Règle de conflit : la modification la plus récente gagne (horodatage de l'appareil).
 *  - Une suppression n'est propagée que si elle vient du bouton « Supprimer » (jamais d'un import).
 *  - Première synchro d'un appareil : union des données locales et distantes, rien n'est effacé.
 */
(function(){
  'use strict';
  const SUPABASE_URL = 'https://uejllmtroinveuycglly.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_DffmpoyNq2stisOhN6C04w_nfQivElN';
  const TABLE = 'charcut_items';
  const META_KEY = 'charcutSyncMeta';
  const SESSION_KEY = 'charcutSyncSession';
  const PAGE = 50;

  // ---------- état local de synchro ----------
  function loadJSON(key, fallback){ try{ const v=JSON.parse(localStorage.getItem(key)); return v&&typeof v==='object'?v:fallback; }catch(e){ return fallback; } }
  let meta = loadJSON(META_KEY, null) || {};
  meta.hashes = meta.hashes || {};   // clé -> empreinte de la dernière version connue
  meta.mtimes = meta.mtimes || {};   // clé -> horodatage (ms) de la dernière modification connue
  meta.dirty = meta.dirty || {};     // clé -> true si à envoyer
  meta.cursor = meta.cursor || null; // updated_at serveur le plus récent reçu
  meta.lastSync = meta.lastSync || null;
  let session = loadJSON(SESSION_KEY, null);
  function saveMeta(){ try{ localStorage.setItem(META_KEY, JSON.stringify(meta)); }catch(e){ console.warn('Méta synchro non enregistrée', e); } }
  function saveSession(){ try{ session ? localStorage.setItem(SESSION_KEY, JSON.stringify(session)) : localStorage.removeItem(SESSION_KEY); }catch(e){} }

  function key(kind, id){ return kind + ':' + String(id); }
  function hash(str){ let h=0x811c9dc5; for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,0x01000193); } return (h>>>0).toString(36) + ':' + str.length; }
  function currentItems(){
    const m = new Map();
    pieces.forEach(p=>m.set(key('piece',p.id), {kind:'piece', obj:p}));
    recipes.forEach(r=>m.set(key('recipe',r.id), {kind:'recipe', obj:r}));
    return m;
  }

  // Détecte les ajouts / modifications depuis la dernière synchro.
  function detectChanges(){
    const now = Date.now(); let changed = false;
    currentItems().forEach((it, k)=>{
      const h = hash(JSON.stringify(it.obj));
      if(meta.hashes[k] !== h){
        meta.hashes[k] = h;
        meta.mtimes[k] = Math.max(now, (meta.mtimes[k]||0) + 1);
        meta.dirty[k] = true; changed = true;
      }
    });
    if(changed) saveMeta();
    return changed;
  }

  // Appelé par deletePiece / deleteRecipe avant la sauvegarde.
  function markDeleted(kind, id){
    const k = key(kind, id);
    meta.hashes[k] = 'deleted';
    meta.mtimes[k] = Math.max(Date.now(), (meta.mtimes[k]||0) + 1);
    meta.dirty[k] = true;
    saveMeta();
  }

  // ---------- API Supabase (fetch direct, pas de dépendance externe) ----------
  async function authCall(path, body){
    const res = await fetch(SUPABASE_URL + '/auth/v1/' + path, {
      method:'POST', headers:{ 'apikey':SUPABASE_KEY, 'Content-Type':'application/json' }, body: JSON.stringify(body)
    });
    const data = await res.json().catch(()=>({}));
    if(!res.ok) throw new Error(data.msg || data.error_description || data.message || ('Erreur ' + res.status));
    return data;
  }
  function storeSession(d){
    if(!d || !d.access_token){ return false; }
    session = { access_token:d.access_token, refresh_token:d.refresh_token, expires_at: Date.now() + (d.expires_in||3600)*1000, email: d.user && d.user.email || (session && session.email) };
    saveSession(); return true;
  }
  async function refresh(){
    if(!session || !session.refresh_token) throw new Error('Non connecté');
    try{ storeSession(await authCall('token?grant_type=refresh_token', { refresh_token: session.refresh_token })); }
    catch(e){ if(navigator.onLine){ session=null; saveSession(); } throw e; }
  }
  async function token(){
    if(!session) throw new Error('Non connecté');
    if(Date.now() > session.expires_at - 60000) await refresh();
    return session.access_token;
  }
  async function rest(method, query, body, extraHeaders){
    const doIt = async ()=> fetch(SUPABASE_URL + '/rest/v1/' + TABLE + (query||''), {
      method, cache:'no-store',
      headers: Object.assign({ 'apikey':SUPABASE_KEY, 'Authorization':'Bearer ' + await token(), 'Content-Type':'application/json' }, extraHeaders||{}),
      body: body ? JSON.stringify(body) : undefined
    });
    let res = await doIt();
    if(res.status === 401){ await refresh(); res = await doIt(); }
    if(!res.ok){ const t = await res.text().catch(()=>''); throw new Error('Serveur ' + res.status + ' ' + t.slice(0,200)); }
    return res.status === 204 ? null : res.json().catch(()=>null);
  }

  // ---------- application locale des données distantes ----------
  function persistLocal(){
    if(typeof persistAll === 'function'){ persistAll(); return; }
    try{
      localStorage.setItem('charcutPieces', JSON.stringify(pieces));
      localStorage.setItem('charcutRecipes', JSON.stringify(recipes));
    }catch(e){ console.warn('localStorage indisponible', e); }
    if(typeof idbPutState === 'function') idbPutState().catch(e=>console.warn('IndexedDB indisponible', e));
  }
  function applyRemote(row){
    const k = key(row.kind, row.item_id);
    const localM = meta.mtimes[k] || 0;
    if(meta.dirty[k] && localM > row.client_mtime) return false; // la version locale, plus récente, sera envoyée
    if(!meta.dirty[k] && localM > row.client_mtime) return false;
    const list = row.kind === 'piece' ? pieces : recipes;
    const idx = list.findIndex(x => String(x.id) === row.item_id);
    if(row.deleted){
      if(idx >= 0) list.splice(idx, 1);
      meta.hashes[k] = 'deleted';
    }else{
      let obj = row.data;
      if(row.kind === 'piece' && typeof normalizePiece === 'function') obj = normalizePiece(obj);
      if(idx >= 0) list[idx] = obj; else list.push(obj);
      meta.hashes[k] = hash(JSON.stringify(obj));
    }
    meta.mtimes[k] = row.client_mtime;
    delete meta.dirty[k];
    return true;
  }

  // ---------- cycle de synchro ----------
  let running = null, again = false, timer = null, lastError = null;
  function schedule(delay){ clearTimeout(timer); timer = setTimeout(()=>sync(), delay==null?1500:delay); }

  async function sync(){
    if(!session){ updateUI(); return; }
    if(!navigator.onLine){ lastError = 'Hors ligne : les modifications seront envoyées au retour du réseau.'; updateUI(); return; }
    if(running){ again = true; return running; }
    running = (async ()=>{
      setStatus('⏳ Synchronisation…');
      try{
        detectChanges();
        // 1) Réception
        let changedLocal = false, more = true;
        while(more){
          const q = '?select=kind,item_id,data,deleted,client_mtime,updated_at&order=updated_at.asc&limit=' + PAGE + (meta.cursor ? '&updated_at=gt.' + encodeURIComponent(meta.cursor) : '');
          const rows = await rest('GET', q);
          (rows||[]).forEach(r=>{ if(applyRemote(r)) changedLocal = true; meta.cursor = r.updated_at; });
          more = rows && rows.length === PAGE;
        }
        if(changedLocal){
          pieces.sort((a,b)=>Number(b.id)-Number(a.id));
          recipes.sort((a,b)=>Number(b.id)-Number(a.id));
          persistLocal();
          if(typeof renderAll==='function') renderAll();
          else if(typeof render==='function'){ render(); renderRecipes(); populateRecipes(); }
          const open = document.getElementById('pieces');
          if(open && !open.classList.contains('hidden') && typeof renderAllPieces==='function') renderAllPieces();
        }
        saveMeta();
        // 2) Envoi
        const items = currentItems();
        const keys = Object.keys(meta.dirty);
        for(let i=0; i<keys.length; i+=20){
          const batch = keys.slice(i, i+20).map(k=>{
            const sep = k.indexOf(':'), kind = k.slice(0,sep), item_id = k.slice(sep+1);
            const it = items.get(k);
            return { kind, item_id, data: it ? it.obj : null, deleted: !it, client_mtime: meta.mtimes[k] || Date.now() };
          });
          await rest('POST', '?on_conflict=user_id,kind,item_id', batch, { 'Prefer':'resolution=merge-duplicates,return=minimal' });
          batch.forEach(b=>{ const k = key(b.kind, b.item_id); if(meta.mtimes[k] === b.client_mtime) delete meta.dirty[k]; });
          saveMeta();
        }
        meta.lastSync = new Date().toISOString(); lastError = null; saveMeta();
      }catch(e){
        console.warn('Synchro impossible', e);
        lastError = friendly(e);
      }finally{
        running = null; updateUI();
        if(again){ again = false; schedule(300); }
      }
    })();
    return running;
  }

  // ---------- messages d'erreur compréhensibles ----------
  function friendly(e){
    const m = (e && e.message) || String(e || '');
    if(/Non connecté/i.test(m)) return 'Session expirée : reconnecte-toi dans « Données et sauvegarde ».';
    if(/fetch|network|load failed|réseau/i.test(m)) return 'Connexion au serveur impossible. Nouvel essai automatique dans une minute.';
    if(/^Serveur 5/.test(m)) return 'Le serveur ne répond pas pour le moment. Nouvel essai automatique dans une minute.';
    if(/^Serveur 4/.test(m)) return 'Le serveur a refusé l’envoi. Essaie « Tout resynchroniser » dans les options avancées.';
    return 'Synchronisation impossible pour le moment. Nouvel essai automatique dans une minute.';
  }

  // ---------- interface ----------
  function $(id){ return document.getElementById(id); }
  function setStatus(t){ const el=$('syncStatus'); if(el) el.textContent = t; }
  function updateUI(){
    const out=$('syncLoggedOut'), inn=$('syncLoggedIn');
    if(typeof renderDataStatus === 'function') renderDataStatus();
    if(!out || !inn) return;
    out.classList.toggle('hidden', !!session); inn.classList.toggle('hidden', !session);
    if(session){
      $('syncEmail').textContent = session.email || '';
      const pending = Object.keys(meta.dirty).length;
      let t = lastError ? ('⚠️ ' + lastError) : meta.lastSync ? ('✅ Synchronisé le ' + new Date(meta.lastSync).toLocaleString('fr-FR')) : 'Pas encore synchronisé.';
      if(pending) t += ' · ' + pending + ' modification(s) en attente';
      setStatus(t);
    }
  }
  async function login(signup){
    const email = $('syncLoginEmail').value.trim(), password = $('syncLoginPassword').value;
    const msg = $('syncLoginMsg');
    if(!email || password.length < 6){ msg.textContent = 'Indique ton email et un mot de passe d’au moins 6 caractères.'; return; }
    msg.textContent = '⏳ …';
    try{
      if(signup){
        const d = await authCall('signup', { email, password });
        if(!storeSession(d)){ msg.textContent = '📧 Compte créé. Clique sur le lien reçu par email pour le confirmer, puis reviens ici et appuie sur « Se connecter ».'; return; }
      }else{
        storeSession(await authCall('token?grant_type=password', { email, password }));
      }
      $('syncLoginPassword').value = ''; msg.textContent = '';
      updateUI(); await sync();
    }catch(e){
      msg.textContent = /confirm/i.test(e.message) ? '📧 Confirme d’abord ton adresse avec le lien reçu par email.' : /invalid/i.test(e.message) ? 'Email ou mot de passe incorrect.' : /already|registered/i.test(e.message) ? 'Un compte existe déjà avec cet email : appuie sur « Se connecter ».' : /fetch|network|load failed/i.test(e.message) ? 'Connexion impossible : vérifie ton réseau puis réessaie.' : ('Connexion impossible : ' + e.message);
    }
  }
  async function logout(){
    const text = 'Les données restent sur cet appareil, mais ne seront plus synchronisées.';
    const ok = typeof window.askConfirm === 'function' ? await window.askConfirm({ title:'Se déconnecter ?', text, ok:'Se déconnecter' }) : confirm('Se déconnecter ? ' + text);
    if(!ok) return;
    const s = session; session = null; saveSession();
    meta.cursor = null; saveMeta(); // à la reconnexion, tout sera re-fusionné
    if(s) fetch(SUPABASE_URL + '/auth/v1/logout', { method:'POST', headers:{ apikey:SUPABASE_KEY, Authorization:'Bearer '+s.access_token } }).catch(()=>{});
    updateUI();
  }
  function fullResync(){ meta.cursor = null; saveMeta(); sync(); }

  window.CharcutSync = {
    onLocalSave(){ detectChanges(); if(Object.keys(meta.dirty).length){ updateUI(); schedule(); } },
    markDeleted, sync, login, logout, fullResync,
    status(){ return { loggedIn: !!session, email: session && session.email, pending: Object.keys(meta.dirty).length, lastSync: meta.lastSync, error: lastError, online: navigator.onLine }; },
    start(){
      // Premier lancement après mise à jour : toutes les données existantes seront envoyées
      detectChanges(); updateUI();
      if(session) sync();
      window.addEventListener('online', ()=>schedule(200));
      document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') schedule(200); });
      setInterval(()=>{ if(document.visibilityState==='visible') sync(); }, 60000);
    }
  };
})();
