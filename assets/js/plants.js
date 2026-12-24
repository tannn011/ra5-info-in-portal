(function(){
var data=[],grid,q,statusSel,countEl;
function statusLabel(s){
 var map={prohibited:"s-prohibited",licence:"s-licence",free:"s-free",unverified:"s-unverified"};
 var key={prohibited:"status.prohibited",licence:"status.licence",free:"status.free",unverified:"status.unverified"}[s];
 return {cls:map[s]||"s-unverified",text:RA5.t(key)};
}
function render(){
 var query=(q.value||"").toLowerCase().trim();
 var st=statusSel.value;
 var lang=RA5.lang();
 var filtered=data.filter(function(p){
  if(st && p.status!==st)return false;
  if(!query)return true;
  var local=p.local?Object.values(p.local).join(" "):"";
  var hay=(p.common+" "+p.botanical+" "+local+" "+p.id).toLowerCase();
  return hay.indexOf(query)>-1;
 });
 grid.innerHTML="";
 if(!filtered.length){
  var d=document.createElement("p");d.textContent=RA5.t("plants.none");grid.appendChild(d);
 }else{
  filtered.forEach(function(p){
   var card=document.createElement("article");card.className="plant";
   var sl=statusLabel(p.status);
   var localName=(p.local&&p.local[lang])||p.local&&p.local.en||"";
   var sourceHtml=p.source_url?'<a href="'+p.source_url+'" rel="noopener" target="_blank">'+p.source_name+'</a>':RA5.t("common.notverified");
   card.innerHTML=(p.image?'<div class="photo"><img loading="lazy" alt=""></div><small class="credit"></small>':'<div class="photo"><span>'+RA5.t("plants.photo")+'</span></div>')+
    '<h3></h3><p><span class="status '+sl.cls+'"></span></p>'+
    '<dl><dt>'+RA5.t("plants.common")+'</dt><dd class="c"></dd>'+
    '<dt>'+RA5.t("plants.local")+'</dt><dd class="l"></dd>'+
    '<dt>'+RA5.t("plants.botanical")+'</dt><dd><i class="b"></i></dd>'+
    '<dt>'+RA5.t("plants.note")+'</dt><dd class="n"></dd>'+
    '<dt>'+RA5.t("plants.authority")+'</dt><dd class="a"></dd>'+
    '<dt>'+RA5.t("plants.source")+'</dt><dd class="s"></dd>'+
    '<dt>'+RA5.t("plants.verified")+'</dt><dd class="v"></dd></dl>';
   card.querySelector("h3").textContent=p.common;
   card.querySelector(".status").textContent=sl.text;
   card.querySelector(".c").textContent=p.common;
   card.querySelector(".l").textContent=localName;
   card.querySelector(".b").textContent=p.botanical;
   card.querySelector(".n").textContent=RA5.t(p.note_key);
   card.querySelector(".a").textContent=p.authority;
   card.querySelector(".s").innerHTML=sourceHtml;
   try{card.querySelector(".v").textContent=new Intl.DateTimeFormat({en:"en-IN",hi:"hi-IN",mr:"mr-IN",te:"te-IN",ta:"ta-IN"}[lang]+"-u-nu-latn",{day:"numeric",month:"long",year:"numeric"}).format(new Date(p.verified+"T00:00:00"));}catch(e){card.querySelector(".v").textContent=p.verified;}
    var img=card.querySelector(".photo img");
    if(img){img.src=p.image;img.alt=p.common+" ("+p.botanical+")";}
    var cred=card.querySelector(".credit");
    if(cred&&p.image_credit){cred.innerHTML='Photo: <a href="'+p.image_source+'" rel="noopener" target="_blank"></a>';cred.querySelector("a").textContent=p.image_credit;}
   grid.appendChild(card);
  });
 }
 if(countEl)countEl.textContent=RA5.t("plants.showing").replace("{n}",filtered.length).replace("{total}",data.length);
}
document.addEventListener("DOMContentLoaded",function(){
 grid=document.getElementById("plant-grid");q=document.getElementById("plant-q");statusSel=document.getElementById("plant-status");countEl=document.getElementById("plant-count");
 if(!grid)return;
 q.addEventListener("input",render);statusSel.addEventListener("change",render);
 document.addEventListener("ra5:lang",render);
 fetch("data/plants.json").then(function(r){return r.json();}).then(function(j){data=j;render();}).catch(function(){grid.textContent="Not verified";});
});
})();
