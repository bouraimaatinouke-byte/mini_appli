
var S0={w:[],sp:[],goal:"",tk:[],ex:[],al:[],go:[],jr:[],pj:[],en:{},ck:{},pl:{s:"",n:14,k:null,dn:{}},w0:0,tg:0};
var S=JSON.parse(JSON.stringify(S0)),LK="mon-espace-v1",dbDoc=null,tm=null,fired="";
try{var r=localStorage.getItem(LK);if(r)S=Object.assign({},S0,JSON.parse(r))}catch(e){}
function save(){try{localStorage.setItem(LK,JSON.stringify(S))}catch(e){}
 clearTimeout(tm);tm=setTimeout(function(){if(dbDoc)dbDoc.set(JSON.parse(JSON.stringify(S))).catch(function(){})},800)}
(async function(){try{if(!window.claude)return;var db=await claude.use("db"),us=await claude.use("user");if(!db||!us)return;
 var id=await us.id(),d=db.doc("data/users/"+id+"/main"),sn=await d.get();
 if(sn.exists){S=Object.assign({},S0,JSON.parse(JSON.stringify(sn.data())));try{localStorage.setItem(LK,JSON.stringify(S))}catch(e){}}
 else if(!(sn.metadata&&sn.metadata.fromCache)){await d.set(JSON.parse(JSON.stringify(S)))}
 dbDoc=d;render()}catch(e){}})();

function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function pad(n){return(n<10?"0":"")+n}
function iso(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
var TD=iso(new Date());
function dd(d){return Math.round((new Date(d+"T00:00")-new Date(TD+"T00:00"))/864e5)}
function v(id){var e=document.getElementById(id);return e?e.value.trim():""}
function fd(d){return new Date(d+"T00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"})}
var CK=["💧 Boire 1,5 à 2 L d’eau","🍳 Petit-déjeuner équilibré","🧴 Soin visage du matin","📚 Révisions : bloc 1 (50 min)","📚 Révisions : bloc 2 (50 min)","🏃 Sport ou marche","🇬🇧 Anglais 30 min","💻 Projet site ou app 1 h","🌙 Soin visage du soir","😴 Coucher avant 23 h 30"];
var QU=["Chaque petit pas compte, continue.","Ta discipline d’aujourd’hui construit ta fierté de demain.","Tu n’as pas à être parfait, juste régulier.","Les rattrapages sont une seconde chance : saisis-la.","Un corps soigné, un esprit clair, un futur choisi.","Fais aujourd’hui ce que les autres ne font pas.","Tes projets d’aujourd’hui sont ton CV de demain."];
var SPT=[["Dimanche","Repos actif : étirements 20 min + bilan de la semaine"],["Lundi","Cardio 30 min (corde, jumping jacks) + abdos 15 min"],["Mardi","Renforcement 30 min (squats, fentes, pompes, gainage) + marche 30 min"],["Mercredi","Cardio 30 min + abdos 15 min"],["Jeudi","Renforcement 30 min + marche 30 min"],["Vendredi","Cardio 30 min + abdos 15 min"],["Samedi","Marche ou vélo 45 min"]];
var page=(location.hash||"#home").slice(1);
var PG=[["home","🏠","Accueil"],["study","📚","Études"],["journal","📓","Journal"],["moi","✨","Moi"]];
if(!PG.some(function(p){return p[0]==page}))page="home";

