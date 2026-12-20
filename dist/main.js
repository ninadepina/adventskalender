"use strict";
/** Index 0 = day 1. Day number is derived from position, so it can't get out of sync. */
const doors = [
    // Day 1
    {
        tone: 'sage',
        land: '🇨🇭',
        title: 'Zwitserland (CH)',
        text: 'In dit land weten ze alles van chocolade. Voeg daar een beetje winterse gezelligheid aan toe en je hebt een heerlijke combinatie.'
    },
    // Day 2
    {
        tone: 'red',
        deco: '🔴',
        pos: 'r',
        land: '🇰🇷',
        title: 'Zuid-Korea (KR)',
        text: 'In dit land is huidverzorging bijna een wetenschap. Een goede verzorgingsroutine is hier dan ook heel serieus.'
    },
    // Day 3
    {
        tone: 'sand',
        pattern: 'stripe',
        land: '🇺🇸',
        title: 'Verenigde Staten (VS)',
        text: 'Een wereldberoemde klassieker uit dit land krijgt hier een extra luxe jasje. More is more!'
    },
    // Day 4
    {
        tone: 'red-d',
        land: '🇯🇲',
        title: 'Jamaica (JM)',
        text: 'Denk aan palmbomen, witte stranden en tropische temperaturen. Voor een klein beetje vakantiegevoel hoef je niet ver te reizen.'
    },
    // Day 5
    {
        tone: 'red',
        deco: '🍭',
        pos: 'c',
        land: '🇲🇽',
        title: 'Mexico (MX)',
        text: 'In dit land weten ze wel raad met maïs, kruiden en verrassende smaakcombinaties. Soms mag het best een beetje gek zijn.'
    },
    // Day 6
    {
        tone: 'sand',
        deco: '🎄',
        pos: 'r',
        land: '🇫🇮',
        title: 'Finland (FI)',
        text: 'In dit land is het oplossen van mysteries bijna een nationale sport. Houd je hoofd erbij, want niet alles is wat het lijkt.'
    },
    // Day 7
    {
        tone: 'sand',
        deco: '🧦',
        pos: 'c',
        land: '🇩🇪',
        title: 'Duitsland (DE)',
        text: 'Een land met een rijke geschiedenis in het brouwen en produceren van drankjes. Vandaag houden we het eens bij iets zonder alcohol.'
    },
    // Day 8
    {
        tone: 'sage',
        deco: '❄️',
        pos: 'r',
        land: '🇳🇱',
        title: 'Nederland (NL)',
        text: 'Een land waar je ze niet alleen op de boerderij tegenkomt, maar waar ze ook een heel andere bestemming kunnen krijgen.'
    },
    // Day 9
    {
        tone: 'green',
        deco: '⛄',
        pos: 'c',
        land: '🇮🇹',
        title: 'Italië (IT)',
        text: 'Dit land staat bekend om zijn liefde voor lekker eten en verfijnde lekkernijen. Soms zit het geluk in een klein, goudkleurig pakketje.'
    },
    // Day 10
    {
        tone: 'green',
        pattern: 'dots',
        land: '🇪🇸',
        title: 'Spanje (ES)',
        text: '¡Hola! In dit zonnige land weten ze hoe je van het leven geniet. Een beetje Spaanse gezelligheid mag natuurlijk niet ontbreken.'
    },
    // Day 11
    {
        tone: 'sand-l',
        land: '🇧🇪',
        title: 'België (BE)',
        text: 'Dit land staat niet bepaald bekend om zijn lege wegen. Soms duurt een reisje hier langer dan je lief is.'
    },
    // Day 12
    {
        tone: 'red',
        pattern: 'dots',
        land: '🇳🇴',
        title: 'Noorwegen (NO)',
        text: 'In dit land zijn ze wel gewend aan lange, koude winters. Gelukkig weten ze daar hoe je het binnen gezellig en warm maakt.'
    },
    // Day 13
    {
        tone: 'sand-l',
        land: '🇵🇭',
        title: 'Filipijnen (PH)',
        text: 'In dit land zijn grappige trends, internetcultuur en opvallende personages nooit ver weg.'
    },
    // Day 14
    {
        tone: 'sage',
        pattern: 'stripe',
        land: '🇹🇼',
        title: 'Taiwan (TW)',
        text: 'In dit land is een kleurrijk drankje met verrassende balletjes uitgegroeid tot een echte favoriet. Je kunt er bijna niet omheen!'
    },
    // Day 15
    {
        tone: 'red-d',
        deco: '🍬',
        pos: 'l',
        land: '🇻🇳',
        title: 'Vietnam (VN)',
        text: 'Dit land is een belangrijke speler in de productie van sportkleding en schoenen. Een plek waar heel wat sportieve spullen hun oorsprong vinden.'
    },
    // Day 16
    {
        tone: 'green',
        deco: '🎅',
        pos: 'c',
        land: '🇯🇵',
        title: 'Japan (JP)',
        text: 'In dit land is eten soms bijna te mooi om op te eten. Zelfs een hartige klassieker kan hier zomaar een verrassend zoete twist krijgen.'
    },
    // Day 17
    {
        tone: 'red-d',
        land: '🇫🇷',
        title: 'Frankrijk (FR)',
        text: 'In dit land draait het niet alleen om mode en parfum, maar ook om een beetje extra aandacht voor jezelf.'
    },
    // Day 18
    {
        tone: 'green',
        pattern: 'dots',
        land: '🇨🇦',
        title: 'Canada (CA)',
        text: 'In dit land houden ze wel van groots. En soms geldt: hoe groter, hoe beter. Zeker als er iets lekkers bij komt kijken.'
    },
    // Day 19
    {
        tone: 'sage',
        land: '🇦🇺',
        title: 'Australië (AU)',
        text: 'In dit land beginnen ze de dag graag actief. Een voedzaam ontbijt is dan ook een goede basis om de ochtend vol energie door te komen.'
    },
    // Day 20
    {
        tone: 'red',
        deco: '🍪',
        pos: 'c',
        land: '🇩🇰',
        title: 'Denemarken (DK)',
        text: 'In dit land is fietsen een belangrijk onderdeel van het dagelijks leven. Ook als het weer even niet meewerkt, laten ze zich niet zomaar tegenhouden.'
    },
    // Day 21
    {
        tone: 'sand',
        deco: '🛷',
        pos: 'r',
        land: '🇵🇱',
        title: 'Polen (PL)',
        text: 'In dit land worden heel wat bekende chocoladetraktaties gemaakt. Zelfs een populaire lekkernij met een knapperig laagje en een zachte vulling komt hier van de productielijn.'
    },
    // Day 22
    {
        tone: 'sand-l',
        pattern: 'dots',
        land: '🇬🇪',
        title: 'Georgië (GE)',
        text: 'Dit land wordt gezien als de bakermat van de wijn. Met een wijntraditie van maar liefst 8.000 jaar weten ze hier wel hoe je een goed glas inschenkt.'
    },
    // Day 23
    {
        tone: 'sand',
        pattern: 'stripe',
        land: '🇬🇧',
        title: 'Verenigd Koninkrijk (UK)',
        text: 'In dit land weten ze wel raad met zoete lekkernijen. Een combinatie van chocolade, marshmallows en allerlei verrassingen maakt het soms een behoorlijk rommelig, maar heerlijk geheel.'
    },
    // Day 24
    {
        tone: 'green',
        deco: '🎁',
        pos: 'r',
        land: '🇮🇸',
        title: 'Ijsland (IS)',
        text: 'De naam van dit land verklapt eigenlijk al genoeg. Hier weten ze als geen ander wat je met lage temperaturen kunt bereiken.'
    }
];
const STORAGE_KEY = 'advent-opened';
const DECEMBER = 11;
const $ = (id) => document.getElementById(id);
const grid = $('grid');
const modal = $('modal');
const modalDay = $('modal-day');
const modalEmoji = $('modal-emoji');
const modalTitle = $('modal-title');
const modalText = $('modal-text');
const params = new URLSearchParams(location.search);
const mode = params.get('mode');
const preview = mode === 'preview';
/** Add ?date=2026-12-05 to the URL to test another day. Parsed once. */
const parseDate = () => {
    const param = params.get('date');
    if (param) {
        const d = new Date(`${param}T12:00:00`);
        if (!isNaN(d.getTime()))
            return d;
    }
    return new Date();
};
const now = parseDate();
const inDecember = now.getMonth() === DECEMBER;
const todayDay = inDecember ? now.getDate() : 0;
/** A door is available from its own day in December. */
const isUnlocked = (day) => preview || (inDecember && todayDay >= day);
// ---- persistence ----------------------------------------------------------
const loadOpened = () => {
    try {
        return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));
    }
    catch {
        return new Set();
    }
};
const saveOpened = () => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
    }
    catch {
        /* storage unavailable: ignore */
    }
};
let opened = mode === 'close' ? new Set() : loadOpened();
if (mode === 'close')
    saveOpened();
