const app = document.getElementById('app');
const nav = document.querySelector('nav');
const menu = document.getElementById('menu');
const S = DEFAULT_SITE_SETTINGS;
const animals = SAMPLE_ANIMALS;

// ---------- Helpers ----------
const card = a => `<article class="card"><img src="${a.photos[0]}" alt="${a.name}" loading="lazy">
  <h3>${a.name}</h3><p>${a.species} · ${a.age} · ${a.gender}</p>
  <a class="btn" href="#animal/${a.animalId}">View profile</a></article>`;
const page = (title, body) => `<section><h1>${title}</h1>${body}</section>`;
const load = () => { try { return JSON.parse(localStorage.getItem('qp')) || []; } catch { return []; } };
const save = r => { try { localStorage.setItem('qp', JSON.stringify([...load(), r])); } catch {} };

// field: [label, type or options, optional?]
const form = (kind, prefix, fields) => `<form data-kind="${kind}" data-prefix="${prefix}">
  ${fields.map(([l, t = 'text', opt]) => {
    const req = opt ? '' : 'required';
    let el = `<input type="${t}" name="${l}" ${req}>`;
    if (t === 'textarea') el = `<textarea name="${l}" rows="4" ${req}></textarea>`;
    if (Array.isArray(t)) el = `<select name="${l}" ${req}><option value="">Choose...</option>${t.map(o => `<option>${o}</option>`).join('')}</select>`;
    return `<label>${l}${opt ? ' (optional)' : ''}${el}</label>`;
  }).join('')}
  <button class="btn">Continue</button></form><div class="result" aria-live="polite"></div>`;

