(function(){
  const S = window.SITE || {};
  const $ = id => document.getElementById(id);
  $('nome').textContent = S.nome || 'Seu jardim, bem cuidado.';
  $('slogan').textContent = S.slogan || '';
  $('frase').textContent = S.frase || '';
  $('rod-nome').textContent = S.nome || '';
  document.title = (S.nome ? S.nome + ' | ' : '') + 'Jardinagem e Paisagismo';
  if (S.whatsapp) {
    const msg = encodeURIComponent('Olá! Vi seu portfólio de jardinagem e gostaria de um orçamento.');
    ['btn-whats','btn-whats2'].forEach(i => { const a=$(i); a.href='https://wa.me/'+S.whatsapp+'?text='+msg; a.hidden=false; });
  }
  if (S.instagram) { const a=$('btn-insta'); a.href='https://instagram.com/'+S.instagram; a.hidden=false; }

  let fotos = [], visiveis = [], atual = 0;
  const gal = $('galeria');

  function render(f){
    visiveis = fotos.filter(x => f==='todos' || x.categoria===f);
    gal.innerHTML = '';
    visiveis.forEach((x,i) => {
      const b = document.createElement('button');
      b.className = 'item'; b.type = 'button';
      b.setAttribute('aria-label','Ampliar: '+x.titulo);
      const im = document.createElement('img');
      im.src = 'fotos/'+x.arquivo; im.alt = x.titulo; if (x.largura) { im.width = x.largura; im.height = x.altura; } im.loading = 'lazy'; im.decoding = 'async';
      const sp = document.createElement('span'); sp.textContent = x.titulo;
      b.append(im, sp); b.onclick = () => abrir(i); gal.appendChild(b);
    });
    $('vazio').hidden = visiveis.length > 0;
  }
  document.querySelectorAll('.chip').forEach(c => c.onclick = () => {
    document.querySelectorAll('.chip').forEach(o => o.classList.toggle('on', o===c));
    render(c.dataset.f);
  });

  const lb = $('lb');
  function mostrar(){ const x=visiveis[atual]; $('lb-img').src='fotos/'+x.arquivo; $('lb-img').alt=x.titulo; $('lb-cap').textContent=x.titulo; }
  function abrir(i){ atual=i; mostrar(); lb.hidden=false; document.body.style.overflow='hidden'; $('lb-x').focus(); }
  function fechar(){ lb.hidden=true; document.body.style.overflow=''; }
  function mover(d){ atual=(atual+d+visiveis.length)%visiveis.length; mostrar(); }
  $('lb-x').onclick = fechar; $('lb-prev').onclick = () => mover(-1); $('lb-next').onclick = () => mover(1);
  lb.onclick = e => { if (e.target===lb) fechar(); };
  document.addEventListener('keydown', e => { if (lb.hidden) return; if (e.key==='Escape') fechar(); if (e.key==='ArrowLeft') mover(-1); if (e.key==='ArrowRight') mover(1); });
  let tx=0; lb.addEventListener('touchstart', e => tx=e.touches[0].clientX, {passive:true});
  lb.addEventListener('touchend', e => { const d=e.changedTouches[0].clientX-tx; if (Math.abs(d)>50) mover(d>0?-1:1); });

  fetch('fotos.json', {cache:'no-cache'}).then(r => r.json()).then(j => { fotos=j; render('todos'); })
    .catch(() => { gal.textContent = 'Não foi possível carregar as fotos.'; });
})();