function chart(){
 var w=S.w.slice().sort(function(a,b){return a.d<b.d?-1:1});
 if(w.length<2)return'<p class="mu">Ajoute au moins 2 pesées pour voir ta courbe.</p>';
 var vs=w.map(function(x){return x.kg}),mn=Math.min.apply(0,vs)-1,mx=Math.max.apply(0,vs)+1,W=300,H=110;
 var pts=w.map(function(x,i){return(8+i*(W-16)/(w.length-1)).toFixed(1)+","+(H-8-(x.kg-mn)/(mx-mn)*(H-16)).toFixed(1)}).join(" ");
 return'<svg viewBox="0 0 '+W+' '+H+'" width="100%"><polyline points="'+pts+'" fill="none" stroke="#e8449a" stroke-width="3" stroke-linejoin="round"/></svg>';
}
function home(){
 var ck=S.ck[TD]||{},n=0;CK.forEach(function(_,i){if(ck[i])n++});var pc=Math.round(n/CK.length*100);
 var w=S.w.slice().sort(function(a,b){return a.d<b.d?-1:1}),cur=w.length?w[w.length-1].kg:(S.w0||0),st0=S.w0||(w.length?w[0].kg:0),lost=cur?Math.round((st0-cur)*10)/10:0;
 var mo=TD.slice(0,7),ms=S.sp.filter(function(s){return s.d.slice(0,7)==mo}).length;
 var ex=S.ex.filter(function(e){return dd(e.d)>=0}).sort(function(a,b){return a.d<b.d?-1:1})[0];
 var sp=SPT[new Date().getDay()],spd={};S.sp.forEach(function(s){spd[s.d]=1});
 var g="";for(var i=27;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);g+='<i class="'+(spd[iso(d)]?"on":"")+'"></i>'}
 var h='<div class="hero"><h1>Salut champion·ne 👋</h1><p>'+QU[new Date().getDate()%QU.length]+'</p><p class="mu" style="color:#fff;opacity:.85">'+new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+'</p></div>';
 h+='<div class="stats"><div class="stat"><b>'+(lost>0?lost.toFixed(1):"0")+' kg</b>perdus</div><div class="stat"><b>'+ms+'</b>séances ce mois</div><div class="stat"><b>'+(ex?"J-"+dd(ex.d):"–")+'</b>'+(ex?esc(ex.m):"prochain examen")+'</div></div>';
 h+='<div class="c"><h2>✅ Aujourd’hui : '+pc+' %</h2><div class="bar"><i style="width:'+pc+'%"></i></div>';
 CK.forEach(function(t,i){h+='<label class="k"><input type="checkbox" data-c="ck" data-i="'+i+'"'+(ck[i]?" checked":"")+'><span>'+t+'</span></label>'});
 h+='</div><div class="c"><h2>⚖️ Perdre du poids</h2>';
 if(!S.w0){
  h+='<p class="mu">Étape 1 : entre ton poids actuel et ton poids visé. Ensuite, chaque séance de sport te rapproche de ton objectif et le poids perdu s’affiche ici.</p><div class="row"><input id="kg0" type="number" step="0.1" placeholder="Poids actuel (kg)"><input id="tg" type="number" step="0.1" placeholder="Poids visé (kg)"><button class="btn" data-a="w0set">Commencer</button></div>';
 }else{
  var tgp=S.tg&&st0>S.tg?Math.max(0,Math.min(100,Math.round((st0-cur)/(st0-S.tg)*100))):0;
  h+='<div class="stats"><div class="stat"><b>'+st0+'</b>départ (kg)</div><div class="stat"><b>'+cur+'</b>actuel (kg)</div><div class="stat"><b>'+(S.tg||"–")+'</b>objectif (kg)</div></div>';
  if(S.tg)h+='<div class="bar"><i style="width:'+tgp+'%"></i></div><p class="mu">'+(lost>0?lost+' kg perdus · ':'')+tgp+' % du chemin</p>';
  h+='<p class="mu">Séance du jour ('+sp[0]+') : '+sp[1]+'</p><div class="row"><input id="kg" type="number" step="0.1" placeholder="Nouvelle pesée (kg)"><button class="btn" data-a="wadd">Enregistrer</button></div>'+chart();
  S.w.slice(-3).reverse().forEach(function(x){var i=S.w.indexOf(x);h+='<div class="li"><span>'+x.kg+' kg · '+fd(x.d)+'</span><button class="btn s" data-a="wdel" data-i="'+i+'">✕</button></div>'});
  h+='<button class="btn s" data-a="w0reset" style="margin-top:6px">Modifier mon poids de départ</button>';
 }
 h+='<h2 style="margin-top:14px">🏃 Mes séances (28 jours)</h2><div class="g28">'+g+'</div>';
 h+='<div class="row"><select id="st"><option>Cardio</option><option>Renforcement</option><option>Marche</option><option>Vélo</option><option>Étirements</option></select><input id="sm" type="number" placeholder="Minutes"><button class="btn" data-a="sadd">Séance faite</button></div>';
 S.sp.slice(-4).reverse().forEach(function(s){var i=S.sp.indexOf(s);h+='<div class="li"><span>'+esc(s.t)+" · "+s.m+" min · "+fd(s.d)+'</span><button class="btn s" data-a="sdel" data-i="'+i+'">✕</button></div>'});
 return h+'</div>';
}
function mats(){var m=[];S.ex.forEach(function(e){if(m.indexOf(e.m)<0)m.push(e.m)});if(!m.length)S.tk.forEach(function(t){if(t.m&&m.indexOf(t.m)<0)m.push(t.m)});return m.length?m:["Matière 1","Matière 2","Matière 3"]}
function dayplan(k){
 var p=S.pl,n=p.n,m=mats(),L=m.length,d=new Date(p.s+"T00:00");d.setDate(d.getDate()+k);var wd=d.getDay(),ph=k<n*.5?1:(k<n-2?2:3);
 var t3=ph==1?"Fiches de synthèse et correction des erreurs":ph==2?"Annale chronométrée puis correction":"Relecture légère, aucun nouveau chapitre";
 var rv=ph==1?"cours + TD":ph==2?"exercices et annales":"rappel actif";
 return{d:d,ph:ph,b:[["08:00","Réveil, eau, petit-déjeuner, soin visage du matin"],["09:00–11:00","Révisions : "+m[k%L]+" ("+rv+")"],["11:15–12:45","Révisions : "+m[(k+1)%L]+" ("+rv+")"],["13:00","Déjeuner équilibré, marche 15 min"],["14:30–16:30",t3+" : "+m[(k+2)%L]],["17:30",SPT[wd][1]],["18:30","Douche et soin visage du soir"+((wd==3||wd==0)?" + masque ou gommage":"")],["19:30","Anglais 30 min"],["20:00","Dîner léger"],["20:45","Projet site ou application 1 h"],["22:00","Relecture 20 min et plan de demain"],["23:00","Coucher"]]}}