const faq = () => [
      ['How do I adopt a cat or dog?', 'Browse the animals and fill in the adoption form. You get a reference number.'],
      ['Do you charge fees or take online payments?', 'Adopters are screened for long-term commitment. Online payment is not set up yet.'],
      ['What if I find a badly injured animal?', 'Send a rescue report and contact the nearest licensed vet straight away.'],
      ['Do you rescue other animals?', 'No, only cats and dogs.']
    ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const boxes = list => `<div class="grid">${list.map(([h, p, link, label]) =>
  `<div class="card"><h3>${h}</h3><p>${p}</p>${link ? `<a class="btn alt" href="${link}">${label}</a>` : ''}</div>`).join('')}</div>`;

// ---------- Pages ----------
const pages = {
  home: () => `<section class="hero"><div><h1>${S.tagline}</h1>
      <p>Safe shelter, veterinary recovery, and responsible placement across Quetta.</p>
      <a class="btn" href="#animals">Meet the animals</a><a class="btn alt" href="#rescue">Report a rescue</a></div>
      <img src="${IMAGES.heroDogCat}" alt="A rescued dog and cat"></section>
    <section><h2>Waiting for a home</h2><div class="grid">${animals.filter(a => a.featured).map(card).join('')}</div></section>
    <section><h2>How you can help</h2>${boxes([
      ['Adopt', 'Give a cat or dog a safe, permanent home.', '#adopt', 'Apply to adopt'],
      ['Volunteer', 'Help with feeding, transport, photography and gentle socialization.', '#volunteer', 'Join us'],
      ['Donate', 'Support food, medical treatment, sterilization and shelter care.', '#donate', 'Make a pledge'],
      ['Report', 'Tell us about an injured, sick or abandoned cat or dog.', '#rescue', 'Send a report']])}</section>
    <section><h2>How adoption works</h2>${boxes([
      ['1. Choose', 'Browse the animals and read their health and personality notes.'],
      ['2. Apply', 'Tell us about your home, family and experience with pets.'],
      ['3. Review', 'Every application is screened for long-term care commitment.'],
      ['4. Welcome home', 'Once approved, arrange your visit and prepare a quiet space.']])}</section>
    <section class="hero"><img src="${IMAGES.successHome}" alt="An adopted pet at home" loading="lazy">
      <div><h2>${SAMPLE_STORIES[0].title}</h2><p>${SAMPLE_STORIES[0].recoveryJourney}</p>
      <p><em>Sample story</em></p><a class="btn" href="#stories">Read the story</a></div></section>
    <section><h2>Found an animal in trouble?</h2>${boxes([
      ['Stay safe', 'Do not corner or grab a frightened animal. Watch from a short distance.'],
      ['Note the place', 'Write down the exact location and a nearby landmark.'],
      ['Get help', 'For emergencies, contact the nearest licensed vet immediately.']])}
      <p class="note">${S.noticeText}</p></section>
    <section><h2>Our mission</h2><p>${S.mission}</p><a class="btn alt" href="#about">About us</a></section>
    <section><h2>Community voices</h2><div class="grid">${SAMPLE_TESTIMONIALS.map(t =>
      `<div class="card"><p>“${t.quote}”</p><p><b>${t.authorName}</b>, ${t.roleOrCity}</p></div>`).join('')}</div></section>
    <section><h2>Common questions</h2>${faq()}</section>`,

  animals: () => page('Our animals', `<div class="filters">
      <input id="q" placeholder="Search name or breed" aria-label="Search">
      <select id="sp" aria-label="Species"><option value="">All species</option><option>Dog</option><option>Cat</option></select>
      <select id="age" aria-label="Age group"><option value="">All ages</option><option>Puppy/Kitten</option><option>Young</option><option>Adult</option></select>
    </div><div class="grid" id="list"></div>`),

  animal: id => {
    const a = animals.find(x => x.animalId === id);
    if (!a) return pages.missing();
    const rows = { Age: a.age, Gender: a.gender, Breed: a.breed, Color: a.color, Vaccination: a.vaccinationStatus,
      Sterilization: a.sterilizationStatus, Personality: a.personality, Health: a.medicalCondition, 'Rescued from': a.rescueLocation };
    return page(a.name, `<div class="grid">${a.photos.map(p => `<img src="${p}" alt="${a.name}">`).join('')}</div>
      <p class="note">${a.description}</p>${Object.entries(rows).map(([k, v]) => `<p><b>${k}:</b> ${v}</p>`).join('')}
      <h2>Rescue story</h2><p>${a.rescueStory}</p><a class="btn" href="#adopt/${a.animalId}">Apply to adopt</a>`);
  },

  adopt: () => page('Apply to adopt', form('Adoption application', 'QP-ADP', [
    ['Animal', animals.map(a => a.name)], ['Full Name'], ['Email', 'email'], ['Phone Number', 'tel'], ['City'],
    ['Street Address / Neighborhood'],
    ['Housing Type', ['House with Walled Courtyard', 'Apartment / Flat (Indoor)', 'Shared Family Home', 'Rented Residence (Pet Permitted)']],
    ['Family & Household Information', 'textarea', 1], ['Previous Pet Experience', 'textarea', 1], ['Reason for Adopting', 'textarea']])),

  rescue: () => page('Report a rescue', `<p class="note">${S.noticeText}</p>` + form('Rescue report', 'QP-RSC', [
    ['Your Name'], ['Contact Number', 'tel'], ['Animal Type', ['Dog', 'Cat']],
    ['Condition', ['Healthy', 'Injured', 'Sick', 'Abandoned', 'Critical']], ['Emergency Level', ['Low', 'Medium', 'High', 'Critical']],
    ['Exact Location / Landmark'], ['Email', 'email', 1], ['Google Maps Link', 'url', 1], ['Animal Description & Situation', 'textarea']])),

  volunteer: () => page('Volunteer with us', form('Volunteer application', 'QP-VOL', [
    ['Full Name'], ['Email', 'email'], ['Phone', 'tel'], ['Location / Neighborhood'], ['Availability'],
    ['Area of Interest', VOLUNTEER_AREAS], ['Skills', 'text', 1], ['Previous Experience', 'textarea', 1], ['Why do you want to volunteer?', 'textarea']])),

  donate: () => page('Donate', `<p class="note">${S.bankDetails}</p><p>This form records a pledge. No payment is taken.</p>` +
    form('Donation pledge', 'QP-DON', [['Your Name'], ['Email', 'email'], ['Amount (PKR)', 'number'],
      ['Donation Frequency', ['One-time', 'Monthly']], ['Donation Purpose', DONATION_PURPOSES], ['Notes', 'textarea', 1]])),

  stories: () => page('Success stories', SAMPLE_STORIES.map(s => `<article class="story"><h2>${s.title}</h2>
    <div class="grid"><img src="${s.rescuePhoto}" alt="At rescue"><img src="${s.adoptionPhoto}" alt="After adoption"></div>
    <p><b>${s.animalName}</b></p><p>${s.recoveryJourney}</p><p>${s.medicalUpdates}</p><p class="note">“${s.adopterQuote}”</p>
    <p>${s.storyDescription}</p></article>`).join('')),

  about: () => page('About Quetta Paws', `<h2>Our mission</h2><p>${S.mission}</p><h2>Our vision</h2><p>${S.vision}</p>
    <h2>How care works</h2><p>Each animal gets an ID, a health assessment, parasite prevention, vaccinations and quiet recovery space before adoption.</p>`),

  contact: () => page('Contact us', `<p>Email: <a href="mailto:${S.email}">${S.email}</a><br>${S.address}<br>${S.shelterHours}</p>` +
    form('Contact message', 'QP-MSG', [['Your Name'], ['Email', 'email'], ['Subject'], ['Message', 'textarea']]) +
    `<h2>Frequently Asked Questions</h2>` + faq()),

  track: () => page('Track status', `<p>Enter your reference ID. This works only in the browser you used to submit.</p>
    <form id="track"><label>Reference ID<input name="id" required></label><button class="btn">Check</button></form><p class="note" id="status" aria-live="polite">No search yet.</p>`),

  missing: () => page('Page not found', '<a class="btn" href="#home">Go home</a>')
};

// ---------- Router ----------
function render() {
  const [name, id] = (location.hash.slice(1) || 'home').split('/');
  app.innerHTML = (Object.hasOwn(pages, name) ? pages[name] : pages.missing)(id);
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + name));
  if (name === 'animals') filter();
  if (name === 'adopt' && id) app.querySelector('[name=Animal]').value = animals.find(a => a.animalId === id)?.name || '';
  scrollTo(0, 0);
}

