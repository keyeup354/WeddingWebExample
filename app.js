import { wedding, guestFromLocation } from './wedding.config.js';

document.documentElement.classList.add('js-ready');
const $ = (id) => document.getElementById(id);
const setText = (id, value) => { const el = $(id); if (el) el.textContent = value; };
const guest = guestFromLocation();
const [groomFirst, brideFirst] = wedding.couple.shortNames.split('&').map((s) => s.trim());
setText('coverGuest', guest);
setText('formalGuest', guest);
setText('formalCopy', wedding.invitation);
setText('groomShort', groomFirst);
setText('brideShort', brideFirst);
setText('tagline', wedding.couple.tagline);
setText('coverDate', wedding.dateLabel.toUpperCase());
setText('groomName', wedding.couple.groom.name);
setText('groomParents', wedding.couple.groom.parents);
setText('brideName', wedding.couple.bride.name);
setText('brideParents', wedding.couple.bride.parents);
setText('footerNames', wedding.couple.shortNames);
setText('footerDate', wedding.dateLabel);
setText('calendarMonth', wedding.calendar.month);
setText('calendarYear', wedding.calendar.year);
setText('calendarDay', `${new Date(wedding.date).toLocaleDateString('id-ID',{weekday:'long'}).toUpperCase()}, ${wedding.calendar.day} ${wedding.calendar.month} ${wedding.calendar.year}`);
setText('eventTitle', wedding.event.title);
setText('eventDate', wedding.event.date);
setText('eventStart', wedding.event.start);
setText('eventEnd', wedding.event.end);
setText('eventVenue', wedding.event.venue);
setText('eventAddress', wedding.event.address);
$('mapsLink').href = wedding.event.mapsUrl;
setText('bankName', wedding.gift.bank);
setText('accountHolder', wedding.gift.holder);
setText('accountNumber', wedding.gift.account);

for (const [id, url] of [['groomInstagram', wedding.couple.groom.instagram], ['brideInstagram', wedding.couple.bride.instagram]]) {
  if (url) { $(id).href = url; $(id).hidden = false; }
}

// Add or remove image files under public/images without changing section layout.
const photoFiles = {
  coverGroom: wedding.images.coverGroom, coverBride: wedding.images.coverBride,
  groomPortrait: wedding.images.groomPortrait, bridePortrait: wedding.images.bridePortrait,
};
document.querySelectorAll('[data-photo]').forEach((el) => {
  const file = photoFiles[el.dataset.photo];
  if (!file) return;
  const img = new Image();
  img.onload = () => { el.style.backgroundImage = `url("/images/${encodeURIComponent(file)}")`; el.classList.add('has-image'); };
  img.src = `/images/${encodeURIComponent(file)}`;
});

const timeline = $('timeline');
wedding.story.forEach((item) => {
  const article = document.createElement('article'); article.className = 'story-item';
  const img = document.createElement('div'); img.className = 'story-photo photo-placeholder';
  const label = document.createElement('span'); label.textContent = 'foto kenangan'; img.append(label);
  const photo = new Image(); photo.onload = () => { img.style.backgroundImage = `url("/images/${encodeURIComponent(item.image)}")`; img.classList.add('has-image'); };
  photo.src = `/images/${encodeURIComponent(item.image)}`;
  const date = document.createElement('p'); date.className = 'story-date'; date.textContent = item.date;
  const title = document.createElement('h3'); title.textContent = item.title;
  const text = document.createElement('p'); text.textContent = item.text;
  article.append(img,date,title,text); timeline.append(article);
});

function makeCalendar() {
  const year = Number(wedding.calendar.year), monthIndex = new Date(wedding.date).getMonth();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const grid = $('calendarDates');
  for (let i=0; i<firstDay; i++) grid.append(document.createElement('span'));
  for (let day=1; day<=daysInMonth; day++) {
    const cell = document.createElement('time'); cell.textContent = day;
    if (day === wedding.calendar.day) { cell.className='highlight'; cell.setAttribute('aria-label',`Hari pernikahan: ${day}`); }
    grid.append(cell);
  }
}
makeCalendar();

