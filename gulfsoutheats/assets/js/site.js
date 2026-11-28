(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('site-nav');
  if(t&&n){t.addEventListener('click',function(){var o=t.getAttribute('aria-expanded')==='true';
    t.setAttribute('aria-expanded',String(!o));n.classList.toggle('open',!o);});}
  var r=new URLSearchParams(location.search).get('ref');
  if(r){r=r.replace(/[^\w\-\[\]]/g,'').slice(0,80);
    document.querySelectorAll('input[name="ref"]').forEach(function(i){i.value=r;});}
})();
