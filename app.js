{
const $ = s => document.querySelector(s);
const by = id => PROJECTS.find(p => p.id === id);
const WA = t => `https://wa.me/255672886730?text=${encodeURIComponent(t)}`, MAIL = t => `mailto:nasreensmohd@gmail.com?subject=${encodeURIComponent(t)}`;
const li = a => a.map(t => `<li>${t}</li>`).join('');

const buttons = p => {
  const [label, act, arg] = p.main;
  return `<div class="row">${act === 'link' ? `<a class="btn main" href="${arg}">${label}</a>` : `<button class="btn main" data-do="${act}" data-arg="${arg || ''}">${label}</button>`}${p.extra ? `<button class="btn" data-do="${p.extra[1]}">${p.extra[0]}</button>` : ''}<button class="btn" data-do="story" data-arg="${p.id}">Read the story</button></div>
    <div class="ask"><a href="${WA(`Hello Nasrin, I saw your project: ${p.title}`)}">Ask on WhatsApp</a><a href="${MAIL(p.title)}">Email me</a></div>`;
};
/* On a phone the apps open in their phone layout, so their pictures show that layout too. */
const picture = p => `<picture>${p.phoneImage ? `<source media="(max-width:540px)" srcset="${p.phoneImage}">` : ''}<img src="${p.image}" alt="${p.alt}" loading="lazy" width="1280" height="720"></picture>`;
const meta = p => `<div class="meta"><span class="badge">${p.badge || 'Concept project'}</span><span>${p.date || 'Dec 2026'}</span></div>`;
$('#cards').innerHTML = PROJECTS.filter(p => !p.small).map(p => `<article class="card proj">${picture(p)}<div class="what">${meta(p)}<h3>${p.title}</h3><p>${p.text}</p><ul class="points">${li(p.points)}</ul><ul class="tags">${li(p.tags)}</ul>${buttons(p)}</div></article>`).join('');
/* The Before & After sheets belong to the brand identity, so they sit inside its card. */
$('#cards').firstElementChild.append($('#process'));
$('#small').innerHTML = PROJECTS.filter(p => p.small).map(p => `<article class="card mini">${picture(p)}<div><h3>${p.title}</h3><p>${p.text}</p>${buttons(p)}</div></article>`).join('');

/* One window for the stories, apps, film and the enlarged sheet. */
const dlg = $('#dlg'), body = $('#db');
const show = (cls, title, html) => { dlg.className = cls; $('#dt').textContent = title; body.innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; document.documentElement.style.overflow = 'hidden'; };
const views = {
  sheet: () => show('sheet-d', 'Kisiwa Connect guideline sheet', '<img src="img/sheet.webp" alt="The finished guideline sheet, enlarged" width="1123" height="1587" style="width:100%">'),
  boards: () => show('boards-d', 'The finished Kisiwa Connect boards', `<ol class="boards">${$('#after').innerHTML}</ol>`),
  film: () => show('film', 'Closer, always. 25 seconds', '<video src="video/film.mp4" poster="img/film.webp" controls playsinline></video>'),
  app: id => show('app', by(id).title, `<iframe src="apps/${id}/index.html" title="${by(id).title}"></iframe>`),
  page: dir => { const t = dir === 'case-study' ? '“Closer, always.” case study' : by(dir).title; show('app', t, `<iframe src="${dir}/index.html" title="${t}"></iframe>`); },
  story: id => {
    const p = by(id);
    show('story-d', p.title, `<div class="story"><dl>${p.story.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>
      ${p.videos ? `<div class="vids">${p.videos.map(([t, s], i) => `<figure><video src="${s}" poster="img/promo-${i + 1}.jpg" controls playsinline preload="none"></video><figcaption>${t}</figcaption></figure>`).join('')}</div>` : ''}
      ${p.gallery ? `<div class="pics">${p.gallery.map(s => `<img src="${s}" alt="" >`).join('')}</div>` : ''}
      <p>${p.note}</p>${p.link ? `<div class="row"><a class="btn main" href="${p.link[1]}">${p.link[0]}</a></div>` : ''}</div>`);
  },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b) views[b.dataset.do](b.dataset.arg); });
$('#dx').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => { body.innerHTML = ''; document.documentElement.style.overflow = ''; });

/* Mark the current section in the menu. */
const links = [...document.querySelectorAll('#links a')], secs = links.map(a => $(a.getAttribute('href')));
function mark() {
  let on = -1; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .35) on = i; });
  if (scrollY + innerHeight > document.documentElement.scrollHeight - 4) on = secs.length - 1;
  links.forEach((a, i) => { a.classList.toggle('on', i === on); });
}
addEventListener('scroll', mark, { passive: true }); mark();

/* The phone menu opens as a full list, so no link is cut off. */
const menu = $('#menu'), open = v => { $('#nav').classList.toggle('open', v); menu.setAttribute('aria-expanded', v); menu.textContent = v ? 'Close' : 'Menu'; };
menu.onclick = () => open(!$('#nav').classList.contains('open'));
$('#links').addEventListener('click', () => open(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#nav').classList.contains('open')) { open(false); menu.focus(); } });

$('#copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('nasreensmohd@gmail.com'); b.textContent = 'Copied'; } catch { b.textContent = 'Press and hold the email'; }
  setTimeout(() => { b.textContent = 'Copy email'; }, 2000);
};
}
