const say = document.getElementById('say');
const all = [...document.querySelectorAll('.game button')];
const show = b => { b.classList.add('real' in b.dataset ? 'real' : 'fake'); b.setAttribute('aria-pressed', 'true'); };
all.forEach(b => {
  b.setAttribute('aria-pressed', 'false');
  b.addEventListener('click', () => {
    show(b);
    if ('real' in b.dataset) { all.forEach(show); say.textContent = 'Doğru, bu benim. Diğerlerinde ne oynandığını işaretledim. Linke basmadan önce adrese böyle bak.'; }
    else say.textContent = 'Bu sahte. ' + b.dataset.why;
  });
});
