const menu = [
  { name: 'Jollof Rice & Chicken', price: '₦4,500', desc: 'Smoky party-style jollof rice with grilled chicken and fried plantains.', img: 'https://images.pexels.com/photos/13915043/pexels-photo-13915043.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', tag: 'Bestseller' },
  { name: 'Jollof Rice Special', price: '₦5,500', desc: 'Jollof rice topped with assorted meats, vegetables, and a boiled egg.', img: 'https://images.pexels.com/photos/18805640/pexels-photo-18805640.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', tag: "Chef's Pick" },
  { name: 'Pepper Soup', price: '₦4,000', desc: 'Spicy aromatic pepper soup with goat meat and traditional spices.', img: 'https://images.pexels.com/photos/37648018/pexels-photo-37648018.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', tag: 'Spicy' },
  { name: 'Suya Skewers', price: '₦3,500', desc: 'Char-grilled beef skewers rubbed with yaji spice, onions and tomatoes.', img: 'https://images.pexels.com/photos/35610087/pexels-photo-35610087.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', tag: 'Grilled' },
  { name: 'Fried Plantain (Dodo)', price: '₦2,000', desc: 'Sweet golden-fried plantains, crispy outside and soft within.', img: 'https://images.pexels.com/photos/27556971/pexels-photo-27556971.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', tag: 'Vegetarian' },
  { name: 'Jollof & Plantain Combo', price: '₦5,000', desc: 'Jollof rice with fried plantains and rich tomato sauce.', img: 'https://images.pexels.com/photos/17952748/pexels-photo-17952748.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', tag: 'Popular' },
];

const gallery = [
  'https://images.pexels.com/photos/17952746/pexels-photo-17952746.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/14090826/pexels-photo-14090826.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/38602968/pexels-photo-38602968.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/35136066/pexels-photo-35136066.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/36707708/pexels-photo-36707708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/31120524/pexels-photo-31120524.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/17952748/pexels-photo-17952748.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/37324427/pexels-photo-37324427.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

document.addEventListener('DOMContentLoaded', () => {
  // Menu
  document.getElementById('menu-grid').innerHTML = menu.map(m => `
    <div class="col-md-6 col-lg-4">
      <article class="menu-item reveal">
        <img src="${m.img}" alt="${m.name}" loading="lazy" />
        <div class="menu-item-body">
          <div class="menu-item-header"><h3>${m.name}</h3><span class="menu-item-price">${m.price}</span></div>
          <p class="menu-item-desc">${m.desc}</p>
          <span class="menu-item-tag">${m.tag}</span>
        </div>
      </article>
    </div>`).join('');

  // Gallery
  document.getElementById('gallery-grid').innerHTML = gallery.map(src => `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="gallery-item reveal"><img src="${src}" alt="Nigerian dish" loading="lazy" /></div>
    </div>`).join('');

  // Mobile menu
  const toggle = document.getElementById('menu-toggle');
  const links = document.getElementById('nav-links');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.classList.remove('open');
  }));

  // Navbar scroll + active link
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#nav-links a');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    const y = window.scrollY + 100;
    sections.forEach(s => {
      const link = document.querySelector(`#nav-links a[href="#${s.id}"]`);
      if (link && y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });

  // Reveal on scroll
  const obs = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  // Reservation form
  const form = document.getElementById('reservation-form');
  const success = document.getElementById('form-success');
  document.getElementById('date').min = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('input[required], select[required]').forEach(f => {
      f.classList.toggle('error', !f.value.trim());
      if (!f.value.trim()) ok = false;
    });
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { email.classList.add('error'); ok = false; }
    if (phone.value && !/^[+]?[\d\s()-]{7,}$/.test(phone.value)) { phone.classList.add('error'); ok = false; }
    if (!ok) return;
    success.hidden = false;
    form.reset();
    setTimeout(() => success.hidden = true, 6000);
  });

  form.querySelectorAll('input, select').forEach(f => f.addEventListener('input', () => f.classList.remove('error')));

  document.getElementById('year').textContent = new Date().getFullYear();
});
