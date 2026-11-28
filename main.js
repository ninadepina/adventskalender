"use strict";
const doors = [
    {
        day: 1,
        tone: 'sage',
        pattern: '',
        title: 'Light the first candle',
        text: 'Start the month slow: one warm drink, one quiet moment.'
    },
    {
        day: 2,
        tone: 'red',
        pattern: '',
        deco: '🔴',
        pos: 'r',
        title: 'Bauble o’clock',
        text: 'Hang one ornament somewhere unexpected today.'
    },
    {
        day: 3,
        tone: 'sand',
        pattern: 'stripe',
        title: 'Write a card',
        text: 'Send a handwritten note to someone you haven’t spoken to in a while.'
    },
    {
        day: 4,
        tone: 'red-d',
        pattern: '',
        title: 'Cocoa break',
        text: 'Hot chocolate, extra marshmallows. No screens for ten minutes.'
    },
    {
        day: 5,
        tone: 'red',
        pattern: '',
        deco: '🍭',
        pos: 'c',
        title: 'Sweet tooth',
        text: 'Treat yourself to something sugary and stripy.'
    },
    {
        day: 6,
        tone: 'sand',
        pattern: '',
        deco: '🎄',
        pos: 'r',
        title: 'Wreath day',
        text: 'Put a bit of green on your door, desk or windowsill.'
    },
    {
        day: 7,
        tone: 'sand',
        pattern: '',
        deco: '🧦',
        pos: 'c',
        title: 'Fill the stocking',
        text: 'Pick one small gift for someone, under €5.'
    },
    {
        day: 8,
        tone: 'sage',
        pattern: '',
        deco: '❄️',
        pos: 'r',
        title: 'Snow wish',
        text: 'Look out the window and make a wish for the winter.'
    },
    {
        day: 9,
        tone: 'green',
        pattern: '',
        deco: '⛄',
        pos: 'c',
        title: 'Build something',
        text: 'A snowman, a gingerbread house, a blanket fort: your pick.'
    },
    {
        day: 10,
        tone: 'green',
        pattern: 'dots',
        title: 'Playlist time',
        text: 'Make a playlist of songs that feel like December.'
    },
    {
        day: 11,
        tone: 'sand-l',
        pattern: '',
        title: 'Bake a batch',
        text: 'Cookies, speculaas or pepernoten: bake and share.'
    },
    {
        day: 12,
        tone: 'red',
        pattern: 'dots',
        title: 'Candlelight dinner',
        text: 'Turn off the big lights and eat by candles tonight.'
    },
    {
        day: 13,
        tone: 'sand-l',
        pattern: '',
        title: 'Declutter',
        text: 'Give three things away to make room for the new year.'
    },
    {
        day: 14,
        tone: 'sage',
        pattern: 'stripe',
        title: 'Winter walk',
        text: 'Bundle up and walk somewhere you’ve never been.'
    },
    {
        day: 15,
        tone: 'red-d',
        pattern: '',
        deco: '🍬',
        pos: 'l',
        title: 'Candy cane',
        text: 'Stir your coffee or tea with a candy cane.'
    },
    {
        day: 16,
        tone: 'green',
        pattern: '',
        deco: '🎅',
        pos: 'c',
        title: 'Ho ho hello',
        text: 'Say something kind to a stranger today.'
    },
    {
        day: 17,
        tone: 'red-d',
        pattern: '',
        title: 'Movie night',
        text: 'Pick a Christmas classic and watch it under a blanket.'
    },
    {
        day: 18,
        tone: 'green',
        pattern: 'dots',
        title: 'Wrap it up',
        text: 'Wrap your presents with paper you already have at home.'
    },
    {
        day: 19,
        tone: 'sage',
        pattern: '',
        title: 'Call someone',
        text: 'Phone a friend or family member instead of texting.'
    },
    { day: 20, tone: 'red', pattern: 'dots', title: 'Lights on', text: 'Switch on every string of lights at once.' },
    {
        day: 21,
        tone: 'sand-l',
        pattern: '',
        deco: '🍪',
        pos: 'c',
        title: 'Shortest day',
        text: 'The longest night is here. Light a candle and stay in.'
    },
    {
        day: 22,
        tone: 'sand',
        pattern: '',
        deco: '🛷',
        pos: 'r',
        title: 'Sleigh ready',
        text: 'Pack your bag and double-check your travel plans.'
    },
    {
        day: 23,
        tone: 'sand',
        pattern: 'stripe',
        title: 'Almost there',
        text: 'Prep tomorrow’s food tonight, so you can relax.'
    },
    {
        day: 24,
        tone: 'green',
        pattern: '',
        title: 'Christmas Eve',
        text: 'Take a breath. Everything that matters is already here.'
    },
    {
        day: 25,
        tone: 'red',
        pattern: '',
        deco: '🎁',
        pos: 'r',
        title: 'Merry Christmas!',
        text: 'Enjoy the day. The best present is the time you spend together.'
    }
];
const STORAGE_KEY = 'advent-opened';
const grid = document.getElementById('grid');
const hint = document.getElementById('hint');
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
function updateHint() {
    const now = today();
    if (preview) {
        hint.textContent = 'Preview mode is on: every door can be opened.';
    }
    else if (now.getMonth() === 11) {
        hint.textContent =
            now.getDate() <= 25
                ? `Doors 1 to ${now.getDate()} are open. Tap one to see today’s surprise.`
                : 'All 25 doors are open.';
    }
    else {
        hint.textContent = 'Doors open from 1 December. Use preview mode to take a look inside.';
    }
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
    document.getElementById('modal-emoji').textContent = d.deco ?? '✨';
    document.getElementById('modal-title').textContent = d.title;
    document.getElementById('modal-text').textContent = d.text;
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
    updateHint();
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
updateHint();
render();
tick();
setInterval(tick, 1000);
