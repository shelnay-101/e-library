const page = document.body.dataset.page;
const content = document.getElementById('content');
const status = document.getElementById('status');
const filter = document.getElementById('filter');

async function getJson(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(res.status);
  return res.json();
}

async function load() {
  const { url, key } = window.CONFIG;
  if (url && key) {
    try {
      return await getJson(`${url}/rest/v1/links?select=*&page=eq.${page}&order=sort`, { headers: { apikey: key } });
    } catch (e) {
      console.warn('Supabase failed, using the local copy', e);
    }
  }
  return (await getJson('data.json')).filter(r => r.page === page);
}

function render(rows) {
  const q = filter.value.trim().toLowerCase();
  const groups = new Map();
  for (const r of rows) {
    if (!`${r.section} ${r.title}`.toLowerCase().includes(q)) continue;
    if (!groups.has(r.section)) groups.set(r.section, []);
    groups.get(r.section).push(r);
  }
  content.replaceChildren(...[...groups].map(([name, items]) => {
    const card = document.createElement('div');
    card.className = 'card';
    const heading = document.createElement('h2');
    heading.textContent = name;
    heading.style.fontSize = '17px';
    const list = document.createElement('ul');
    for (const item of items) {
      const a = document.createElement('a');
      a.textContent = item.title;
      if (/^https?:/.test(item.url)) a.href = item.url;
      const li = document.createElement('li');
      li.append(a);
      list.append(li);
    }
    card.append(heading, list);
    return card;
  }));
  status.textContent = groups.size ? '' : 'ไม่พบรายการ · Nothing found.';
}

if (page !== 'about') {
  load().then(rows => {
    render(rows);
    filter.addEventListener('input', () => render(rows));
  }).catch(() => { status.textContent = 'โหลดข้อมูลไม่สำเร็จ · Could not load the list.'; });
}
