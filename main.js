import { roles, logos } from './roles.js';

const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

// ---- page rows -------------------------------------------------------------

const main = roles.filter((r) => !r.earlier);
const earlier = roles.filter((r) => r.earlier);

const list = $('#roles');
for (const r of main) {
  const a = el('a', 'row');
  a.href = `#${r.id}`;
  const what = el('span', 'row-what');
  what.append(el('span', 'row-title', r.title), el('span', 'row-short', r.short));
  a.append(
    el('span', 'row-co', r.company),
    what,
    el('span', 'row-dates mono', r.dates),
    Object.assign(el('span', 'row-go', '→'), { ariaHidden: 'true' }),
  );
  const li = el('li');
  li.append(a);
  list.append(li);
}

const earlierList = $('#earlier');
for (const r of earlier) {
  const a = el('a', 'earlier-link', r.company);
  a.href = `#${r.id}`;
  earlierList.append(a);
}

// Heights are in container-width units, so each row keeps its proportions and
// spans the column at any width. 9.7cqw is the area that lets the widest row
// of four fit with ~24px between logos.
const AREA = 9.7;
const wall = $('#logos');
for (let i = 0; i < logos.length; i += 4) {
  const row = el('div', 'logo-row');
  for (const l of logos.slice(i, i + 4)) {
    const r = roles.find((x) => x.id === l.id);
    const a = el('a', 'logo');
    a.href = `#${r.id}`;
    a.title = r.company;
    const img = Object.assign(el('img'), { src: l.src, alt: r.company, decoding: 'async' });
    img.style.height = `${((AREA * l.weight) / Math.sqrt(l.ratio)).toFixed(2)}cqw`;
    img.style.aspectRatio = String(l.ratio);
    a.append(img);
    row.append(a);
  }
  wall.append(row);
}

// ---- detail panel ----------------------------------------------------------

const dialog = $('#panel');
const inner = $('.panel-inner', dialog);

function renderFlow(flow) {
  const wrap = el('figure', 'flow');
  if (flow.label) wrap.append(el('figcaption', 'flow-label', flow.label));
  const strip = el('div', 'flow-strip');
  flow.stages.forEach((stage, i) => {
    if (i) strip.append(Object.assign(el('span', 'flow-arrow', '→'), { ariaHidden: 'true' }));
    const col = el('div', 'flow-stage');
    for (const node of stage) {
      const box = el('div', 'flow-node');
      box.append(el('span', 'flow-name mono', node.name));
      if (node.note) box.append(el('span', 'flow-note', node.note));
      col.append(box);
    }
    strip.append(col);
  });
  wrap.append(strip);
  return wrap;
}

function fill(r) {
  $('.p-dates', dialog).textContent = r.dates;
  $('.p-company', dialog).textContent = r.company;
  $('.p-role', dialog).textContent = r.title;

  const ul = $('.p-bullets', dialog);
  ul.replaceChildren(...r.bullets.map((b) => el('li', null, b)));

  const flows = $('.p-flows', dialog);
  flows.replaceChildren(...(r.flows || []).map(renderFlow));
  flows.hidden = !r.flows?.length;

  const next = $('.p-next', dialog);
  next.replaceChildren();
  if (r.next) next.append(el('span', 'label', 'Next'), document.createTextNode(r.next));
  next.hidden = !r.next;

  const stack = $('.p-stack', dialog);
  stack.replaceChildren(el('span', 'label', 'Stack'), ...r.stack.map((s) => el('span', 'chip mono', s)));

  const i = roles.indexOf(r);
  const prev = roles[(i - 1 + roles.length) % roles.length];
  const nxt = roles[(i + 1) % roles.length];
  const pb = $('.p-prev', dialog);
  const nb = $('.p-nextrole', dialog);
  pb.textContent = `← ${prev.company}`;
  nb.textContent = `${nxt.company} →`;
  pb.onclick = () => location.replace(`#${prev.id}`);
  nb.onclick = () => location.replace(`#${nxt.id}`);

  inner.scrollTop = 0;
}

// The hash is the source of truth: /#oracle opens Oracle, no hash means closed.
// Opening from the page pushes one history entry, so Back closes the panel.
let pushed = false;

function sync(fromPage) {
  const r = roles.find((x) => x.id === location.hash.slice(1));
  if (r) {
    fill(r);
    if (!dialog.open) {
      pushed = fromPage;
      dialog.showModal();
    }
  } else if (dialog.open) {
    dialog.close();
  }
}

window.addEventListener('hashchange', () => sync(true));
sync(false);

dialog.addEventListener('close', () => {
  if (!location.hash) return;
  if (pushed) history.back();
  else history.replaceState(null, '', location.pathname + location.search);
  pushed = false;
});

$('.p-close', dialog).addEventListener('click', () => dialog.close());
// The panel fills the dialog, so a click on the dialog itself is the backdrop.
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
