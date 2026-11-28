(function(){
var U="https://qthawsmavjcsdtuanfur.supabase.co",K="sb_publishable_SLKWjf0UrCwYDcDME6Jd6Q_3Ui4LCHg",SK="skyhero_session",S=null,mode="in",P=null;
try{S=JSON.parse(localStorage.getItem(SK))}catch(e){}
function save(s){S=s;try{s?localStorage.setItem(SK,JSON.stringify(s)):localStorage.removeItem(SK)}catch(e){}}
function setS(d){save({access_token:d.access_token,refresh_token:d.refresh_token,expires_at:d.expires_at||Math.floor(Date.now()/1000)+d.expires_in,uid:d.user.id,email:d.user.email})}
function fr(m){m=String(m||"");
if(/Invalid login/i.test(m))return"E‑mail ou mot de passe incorrect.";
if(/already registered/i.test(m))return"Cet e‑mail est déjà utilisé.";
if(/rate limit/i.test(m))return"Trop d’e‑mails envoyés. Réessayez dans quelques minutes.";
if(/not confirmed/i.test(m))return"Confirmez d’abord votre e‑mail (boîte de réception ou courrier indésirable).";
if(/password/i.test(m))return"Mot de passe trop court (6 caractères minimum).";
if(/valid email|invalid.*email/i.test(m))return"Adresse e‑mail invalide.";
if(/schema cache|does not exist/i.test(m))return"La base de données n’est pas prête : exécutez le code SQL dans Supabase.";
if(/fetch|network/i.test(m))return"Pas de connexion internet.";
return m}
async function req(url,o){var r=await fetch(url,o),t=await r.text(),d=null;try{d=t?JSON.parse(t):null}catch(e){}
if(!r.ok)throw new Error((d&&(d.msg||d.message||d.error_description||d.error))||("Erreur "+r.status));return d}
async function tok(){if(!S)throw new Error("Non connecté");
if(S.expires_at-60<Date.now()/1000){var d=await req(U+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:K,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:S.refresh_token})});setS(d)}
return S.access_token}
async function rest(p,m,b){var t=await tok();return req(U+"/rest/v1/"+p,{method:m||"GET",headers:{apikey:K,Authorization:"Bearer "+t,"Content-Type":"application/json",Prefer:"return=minimal"},body:b?JSON.stringify(b):undefined})}
function ini(n){n=(n||"SH").trim().split(/\s+/);return((n[0][0]||"S")+(n[1]?n[1][0]:(n[0][1]||""))).toUpperCase()}
function ago(t){var s=(Date.now()-new Date(t))/1000;if(s<60)return"À l’instant";if(s<3600)return"Il y a "+Math.floor(s/60)+" min";if(s<86400)return"Il y a "+Math.floor(s/3600)+" h";return"Il y a "+Math.floor(s/86400)+" j"}
var css=document.createElement("style");css.textContent="#skyauth{position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;background:linear-gradient(180deg,#07142e 0%,#0b1f45 55%,#124d91 100%);display:none;padding:24px;overflow-y:auto;color:#fff;box-sizing:border-box}#skyauth .c{margin:auto;width:100%;max-width:380px;text-align:center;background:none;padding:0}#skyauth .sa-logo{width:84px;height:84px;margin:0 auto 14px;border:3px solid #36c8ff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:42px;color:#e8bd62;box-shadow:0 0 28px #36c8ff66}#skyauth .sa-brand{font-size:32px;font-weight:900;letter-spacing:4px}#skyauth .sa-slogan{font-size:10px;letter-spacing:2px;color:#e8bd62;margin:6px 0 26px}#skyauth p{margin:0 0 18px;color:#c6d8f2;font-size:15px}#skyauth input{width:100%;box-sizing:border-box;padding:15px 16px;background:#ffffff14;border:1px solid #ffffff33;border-radius:14px;margin-bottom:12px;font:inherit;color:#fff;outline:none}#skyauth input::placeholder{color:#ffffff8c}#skyauth input:focus{border-color:#36c8ff}#skyauth input:-webkit-autofill{-webkit-text-fill-color:#fff;transition:background-color 9999s}#skyauth button.go{width:100%;padding:15px;border:0;border-radius:999px;background:#1677ff;color:#fff;font:inherit;font-weight:700;cursor:pointer;margin-top:4px;box-shadow:0 8px 24px #1677ff55}#skyauth button.go:disabled{opacity:.6}#skyauth .sw{background:none;border:0;color:#36c8ff;margin-top:18px;cursor:pointer;font:inherit}#skyauth .m{font-size:13px;margin:0 0 8px;min-height:18px}#skyauth .sa-foot{margin-top:34px;font-size:11px;color:#ffffff80}.sc-row{display:flex;gap:12px;align-items:center;padding:11px 4px;border-bottom:1px solid #e5ebf4;cursor:pointer}.sc-row .sc-t{flex:1;min-width:0}.sc-row .sc-t small{display:block;color:#71809a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sc-badge{background:#1677ff;color:#fff;border-radius:999px;font-size:11px;padding:2px 8px;font-weight:700}.sc-top{display:flex;gap:10px;align-items:center;margin-bottom:8px}.sc-msgs{display:flex;flex-direction:column;gap:6px;height:calc(100vh - 340px);min-height:200px;overflow-y:auto;padding:8px 2px}.sc-b{max-width:78%;padding:9px 13px;border-radius:16px;font-size:15px;background:#eef2f9;color:#17243b;word-wrap:break-word;align-self:flex-start}.sc-b.me{align-self:flex-end;background:#1677ff;color:#fff}.sc-b small{display:block;font-size:10px;opacity:.7;margin-top:3px}.sc-send{display:flex;gap:8px;align-items:center;margin-top:8px}.sc-send .field{margin:0;flex:1}html,body{overflow-x:hidden!important;max-width:100%}@media(max-width:760px){.topbar{height:58px!important;padding:0 8px!important;gap:6px!important;overflow:hidden}.menu-btn{padding:8px 10px!important;flex:none}.brand{flex:1 1 auto;min-width:0;font-size:15px!important;letter-spacing:1px!important;white-space:nowrap;gap:8px!important}.brand small{display:none!important}.brand-mark{width:30px!important;height:30px!important;font-size:15px!important;flex:none}.top-actions{flex:none;gap:5px!important}.top-actions .iconbtn{padding:8px 10px!important;font-size:11px!important;white-space:nowrap}.top-actions .iconbtn:first-child{font-size:0!important;padding:6px 12px!important}.top-actions .iconbtn:first-child::before{content:\"♧\";font-size:18px}}";document.head.appendChild(css);
var o=document.createElement("div");o.id="skyauth";o.innerHTML='<div class="c"><div class="sa-logo">✦</div><div class="sa-brand">SKY HERO</div><div class="sa-slogan">CONNECTER • PROTÉGER • PARTAGER</div><p id="sa_t"></p><input id="sa_n" placeholder="Votre nom" autocomplete="name"><input id="sa_e" type="email" placeholder="Adresse e‑mail" autocomplete="email"><input id="sa_p" type="password" placeholder="Mot de passe (6 caractères min.)" autocomplete="current-password"><div class="m" id="sa_m"></div><button class="go" id="sa_g"></button><div><button class="sw" id="sa_s"></button></div><div class="sa-foot">© 2026 ETS RICHMAN GROUP</div></div>';document.body.appendChild(o);
function $(i){return document.getElementById(i)}
function draw(){var up=mode==="up";$("sa_t").textContent=up?"Créez votre compte et recevez votre SKY ID.":"Connectez‑vous pour continuer.";$("sa_n").style.display=up?"block":"none";$("sa_g").textContent=up?"Créer mon compte":"Se connecter";$("sa_s").textContent=up?"J’ai déjà un compte : me connecter":"Pas de compte ? Créer un compte";$("sa_m").textContent=""}
function msg(t,ok){var m=$("sa_m");m.textContent=t;m.style.color=ok?"#5ee3a1":"#ff8a96"}
$("sa_s").onclick=function(){mode=mode==="up"?"in":"up";draw()};
$("sa_g").onclick=async function(){var e=$("sa_e").value.trim(),p=$("sa_p").value,n=$("sa_n").value.trim(),b=$("sa_g");if(!e||!p){msg("Remplissez l’e‑mail et le mot de passe.");return}
b.disabled=true;msg("Un instant…",true);
try{var h={apikey:K,"Content-Type":"application/json"},d;
if(mode==="up"){d=await req(U+"/auth/v1/signup",{method:"POST",headers:h,body:JSON.stringify({email:e,password:p,data:{display_name:n||e.split("@")[0]}})});
if(d&&d.access_token){setS(d);enter()}else{msg("Compte créé. Confirmez votre e‑mail, puis connectez‑vous.",true);mode="in";setTimeout(draw,50)}}
else{d=await req(U+"/auth/v1/token?grant_type=password",{method:"POST",headers:h,body:JSON.stringify({email:e,password:p})});setS(d);enter()}
}catch(x){msg(fr(x.message))}b.disabled=false};
async function prof(){try{var r=await rest("profiles?id=eq."+S.uid+"&select=display_name,sky_id");P=r&&r[0];if(!P)return;
var pm=document.querySelector(".profile-mini");if(pm){pm.querySelector("b").textContent=P.display_name;pm.querySelector("p").textContent=P.sky_id+" · Compte standard";pm.querySelector(".avatar").textContent=ini(P.display_name)}
document.querySelectorAll(".composer .avatar").forEach(function(a){a.textContent=ini(P.display_name)})}catch(x){}}
async function feed(){var f=document.getElementById("feed");if(!f)return;try{var r=await rest("posts?select=id,content,created_at,profiles(display_name,sky_id)&order=created_at.desc&limit=30");
f.querySelectorAll("[data-real]").forEach(function(a){a.remove()});
r.slice().reverse().forEach(function(p){var n=(p.profiles&&p.profiles.display_name)||"Utilisateur",a=document.createElement("article");a.className="panel post";a.setAttribute("data-real","1");
a.innerHTML='<div class="post-head"><div class="avatar"></div><div><strong></strong><small></small></div></div><p></p><div class="post-actions"><button>♡ J’aime</button><button>◯ Commenter</button></div>';
a.querySelector(".avatar").textContent=ini(n);a.querySelector("strong").textContent=n;a.querySelector("small").textContent=((p.profiles&&p.profiles.sky_id)||"")+" · "+ago(p.created_at);a.querySelector("p").textContent=p.content;f.prepend(a)})}catch(x){if(window.showToast)showToast(fr(x.message))}}
window.publishPost=async function(){var i=document.getElementById("postInput");if(!i||!i.value.trim()){showToast("Écrivez un message avant de publier.");return}
try{await rest("posts","POST",{content:i.value.trim()});i.value="";showToast("Publié !");feed()}catch(x){showToast(fr(x.message))}};
function enter(){o.style.display="none";prof();feed()}
function out(){save(null);P=null;$("sa_p").value="";mode="in";draw();o.style.display="flex"}
var ta=document.querySelector(".top-actions");if(ta){var b=document.createElement("button");b.className="iconbtn";b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/></svg>';b.title="Se déconnecter";b.setAttribute("aria-label","Se déconnecter");b.style.display="flex";b.style.alignItems="center";b.onclick=function(){if(confirm("Voulez-vous vous déconnecter ?"))out()};ta.appendChild(b)}

var CH={t:null};
function stop(){if(CH.t){clearInterval(CH.t);CH.t=null}}
function clean(q){return q.replace(/[,()*%\\]/g,"").trim()}
function hm(t){return new Date(t).toLocaleTimeString("fr",{hour:"2-digit",minute:"2-digit"})}
function row(u,sub,un){var d=document.createElement("div");d.className="sc-row";d.innerHTML='<div class="avatar"></div><div class="sc-t"><b></b><small></small></div>';
d.querySelector(".avatar").textContent=ini(u.display_name);d.querySelector("b").textContent=u.display_name+" · "+u.sky_id;d.querySelector("small").textContent=sub;
if(un){var b=document.createElement("span");b.className="sc-badge";b.textContent=un;d.appendChild(b)}
d.onclick=function(){thread(u)};return d}
function chatView(){stop();var c=$("content");if(!c)return;
c.innerHTML='<div class="page-head"><div><h2>✉ SKY CHAT</h2><div class="sub">Messages privés entre utilisateurs SKY HERO.</div></div></div><div class="panel section-card"><input class="field" id="sc_q" placeholder="Trouver quelqu’un (nom ou SKY ID)…" autocomplete="off"><div id="sc_res"></div></div><div class="panel section-card" id="sc_list"><p class="muted">Chargement…</p></div>';
var tm;$("sc_q").oninput=function(){clearTimeout(tm);var q=clean(this.value);if(q.length<2){$("sc_res").innerHTML="";return}
tm=setTimeout(async function(){try{var e=encodeURIComponent(q),r=await rest("profiles?select=id,display_name,sky_id&or=(display_name.ilike.*"+e+"*,sky_id.ilike.*"+e+"*)&id=neq."+S.uid+"&limit=8"),box=$("sc_res");if(!box)return;box.innerHTML="";
if(!r.length){box.innerHTML='<p class="muted">Aucun utilisateur trouvé.</p>';return}
r.forEach(function(u){box.appendChild(row(u,"Démarrer une conversation",0))})}catch(x){showToast(fr(x.message))}},350)};
convs();CH.t=setInterval(function(){if(!$("sc_list")){stop();return}if(!document.hidden)convs()},10000)}
async function convs(){var L=$("sc_list");if(!L)return;
try{var m=await rest("messages?select=sender_id,recipient_id,content,created_at,read_at&order=created_at.desc&limit=200"),by={},ord=[];
m.forEach(function(x){var o=x.sender_id===S.uid?x.recipient_id:x.sender_id;if(!by[o]){by[o]={last:x,un:0};ord.push(o)}if(x.recipient_id===S.uid&&!x.read_at)by[o].un++});
if(!ord.length){L.innerHTML='<p class="muted">Aucune conversation. Cherchez un utilisateur ci-dessus pour écrire le premier message.</p>';return}
var ps=await rest("profiles?select=id,display_name,sky_id&id=in.("+ord.join(",")+")"),pm={};ps.forEach(function(p){pm[p.id]=p});
L=$("sc_list");if(!L)return;L.innerHTML="";
ord.forEach(function(id){var p=pm[id];if(!p)return;var b=by[id];L.appendChild(row(p,(b.last.sender_id===S.uid?"Vous : ":"")+b.last.content.slice(0,60)+" · "+hm(b.last.created_at),b.un))})}
catch(x){L=$("sc_list");if(!L)return;L.innerHTML="";var e=document.createElement("p");e.className="muted";e.textContent=fr(x.message);L.appendChild(e)}}
function thread(u){stop();var c=$("content");
c.innerHTML='<div class="panel section-card" id="sa_th"><div class="sc-top"><button class="secondary tiny" id="sc_bk">← Retour</button><div class="avatar"></div><div><b></b><div class="sub"></div></div></div><div class="sc-msgs" id="sc_m"></div><div class="sc-send"><input class="field" id="sc_i" placeholder="Votre message…" maxlength="2000" autocomplete="off"><button class="primary" id="sc_s">➤</button></div></div>';
c.querySelector(".avatar").textContent=ini(u.display_name);c.querySelector("b").textContent=u.display_name;c.querySelector(".sub").textContent=u.sky_id;
$("sc_bk").onclick=chatView;var last="";
async function load(first){try{var m=await rest("messages?select=id,sender_id,content,created_at,read_at&or=(and(sender_id.eq."+S.uid+",recipient_id.eq."+u.id+"),and(sender_id.eq."+u.id+",recipient_id.eq."+S.uid+"))&order=created_at.asc&limit=200"),box=$("sc_m");if(!box)return;
var key=m.length+":"+(m.length?m[m.length-1].id:"");
if(first||key!==last){last=key;var low=first||box.scrollHeight-box.scrollTop-box.clientHeight<80;box.innerHTML="";
if(!m.length)box.innerHTML='<p class="muted" style="text-align:center">Dites bonjour 👋</p>';
m.forEach(function(x){var d=document.createElement("div");d.className="sc-b"+(x.sender_id===S.uid?" me":"");d.textContent=x.content;var t=document.createElement("small");t.textContent=hm(x.created_at);d.appendChild(t);box.appendChild(d)});
if(low)box.scrollTop=box.scrollHeight}
if(m.some(function(x){return x.sender_id===u.id&&!x.read_at}))rest("messages?recipient_id=eq."+S.uid+"&sender_id=eq."+u.id+"&read_at=is.null","PATCH",{read_at:new Date().toISOString()}).catch(function(){})}
catch(x){showToast(fr(x.message))}}
async function send(){var i=$("sc_i"),t=i.value.trim();if(!t)return;i.value="";try{await rest("messages","POST",{recipient_id:u.id,content:t});load(true)}catch(x){i.value=t;showToast(fr(x.message))}}
$("sc_s").onclick=send;$("sc_i").onkeydown=function(e){if(e.key==="Enter")send()};
load(true);CH.t=setInterval(function(){if(!$("sa_th")){stop();return}if(!document.hidden)load(false)},5000)}
function av(){if(!P)return;document.querySelectorAll(".composer .avatar").forEach(function(a){a.textContent=ini(P.display_name)})}
var sp=window.showPage;
window.showPage=function(k){stop();sp(k);if(!S)return;
if(k==="home"){feed();av()}
else if(k==="chat")chatView();
else if(k==="profile"&&P){var r=document.querySelector("#content .profile-row");if(r){var h=r.querySelector("h3"),sb=r.querySelector(".sub"),a=r.querySelector(".avatar");if(h)h.textContent=P.display_name;if(sb)sb.textContent=P.sky_id+" · Compte standard";if(a)a.textContent=ini(P.display_name)}}};
draw();if(S)enter();else o.style.display="flex";
})();
