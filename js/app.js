// routing
const screens = document.querySelectorAll('.screen');

function showScreen() {
    const id = location.hash.replace('#', '') || 'beranda';
    const target = document.getElementById(id);
    if (!target || !target.classList.contains('screen')) return;

    screens.forEach((s) => s.classList.toggle('is-active', s === target));
    document.title = target.getAttribute('aria-label') + ' · Redesign Spotify';

    // fokus pindah ke judul biar screen reader tahu halamannya ganti
    const heading = target.querySelector('h1');
    if (heading && document.activeElement !== document.body) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
    }
}

window.addEventListener('hashchange', showScreen);
showScreen();