function tick() {
  const diff = new Date(wedding.date).getTime() - Date.now();
  if (diff <= 0) {
    setText('days','000'); setText('hours','00'); setText('minutes','00'); setText('seconds','00');
    setText('countdownMessage','THE DAY HAS ARRIVED — terima kasih telah merayakan bersama kami.'); return;
  }
  const seconds = Math.floor(diff / 1000);
  setText('days',String(Math.floor(seconds / 86400)).padStart(3,'0'));
  setText('hours',String(Math.floor(seconds % 86400 / 3600)).padStart(2,'0'));
  setText('minutes',String(Math.floor(seconds % 3600 / 60)).padStart(2,'0'));
  setText('seconds',String(seconds % 60).padStart(2,'0'));
}
tick(); setInterval(tick,1000);

const demoKey='rose-vow-demo-wishes-v1';
const rsvpKey='rose-vow-demo-rsvps-v1';
function readLocal(key, fallback) { try { const val=JSON.parse(localStorage.getItem(key)); return Array.isArray(val)?val:fallback; } catch { return fallback; } }
function renderGuestbook() {
  const list=$('guestbookList'); list.replaceChildren();
  const wishes=[...readLocal(demoKey,wedding.sampleWishes), ...readLocal(rsvpKey,[])].reverse();
  wishes.forEach((entry) => {
    const card=document.createElement('article'); card.className='wish-card';
    const name=document.createElement('h3'); name.className='wish-name'; name.textContent=entry.name;
    if(entry.demo){const badge=document.createElement('span');badge.className='demo-tag';badge.textContent='CONTOH';name.append(badge);}
    const message=document.createElement('p');message.className='wish-message';message.textContent=entry.message || (entry.attendance==='yes'?'Dengan sukacita kami hadir.':'Mohon maaf belum dapat hadir.');
    card.append(name,message);list.append(card);
  });
}
renderGuestbook();
$('attendance').addEventListener('change', () => {
  const yes=$('attendance').value==='yes'; $('attendees').disabled=!yes;
  $('attendeeField').style.opacity=yes?'1':'.55'; if(!yes)$('attendees').value='1';
});
$('rsvpForm').addEventListener('submit',(event)=>{
  event.preventDefault(); const form=event.currentTarget;
  if(!form.reportValidity())return;
  const name=$('rsvpName').value.trim(), message=$('message').value.trim(), attendance=$('attendance').value;
  const attendees=attendance==='yes'?Number($('attendees').value):0;
  if(!name || !['yes','no'].includes(attendance) || (attendance==='yes' && (!Number.isInteger(attendees)||attendees<1||attendees>4))) { setText('formFeedback','Mohon periksa kembali jawaban Anda.'); return; }
  const responses=readLocal(rsvpKey,[]); responses.push({name,message,attendance,attendees,createdAt:new Date().toISOString()});
  try { localStorage.setItem(rsvpKey,JSON.stringify(responses)); } catch { setText('formFeedback','Penyimpanan browser penuh. Jawaban belum tersimpan.'); return; }
  renderGuestbook(); form.reset(); $('attendees').disabled=false; $('attendeeField').style.opacity='1';
  setText('formFeedback','Terima kasih, jawaban dan ucapan Anda telah tersimpan.');
  $('guestbook').scrollIntoView({behavior:'smooth',block:'center'});
});

$('copyAccount').addEventListener('click',async()=>{
  try { await navigator.clipboard.writeText(wedding.gift.account); setText('copyFeedback','Nomor rekening berhasil disalin.'); }
  catch { const area=document.createElement('textarea');area.value=wedding.gift.account;area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();setText('copyFeedback',ok?'Nomor rekening berhasil disalin.':'Silakan salin nomor rekening secara manual.'); }
  window.setTimeout(()=>setText('copyFeedback',''),2600);
});

const audio=$('backgroundMusic'); audio.src=`/audio/${encodeURIComponent(wedding.music)}`;
$('musicToggle').addEventListener('click',async()=>{
  const button=$('musicToggle');
  if(audio.paused){try{await audio.play();button.classList.add('playing');button.setAttribute('aria-pressed','true');button.setAttribute('aria-label','Jeda musik latar');}catch{setText('countdownMessage','Tambahkan file audio ke public/audio/wedding-waltz.mp3 untuk memutar musik.');}}
  else {audio.pause();button.classList.remove('playing');button.setAttribute('aria-pressed','false');button.setAttribute('aria-label','Putar musik latar');}
});
$('openInvitation').addEventListener('click',()=>{ $('verse').scrollIntoView({behavior:'smooth',block:'start'}); });
const observer=new IntersectionObserver((entries)=>entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach((el)=>observer.observe(el));