function plan(){
 S.pl=S.pl||{};S.pl.dn=S.pl.dn||{};var p=S.pl,h='<div class="c"><h2>🚀 Mon programme</h2><p class="mu">Choisis toi-même ton jour de départ et la durée : je génère ensuite tes objectifs et le déroulé de chaque journée.</p><div class="row"><input id="ps" type="date" value="'+(p.s||TD)+'"><input id="pdn" type="number" min="3" max="60" value="'+(p.n||14)+'"><button class="btn" data-a="plgen">Générer</button></div>';
 if(!p.s)return h+'<p class="mu">Date de départ, puis nombre de jours.</p></div>';
 var n=p.n,idx=-dd(p.s),k=p.k==null?Math.max(0,Math.min(n-1,idx)):p.k;
 h+='<p><b>'+(idx<0?"Départ dans "+(-idx)+" jour"+(idx<-1?"s":"")+" ("+fd(p.s)+")":idx>=n?"Programme terminé 🎉":"Jour "+(idx+1)+" sur "+n)+'</b></p>';
 h+='<h2>🎯 Objectifs du programme</h2><ul><li>Révisions : '+(n*3)+' blocs sur '+esc(mats().join(", "))+'</li><li>Sport : environ '+Math.round(n*5/7)+' séances</li><li>Perte visée : environ '+(n/7*.5).toFixed(1)+' kg (rythme sain)</li><li>Anglais : '+(n*30)+' min · Projets : '+n+' h</li></ul>';
 h+='<div style="display:flex;gap:6px;overflow-x:auto;padding:4px 0">';
 for(var i=0;i<n;i++){var dt=new Date(p.s+"T00:00");dt.setDate(dt.getDate()+i);h+='<button class="btn'+(i==k?"":" s")+'" data-a="plday" data-i="'+i+'">'+dt.getDate()+"/"+(dt.getMonth()+1)+'</button>'}
 h+='</div>';
 var dp=dayplan(k);h+='<p class="mu">Jour '+(k+1)+' · '+['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'][dp.d.getDay()]+' · '+(dp.ph==1?'Comprendre et faire des fiches':dp.ph==2?'S’entraîner':'Consolider et se reposer')+'</p>';
 dp.b.forEach(function(x,j){var key=k*100+j;h+='<label class="k"><input type="checkbox" data-c="pl" data-i="'+key+'"'+(p.dn[key]?" checked":"")+'><span><b>'+x[0]+'</b> '+esc(x[1])+'</span></label>'});
 return h+'<button class="btn s" data-a="plal" style="margin-top:8px">⏰ Ajouter les alarmes du programme</button></div>';
}
function study(){
 var h='<div class="hero"><h1>📚 Études</h1><p>Rattrapages, cours à réviser et alarmes.</p></div>';h+=plan();
 h+='<div class="c"><h2>🎯 Rattrapages et examens</h2><div class="row"><input id="em" placeholder="Matière"><input id="ed" type="date"><button class="btn" data-a="exadd">Ajouter</button></div>';
 S.ex.slice().sort(function(a,b){return a.d<b.d?-1:1}).forEach(function(e){var i=S.ex.indexOf(e),j=dd(e.d);h+='<div class="li"><span><b>'+esc(e.m)+'</b> · '+fd(e.d)+' · '+(j>=0?"J-"+j:"passé")+'</span><button class="btn s" data-a="exdel" data-i="'+i+'">✕</button></div>'});
 h+='</div><div class="c"><h2>🗓️ Planning de révisions</h2><div class="row"><input id="tt" placeholder="Ex : Fiches chapitre 3"><input id="tm" placeholder="Matière"><input id="td" type="date" value="'+TD+'"><button class="btn" data-a="tkadd">Ajouter</button></div>';
 S.tk.slice().sort(function(a,b){return a.d<b.d?-1:1}).forEach(function(t){var i=S.tk.indexOf(t);h+='<div class="li"><label class="k" style="border:0;padding:0;flex:1"><input type="checkbox" data-c="tk" data-i="'+i+'"'+(t.x?" checked":"")+'><span>'+esc(t.t)+' <span class="mu">'+esc(t.m)+" · "+fd(t.d)+'</span></span></label><button class="btn s" data-a="tkdel" data-i="'+i+'">✕</button></div>'});
 h+='</div><div class="c"><h2>⏰ Alarmes</h2><div class="row"><input id="at" type="time"><input id="al" placeholder="Nom (ex : Réviser)"><button class="btn" data-a="aladd">Ajouter</button></div>';
 S.al.forEach(function(a,i){h+='<div class="li"><label class="k" style="border:0;padding:0;flex:1"><input type="checkbox" data-c="al" data-i="'+i+'"'+(a.on?" checked":"")+'><span>'+a.t+" · "+esc(a.l)+'</span></label><button class="btn s" data-a="aldel" data-i="'+i+'">✕</button></div>'});
 h+='<p class="mu">L’alarme sonne quand la page est ouverte. Pour une alarme sûre, double-la dans l’horloge du téléphone.</p><button class="btn s" data-a="notif">Autoriser les notifications</button></div>';
 return h+'<div class="c"><h2>💡 Méthode fac</h2><ul><li>Blocs de 50 min + 10 min de pause</li><li>Rappel actif : te tester sans regarder le cours</li><li>Annales chronométrées, puis correction des erreurs</li><li>Révision légère les 2 derniers jours</li></ul></div>';
}
function journal(){
 var Y=TD.slice(0,4),M=TD.slice(0,7);
 var h='<div class="hero"><h1>📓 Objectifs et journal</h1><p>Mes buts de l’année, du mois, et mes victoires.</p></div>';
 h+='<div class="c"><h2>🎯 Nouvel objectif</h2><div class="row"><input id="gt" placeholder="Mon objectif"><select id="gs"><option value="a">Année</option><option value="m">Ce mois</option></select><button class="btn" data-a="goadd">Ajouter</button></div></div>';
 [["a","Objectifs de l’année"],["m","Objectifs du mois"]].forEach(function(p){
  h+='<div class="c"><h2>'+p[1]+'</h2>';var n=0;
  S.go.forEach(function(g,i){if(g.s==p[0]&&!g.x){n++;h+='<div class="li"><label class="k" style="border:0;padding:0;flex:1"><input type="checkbox" data-c="go" data-i="'+i+'"><span>'+esc(g.t)+' <span class="mu">'+(g.s=="a"?g.p.slice(0,4):g.p)+'</span></span></label><button class="btn s" data-a="godel" data-i="'+i+'">✕</button></div>'}});
  if(!n)h+='<p class="mu">Rien pour l’instant.</p>';h+='</div>'});
 h+='<div class="c"><h2>🏆 Accomplis</h2>';var k=0;
 S.go.forEach(function(g,i){if(g.x){k++;h+='<div class="li"><label class="k" style="border:0;padding:0;flex:1"><input type="checkbox" data-c="go" data-i="'+i+'" checked><span>'+esc(g.t)+'</span></label></div>'}});
 if(!k)h+='<p class="mu">Coche un objectif pour le voir ici.</p>';
 h+='</div><div class="c"><h2>✍️ Journal intime</h2><select id="jm"><option>😊</option><option>😐</option><option>😔</option><option>🔥</option><option>😴</option></select><textarea id="jt" placeholder="Comment s’est passée ta journée ?" style="margin-top:8px"></textarea><button class="btn" data-a="jradd" style="margin-top:8px">Enregistrer</button>';
 S.jr.slice().reverse().forEach(function(j){var i=S.jr.indexOf(j);h+='<div class="li" style="align-items:flex-start"><span><b>'+j.m+" "+fd(j.d)+'</b><br>'+esc(j.t).replace(/\n/g,"<br>")+'</span><button class="btn s" data-a="jrdel" data-i="'+i+'">✕</button></div>'});
 return h+'</div>';
}
function moi(){
 var wk=0;for(var i=0;i<7;i++){var d=new Date();d.setDate(d.getDate()-i);wk+=S.en[iso(d)]||0}
 var ST=["Idée","En cours","Terminé"];
 var h='<div class="hero"><h1>✨ Moi</h1><p>Mes projets, mon anglais, mon image.</p></div>';
 h+='<div class="c"><h2>💻 Mes sites et applications</h2><div class="row"><input id="pn" placeholder="Nom du projet"><select id="pt"><option>Site</option><option>Application</option></select><button class="btn" data-a="pjadd">Ajouter</button></div>';
 S.pj.forEach(function(p,i){h+='<div class="li"><span><b>'+esc(p.n)+'</b> · '+p.t+'</span><span><button class="btn s" data-a="pjst" data-i="'+i+'">'+ST[p.s]+'</button> <button class="btn s" data-a="pjdel" data-i="'+i+'">✕</button></span></div>'});
 h+='<p class="mu">Dis-moi tes applications et je les ajoute ici.</p></div>';
 h+='<div class="c"><h2>🇬🇧 Anglais pour les stages</h2><p class="mu">Cette semaine : '+wk+' min · aujourd’hui : '+(S.en[TD]||0)+' min</p><div class="row"><input id="em2" type="number" placeholder="Minutes d’anglais"><button class="btn" data-a="enadd">Ajouter</button></div>';
 h+='<ul><li>Semaines 1-2 : vocabulaire de base et présentation de soi</li><li>Semaines 3-4 : écoute (BBC Learning English, podcasts)</li><li>Semaines 5-6 : mails, CV et LinkedIn en anglais</li><li>Semaines 7-8 : simulations d’entretien à voix haute</li></ul><p class="mu">Outils : Duolingo, BBC Learning English, Elsa Speak, YouTube.</p></div>';
 h+='<div class="c"><h2>🧴 Soin du visage</h2><ul><li>Matin : nettoyant doux, hydratant, crème solaire</li><li>Soir : nettoyant, soin ciblé, hydratant</li><li>2 fois par semaine : gommage doux ou masque</li></ul></div>';
 h+='<div class="c"><h2>📱 Applications minceur maison</h2><ul><li>Nike Training Club</li><li>Home Workout (Leap Fitness)</li><li>Adidas Training</li><li>Yazio ou MyFitnessPal</li><li>Compteur de pas : 8 000 à 10 000 par jour</li></ul><p class="mu">Perte saine : environ 0,5 kg par semaine.</p></div>';
 return h;
}
function render(){
 var a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.type!="checkbox"&&a.value&&document.getElementById("app").contains(a))return;
 document.getElementById("app").innerHTML={home:home,study:study,journal:journal,moi:moi}[page]();
 document.getElementById("nav").innerHTML=PG.map(function(p){return'<button class="'+(p[0]==page?"on":"")+'" data-p="'+p[0]+'"><span>'+p[1]+'</span>'+p[2]+'</button>'}).join("");
}
function rr(){var a=document.activeElement;if(a&&a.blur)a.blur();render()}
var A={
 wadd:function(){var k=parseFloat(v("kg"));if(!k)return;S.w=S.w.filter(function(x){return x.d!=TD});S.w.push({d:TD,kg:k})},
 goal:function(){S.goal=v("gl")},
 sadd:function(){S.sp.push({d:TD,t:v("st")||"Séance",m:parseInt(v("sm"))||30})},
 sdel:function(i){S.sp.splice(i,1)},
 exadd:function(){if(v("em")&&v("ed"))S.ex.push({m:v("em"),d:v("ed")})},
 exdel:function(i){S.ex.splice(i,1)},
 tkadd:function(){if(v("tt"))S.tk.push({t:v("tt"),m:v("tm"),d:v("td")||TD,x:0})},
 tkdel:function(i){S.tk.splice(i,1)},
 aladd:function(){if(v("at"))S.al.push({t:v("at"),l:v("al")||"Alarme",on:1})},
 aldel:function(i){S.al.splice(i,1)},
 notif:function(){try{Notification.requestPermission()}catch(e){}},
 goadd:function(){if(v("gt"))S.go.push({t:v("gt"),s:v("gs"),p:v("gs")=="a"?TD.slice(0,4):TD.slice(0,7),x:0})},
 godel:function(i){S.go.splice(i,1)},
 jradd:function(){if(v("jt"))S.jr.push({d:TD,m:v("jm"),t:v("jt")})},
 jrdel:function(i){S.jr.splice(i,1)},
 pjadd:function(){if(v("pn"))S.pj.push({n:v("pn"),t:v("pt"),s:0})},
 pjst:function(i){S.pj[i].s=(S.pj[i].s+1)%3},
 pjdel:function(i){S.pj.splice(i,1)},
 enadd:function(){var m=parseInt(v("em2"));if(m)S.en[TD]=(S.en[TD]||0)+m},
 w0set:function(){var k=parseFloat(v("kg0"));if(!k)return;S.w0=k;S.tg=parseFloat(v("tg"))||0;S.w=S.w.filter(function(x){return x.d!=TD});S.w.push({d:TD,kg:k})},
 w0reset:function(){S.w0=0},
 wdel:function(i){S.w.splice(i,1)},
 plgen:function(){var d=v("ps");if(!d)return;S.pl={s:d,n:Math.max(3,Math.min(60,parseInt(v("pdn"))||14)),k:null,dn:{}}},
 plday:function(i){S.pl.k=i},
 plal:function(){[["09:00","Révisions bloc 1"],["11:15","Révisions bloc 2"],["14:30","Révisions bloc 3"],["17:30","Sport"],["19:30","Anglais"]].forEach(function(a){if(!S.al.some(function(x){return x.t==a[0]&&x.l==a[1]}))S.al.push({t:a[0],l:a[1],on:1})})},
 stop:function(){document.getElementById("ring").style.display="none"}
};
var C={
 ck:function(i,x){S.ck[TD]=S.ck[TD]||{};if(x)S.ck[TD][i]=1;else delete S.ck[TD][i]},
 tk:function(i,x){S.tk[i].x=x?1:0},al:function(i,x){S.al[i].on=x?1:0},go:function(i,x){S.go[i].x=x?1:0},
 pl:function(i,x){if(x)S.pl.dn[i]=1;else delete S.pl.dn[i]}
};
document.addEventListener("click",function(e){
 var p=e.target.closest("[data-p]");if(p){page=p.dataset.p;location.hash=page;window.scrollTo(0,0);rr();return}
 var b=e.target.closest("[data-a]");if(!b)return;var f=A[b.dataset.a];if(!f)return;
 f(b.dataset.i===undefined?undefined:+b.dataset.i);save();rr()});
document.addEventListener("change",function(e){
 var c=e.target.dataset&&e.target.dataset.c;if(!c||!C[c])return;
 C[c](+e.target.dataset.i,e.target.checked);save();rr()});
window.addEventListener("hashchange",function(){var h=location.hash.slice(1);if(PG.some(function(p){return p[0]==h})){page=h;rr()}});
function beep(){try{var x=new (window.AudioContext||window.webkitAudioContext)();for(var i=0;i<4;i++){var o=x.createOscillator(),g=x.createGain();o.connect(g);g.connect(x.destination);o.frequency.value=880;g.gain.value=.2;o.start(x.currentTime+i*.6);o.stop(x.currentTime+i*.6+.3)}}catch(e){}}
setInterval(function(){var n=new Date(),hm=pad(n.getHours())+":"+pad(n.getMinutes()),key=iso(n)+hm;
 S.al.forEach(function(a){if(a.on&&a.t==hm&&fired!=key+a.l){fired=key+a.l;
  document.getElementById("rt").textContent=a.l;document.getElementById("ring").style.display="flex";beep();
  try{if(Notification.permission=="granted")new Notification(a.l)}catch(e){}}})},1000);
render();
