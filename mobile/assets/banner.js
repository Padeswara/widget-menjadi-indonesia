const cta = document.querySelector('.banner__cta');
const details = document.querySelector('.banner__details');
const panel = document.querySelector('.banner__panel');
const player = document.querySelector('.banner__video');
const videoId = new URL(cta.href).searchParams.get('v');
const embedUrl = new URL(`/embed/${videoId}`, 'https://www.youtube.com');

embedUrl.searchParams.set('playsinline', '1');
embedUrl.searchParams.set('controls', '0');

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  embedUrl.searchParams.set('autoplay', '1');
  embedUrl.searchParams.set('mute', '1');
}

player.src = embedUrl.href;

function toggleSlide() {
  const expanded = details.getAttribute('aria-expanded') === 'true';
  details.setAttribute('aria-expanded', String(!expanded));
  cta.hidden = expanded;
}

let swipeStart;

const autoSlide = window.setInterval(() => {
  if (!swipeStart && document.activeElement !== cta) {
    toggleSlide();
  }
}, 4000);

function slideManually() {
  window.clearInterval(autoSlide);
  toggleSlide();
}

details.addEventListener('click', slideManually);

panel.addEventListener('touchstart', (event) => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : undefined;
}, { passive: true });

panel.addEventListener('touchend', (event) => {
  const start = swipeStart;
  swipeStart = undefined;
  const end = event.changedTouches[0];

  if (!start || end.identifier !== start.identifier) {
    return;
  }

  const horizontalDistance = Math.abs(end.clientX - start.clientX);
  const verticalDistance = Math.abs(end.clientY - start.clientY);

  if (horizontalDistance >= 24 && horizontalDistance > verticalDistance) {
    event.preventDefault();
    slideManually();
  }
}, { passive: false });

panel.addEventListener('touchcancel', () => {
  swipeStart = undefined;
});