function filter() {
  const v = k => document.getElementById(k).value;
  const found = animals.filter(a => (a.name + a.breed).toLowerCase().includes(v('q').toLowerCase())
    && (!v('sp') || a.species === v('sp')) && (!v('age') || a.ageGroup === v('age')));
  document.getElementById('list').innerHTML = found.map(card).join('') || '<p>No animals match.</p>';
}

// ---------- Events ----------
app.addEventListener('input', e => { if (e.target.closest('.filters')) filter(); });

app.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const data = Object.fromEntries(new FormData(f));
  if (f.id === 'track') {
    const r = load().find(x => x.ref === data.id.trim().toUpperCase());
    document.getElementById('status').textContent = r ? `${r.kind} saved on ${r.date}. Follow up by email for review status.` : 'No record found in this browser.';
    return;
  }
  const ref = `${f.dataset.prefix}-${Date.now().toString().slice(-6)}`;
  save({ ref, kind: f.dataset.kind, date: new Date().toLocaleDateString() });
  const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
  const mail = `mailto:${S.email}?subject=${encodeURIComponent(f.dataset.kind + ' ' + ref)}&body=${encodeURIComponent(body)}`;
  f.nextElementSibling.innerHTML = `<div class="note"><b>One more step: your form is not sent yet.</b>
    <p>Reference: ${ref}. Press the button, then press Send in your email app.</p><a class="btn" href="${mail}">Send by email</a></div>`;
});

menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
document.querySelector('footer').innerHTML = `<p><b>${S.orgName}</b> · ${S.tagline}</p><p>${S.address} · <a href="mailto:${S.email}">${S.email}</a></p>`;
addEventListener('hashchange', render);
render();
