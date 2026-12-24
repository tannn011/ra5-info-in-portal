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

/* Accessibility bar: text size and high contrast. Saved only on this device. */
(function(){
var L={en:["Smaller text","Normal text","Larger text","High contrast"],hi:["छोटा अक्षर","सामान्य अक्षर","बड़ा अक्षर","उच्च कंट्रास्ट"],mr:["लहान अक्षर","सामान्य अक्षर","मोठे अक्षर","उच्च कॉन्ट्रास्ट"],te:["చిన్న అక్షరాలు","సాధారణ అక్షరాలు","పెద్ద అక్షరాలు","అధిక కాంట్రాస్ట్"],ta:["சிறிய எழுத்து","இயல்பான எழுத்து","பெரிய எழுத்து","அதிக மாறுபாடு"]};
function get(k){try{return localStorage.getItem(k)||"";}catch(e){return "";}}
function put(k,v){try{localStorage.setItem(k,v);}catch(e){}}
var root=document.documentElement,size=get("ra5_size"),contrast=get("ra5_contrast");
function apply(){
 size?root.setAttribute("data-size",size):root.removeAttribute("data-size");
 contrast?root.setAttribute("data-contrast",contrast):root.removeAttribute("data-contrast");
}
apply();
document.addEventListener("DOMContentLoaded",function(){
 var notice=document.querySelector(".notice");if(!notice)return;
 var bar=document.createElement("div");bar.className="a11y";
 var box=document.createElement("div");box.className="wrap";bar.appendChild(box);
 var btns=["A\u2212","A","A+","\u25D1"].map(function(text,i){
  var b=document.createElement("button");b.type="button";b.textContent=text;box.appendChild(b);
  b.addEventListener("click",function(){
   if(i<3){size=["s","","l"][i];put("ra5_size",size);}else{contrast=contrast?"":"high";put("ra5_contrast",contrast);}
   apply();sync();
  });
  return b;
 });
 function sync(){
  var names=L[root.lang]||L.en;
  btns.forEach(function(b,i){b.setAttribute("aria-label",names[i]);b.title=names[i];b.setAttribute("aria-pressed",String(i<3?size===["s","","l"][i]:!!contrast));});
 }
 sync();document.addEventListener("ra5:lang",sync);
 notice.parentNode.insertBefore(bar,notice);
});
})();

/* Browser tab and phone icon */
[["icon","assets/images/ra5-icon.svg"],["apple-touch-icon","assets/images/ra5-icon-180.png"]].forEach(function(i){var l=document.createElement("link");l.rel=i[0];l.href=i[1];document.head.appendChild(l);});
