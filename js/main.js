/* EVR SERVIS — main.js */
document.addEventListener('DOMContentLoaded', () => {

  /* ── navbar scroll ── */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => navbar?.classList.toggle('scrolled', scrollY > 50));

  /* ── hamburger ── */
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');
  burger?.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks?.classList.toggle('open');
  });
  navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger?.classList.remove('open');
    navLinks.classList.remove('open');
  }));

  /* ── active nav link ── */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page || (page === '' && a.getAttribute('href') === 'index.html'))
      a.classList.add('active');
  });

  /* ── scroll animations ── */
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 70);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.aos').forEach(el => obs.observe(el));

  /* ── filter tabs ── */
  document.querySelectorAll('.ftab').forEach(tab => {
    tab.addEventListener('click', function () {
      this.closest('.filter-tabs')?.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      const f = this.dataset.filter;
      document.querySelectorAll('[data-cat]').forEach(card => {
        const show = f === 'all' || card.dataset.cat === f;
        card.style.transition = 'opacity .3s, transform .3s';
        if (show) {
          card.style.display = '';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 10);
        } else {
          card.style.opacity = '0'; card.style.transform = 'scale(.95)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });

  /* ── counter ── */
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObs.unobserve(e.target);
      }
    });
  }, { threshold: .5 });
  document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

  function animateCounter(el) {
    const target = +el.dataset.count;
    const suf = el.dataset.suf || '';
    const dur = 2000;
    const step = target / (dur / 16);
    let cur = 0;
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = Math.floor(cur) + suf;
    }, 16);
  }

  /* ── parallax hero grid ── */
  const hgrid = document.querySelector('.hero-grid');
  if (hgrid) window.addEventListener('scroll', () => {
    hgrid.style.transform = `translateY(${scrollY * .28}px)`;
  });

  /* ── modal ── */
  window.openModal = data => {
    const o = document.getElementById('modal');
    if (!o) return;
    o.querySelector('#m-name').textContent = data.name || '';
    o.querySelector('#m-type').textContent = data.type || '';
    o.querySelector('#m-desc').textContent = data.desc || '';
    const si = o.querySelector('#m-specs');
    if (si && data.specs) si.innerHTML = data.specs.map(s =>
      `<div class="spec-item"><div class="spec-label">${s[0]}</div><div class="spec-value">${s[1]}</div></div>`
    ).join('');
    const imgSec = o.querySelector('.modal-img-sec');
    if (imgSec) {
      imgSec.innerHTML = `<img id="m-img" src="${data.img || ''}" alt="${data.name || ''}" style="width:100%;height:100%;object-fit:cover;min-height:320px">`;
    }
    o.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  window.closeModal = () => {
    document.getElementById('modal')?.classList.remove('open');
    document.body.style.overflow = '';
  };
  document.getElementById('modal')?.addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });

  /* ── lightbox ── */
  window.openLB = (src, cap) => {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.querySelector('img').src = src;
    lb.querySelector('.lb-cap').textContent = cap || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  window.closeLB = () => {
    document.getElementById('lightbox')?.classList.remove('open');
    document.body.style.overflow = '';
  };
  document.getElementById('lightbox')?.addEventListener('click', e => { if (e.target.id === 'lightbox') closeLB(); });

  /* ── contact form ── */
  document.getElementById('contact-form')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const nombre   = this.nombre?.value.trim();
    const telefono = this.telefono?.value.trim();
    const email    = this.email?.value.trim();
    if (!nombre || !telefono || !email) {
      showAlert('Por favor completa todos los campos requeridos.', 'error');
      return;
    }
    document.getElementById('form-wrap').style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
  });

  function showAlert(msg) {
    let al = document.getElementById('form-alert');
    if (!al) {
      al = document.createElement('div');
      al.id = 'form-alert';
      document.getElementById('contact-form')?.prepend(al);
    }
    al.textContent = msg;
    al.style.cssText = `background:rgba(255,62,62,.1);border:1px solid rgba(255,62,62,.3);padding:10px 14px;border-radius:2px;margin-bottom:1rem;font-family:var(--font-head);font-size:.85rem;color:#FF6B6B`;
    setTimeout(() => al.remove(), 4000);
  }

  /* ── botón regresar atrás ── */
  // Solo aparece si hay historial para regresar (no es la primera página visitada)
  if (history.length > 1) {
    const backBtn = document.createElement('button');
    backBtn.id = 'back-btn';
    backBtn.setAttribute('aria-label', 'Regresar');
    backBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
           stroke-linecap="round" stroke-linejoin="round" width="20" height="20">
        <polyline points="15 18 9 12 15 6"/>
      </svg>`;
    backBtn.style.cssText = `
      position: fixed;
      bottom: 7.6rem;
      right: 1.8rem;
      z-index: 998;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1.5px solid rgba(26,76,139,.25);
      cursor: pointer;
      background: #fff;
      color: #1A4C8B;
      box-shadow: 0 2px 14px rgba(26,76,139,.15);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background .2s, box-shadow .2s, transform .15s;
    `;
    document.body.appendChild(backBtn);

    backBtn.addEventListener('click', () => history.back());

    backBtn.addEventListener('mouseenter', () => {
      backBtn.style.background  = '#1A4C8B';
      backBtn.style.color       = '#fff';
      backBtn.style.boxShadow   = '0 4px 22px rgba(26,76,139,.35)';
      backBtn.style.transform   = 'scale(1.08)';
    });
    backBtn.addEventListener('mouseleave', () => {
      backBtn.style.background  = '#fff';
      backBtn.style.color       = '#1A4C8B';
      backBtn.style.boxShadow   = '0 2px 14px rgba(26,76,139,.15)';
      backBtn.style.transform   = 'scale(1)';
    });
  }

  /* ── video modal ── */
  document.querySelectorAll('.video-thumb').forEach(thumb => {
    thumb.addEventListener('click', function () {
      const src = this.dataset.video;
      if (!src) return;
      const el = document.createElement('div');
      el.className = 'modal-overlay open';
      el.style.cssText = 'z-index:10000';
      el.innerHTML = `
        <div style="max-width:880px;width:100%;background:var(--dark2);border:var(--border-gold);border-radius:4px;overflow:hidden">
          <div style="display:flex;justify-content:flex-end;padding:.8rem">
            <button onclick="this.closest('.modal-overlay').remove();document.body.style.overflow=''"
              class="modal-close" style="cursor:pointer">✕</button>
          </div>
          <video src="${src}" controls autoplay style="width:100%;display:block;max-height:70vh"></video>
        </div>`;
      document.body.appendChild(el);
      document.body.style.overflow = 'hidden';
    });
  });

});