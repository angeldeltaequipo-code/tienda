(function(){
  var U="https://docs.google.com/forms/d/e/1FAIpQLScVeWtb82wTbVUYm4xjCizM3n5p3Wm_pKEWUd8Zz6OokC_aSw/formResponse",
      K=["entry.1403850080","entry.246247785","entry.1418863412","entry.1010967664","entry.518346983","entry.2127634563"],
      d=document,q=new URLSearchParams(location.search),mem={};
  function g(s,k){try{return s.getItem(k)}catch(e){return mem[k]||null}}
  function p(s,k,v){mem[k]=v;try{s.setItem(k,v)}catch(e){}}
  var L,S;try{L=window.localStorage}catch(e){}try{S=window.sessionStorage}catch(e){}
  if(q.get("yo")==="1")p(L,"okYo","1");
  if(q.get("yo")==="0")p(L,"okYo","0");
  var v=g(L,"okVis");if(!v){v=Math.random().toString(36).slice(2,10);p(L,"okVis",v)}
  var o=g(S,"okOri");
  if(!o){o=(q.get("o")||q.get("utm_source")||"").replace(/[^\w-]/g,"").slice(0,30);
    if(!o){var r="";try{r=d.referrer?new URL(d.referrer).hostname:""}catch(e){}o=r&&r!==location.hostname?r:"directo"}
    p(S,"okOri",o)}
  var dv=/iPad|Tablet/i.test(navigator.userAgent)?"tablet":/Mobi|Android|iPhone/i.test(navigator.userAgent)?"celular":"computador";
  var x=(q.get("t")||"").toLowerCase().replace(/[^a-z]/g,"").slice(0,20),pg=/producto/.test(location.pathname)?"vista previa":"catalogo",n=0;
  function ev(e,t,once){
    if(g(L,"okYo")==="1"||navigator.webdriver&&!window.OK_PRUEBA)return;
    var k="okE:"+e+":"+(t||"");if(once&&g(S,k))return;if(once)p(S,k,"1");
    if(++n>60)return;
    var b=new URLSearchParams(),a=[e,t||"",o,v,dv,pg];K.forEach(function(c,i){b.append(c,a[i])});
    try{fetch(U,{method:"POST",mode:"no-cors",body:b,keepalive:true}).catch(function(){})}catch(z){}
  }
  if(pg==="catalogo")ev("Visita","",true);else if(x)ev("Vista previa",x,true);
  d.addEventListener("click",function(e){
    if(!e.isTrusted||!e.target.closest)return;var a;
    if(a=e.target.closest(".pick"))return ev("Quiere tienda",(a.dataset.t||"").slice(0,60),true);
    if(a=e.target.closest("#cta,#cta2"))return ev("Quiere tienda",x,true);
    if(a=e.target.closest('a[href*="wa.me"]'))return ev("WhatsApp",x,true);
    if(e.target.closest('a[href*="calendar.google.com"]'))ev("Reserva llamada","",true);
  },true);
  var f=d.getElementById("f"),dn=d.getElementById("done");
  if(f)f.addEventListener("input",function(e){if(e.isTrusted)ev("Empezo formulario","",true)});
  if(f&&dn)new MutationObserver(function(){if(dn.style.display==="grid")ev("Pedido enviado",((d.getElementById("dh").textContent.match(/Tienda (.+) reclamada/)||[])[1]||""),true)}).observe(dn,{attributes:true,attributeFilter:["style"]});
  var w=d.querySelector("footer .wrap")||d.querySelector(".info");
  if(w){var t=d.createElement("p");t.style.cssText="font-size:13px;opacity:.75";t.textContent="Contamos visitas y clics de forma anónima para mejorar el catálogo.";w.appendChild(t)}
})();
