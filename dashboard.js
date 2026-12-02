const match = get('match');
const selected = listeners.find(person => person.id === new URLSearchParams(location.search).get('id'));
function matchPage() {
  if (!selected) {
    match.innerHTML = '<h1>Find your listener</h1><p>Choose a profile to explore demo times.</p><a class="primary" href="index.html">Browse listeners</a>';
    return;
  }
  const p = selected;
  const saved = storage.read('saved').includes(p.id);
  const slots = openSlots(p);
  match.innerHTML = `<div class="kicker">YOUR LISTENER</div><h1>${saved ? "It’s a match ♥" : 'Meet ' + p.name}</h1>
    <div class="booking-grid"><article class="panel"><h2>${p.name} · ${p.role}</h2><p>${p.style}</p><blockquote>${p.quote}</blockquote><p>${p.topics.join(' · ')}</p><strong>${money(p.rate)} / hour</strong></article>
    <div class="panel"><h2>Pick a demo time</h2><p>Brunei time (UTC+8). No payment required.</p>
    ${slots.length ? '<form id="booking"><label for="slot">Opening</label><select id="slot">' + slots.map(t => '<option value="'+t+'">'+dateLabel(t)+'</option>').join('') + '</select><label for="duration">Session length</label><select id="duration">'+p.durations.map(d=>'<option value="'+d+'">'+d+' min</option>').join('')+'</select><p>Session total <output id="total" aria-live="polite"></output></p><button class="primary">Confirm demo booking</button></form>' : '<p>All demo openings are booked.</p>'}</div></div><a href="index.html">Keep browsing</a>`;
  if (!slots.length) return;
  const total = () => p.rate * Number(get('duration').value) / 60;
  const price = () => {
    get('total').textContent = money(total());
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) get('total').animate([{opacity:.4},{opacity:1}],220);
  };
  get('duration').onchange = price;
  price();
  get('booking').onsubmit = event => {
    event.preventDefault();
    const slot = get('slot').value;
    if (!openSlots(p).includes(slot)) { matchPage(); return; }
    const sessions = storage.read('sessions');
    sessions.push({personId:p.id,slot,duration:Number(get('duration').value),total:total()});
    storage.write('sessions',sessions);
    location.href='dashboard.html?booked=1';
  };
}
function dashboard() {
  const sessions=storage.read('sessions');
  const rows = sessions.slice().sort((a,b)=>a.slot.localeCompare(b.slot)).map(session=>{
    const p=listeners.find(person=>person.id===session.personId);
    if (!p || !Number.isFinite(Date.parse(session.slot))) return '';
    const row=document.createElement('article');
    row.className='item';
    const label=document.createElement('span');
    label.textContent=p.name+' · '+dateLabel(session.slot)+' · '+session.duration+' min · '+money(session.total);
    const button=document.createElement('button');
    button.className='pill';
    button.textContent='Cancel';
    button.onclick=()=>{
      storage.write('sessions',storage.read('sessions').filter(s=>s.personId!==p.id || s.slot!==session.slot));
      get('status').textContent='Demo reservation canceled.';
      dashboard();
    };
    row.append(label,button);
    return row;
  }).filter(Boolean);
  get('reservations').replaceChildren(...(rows.length ? rows : ['Your bookings will appear here once you choose a time.']));
  const people=listeners.filter(p=>storage.read('saved').includes(p.id));
  get('shortlist').innerHTML=people.map(p=>'<a class="pill" href="match.html?id='+p.id+'">'+p.name+' · '+money(p.rate)+'/hr</a>').join(' ') || 'Save a listener while browsing to find them here.';
}
function renderPage() {
  if (match) matchPage();
  else dashboard();
}
renderPage();
window.addEventListener('pageshow', event => { if (event.persisted) renderPage(); });
window.addEventListener('storage', renderPage);
if (!match && new URLSearchParams(location.search).has('booked')) {
  get('status').textContent='Your demo reservation is confirmed.';
  if (location.protocol !== 'file:') history.replaceState(null,'',location.pathname);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i=0;i<22;i++) {
      const bit=document.createElement('i');
      bit.className='confetti';bit.style.left=Math.random()*100+'%';bit.style.background=i%2?'#974472':'#fedde8';
      get('status').append(bit);
      bit.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(100px) rotate(160deg)',opacity:0}],600+Math.random()*400).onfinish=()=>bit.remove();
    }
  }
}
