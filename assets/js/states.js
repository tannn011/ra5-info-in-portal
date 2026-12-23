(function(){
function levelBadge(level){
 var cls={A:"s-levelA",B:"s-licence",C:"s-unverified"}[level]||"s-unverified";
 return '<span class="status '+cls+'">'+RA5.t("level."+level)+'</span>';
}
function noteText(code){
 var map={"hemp-only":"states.levelNote.hempOnly","bhang-only":"states.levelNote.bhangOnly","up-mixed":"states.levelNote.upMixed"};
 return map[code]?RA5.t(map[code]):(code||"");
}
function isVerified(r){return !!(r.source_url && r.last_checked);}
function cellText(v){
 if(v==="Not verified"||v==="Not yet checked")return '<span class="status s-unverified">'+RA5.t("common.notverified")+'</span>';
 return v;
}
function render(){
 fetch("data/states.json").then(function(r){return r.json();}).then(function(rows){
  var tbody=document.getElementById("states-body");
  var map=document.getElementById("india-tilemap");
  if(tbody){
   tbody.innerHTML="";
   rows.forEach(function(r){
    var tr=document.createElement("tr");tr.id="state-"+r.slug;
    function cell(html){var td=document.createElement("td");td.innerHTML=html;return td;}
    var src=r.source_url?'<a href="'+r.source_url+'" rel="noopener" target="_blank">'+r.source_to_check+'</a>':r.source_to_check;
    var badge=isVerified(r)?'<span class="status s-free">'+RA5.t("common.verified")+'</span>':levelBadge(r.level);
    var noteHTML=r.level_note?'<small class="note">'+noteText(r.level_note)+'</small>':"";
    var checked=r.last_checked?r.last_checked:'<span class="status s-unverified">'+RA5.t("states.notchecked")+'</span><small class="note">'+RA5.t("states.added")+' '+r.added+'</small>';
    tr.appendChild(cell("<strong>"+r.state+"</strong>"));
    tr.appendChild(cell(cellText(r.hemp)));
    tr.appendChild(cell(cellText(r.bhang)));
    tr.appendChild(cell(badge+noteHTML+'<small class="note">'+src+'</small>'));
    tr.appendChild(cell(checked));
    tbody.appendChild(tr);
   });
  }
  if(map){
   map.innerHTML="";
   var maxX=0,maxY=0;
   rows.forEach(function(r){if(r.tx>maxX)maxX=r.tx;if(r.ty>maxY)maxY=r.ty;});
   map.style.setProperty("--cols",maxX+1);
   rows.forEach(function(r){
    var a=document.createElement("a");
    a.href="#state-"+r.slug;a.className="tile tile-"+r.level;
    a.style.gridColumn=(r.tx+1);a.style.gridRow=(r.ty+1);
    var note=r.level_note?" — "+noteText(r.level_note):"";
    a.title=r.state+" — "+RA5.t("level."+r.level)+note;
    a.setAttribute("aria-label",a.title);
    var ab=document.createElement("span");ab.className="tile-abbr";ab.textContent=r.code||r.state.slice(0,2).toUpperCase();
    var al=document.createElement("span");al.className="tile-level";al.textContent=r.level;
    var an=document.createElement("span");an.className="tile-name";an.textContent=r.state;
    a.appendChild(ab);a.appendChild(al);a.appendChild(an);
    map.appendChild(a);
   });
  }
 });
}
document.addEventListener("DOMContentLoaded",function(){
 if(!document.getElementById("states-body")&&!document.getElementById("india-tilemap"))return;
 document.addEventListener("ra5:lang",render);render();
 var btn=document.getElementById("report-toggle"),panel=document.getElementById("report-panel");
 if(btn&&panel)btn.addEventListener("click",function(){var open=panel.classList.toggle("open");btn.setAttribute("aria-expanded",open?"true":"false");panel.hidden=!open;});
});
})();
