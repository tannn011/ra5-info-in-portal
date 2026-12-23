(function(){
var PAGES=["ndps-act","narcotic-drugs","plant-checker","cannabis","state-rules","penalties","licences","help","faq","quiz","references","about"];
var TITLE={"ndps-act":"nav.ndps","narcotic-drugs":"nav.drugs","plant-checker":"nav.plants","cannabis":"nav.cannabis","state-rules":"nav.states","penalties":"nav.penalties","licences":"nav.licences","help":"nav.help","faq":"nav.faq","quiz":"nav.quiz","references":"nav.references","about":"nav.about"};
function norm(s){return (s||"").toLowerCase().normalize("NFC");}
document.addEventListener("DOMContentLoaded",function(){
 var btn=document.getElementById("menu-btn"),nav=document.getElementById("nav");
 if(btn&&nav)btn.addEventListener("click",function(){var open=nav.classList.toggle("open");btn.setAttribute("aria-expanded",open?"true":"false");});
 var form=document.getElementById("search-form");if(!form)return;
 var input=document.getElementById("q"),list=document.getElementById("results");
 function run(){
  if(!window.RA5)return;
  var words=norm(input.value).split(/\s+/).filter(Boolean);list.innerHTML="";if(!words.length)return;
  var hits=PAGES.filter(function(p){var hay=norm(RA5.t(TITLE[p])+" "+RA5.t("idx."+p));return words.every(function(w){return hay.indexOf(w)>-1;});});
  if(!hits.length){var n=document.createElement("li");n.className="none";n.textContent=RA5.t("search.none");list.appendChild(n);return;}
  hits.forEach(function(p){var li=document.createElement("li"),a=document.createElement("a");a.href=p+".html";a.textContent=RA5.t(TITLE[p]);li.appendChild(a);list.appendChild(li);});
 }
 form.addEventListener("submit",function(e){e.preventDefault();run();});
 input.addEventListener("input",run);
 document.addEventListener("ra5:lang",run);
});
})();
