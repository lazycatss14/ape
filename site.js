// Shows versions that came out after this page was made. The page works without it too.
const pages = { quest: ['monkey-horror-updates', 'MonkeyHorror.apk'], pc: ['monkey-horror-pc', 'MonkeyHorror-PC.zip'] };

async function newer(kind) {
  const [repo, file] = pages[kind];
  const r = await fetch(`https://api.github.com/repos/lazycatss14/${repo}/releases?per_page=10`);
  if (!r.ok) return [];
  return (await r.json()).map(x => ({
    code: Number(/^v(\d+)$/.exec(x.tag_name)?.[1]), date: x.published_at, text: String(x.body || '').split(/\r?\n\r?\n/)[0].trim(),
    size: x.assets.find(a => a.name === file)?.size, hidden: x.draft || x.prerelease,
  })).filter(v => v.code && v.size && !v.hidden).sort((a, b) => b.code - a.code);
}

for (const kind in pages) newer(kind).then(list => {
  if (!list.length) return;
  for (const e of document.querySelectorAll(`[data-now=${kind}]`)) e.textContent = `${list[0].code}, ${Math.round(list[0].size / 1e6)} MB`;
  if (kind !== 'quest') return;
  const log = document.querySelector('.log'), have = Number(log.querySelector('.ver')?.textContent) || 0;
  for (const v of list.filter(v => v.code > have).reverse()) {
    const li = document.createElement('li'), box = document.createElement('div');
    const add = (to, tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; to.append(e); };
    add(li, 'div', v.code, 'ver');
    add(box, 'h3', `Version ${v.code}`);
    if (v.text) add(box, 'p', v.text);
    add(box, 'time', new Date(v.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }));
    li.append(box); log.prepend(li);
  }
}).catch(() => {});
