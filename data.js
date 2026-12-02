const listeners = [
  { id: 'alya', name: 'Alya', role: 'Counselor', style: 'Gentle and reflective', topics: ['Study stress', 'Life changes'], rate: 15, durations: [60], quote: 'We can take it slow. Start anywhere, even if you don’t know what to say yet.', colors: ['#974472', '#fedde8', '#673050'] },
  { id: 'danial', name: 'Danial', role: 'Peer listener', style: 'Warm and easygoing', topics: ['Study stress', 'Relationships'], rate: 10, durations: [60], quote: 'Bring whatever’s on your mind. I’ll give you space to say it in your own words.', colors: ['#d899b0', '#fff0e6', '#703f54'] },
  { id: 'maya', name: 'Maya', role: 'Therapist', style: 'Direct and compassionate', topics: ['Work stress', 'Relationships'], rate: 25, durations: [60, 120], quote: 'I ask gentle questions when you want help untangling what’s been weighing on you.', colors: ['#a284ac', '#f5e4f6', '#63396a'] },
  { id: 'iman', name: 'Iman', role: 'Therapist', style: 'Calm and structured', topics: ['Work stress', 'Life changes'], rate: 50, durations: [60], quote: 'We’ll make room for what’s happening and talk through what feels manageable today.', colors: ['#d1879b', '#ffe3ec', '#78344f'] }
];

const get = id => document.getElementById(id);
const money = amount => 'BND ' + amount;
// File URLs may have separate storage per page. Carry demo state within this tab.
const fileDemo = location.protocol === 'file:';
const filePrefix = 'lowkey-demo:' + location.pathname.replace(/[^/]+$/, '') + '|';
function tabState() {
  try { return window.name.startsWith(filePrefix) ? JSON.parse(window.name.slice(filePrefix.length)) : {}; }
  catch { return {}; }
}
const storage = {
  read(key) {
    if (fileDemo && key in tabState()) return tabState()[key];
    try { return JSON.parse(localStorage.getItem('lowkey-' + key)) ?? []; }
    catch { return []; }
  },
  write(key, value) {
    if (fileDemo) window.name = filePrefix + JSON.stringify({...tabState(), [key]: value});
    try { localStorage.setItem('lowkey-' + key, JSON.stringify(value)); }
    catch { get('status').textContent = 'Browser storage is unavailable. Changes last until you close this page.'; }
  }
};
function dateLabel(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Brunei' }).format(new Date(value));
}

function availableSlots() {
  const now = new Date();
  const brunei = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  return [1, 2, 3].map(day => new Date(Date.UTC(brunei.getUTCFullYear(), brunei.getUTCMonth(), brunei.getUTCDate() + day, 10)).toISOString());
}

function openSlots(person) {
  return availableSlots().filter(slot => !storage.read('sessions').some(session => session.personId === person.id && session.slot === slot));
}

function theme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  get('theme').setAttribute('aria-pressed',String(dark));
  get('theme').textContent = dark ? '☀ Light' : '☾ Dark';
}
theme(storage.read('theme') === 'dark');
get('theme').onclick = () => {
  const dark = !document.documentElement.classList.contains('dark');
  theme(dark);
  storage.write('theme',dark ? 'dark' : 'light');
};
