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
var css=document.createElement("style");css.textContent="#skyauth{position:fixed;inset:0;z-index:9999;background:linear-gradient(160deg,#07142e,#0d2145);display:none;align-items:center;justify-content:center;padding:18px;overflow:auto}#skyauth .c{background:#fff;color:#17243b;border-radius:20px;padding:24px;width:100%;max-width:400px}#skyauth h2{margin:0 0 4px;color:#07142e}#skyauth p{margin:0 0 14px;color:#71809a;font-size:13px}#skyauth input{width:100%;padding:12px;border:1px solid #d5ddeb;border-radius:12px;margin-bottom:10px;font:inherit}#skyauth button.go{width:100%;padding:13px;border:0;border-radius:12px;background:#1677ff;color:#fff;font-weight:700;font:inherit;font-weight:700;cursor:pointer}#skyauth .sw{background:none;border:0;color:#1677ff;margin-top:12px;cursor:pointer;font:inherit}#skyauth .m{font-size:13px;margin:0 0 10px;min-height:16px}@media(max-width:700px){.topbar{height:auto;min-height:58px;padding:8px 10px;gap:6px}.brand{font-size:16px;white-space:nowrap}.brand small{display:none}.brand-mark{width:32px;height:32px;font-size:16px}.top-actions{gap:5px}.top-actions .iconbtn{padding:8px 10px;font-size:12px;white-space:nowrap}.top-actions .iconbtn:nth-child(2){display:none}}";document.head.appendChild(css);
var o=document.createElement("div");o.id="skyauth";o.innerHTML='<div class="c"><h2>SKY HERO</h2><p id="sa_t"></p><input id="sa_n" placeholder="Votre nom" autocomplete="name"><input id="sa_e" type="email" placeholder="Adresse e‑mail" autocomplete="email"><input id="sa_p" type="password" placeholder="Mot de passe (6 caractères min.)" autocomplete="current-password"><div class="m" id="sa_m"></div><button class="go" id="sa_g"></button><div style="text-align:center"><button class="sw" id="sa_s"></button></div></div>';document.body.appendChild(o);
function $(i){return document.getElementById(i)}
function draw(){var up=mode==="up";$("sa_t").textContent=up?"Créez votre compte et recevez votre SKY ID.":"Connectez‑vous pour continuer.";$("sa_n").style.display=up?"block":"none";$("sa_g").textContent=up?"Créer mon compte":"Se connecter";$("sa_s").textContent=up?"J’ai déjà un compte : me connecter":"Pas de compte ? Créer un compte";$("sa_m").textContent=""}
function msg(t,ok){var m=$("sa_m");m.textContent=t;m.style.color=ok?"#20b77a":"#d33"}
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
var ta=document.querySelector(".top-actions");if(ta){var b=document.createElement("button");b.className="iconbtn";b.textContent="Déconnexion";b.onclick=out;ta.appendChild(b)}
draw();if(S)enter();else o.style.display="flex";
})();
