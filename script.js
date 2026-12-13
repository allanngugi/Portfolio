document.querySelectorAll('[data-yr]').forEach(function(e){e.textContent=new Date().getFullYear()});
document.querySelectorAll('img[data-photo]').forEach(function(img){
  var tried=0,fallbacks=['Allan.jpeg'];
  img.addEventListener('error',function(){
    if(tried<fallbacks.length){img.src=fallbacks[tried++];return;}
    img.style.display='none';
    var f=img.closest('.frame'); if(f) f.classList.add('nophoto');
  });
});
(function(){
  var b=document.getElementById('theme'),r=document.documentElement;
  if(!b)return;
  b.addEventListener('click',function(){
    var dark=r.getAttribute('data-theme')==='dark'||(r.getAttribute('data-theme')!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);
    r.setAttribute('data-theme',dark?'light':'dark');
  });
})();
