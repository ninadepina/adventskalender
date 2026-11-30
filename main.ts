type Tone = 'red' | 'red-d' | 'green' | 'sage' | 'sand' | 'sand-l';
type Pattern = '' | 'stripe' | 'dots';
type Pos = 'l' | 'r' | 'c';

interface Door {
	day: number;
	tone: Tone;
	pattern: Pattern;
	deco?: string;
	pos?: Pos;
	land?: string;
	title?: string;
	text?: string;
}

const doors: Door[] = [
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
		land: '🇵🇭',
		title: 'Filipijnen (PH)',
		text: 'In dit land zijn grappige trends, internetcultuur en opvallende personages nooit ver weg.'
	},
	{
		day: 14,
		tone: 'sage',
		pattern: 'stripe',
		land: '🇹🇼',
		title: 'Taiwan (TW)',
		text: 'In dit land is een kleurrijk drankje met verrassende balletjes uitgegroeid tot een echte favoriet. Je kunt er bijna niet omheen!'
	},
	{
		day: 15,
		tone: 'red-d',
		pattern: '',
		deco: '🍬',
		pos: 'l',
		land: '🇻🇳',
		title: 'Vietnam (VN)',
		text: 'Dit land is een belangrijke speler in de productie van sportkleding en schoenen. Een plek waar heel wat sportieve spullen hun oorsprong vinden.'
	},
	{
		day: 16,
		tone: 'green',
		pattern: '',
		deco: '🎅',
		pos: 'c',
		land: '🇯🇵',
		title: 'Japan (JP)',
		text: 'In dit land is eten soms bijna te mooi om op te eten. Zelfs een hartige klassieker kan hier zomaar een verrassend zoete twist krijgen.'
	},
	{
		day: 17,
		tone: 'red-d',
		land: '🇫🇷',
		title: 'Frankrijk (FR)',
		text: 'In dit land draait het niet alleen om mode en parfum, maar ook om een beetje extra aandacht voor jezelf.'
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
const grid = document.getElementById('grid') as HTMLDivElement;
const modal = document.getElementById('modal') as HTMLDialogElement;
const mode = new URLSearchParams(location.search).get('mode');
const preview = mode === 'preview';
let opened = new Set<number>();

function loadOpened(): void {
	try {
		opened = new Set<number>(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));
	} catch {
		opened = new Set<number>();
	}
}

function saveOpened(): void {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
	} catch {
		/* storage unavailable: ignore */
	}
}

/** Current date. Add ?date=2026-12-05 to the URL to test another day. */
function today(): Date {
	const param = new URLSearchParams(location.search).get('date');
	const d = param ? new Date(param + 'T12:00:00') : new Date();
	return isNaN(d.getTime()) ? new Date() : d;
}

function isToday(day: number): boolean {
	const t = today();
	return t.getMonth() === 11 && t.getDate() === day;
}

/** A door is available from its own day in December. */
function isUnlocked(day: number): boolean {
	if (preview) return true;
	const now = today();
	return now.getMonth() === 11 && now.getDate() >= day;
}

function render(): void {
	grid.innerHTML = '';
	doors.forEach((d) => {
		const btn = document.createElement('button');
		btn.type = 'button';
		btn.className = `door d${d.day} c-${d.tone}` + (d.pattern ? ` p-${d.pattern}` : '');
		const unlocked = isUnlocked(d.day);
		if (!unlocked) btn.classList.add('locked');
		if (opened.has(d.day)) btn.classList.add('opened');
		const todayDoor = isToday(d.day);
		if (todayDoor) btn.classList.add('today');
		btn.setAttribute(
			'aria-label',
			`Door ${d.day}${todayDoor ? ', today' : ''}, ${unlocked ? (opened.has(d.day) ? 'opened' : 'available') : 'locked'}`
		);
		btn.innerHTML =
			`<span class="num">${d.day}</span>` +
			(d.deco ? `<span class="deco ${d.pos ?? 'r'}" aria-hidden="true">${d.deco}</span>` : '');
		if (todayDoor) {
			btn.insertAdjacentHTML(
				'beforeend',
				'<span class="badge">Vandaag</span>' +
					['s1', 's2', 's3', 's4', 's5'].map((c) => `<i class="spark ${c}" aria-hidden="true">✦</i>`).join('')
			);
		}
		btn.addEventListener('click', () => openDoor(d, btn));
		grid.appendChild(btn);
	});
}

function openDoor(d: Door, btn: HTMLButtonElement): void {
	if (!isUnlocked(d.day)) {
		btn.classList.remove('shake');
		void btn.offsetWidth; // restart animation
		btn.classList.add('shake');
		return;
	}
	opened.add(d.day);
	saveOpened();
	btn.classList.add('opened');
	(document.getElementById('modal-day') as HTMLElement).textContent = `December ${d.day}`;
	(document.getElementById('modal-emoji') as HTMLElement).textContent = d.land ?? '✨';
	(document.getElementById('modal-title') as HTMLElement).textContent = d.title ?? '';
	(document.getElementById('modal-text') as HTMLElement).textContent = d.text ?? '';
	modal.showModal();
}

function pad(n: number): string {
	return String(n).padStart(2, '0');
}

function tick(): void {
	const now = new Date();
	let year = now.getFullYear();
	let target = new Date(year, 11, 25, 0, 0, 0);
	if (now.getTime() >= target.getTime()) target = new Date(++year, 11, 25, 0, 0, 0);
	let diff = Math.floor((target.getTime() - now.getTime()) / 1000);
	const days = Math.floor(diff / 86400);
	diff %= 86400;
	const hours = Math.floor(diff / 3600);
	diff %= 3600;
	const minutes = Math.floor(diff / 60);
	const seconds = diff % 60;
	const set = (id: string, v: string) => ((document.getElementById(id) as HTMLElement).textContent = v);
	set('cd-days', pad(days));
	set('cd-hours', pad(hours));
	set('cd-minutes', pad(minutes));
	set('cd-seconds', pad(seconds));
}

document.getElementById('modal-close')!.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
	if (e.target === modal) modal.close();
});

loadOpened();
if (mode === 'close') {
	opened.clear();
	saveOpened();
}
render();
tick();
setInterval(tick, 1000);
