const listeners = [
  { id: 'alya', name: 'Alya', role: 'Counselor', style: 'Gentle and reflective', topics: ['Study stress', 'Life changes'], rate: 15, durations: [60], quote: 'We can take it slow. Start anywhere, even if you don’t know what to say yet.', colors: ['#974472', '#fedde8', '#673050'] },
  { id: 'danial', name: 'Danial', role: 'Peer listener', style: 'Warm and easygoing', topics: ['Study stress', 'Relationships'], rate: 10, durations: [60], quote: 'Bring whatever’s on your mind. I’ll give you space to say it in your own words.', colors: ['#d899b0', '#fff0e6', '#703f54'] },
  { id: 'maya', name: 'Maya', role: 'Therapist', style: 'Direct and compassionate', topics: ['Work stress', 'Relationships'], rate: 25, durations: [60, 120], quote: 'I ask gentle questions when you want help untangling what’s been weighing on you.', colors: ['#a284ac', '#f5e4f6', '#63396a'] },
  { id: 'iman', name: 'Iman', role: 'Therapist', style: 'Calm and structured', topics: ['Work stress', 'Life changes'], rate: 50, durations: [60], quote: 'We’ll make room for what’s happening and talk through what feels manageable today.', colors: ['#d1879b', '#ffe3ec', '#78344f'] }
];

const get = id => document.getElementById(id);
const money = amount => 'BND ' + amount;
const storage = {
  read(key) {
    try { return JSON.parse(localStorage.getItem('lowkey-' + key)) ?? []; }
    catch { return []; }
  },
  write(key, value) {
    try { localStorage.setItem('lowkey-' + key, JSON.stringify(value)); }
    catch { get('status').textContent = 'Browser storage is unavailable. Changes last until you close this page.'; }
  }
};
const saved = new Set(storage.read('saved'));
let sessions = storage.read('sessions');
let index = 0;
const dialog = get('dialog');
const card = get('card');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let cardAnimation;

function animateCard() {
  cardAnimation?.cancel();
  if (reduceMotion.matches) return;
  cardAnimation = card.animate([
    { transform: 'translateX(18px) rotate(2deg)', opacity: .45 },
    { transform: 'translateX(0) rotate(0)', opacity: 1 }
  ], { duration: 250, easing: 'cubic-bezier(.18,.75,.3,1)' });
}

function celebrateSave() {
  if (reduceMotion.matches) return;
  const button = get('save');
  for (const drift of [-22, 0, 22]) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.setAttribute('aria-hidden', 'true');
    heart.textContent = '♥';
    heart.style.left = (button.offsetLeft + button.offsetWidth / 2) + 'px';
    heart.style.setProperty('--drift', drift + 'px');
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
    get('actions').append(heart);
  }
}

function matches() {
  return listeners.filter(person => person.rate <= Number(get('budget').value)
    && (!get('topic').value || person.topics.includes(get('topic').value)));
}

function render() {
  const people = matches();
  const person = people[index];
  get('count').textContent = saved.size;
  get('budget-label').textContent = money(get('budget').value);
  get('position').textContent = person ? (index + 1) + ' of ' + people.length : '';
  get('actions').hidden = !person;
  if (!person) {
    get('card').innerHTML = '<div class="empty"><h3>No listeners found</h3><p>Try a different topic or raise your hourly budget.</p></div>';
    return;
  }
  const [art, orb, fore] = person.colors;
  get('card').innerHTML = `
    <div class="art" style="--art:${art};--orb:${orb};--fore:${fore}">
      <span class="orb" aria-hidden="true">${person.name[0]}.</span><span>Demo profile</span>
    </div>
    <div class="profile">
      <div class="profile-head">
        <div><h3>${person.name}</h3><div class="role">${person.role} · ${person.style}</div></div>
        <div class="price">${money(person.rate)} / hr</div>
      </div>
      <p>${person.quote}</p>
      <div class="tags">${person.topics.map(topic => '<span class="tag">' + topic + '</span>').join('')}</div>
    </div>`;
  get('save').textContent = saved.has(person.id) ? '♥ Saved' : '♡ Save';
  get('save').setAttribute('aria-pressed', String(saved.has(person.id)));
}

function pass() {
  const people = matches();
  if (people.length < 2) {
    get('status').textContent = 'Try another filter to see more listeners.';
    return;
  }
  index = (index + 1) % people.length;
  get('status').textContent = '';
  render();
  animateCard();
}

function toggleSave(person) {
  const wasSaved = saved.has(person.id);
  if (wasSaved) saved.delete(person.id);
  else saved.add(person.id);
  get('status').textContent = wasSaved ? person.name + ' removed from Saved.' : person.name + ' added to Saved.';
  storage.write('saved', [...saved]);
  render();
  if (!wasSaved) celebrateSave();
}

function show(title, content) {
  get('dialog-title').textContent = title;
  get('dialog-body').innerHTML = content;
  if (!dialog.open) dialog.showModal();
}

