(function(){
  var FR=["a1","a2","a3","a4","a5","a6","a7","a8","a9","a10","a11","a12","a13","a14","a15","a16","a17","a18","a19","a20"];
  var i=0;
  function next(){
    if(i>=FR.length) return;
    var s=document.createElement("script");
    s.src="cats/"+FR[i]+".js";
    i++;
    s.onload=next;
    document.head.appendChild(s);
  }
  next();
})();