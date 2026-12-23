(function(){
var QUESTIONS=[
 {q:"quiz.q1",opts:["quiz.q1.o1","quiz.q1.o2","quiz.q1.o3"],a:0,why:"quiz.q1.why"},
 {q:"quiz.q2",opts:["quiz.q2.o1","quiz.q2.o2","quiz.q2.o3"],a:1,why:"quiz.q2.why"},
 {q:"quiz.q3",opts:["quiz.q3.o1","quiz.q3.o2","quiz.q3.o3"],a:0,why:"quiz.q3.why"},
 {q:"quiz.q4",opts:["quiz.q4.o1","quiz.q4.o2","quiz.q4.o3"],a:2,why:"quiz.q4.why"},
 {q:"quiz.q5",opts:["quiz.q5.o1","quiz.q5.o2","quiz.q5.o3"],a:1,why:"quiz.q5.why"}
];
document.addEventListener("DOMContentLoaded",function(){
 var wrap=document.getElementById("quiz-wrap");if(!wrap)return;
 var form=document.getElementById("quiz-form"),feedback=document.getElementById("quiz-feedback");
 function render(){
  form.innerHTML="";
  QUESTIONS.forEach(function(item,i){
   var fs=document.createElement("fieldset");fs.className="quizq";
   var legend=document.createElement("legend");legend.textContent=(i+1)+". "+RA5.t(item.q);fs.appendChild(legend);
   item.opts.forEach(function(ok,j){
    var lab=document.createElement("label");
    var inp=document.createElement("input");inp.type="radio";inp.name="q"+i;inp.value=j;
    lab.appendChild(inp);lab.appendChild(document.createTextNode(" "+RA5.t(ok)));
    fs.appendChild(lab);
   });
   form.appendChild(fs);
  });
  feedback.textContent="";feedback.className="feedback";feedback.style.display="none";
 }
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var score=0,answered=0,msgs=[];
  QUESTIONS.forEach(function(item,i){
   var sel=form.querySelector('input[name="q'+i+'"]:checked');
   if(sel){answered++;if(+sel.value===item.a){score++;msgs.push("✓ "+RA5.t(item.q)+" — "+RA5.t(item.why));}else{msgs.push("✗ "+RA5.t(item.q)+" — "+RA5.t(item.why));}}
  });
  feedback.style.display="block";feedback.className="feedback "+(answered<QUESTIONS.length?"bad":(score===QUESTIONS.length?"ok":"bad"));
  feedback.innerHTML="<strong>"+RA5.t("quiz.score").replace("{s}",score).replace("{t}",QUESTIONS.length)+"</strong><br>"+msgs.join("<br>");
 });
 document.getElementById("quiz-reset").addEventListener("click",render);
 document.addEventListener("ra5:lang",render);
 render();
});
})();
