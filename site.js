const main = document.querySelector('main');
const mapButton = document.querySelector('#map');
const backButton = document.querySelector('#back');
const details = document.querySelector('#mapDetails');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function showMap(open) {
  if (open === mapButton.hidden) return;
  main.classList.remove('enter', 'switching', 'rev');
  void main.offsetWidth;
  main.dataset.screen = open ? 'map' : 'car';
  main.classList.add('switching');
  mapButton.hidden = open;
  mapButton.setAttribute('aria-expanded', String(open));
  details.hidden = !open;
  (open ? backButton : mapButton).focus({preventScroll:true});
}

mapButton.onclick = () => showMap(true);
backButton.onclick = () => showMap(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !document.querySelector('dialog[open]')) showMap(false);
});

for (const button of document.querySelectorAll('[data-open]')) {
  const dialog = document.getElementById(button.dataset.open);
  button.onclick = () => dialog.showModal();
  dialog.onclick = event => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  };
}

function parallax(x,y) {
  main.style.setProperty('--mx',x*1.7+'cqw');
  main.style.setProperty('--my',y*1.1+'cqw');
  port.pointer(x,y);
}

main.onpointermove = event => {
  if (reduced.matches) return;
  const rect = main.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  main.classList.toggle('rev', !mapButton.hidden && x > -.01 && x < .37 && y > -.2 && y < .28);
  parallax(x,y);
};
main.onpointerleave = () => {
  main.classList.remove('rev');
  parallax(0,0);
};
function renderPort() {
  port(!document.hidden, reduced.matches);
}
reduced.onchange = renderPort;
document.addEventListener('visibilitychange', renderPort);
renderPort();
main.classList.add('enter');
