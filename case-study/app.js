{
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const tall = matchMedia('(max-aspect-ratio: 1/1)');
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

/* Background film and player */
const loop = $('loop'), pause = $('pause-loop');
const setLoop = () => {
  const size = tall.matches ? 'tall' : 'wide';
  loop.poster = `img/hero-${size}.jpg`;
  loop.src = `video/loop-${size}.mp4`;
  if (paused) loop.pause(); else loop.play().catch(() => {});
};
let paused = calm.matches;
const showPause = () => { pause.textContent = paused ? 'Play background' : 'Pause background'; pause.setAttribute('aria-pressed', paused); };
pause.onclick = () => { paused = !paused; if (paused) loop.pause(); else loop.play().catch(() => {}); showPause(); };
tall.addEventListener('change', setLoop);
setLoop(); showPause();

const player = $('player'), film = $('film');
const stopOthers = (keep) => document.querySelectorAll('video').forEach((v) => { if (v !== keep && v !== loop) v.pause(); });
document.addEventListener('play', (e) => { if (e.target !== loop) stopOthers(e.target); }, true);
$('play-film').onclick = () => {
  film.src = `video/film-${tall.matches ? 'tall' : 'wide'}.mp4`;
  player.showModal();
  film.play().catch(() => {});
};
$('close-film').onclick = () => { film.pause(); player.close(); };
player.onclick = (e) => { if (e.target === player) player.close(); };
player.onclose = () => film.pause();

/* The two islands meet as the section scrolls */
const idea = $('idea');
const meet = () => {
  const r = idea.getBoundingClientRect(), room = r.height - innerHeight;
  let p = calm.matches || room < 50 ? 1 : Math.min(1, Math.max(0, (-r.top + innerHeight * 0.25) / (room * 0.85)));
  p = 1 - (1 - p) ** 2;
  const d = 40 * (1 - p);
  for (const [id, x] of [['l', -d], ['lp', -d], ['r', d], ['rp', d]]) $(id).setAttribute('transform', `translate(${x} 0)`);
};
let due = false;
const onMove = () => { if (!due) { due = true; requestAnimationFrame(() => { due = false; meet(); }); } };
addEventListener('scroll', onMove, { passive: true });
addEventListener('resize', onMove);
meet();

/* One line, four audiences */
const PEOPLE = [
  { tab: 'Families', who: 'The family,', img: 'home', pos: '55%', alt: 'A mother and her grown-up son laugh at a tablet on the sofa', line: 'They ask: “Will someone help me if it stops?” We talk about calls home, not megabits.' },
  { tab: 'Students', who: 'The lecture,', img: 'student', pos: '45%', alt: 'A student looks up from a laptop and notebook', line: 'They ask: “Which plan really fits me?” We ask how they study before we suggest anything.' },
  { tab: 'Shops', who: 'The shop,', img: 'shop', pos: '52%', alt: 'A café owner checks a phone beside a Wi-Fi router', line: 'They ask: “Who do I call?” We give them a person, not a menu of options.' },
  { tab: 'Teams', who: 'The team,', img: 'office', pos: '60%', alt: 'Two colleagues work together at a laptop', line: 'Only the first words change. That is how every advert still looks and sounds like one brand.' },
];
const mImg = $('m-img');
const choose = (n) => {
  const p = PEOPLE[n];
  $('m-who').textContent = p.who; $('m-line').textContent = p.line;
  mImg.src = `img/${p.img}.jpg`; mImg.alt = p.alt; mImg.style.setProperty('--pos', p.pos);
  [...$('m-tabs').children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
};
PEOPLE.forEach((p, i) => $('m-tabs').append(el('button', { type: 'button', textContent: p.tab, onclick: () => choose(i) })));
choose(0);

/* The phone */
const WEEKS = [
  ['Week 1: Meet us', 'People learn the name, the idea and the three services.'],
  ['Week 2: Closer at home and in class', 'Families and students see that we understand their day.'],
  ['Week 3: Closer at work', 'Business owners start a conversation with the team.'],
  ['Week 4: Choose together', 'People who know the brand send a message.'],
];
const weekOf = (day) => Math.min(3, Math.floor((day - 1) / 7));
const feed = $('feed'), post = $('post'), grid = $('grid');
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
let week = -1;
const tiles = POSTS.map((p, i) => {
  const b = el('button', { type: 'button', onclick: () => open(i) }, el('img', { src: p.img, alt: '', loading: 'lazy' }), el('i', { textContent: p.day }));
  b.setAttribute('aria-label', `Day ${p.day}: ${p.title}`);
  if (p.video) b.insertAdjacentHTML('beforeend', PLAY);
  grid.append(b);
  return b;
});
const showWeek = (n) => {
  week = week === n ? -1 : n;
  close(false);
  [...$('weeks').children].forEach((b, i) => b.setAttribute('aria-pressed', i === week));
  tiles.forEach((t, i) => t.classList.toggle('dim', week >= 0 && weekOf(POSTS[i].day) !== week));
  feed.scrollTo({ top: week < 1 ? 0 : tiles[week * 7].offsetTop - 12, behavior: calm.matches ? 'auto' : 'smooth' });
};
WEEKS.forEach(([name, goal], i) => {
  const b = el('button', { type: 'button', onclick: () => showWeek(i) }, name, el('span', { textContent: goal }));
  b.setAttribute('aria-pressed', false);
  $('weeks').append(b);
});
let now = 0;
function open(i, focus = 'back') {
  now = i;
  const p = POSTS[i];
  const media = p.video
    ? el('video', { src: p.video, poster: p.img, controls: true, playsInline: true, preload: 'none' })
    : el('img', { src: p.img, alt: p.title });
  if (p.video) media.setAttribute('aria-label', p.title);
  const btn = (name, label, go, off) => { const b = el('button', { type: 'button', textContent: label, onclick: go, disabled: off }); b.dataset.k = name; return b; };
  post.replaceChildren(
    el('div', { className: 'bar' }, btn('back', 'All posts', () => close(true)), el('span', { textContent: `Day ${p.day} of 30` })),
    el('div', { className: 'pic' }, media),
    el('div', { className: 'scroll' }, el('div', { className: 'cap' },
      el('div', {}, el('b', { textContent: 'kisiwaconnect.concept ' }), p.caption),
      el('small', { textContent: p.where }))),
    el('div', { className: 'bar' }, btn('prev', 'Previous', () => open(i - 1, 'prev'), i === 0), btn('next', 'Next', () => open(i + 1, 'next'), i === POSTS.length - 1)));
  post.hidden = false; feed.inert = true;
  const f = post.querySelector(`[data-k=${focus}]`);
  (f.disabled ? post.querySelector('[data-k=back]') : f).focus({ preventScroll: true });
}
function close(focus) {
  if (post.hidden) return;
  post.replaceChildren(); post.hidden = true; feed.inert = false;
  if (focus) tiles[now].focus({ preventScroll: true });
}
$('phone').addEventListener('keydown', (e) => { if (e.key === 'Escape') close(true); });

/* Story or full plan */
let storyY = 0;
const route = () => {
  const full = location.hash === '#full-plan';
  if (full === !$('full-plan').hidden) return;
  if (full) storyY = lastY;
  $('full-plan').hidden = !full; $('story').hidden = full;
  $('nav-plan').textContent = full ? 'Back to the story' : 'Full plan';
  for (const id of ['nav-plan', 'end-plan']) $(id).href = full ? '#story' : '#full-plan';
  $('end-plan').textContent = full ? 'Back to the story' : 'Read the full plan';
  document.querySelector('.end .big').textContent = full ? 'Seen the visual story?' : 'Want the details?';
  stopOthers();
  scrollTo({ top: full ? 0 : storyY, behavior: 'instant' });
  meet();
};
let lastY = 0;
addEventListener('scroll', () => { if (!$('story').hidden) lastY = scrollY; }, { passive: true });
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href="#full-plan"],a[href="#story"]');
  if (!a || a.classList.contains('skip')) return;
  e.preventDefault();
  const want = a.getAttribute('href');
  if (want === '#story' && !$('story').hidden) { scrollTo({ top: 0 }); return; }
  history.replaceState(null, '', want); location.hash = want; route();
});
addEventListener('hashchange', route);
route();
}
