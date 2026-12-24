{
const $ = s => document.querySelector(s);
const img = (n, alt = '') => `<img src="img/${n}.webp" alt="${alt}">`;
const FORMAT = { R: 'Reel', C: 'Carousel', P: 'Single post', S: 'Stories' };
const COLOURS = [['Forest green', '#0F3D2E'], ['Cream', '#F5EFE6'], ['Black', '#000000'], ['Brown', '#6B4F3B']];
const STORIES = ['What does being you mean to you?', 'Quiet confidence or loud confidence?', 'Be you. Do you. For you.', 'One thing you do just for you.', 'What should we talk about here?', 'Send us one honest line about being you.'];

/* The month view: one box for each day, from Monday 16 November to Sunday 17 January. */
const DAY = 864e5, START = Date.UTC(2026, 10, 16), END = Date.UTC(2027, 0, 17);
const show = (d, o) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(d);
const days = [];
for (let d = START; d <= END; d += DAY) days.push([d, CAL.filter(c => c[0] === new Date(d).toISOString().slice(0, 10))]);
const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const key = '<ul class="key"><li class="R">Reel</li><li class="C">Carousel</li><li class="P">Single post</li><li class="S">Stories</li></ul>';
const month = () => key + '<ol class="cal">' + week.map(d => `<li class="dow" aria-hidden="true">${d}</li>`).join('') + days.map(([d, items]) => {
  const n = new Date(d).getUTCDate(), m = show(d, { month: 'short' });
  return `<li class="day${items.length ? '' : ' none'}"><time datetime="${new Date(d).toISOString().slice(0, 10)}"><span class="wd">${show(d, { weekday: 'short' })} </span>${n}${n === 1 || d === START ? ` <b>${m}</b>` : `<span class="mo"> ${m}</span>`}</time>${items.map(([, f, t]) => `<div class="${f}"><small>${FORMAT[f]}</small>${t}</div>`).join('')}</li>`;
}).join('') + '</ol>';

const who = '<div class="who"><img src="img/logo.webp" alt="Profile picture: the Mindset and Me logo"><div><b>Mindset and Me</b><span>Lifestyle brand</span></div></div><p class="bio">Be you. Do you. For you.<br>A lifestyle brand about identity, confidence and the messages we carry.<br>Identity first. Clothing to follow.</p><ul class="high"><li><i>MM</i>The Brand</li><li><i>you.</i>Be You Series</li><li><i>•••</i>The Making</li></ul>';
const feed = () => '<div class="feed">' + POSTS.map((p, i) => `<button data-post="${i}" aria-label="${p.t}, ${p.f}">${img(p.p[0])}${p.f === 'Single post' ? '' : `<span>${p.f}</span>`}</button>`).join('') + '</div>';
const file = (n, alt, text, cls = '') => `<p class="lead">${text} <span class="swipe">Swipe sideways to see it all.</span></p><div class="paper ${cls}" tabindex="0" role="group" aria-label="${alt}">${img(n, alt)}</div>`;
const profile = () => `<p class="lead">A preview of how the profile and the posts look together. Tap a post to see its pictures or film, its goal and its caption.</p><div class="phone">${who}${feed()}</div>`;

/* The twelve boxes: name, small picture, enlarged view. */
const BOXES = [
  ['The story', '<div class="t-story"><p>Before the clothes, there is you.</p></div>', () => `<div class="two"><div><p class="quote">Before the clothes, there is you.</p><p>Mindset and Me is about identity, confidence and personal growth. I want people to express who they are, and to feel connected to the message they wear.</p><p>So the brand starts with the person. People meet the message first, and the clothing comes later.</p></div><div><h3>My brand profile in Google Drive</h3><div class="paper">${img('doc-profile', 'A page of the brand profile: overview, mission, vision, products and target audience')}</div></div></div>`],
  ['Logo', `<div class="t-logo">${img('logo')}</div>`, () => `<div class="big green">${img('logo', 'The round Mindset and Me logo')}</div>`],
  ['Colours', `<div class="t-colours">${COLOURS.map(c => `<i style="background:${c[1]}">${c[0]}</i>`).join('')}</div>`, () => `<div class="t-colours large">${COLOURS.map(c => `<i style="background:${c[1]}">${c[0]}<small>${c[1]}</small></i>`).join('')}</div><p class="lead after">Quiet colours from nature. Green is calm, and cream is warm.</p>`],
  ['Fonts', '<div class="t-fonts"><b class="pf">Aa</b><span class="pf">Playfair Display</span><b class="mo-f">Aa</b><span class="mo-f">Montserrat</span><b class="in">Aa</b><span class="in">Inter</span></div>', () => '<div class="fonts"><p class="pf">Playfair Display</p><span>For headlines</span><p class="mo-f">Montserrat</p><span>For subheadings and text</span><p class="in">Inter</p><span>For small details</span></div>'],
  ['Clothing designs', `<div class="t-fill t-clothes">${img('designs')}</div>`, () => `<p class="lead">Digital concepts. The clothing is not made yet.</p>${img('designs', 'Digital designs for T-shirts and a sweatshirt in green, cream and black')}`],
  ['Content themes', `<div class="t-doc">${img('doc-themes')}</div>`, () => file('doc-themes', 'A page of the content strategy: eight content themes with their share, and four formats', 'From my real content strategy in Google Drive. Every post belongs to one of eight themes.')],
  ['How a post is made', `<div class="t-doc">${img('doc-steps')}</div>`, () => file('doc-steps', 'A page of the content strategy: seven steps from idea to results, and a brand checklist', 'From my real content strategy in Google Drive. Each post goes through seven steps and a checklist.')],
  ['Content calendar', `<div class="t-doc zoom">${img('doc-calendar')}</div>`, () => file('doc-calendar', 'Part of the content calendar: date, phase, theme, format, title and key message of each post', 'Part of my real calendar in Google Drive. Each row is one planned post.', 'wide')],
  ['Calendar by week', `<div class="t-cal">${week.map(d => `<b>${d[0]}</b>`).join('')}${days.map(([, x]) => `<i>${x.map(c => `<u class="${c[1]}"></u>`).join('')}</i>`).join('')}</div>`, () => `<p class="lead">The same calendar, week by week, with the format and the title of each post.</p>${month()}`],
  ['Instagram profile', `<div class="t-ig">${who}<div class="t-feed">${POSTS.slice(0, 3).map(p => img(p.p[0])).join('')}</div></div>`, profile],
  ['Posts', `<div class="t-feed t-nine">${POSTS.map(p => img(p.p[0])).join('')}</div>`, () => `<p class="lead">Tap a post to see its pictures or film, its goal and its caption.</p>${feed()}`],
  ['Stories', `<div class="t-stories">${[1, 2, 3, 4, 5, 6].map(n => img('story-' + n)).join('')}</div>`, () => `<p class="lead">Short questions that invite people to answer.</p><ul class="stories">${STORIES.map((a, i) => `<li>${img('story-' + (i + 1), a)}</li>`).join('')}</ul>`],
];
$('#grid').innerHTML = BOXES.map(([t, small], i) => `<div class="box"><h2><span>${String(i + 1).padStart(2, '0')}</span> ${t}</h2><div class="in-box" aria-hidden="true" inert>${small}</div><button data-box="${i}" aria-label="Open ${t}"></button></div>`).join('');

const dlg = $('#dlg'); let last = 0;
const open = (title, html, back) => { $('#dt').textContent = title; $('#db').innerHTML = html; $('#back').hidden = !back; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };
const box = i => { last = i; open(BOXES[i][0], BOXES[i][2]()); };
const post = p => open(p.t, `<div class="post"><div class="slides${p.p.length > 1 ? ' many' : ''}" ${p.p.length > 1 ? 'tabindex="0" role="group" aria-label="Slides"' : ''}>${p.v ? `<video src="video/${p.v}.mp4" poster="img/${p.p[0]}.webp" controls playsinline preload="none"></video>` : p.p.map((n, i) => img(n, `${p.t}, picture ${i + 1}`)).join('')}</div>
  <dl><div><dt>Format</dt><dd>${p.f}${p.p.length > 1 ? `, ${p.p.length} slides (swipe to see them)` : ''}</dd></div><div><dt>Theme</dt><dd>${p.th}</dd></div><div><dt>Goal</dt><dd>${p.g}</dd></div><div><dt>Caption</dt><dd>${p.c}</dd></div></dl></div>`, true);
$('#grid').onclick = e => { const b = e.target.closest('[data-box]'); if (b) box(+b.dataset.box); };
$('#db').onclick = e => { const b = e.target.closest('[data-post]'); if (b) post(POSTS[b.dataset.post]); };
$('#back').onclick = () => box(last);
$('#dx').onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
dlg.onclose = () => { $('#db').innerHTML = ''; };
}
