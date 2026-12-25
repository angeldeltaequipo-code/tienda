(function(){var d=document;
function no(e){e.preventDefault();return false}
d.addEventListener("contextmenu",no);
d.addEventListener("dragstart",no);
d.addEventListener("copy",function(e){var t=e.target;if(t&&t.closest&&t.closest("input,textarea"))return;e.preventDefault()});
d.addEventListener("keydown",function(e){var k=(e.key||"").toLowerCase(),m=e.ctrlKey||e.metaKey;
if(k==="f12"||(m&&!e.shiftKey&&!e.altKey&&(k==="s"||k==="u"||k==="p"))||(m&&e.shiftKey&&(k==="i"||k==="j"||k==="c"))||(e.metaKey&&e.altKey&&(k==="i"||k==="j"||k==="c"||k==="u")))no(e)});
var s=d.createElement("style");s.textContent="html{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea,select{-webkit-user-select:text;user-select:text}img{-webkit-user-drag:none;user-drag:none}.ph3d__scr img,.mini__scr img,.screen img{pointer-events:none}@media print{body{display:none}}";d.head.appendChild(s);
})();
