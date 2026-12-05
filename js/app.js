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

// koleksi
// klik lagi = batal filter
document.querySelectorAll('.filter-chip').forEach((chip, _, all) => {
    chip.addEventListener('click', () => {
        const wasOn = chip.getAttribute('aria-pressed') === 'true';
        all.forEach((c) => c.setAttribute('aria-pressed', 'false'));
        chip.setAttribute('aria-pressed', String(!wasOn));
    });
});

const swipeRow = document.getElementById('swipe-row');
const snackbar = document.getElementById('snackbar');
const snackbarText = document.getElementById('snackbar-text');

document.getElementById('btn-hapus').addEventListener('click', () => {
    swipeRow.hidden = true;
    snackbarText.textContent = '"Galau Mode" dihapus dari koleksi';
    snackbar.hidden = false;
});

document.getElementById('btn-urungkan').addEventListener('click', () => {
    swipeRow.hidden = false;
    swipeRow.classList.add('is-closed');
    snackbar.hidden = true;
});