function savedList() {
  const people = listeners.filter(person => saved.has(person.id));
  show('Saved listeners', people.length ? people.map(person => `
    <div class="item"><div><strong>${person.name}</strong><div class="note">${person.role} · ${money(person.rate)} / hr</div></div>
    <div class="item-buttons"><button class="plain" data-remove="${person.id}">Remove</button><button class="primary" data-book="${person.id}">Pick a time</button></div></div>`).join('')
    : '<p>Save a listener from Discover to find them here.</p>');
}

function dateLabel(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Brunei' }).format(new Date(value));
}

function availableSlots() {
  const now = new Date();
  const brunei = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  return [1, 2, 3].map(day => new Date(Date.UTC(brunei.getUTCFullYear(), brunei.getUTCMonth(), brunei.getUTCDate() + day, 10)).toISOString());
}

function book(person) {
  const slots = availableSlots().filter(slot => !sessions.some(session => session.personId === person.id && session.slot === slot));
  if (!slots.length) {
    show('Pick a time with ' + person.name, '<p>All demo times are booked. You can cancel an existing booking from My sessions.</p>');
    return;
  }
  show('Pick a time with ' + person.name, `
    <p class="note">Brunei time (UTC+8). Demo reservation. No payment or call is scheduled.</p>
    <form id="booking">
      <label for="slot">Available time</label>
      <select id="slot">${slots.map(slot => '<option value="' + slot + '">' + dateLabel(slot) + '</option>').join('')}</select>
      <label for="duration">Session length</label>
      <select id="duration">${person.durations.map(duration => '<option value="' + duration + '">' + duration + ' min</option>').join('')}</select>
      <div><strong>Session total </strong><output id="total" for="duration"></output></div>
      <button class="primary" type="submit">Confirm demo booking</button>
    </form>`);
  const length = () => Number(get('duration').value);
  const total = () => person.rate * length() / 60;
  const updateTotal = () => { get('total').textContent = money(total()); };
  get('duration').addEventListener('change', updateTotal);
  updateTotal();
  get('booking').addEventListener('submit', event => {
    event.preventDefault();
    sessions.push({ personId: person.id, slot: get('slot').value, duration: length(), total: total() });
    storage.write('sessions', sessions);
    sessionList(true);
  });
}

function sessionList(confirmation = false) {
  const rows = sessions.map((session, idx) => {
    const person = listeners.find(person => person.id === session.personId);
    return `<div class="item"><div><strong>${person.name}</strong><div class="note">${dateLabel(session.slot)} · ${session.duration} min · ${money(session.total)}</div></div>
      <button class="pill" data-cancel="${idx}">Cancel</button></div>`;
  });
  show('My sessions', (confirmation ? '<p role="status">Your demo booking is confirmed.</p>' : '') +
    (rows.join('') || '<p>Your demo bookings will appear here.</p>'));
}

for (const [id, event] of [['topic', 'change'], ['budget', 'input']]) {
  get(id).addEventListener(event, () => {
    index = 0;
    get('status').textContent = '';
    render();
  });
}
get('pass').addEventListener('click', pass);
get('save').addEventListener('click', () => toggleSave(matches()[index]));
get('book').addEventListener('click', () => book(matches()[index]));
get('saved').addEventListener('click', savedList);
get('sessions').addEventListener('click', () => sessionList());
get('close').addEventListener('click', () => dialog.close());
get('dialog-body').addEventListener('click', event => {
  const { book: bookingId, remove, cancel } = event.target.dataset;
  if (bookingId) book(listeners.find(person => person.id === bookingId));
  if (remove) {
    toggleSave(listeners.find(person => person.id === remove));
    savedList();
  }
  if (cancel !== undefined) {
    sessions = sessions.filter((session, idx) => idx !== Number(cancel));
    storage.write('sessions', sessions);
    sessionList();
  }
});

let drag;

card.addEventListener('pointerdown', event => {
  if (drag || !event.isPrimary || event.button !== 0 || !matches()[index]) return;
  cardAnimation?.cancel();
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  card.setPointerCapture(event.pointerId);
  card.classList.add('dragging');
});

card.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (Math.abs(dy) > Math.abs(dx)) return;
  card.style.setProperty('--swipe-x', Math.max(-105, Math.min(105, dx)) + 'px');
  card.style.setProperty('--swipe-angle', Math.max(-10, Math.min(10, dx / 10)) + 'deg');
  if (Math.abs(dx) >= 65) card.dataset.swipe = dx < 0 ? 'PASS' : 'SAVE';
  else delete card.dataset.swipe;
});

function resetDrag() {
  drag = undefined;
  card.classList.remove('dragging');
  card.style.removeProperty('--swipe-x');
  card.style.removeProperty('--swipe-angle');
  delete card.dataset.swipe;
}

card.addEventListener('lostpointercapture', resetDrag);
card.addEventListener('pointerup', event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  resetDrag();
  const person = matches()[index];
  if (!person || Math.abs(dx) < 65 || Math.abs(dy) > Math.abs(dx) / 2) return;
  if (dx < 0) pass();
  else if (!saved.has(person.id)) toggleSave(person);
});
render();
