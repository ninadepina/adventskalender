"use strict";
const doors = [
    {
        day: 1,
        tone: 'sage',
        pattern: '',
        land: '🇨🇭',
        title: 'Zwitserland (CH)',
        text: 'In dit land weten ze alles van chocolade. Voeg daar een beetje winterse gezelligheid aan toe en je hebt een heerlijke combinatie.'
    },
    {
        day: 2,
        tone: 'red',
        pattern: '',
        deco: '🔴',
        pos: 'r',
        land: '🇰🇷',
        title: 'Zuid-Korea (KR)',
        text: 'In dit land is huidverzorging bijna een wetenschap. Een goede verzorgingsroutine is hier dan ook heel serieus.'
    },
    {
        day: 3,
        tone: 'sand',
        pattern: 'stripe',
        land: '🇺🇸',
        title: 'Verenigde Staten (VS)',
        text: 'Een wereldberoemde klassieker uit dit land krijgt hier een extra luxe jasje. More is more!'
    },
    {
        day: 4,
        tone: 'red-d',
        pattern: '',
        land: '🇯🇲',
        title: 'Jamaica (JM)',
        text: 'Denk aan palmbomen, witte stranden en tropische temperaturen. Voor een klein beetje vakantiegevoel hoef je niet ver te reizen.'
    },
    {
        day: 5,
        tone: 'red',
        pattern: '',
        deco: '🍭',
        pos: 'c',
        land: '🇲🇽',
        title: 'Mexico (MX)',
        text: 'In dit land weten ze wel raad met maïs, kruiden en verrassende smaakcombinaties. Soms mag het best een beetje gek zijn.'
    },
    {
        day: 6,
        tone: 'sand',
        pattern: '',
        deco: '🎄',
        pos: 'r',
        land: '🇫🇮',
        title: 'Finland (FI)',
        text: 'In dit land is het oplossen van mysteries bijna een nationale sport. Houd je hoofd erbij, want niet alles is wat het lijkt.'
    },
    {
        day: 7,
        tone: 'sand',
        pattern: '',
        deco: '🧦',
        pos: 'c',
        land: '🇩🇪',
        title: 'Duitsland (DE)',
        text: 'Een land met een rijke geschiedenis in het brouwen en produceren van drankjes. Vandaag houden we het eens bij iets zonder alcohol.'
    },
    {
        day: 8,
        tone: 'sage',
        pattern: '',
        deco: '❄️',
        pos: 'r',
        land: '🇳🇱',
        title: 'Nederland (NL)',
        text: 'Een land waar je ze niet alleen op de boerderij tegenkomt, maar waar ze ook een heel andere bestemming kunnen krijgen.'
    },
    {
        day: 9,
        tone: 'green',
        pattern: '',
        deco: '⛄',
        pos: 'c',
        land: '🇮🇹',
        title: 'Italië (IT)',
        text: 'Dit land staat bekend om zijn liefde voor lekker eten en verfijnde lekkernijen. Soms zit het geluk in een klein, goudkleurig pakketje.'
    },
    {
        day: 10,
        tone: 'green',
        pattern: 'dots',
        land: '🇪🇸',
        title: 'Spanje (ES)',
        text: '¡Hola! In dit zonnige land weten ze hoe je van het leven geniet. Een beetje Spaanse gezelligheid mag natuurlijk niet ontbreken.'
    },
    {
        day: 11,
        tone: 'sand-l',
        pattern: '',
        land: '🇧🇪',
        title: 'België (BE)',
        text: 'Dit land staat niet bepaald bekend om zijn lege wegen. Soms duurt een reisje hier langer dan je lief is.'
    },
    {
        day: 12,
        tone: 'red',
        pattern: 'dots',
        land: '🇳🇴',
        title: 'Noorwegen (NO)',
        text: 'In dit land zijn ze wel gewend aan lange, koude winters. Gelukkig weten ze daar hoe je het binnen gezellig en warm maakt.'
    },
    {
        day: 13,
        tone: 'sand-l',
        pattern: '',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 14,
        tone: 'sage',
        pattern: 'stripe',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 15,
        tone: 'red-d',
        pattern: '',
        deco: '🍬',
        pos: 'l',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 16,
        tone: 'green',
        pattern: '',
        deco: '🎅',
        pos: 'c',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 17,
        tone: 'red-d',
        pattern: '',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 18,
        tone: 'green',
        pattern: 'dots',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 19,
        tone: 'sage',
        pattern: '',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 20,
        tone: 'red',
        pattern: '',
        deco: '🍪',
        pos: 'c',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 21,
        tone: 'sand-l',
        pattern: 'dots',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 22,
        tone: 'sand',
        pattern: '',
        deco: '🛷',
        pos: 'r',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 23,
        tone: 'sand',
        pattern: 'stripe',
        land: '',
        title: '',
        text: ''
    },
    {
        day: 24,
        tone: 'green',
        pattern: '',
        deco: '🎁',
        pos: 'r',
        land: '🇮🇸',
        title: 'Ijsland (IS)',
        text: 'De naam van dit land verklapt eigenlijk al genoeg. Hier weten ze als geen ander wat je met lage temperaturen kunt bereiken.'
    }
];
const STORAGE_KEY = 'advent-opened';
const grid = document.getElementById('grid');
const previewBtn = document.getElementById('preview');
const resetBtn = document.getElementById('reset');
const modal = document.getElementById('modal');
let preview = false;
let opened = new Set();
function loadOpened() {
    try {
        opened = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));
    }
    catch {
        opened = new Set();
    }
}
function saveOpened() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
    }
    catch {
        /* storage unavailable: ignore */
    }
}
/** Current date. Add ?date=2026-12-05 to the URL to test another day. */
function today() {
    const param = new URLSearchParams(location.search).get('date');
    const d = param ? new Date(param + 'T12:00:00') : new Date();
    return isNaN(d.getTime()) ? new Date() : d;
}
function isToday(day) {
    const t = today();
    return t.getMonth() === 11 && t.getDate() === day;
}
/** A door is available from its own day in December. */
function isUnlocked(day) {
    if (preview)
        return true;
    const now = today();
    return now.getMonth() === 11 && now.getDate() >= day;
}
function render() {
    grid.innerHTML = '';
    doors.forEach((d) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `door d${d.day} c-${d.tone}` + (d.pattern ? ` p-${d.pattern}` : '');
        const unlocked = isUnlocked(d.day);
        if (!unlocked)
            btn.classList.add('locked');
        if (opened.has(d.day))
            btn.classList.add('opened');
        const todayDoor = isToday(d.day);
        if (todayDoor)
            btn.classList.add('today');
        btn.setAttribute('aria-label', `Door ${d.day}${todayDoor ? ', today' : ''}, ${unlocked ? (opened.has(d.day) ? 'opened' : 'available') : 'locked'}`);
        btn.innerHTML =
            `<span class="num">${d.day}</span>` +
                (d.deco ? `<span class="deco ${d.pos ?? 'r'}" aria-hidden="true">${d.deco}</span>` : '');
        if (todayDoor) {
            btn.insertAdjacentHTML('beforeend', '<span class="badge">Vandaag</span>' +
                ['s1', 's2', 's3', 's4', 's5'].map((c) => `<i class="spark ${c}" aria-hidden="true">✦</i>`).join(''));
        }
        btn.addEventListener('click', () => openDoor(d, btn));
        grid.appendChild(btn);
    });
}
function openDoor(d, btn) {
    if (!isUnlocked(d.day)) {
        btn.classList.remove('shake');
        void btn.offsetWidth; // restart animation
        btn.classList.add('shake');
        return;
    }
    opened.add(d.day);
    saveOpened();
    btn.classList.add('opened');
    document.getElementById('modal-day').textContent = `December ${d.day}`;
    document.getElementById('modal-emoji').textContent = d.land ?? '✨';
    document.getElementById('modal-title').textContent = d.title ?? '';
    document.getElementById('modal-text').textContent = d.text ?? '';
    modal.showModal();
}
function pad(n) {
    return String(n).padStart(2, '0');
}
function tick() {
    const now = new Date();
    let year = now.getFullYear();
    let target = new Date(year, 11, 25, 0, 0, 0);
    if (now.getTime() >= target.getTime())
        target = new Date(++year, 11, 25, 0, 0, 0);
    let diff = Math.floor((target.getTime() - now.getTime()) / 1000);
    const days = Math.floor(diff / 86400);
    diff %= 86400;
    const hours = Math.floor(diff / 3600);
    diff %= 3600;
    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;
    const set = (id, v) => (document.getElementById(id).textContent = v);
    set('cd-days', pad(days));
    set('cd-hours', pad(hours));
    set('cd-minutes', pad(minutes));
    set('cd-seconds', pad(seconds));
}
previewBtn.addEventListener('click', () => {
    preview = !preview;
    previewBtn.setAttribute('aria-pressed', String(preview));
    previewBtn.textContent = `Preview mode: ${preview ? 'on' : 'off'}`;
    render();
});
resetBtn.addEventListener('click', () => {
    opened.clear();
    saveOpened();
    render();
});
document.getElementById('modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
    if (e.target === modal)
        modal.close();
});
loadOpened();
render();
tick();
setInterval(tick, 1000);
