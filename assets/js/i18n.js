(function(){
var LANGS=["en","hi","mr","te","ta"];
var LOCALE={en:"en-IN",hi:"hi-IN",mr:"mr-IN",te:"te-IN",ta:"ta-IN"};
var KEY="ra5_lang",dict={},enDict=null,current="en";
function saved(){try{var v=localStorage.getItem(KEY);return LANGS.indexOf(v)>-1?v:"en";}catch(e){return "en";}}
function t(k){if(dict[k]!=null)return dict[k];if(enDict&&enDict[k]!=null)return enDict[k];return k;}
function apply(){
 document.documentElement.lang=current;
 document.querySelectorAll("[data-i18n]").forEach(function(n){n.textContent=t(n.getAttribute("data-i18n"));});
 document.querySelectorAll("[data-i18n-attr]").forEach(function(a){
  a.getAttribute("data-i18n-attr").split(";").forEach(function(pair){var p=pair.split(":");if(p.length===2)a.setAttribute(p[0].trim(),t(p[1].trim()));});
 });
 document.querySelectorAll("time[data-date]").forEach(function(el){
  var d=new Date(el.getAttribute("data-date")+"T00:00:00");
  try{el.textContent=new Intl.DateTimeFormat(LOCALE[current]+"-u-nu-latn",{day:"numeric",month:"long",year:"numeric"}).format(d);}catch(e){}
 });
 var tk=document.body.getAttribute("data-title-key");
 document.title=t("site.name")+(tk?" \u2013 "+t(tk):"");
 var sel=document.getElementById("lang-switch");if(sel)sel.value=current;
 document.dispatchEvent(new CustomEvent("ra5:lang",{detail:current}));
}
function load(lang,cb){
 current=lang;window.RA5_I18N=window.RA5_I18N||{};
 function done(){dict=window.RA5_I18N[lang]||{};if(lang==="en")enDict=dict;apply();if(cb)cb();}
 if(window.RA5_I18N[lang]){done();return;}
 var s=document.createElement("script");s.src="lang/"+lang+".js?v=5";
 s.onload=done;s.onerror=function(){if(lang!=="en")load("en",cb);else if(cb)cb();};
 document.head.appendChild(s);
}
function loadEnThen(lang){
 if(lang==="en"){load("en");return;}
 if(window.RA5_I18N.en){enDict=window.RA5_I18N.en;load(lang);return;}
 var s=document.createElement("script");s.src="lang/en.js?v=5";
 s.onload=function(){enDict=window.RA5_I18N.en;load(lang);};
 s.onerror=function(){load(lang);};
 document.head.appendChild(s);
}
function set(lang){if(LANGS.indexOf(lang)<0)return;try{localStorage.setItem(KEY,lang);}catch(e){}loadEnThen(lang);}
window.RA5={t:t,set:set,lang:function(){return current;},ready:function(cb){document.addEventListener("ra5:lang",function h(e){if(e.detail===current){document.removeEventListener("ra5:lang",h);cb();}});}};
document.addEventListener("DOMContentLoaded",function(){
 var sel=document.getElementById("lang-switch");
 if(sel)sel.addEventListener("change",function(){set(sel.value);});
 loadEnThen(saved());
});
})();
