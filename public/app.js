(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(n){io.observe(n)});
  document.querySelectorAll('[data-t]').forEach(function(list){
    var key=list.dataset.t,panels=document.querySelectorAll('[data-p="'+key+'"] > *'),btns=list.children;
    Array.prototype.forEach.call(btns,function(b){b.addEventListener('click',function(){
      var i=+b.dataset.i;
      Array.prototype.forEach.call(btns,function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-selected',x===b)});
      panels.forEach(function(p,j){p.classList.toggle('is-on',j===i)})})});
  });
  function count(el){var t=+el.dataset.count,s=el.dataset.suf||'',t0=performance.now();
    (function f(n){var p=Math.min((n-t0)/1200,1);el.textContent=Math.round(t*p).toLocaleString('en-US')+s;if(p<1)requestAnimationFrame(f)})(t0)}
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target)}})},{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(function(n){co.observe(n)});
  var mat=document.getElementById('mat'),fin=document.getElementById('fin'),qty=document.getElementById('qty'),qo=document.getElementById('qo'),days=document.getElementById('days');
  function est(){var q=+qty.value,d=5+ +mat.value+ +fin.value+Math.ceil(q/250);qo.textContent=q.toLocaleString('en-US');days.textContent=d+' days'}
  [mat,fin,qty].forEach(function(n){n.addEventListener('input',est)});est();
})();
