const saved = new Set(storage.read('saved'));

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
      <div class="note">Next demo opening · ${openSlots(person).length ? dateLabel(openSlots(person)[0]) + ' (Brunei)' : 'Fully booked'}</div>
      <p class="note">${person.durations.map(minutes => minutes + ' min · ' + money(person.rate * minutes / 60)).join('　 /　')}</p>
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
  if (!wasSaved) {
    location.href = 'match.html?id=' + person.id;

  }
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

for (const [id, event] of [['topic', 'change'], ['budget', 'input']]) {
  get(id).addEventListener(event, () => {
    index = 0;
    get('status').textContent = '';
    render();
  });
}
get('pass').addEventListener('click', pass);
get('save').addEventListener('click', () => toggleSave(matches()[index]));
get('book').addEventListener('click', () => openMatch(matches()[index]));
get('saved').addEventListener('click', savedList);

get('close').addEventListener('click', () => dialog.close());
get('dialog-body').addEventListener('click', event => {
  const { book: bookingId, remove, cancel } = event.target.dataset;
  if (bookingId) openMatch(listeners.find(person => person.id === bookingId));
  if (remove) {
    toggleSave(listeners.find(person => person.id === remove));
    savedList();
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

document.addEventListener('keydown', event => {
  if (dialog.open || event.repeat || event.altKey || event.ctrlKey || event.metaKey ||
      event.target.closest('input,select,textarea,[contenteditable=true]')) return;
  const person = matches()[index];
  if (!person || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  if (event.key === 'ArrowLeft') pass();
  else if (!saved.has(person.id)) toggleSave(person);
});

function openMatch(person) { location.href = 'match.html?id=' + person.id; }
window.addEventListener('pageshow', () => { saved.clear(); storage.read('saved').forEach(id => saved.add(id)); render(); });