// ---- rendering ------------------------------------------------------------
const label = (day) => {
    const state = !isUnlocked(day) ? 'locked' : opened.has(day) ? 'opened' : 'available';
    return `Door ${day}${day === todayDay ? ', today' : ''}, ${state}`;
};
/** Build the grid once; later state changes only touch the affected button. */
const render = () => {
    const frag = document.createDocumentFragment();
    doors.forEach((d, i) => {
        const day = i + 1;
        const isToday = day === todayDay;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.day = String(day);
        btn.className = `door d${day} c-${d.tone}`;
        if (d.pattern)
            btn.classList.add(`p-${d.pattern}`);
        if (!isUnlocked(day))
            btn.classList.add('locked');
        if (opened.has(day))
            btn.classList.add('opened');
        if (isToday)
            btn.classList.add('today');
        btn.setAttribute('aria-label', label(day));
        btn.innerHTML =
            `<span class="num">${day}</span>` +
                (d.deco ? `<span class="deco ${d.pos ?? 'r'}" aria-hidden="true">${d.deco}</span>` : '') +
                (isToday
                    ? '<span class="badge">Vandaag</span>' +
                        [1, 2, 3, 4, 5].map((n) => `<i class="spark s${n}" aria-hidden="true">✦</i>`).join('')
                    : '');
        frag.appendChild(btn);
    });
    grid.replaceChildren(frag);
};
// ---- interaction (single delegated listener) --------------------------------
grid.addEventListener('click', (e) => {
    const btn = e.target.closest('button.door');
    if (!btn)
        return;
    const day = Number(btn.dataset.day);
    if (!isUnlocked(day)) {
        // Re-trigger the shake animation without forcing a reflow.
        btn.classList.remove('shake');
        requestAnimationFrame(() => btn.classList.add('shake'));
        return;
    }
    const d = doors[day - 1];
    opened.add(day);
    saveOpened();
    btn.classList.add('opened');
    btn.setAttribute('aria-label', label(day));
    modalDay.textContent = `December ${day}`;
    modalEmoji.textContent = d.land || '✨';
    modalTitle.textContent = d.title ?? '';
    modalText.textContent = d.text ?? '';
    modal.showModal();
});
grid.addEventListener('animationend', (e) => {
    if ((e.animationName || '').includes('shake'))
        e.target.classList.remove('shake');
});
$('modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
    if (e.target === modal)
        modal.close();
});
// ---- countdown --------------------------------------------------------------
const cd = {
    days: $('cd-days'),
    hours: $('cd-hours'),
    minutes: $('cd-minutes'),
    seconds: $('cd-seconds')
};
const pad = (n) => String(n).padStart(2, '0');
const nextChristmas = (from) => {
    let target = new Date(from.getFullYear(), DECEMBER, 25).getTime();
    if (from.getTime() >= target)
        target = new Date(from.getFullYear() + 1, DECEMBER, 25).getTime();
    return target;
};
let target = nextChristmas(new Date());
const tick = () => {
    const t = Date.now();
    if (t >= target)
        target = nextChristmas(new Date());
    let diff = Math.floor((target - t) / 1000);
    const days = Math.floor(diff / 86400);
    diff %= 86400;
    const hours = Math.floor(diff / 3600);
    diff %= 3600;
    cd.days.textContent = pad(days);
    cd.hours.textContent = pad(hours);
    cd.minutes.textContent = pad(Math.floor(diff / 60));
    cd.seconds.textContent = pad(diff % 60);
};
/** Re-sync to the second boundary and skip work while the tab is hidden. */
let timer = 0;
const startClock = () => {
    clearTimeout(timer);
    const loop = () => {
        tick();
        timer = window.setTimeout(loop, 1000 - (Date.now() % 1000));
    };
    loop();
};
document.addEventListener('visibilitychange', () => {
    if (document.hidden)
        clearTimeout(timer);
    else
        startClock();
});
// ---- init ------------------------------------------------------------------
render();
startClock();
