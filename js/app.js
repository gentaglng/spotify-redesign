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

// mood
// dipakai buat grup tombol yang cuma boleh pilih satu
function singleSelect(group, onChange) {
    const buttons = group.querySelectorAll('button');
    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            onChange(btn.dataset.value, btn);
        });
    });
}

const moodText = {
    Semangat: 'pop punk tempo cepat yang penuh energi',
    Tenang: 'versi akustik lagu-lagu pop punk favoritmu',
    Galau: 'lagu emo dan pop punk pelan yang sesuai suasana hati, lalu temponya naik perlahan',
    Capek: 'tempo pelan yang menenangkan',
    Cemas: 'ambient dengan ritme stabil untuk menenangkan napas',
    Fokus: 'instrumental tanpa lirik',
};

const actText = {
    Ngoding: 'lanjut pop punk instrumental supaya tidak mengganggu konsentrasi',
    Olahraga: 'tempo lagu disesuaikan dengan intensitas latihan',
    Perjalanan: 'tombol kontrol dibuat besar agar mudah dipakai dengan satu tangan',
    'Nonton bola': 'lalu anthem pemanasan sebelum kick-off',
    'Mau tidur': 'volume turun bertahap lalu berhenti otomatis',
};

const moodState = { mood: 'Capek', act: 'Ngoding', dur: '50' };

function updateMix() {
    const { mood, act, dur } = moodState;
    document.getElementById('mix-title').textContent = `${mood} · ${act} · ${dur} menit`;
    document.getElementById('mix-desc').textContent = `Mulai dengan ${moodText[mood]}, ${actText[act]}.`;

    const cta = document.getElementById('mood-cta');
    if (act === 'Ngoding') {
        cta.href = '#fokus';
        cta.textContent = 'Putar & aktifkan Mode Fokus';
    } else if (act === 'Nonton bola') {
        cta.href = '#matchday';
        cta.textContent = 'Putar & buka Mode Matchday';
    } else {
        cta.href = '#beranda';
        cta.textContent = 'Putar mix ini';
    }
}

singleSelect(document.getElementById('mood-options'), (v) => { moodState.mood = v; updateMix(); });
singleSelect(document.getElementById('act-options'), (v) => { moodState.act = v; updateMix(); });
singleSelect(document.getElementById('dur-options'), (v) => { moodState.dur = v; updateMix(); });

// chip mood di beranda langsung milih mood yang sama
document.querySelectorAll('.chip[data-mood]').forEach((chip) => {
    chip.addEventListener('click', () => {
        const btn = document.querySelector(`.mood-btn[data-value="${chip.dataset.mood}"]`);
        if (btn) btn.click();
    });
});

// fokus
const SESSION = 50 * 60; // detik
const CIRCLE = 722; // keliling lingkaran r=115
let remaining = 32 * 60 + 14;
let paused = false;

const timerEl = document.getElementById('timer');
const ringEl = document.getElementById('ring');
const jedaBtn = document.getElementById('btn-jeda');

function renderTimer() {
    const m = String(Math.floor(remaining / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    timerEl.textContent = `${m}:${s}`;
    ringEl.style.strokeDashoffset = CIRCLE * (1 - remaining / SESSION);
}

setInterval(() => {
    const fokusAktif = document.getElementById('fokus').classList.contains('is-active');
    if (!paused && fokusAktif && remaining > 0) {
        remaining -= 1;
        renderTimer();
    }
}, 1000);

jedaBtn.addEventListener('click', () => {
    paused = !paused;
    jedaBtn.textContent = paused ? 'Lanjutkan' : 'Jeda sesi';
});

// matchday
const tabs = document.querySelectorAll('[role="tab"]');

function selectTab(tab) {
    tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
}

tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    // panah kiri/kanan buat pindah tab
    tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        selectTab(next);
        next.focus();
    });
});

const resultMix = {
    Menang: { bg: '#1E5A34', title: 'Victory Lap', desc: 'Pop punk bertempo cepat untuk merayakan kemenangan.' },
    Seri: { bg: '#3A3A1E', title: 'Masih Ada Laga Berikutnya', desc: 'Campuran lagu santai dan anthem untuk hasil yang belum memuaskan.' },
    Kalah: { bg: '#2A2550', title: 'Bangkit Lagi', desc: 'Dimulai dari lagu pelan, lalu temponya naik perlahan sampai anthem yang membangkitkan semangat.' },
};

singleSelect(document.getElementById('result-options'), (v) => {
    const mix = resultMix[v];
    document.getElementById('result-mix').style.background = mix.bg;
    document.getElementById('result-title').textContent = mix.title;
    document.getElementById('result-desc').textContent = mix.desc;
});

// lain-lain
document.querySelectorAll('.js-play-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
        const playing = btn.getAttribute('aria-label') === 'Jeda';
        btn.setAttribute('aria-label', playing ? 'Putar' : 'Jeda');
        btn.querySelector('use').setAttribute('href', playing ? '#i-play' : '#i-pause');
    });
});

document.getElementById('btn-nanti').addEventListener('click', () => {
    document.querySelector('.suggestion').hidden = true;
});
