const cta = document.querySelector('.banner__cta');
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
