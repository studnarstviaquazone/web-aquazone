function toggleMenu(b){var m=document.getElementById('menu');var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)}
function ddTap(e,a){if(window.innerWidth<=900){e.preventDefault();a.parentNode.classList.toggle('open');return false}return true}
function galMore(b){document.getElementById('gal').classList.add('all');b.style.display='none'}

var lastFocus=null;
function openMo(id){
  var d=window.SVC&&window.SVC[id];if(!d)return false;
  document.getElementById('mo-p').textContent=d.p;
  document.getElementById('mo-t').textContent=d.n;
  document.getElementById('mo-d').textContent=d.d;
  document.getElementById('mo-n').textContent=d.t;
  document.getElementById('mo-i').innerHTML=d.i.map(function(x){var li=document.createElement('li');li.textContent=x;return li.outerHTML}).join('');
  document.getElementById('mo-l').href=d.u;
  var mo=document.getElementById('mo');mo.hidden=false;document.body.style.overflow='hidden';
  lastFocus=document.activeElement;mo.querySelector('.mo-x').focus();return true}
function closeMo(e){
  var mo=document.getElementById('mo');
  if(e&&e.target&&e.target!==mo)return;
  mo.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus()}

document.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('a[data-svc]');
  if(c&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){if(openMo(c.getAttribute('data-svc')))e.preventDefault()}
  var g=e.target.closest&&e.target.closest('.g-i');
  if(g){var lb=document.getElementById('lb');if(!lb){lb=document.createElement('div');lb.id='lb';lb.className='lb';lb.hidden=true;lb.innerHTML='<img alt="">';lb.onclick=function(){lb.hidden=true;document.body.style.overflow=''};document.body.appendChild(lb)}
    var im=lb.querySelector('img');im.src=g.getAttribute('data-full');im.alt=g.getAttribute('data-alt')||'';lb.hidden=false;document.body.style.overflow='hidden'}
  if(!e.target.closest('.dd')){var d=document.querySelector('.dd.open');if(d&&window.innerWidth>900)d.classList.remove('open')}
  if(e.target.closest&&e.target.closest('#menu a:not(.dd-t)')){var m=document.getElementById('menu');m.classList.remove('open')}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var mo=document.getElementById('mo');if(mo&&!mo.hidden)closeMo();var lb=document.getElementById('lb');if(lb&&!lb.hidden){lb.hidden=true;document.body.style.overflow=''}}});

/* formular */
(function(){
  var f=document.getElementById('contactForm');if(!f||!window.fetch)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();var st=document.getElementById('formSt'),btn=f.querySelector('button');
    st.className='form-st';st.textContent='Odesílám…';btn.disabled=true;
    fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
      if(r.ok){f.reset();st.className='form-st ok';st.textContent='Děkujeme! Poptávku jsme přijali a brzy se ozveme.'}
      else throw 0}).catch(function(){st.className='form-st err';st.textContent='Odeslání se nepovedlo. Zavolejte prosím na +420 739 177 171.'}).then(function(){btn.disabled=false})})})();

/* kalkulacka */
(function(){
  var r=document.getElementById('cRange');if(!r)return;
  var type='kopana',fmt=function(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0Kč'};
  function calc(){
    var d=+r.value,p;
    if(type==='kopana'){p=10000+(d>8?(d-8)*1000:0)}
    else{p=d<=20?9990:d<=30?11990:d<=40?13990:15990}
    if(document.getElementById('cChl').checked)p+=2000;
    if(document.getElementById('cOzon').checked)p+=4990;
    if(document.getElementById('cRozbor').checked)p+=1500;
    document.getElementById('cDepth').textContent=d;
    document.getElementById('cTotal').textContent=fmt(p)}
  document.querySelectorAll('.seg button').forEach(function(b){b.onclick=function(){
    document.querySelectorAll('.seg button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    type=b.getAttribute('data-t');
    if(type==='kopana'){r.min=1;r.max=20;if(+r.value>20)r.value=8}else{r.min=5;r.max=55;if(+r.value<5)r.value=20}
    calc()}});
  r.oninput=calc;['cChl','cOzon','cRozbor'].forEach(function(i){document.getElementById(i).onchange=calc});calc()})();
