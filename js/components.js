/* EVR SERVIS — components.js  (navbar + footer + modal + whatsapp inyectados) */

const BASE = '';   // si subes a subcarpeta cambia a '/EVRservis-sistemas-automaticos'

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAVBAR ── */
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.innerHTML = `
    <div class="nav-wrap">
      <a href="${BASE}index.html" class="logo">
        <div class="logo-hex">EVR</div>
        <div class="logo-text">
          <span class="logo-name">SERVICIOS EVR SAC</span>
          <span class="logo-sub">Sistemas Automáticos</span>
        </div>
      </a>
      <ul class="nav-links">
        <li><a href="${BASE}index.html">Inicio</a></li>
        <li><a href="${BASE}puertas.html">Puertas</a></li>
        <li><a href="${BASE}paneles.html">Paneles</a></li>
        <li><a href="${BASE}motores.html">Motores</a></li>
        <li><a href="${BASE}galeria.html">Galería</a></li>
        <li><a href="https://wa.me/51927764442?text=Hola%20Servicios%20EVR%20SAC%2C%20quiero%20una%20cotizaci%C3%B3n" class="nav-cta" target="_blank" rel="noopener">Cotizar</a></li>
      </ul>
      <button class="burger" aria-label="Menú">
        <span></span><span></span><span></span>
      </button>
    </div>`;
  document.body.prepend(nav);

  /* ── WHATSAPP FAB ── */
  const wa = document.createElement('a');
  wa.href = 'https://wa.me/51927764442?text=Hola%20Servicios%20EVR%20SAC%2C%20quiero%20una%20cotizaci%C3%B3n';
  wa.target = '_blank'; wa.rel = 'noopener'; wa.className = 'wa-fab'; wa.title = 'WhatsApp';
  wa.innerHTML = `
    <span class="wa-label">¡Cotiza ahora!</span>
    <div class="wa-btn">
      <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    </div>`;
  document.body.appendChild(wa);

  /* ── MODAL ── */
  const modal = document.createElement('div');
  modal.className = 'modal-overlay'; modal.id = 'modal';
  modal.innerHTML = `
    <div class="modal-box">
      <div class="modal-head">
        <div>
          <div class="modal-name" id="m-name"></div>
          <div class="modal-type" id="m-type"></div>
        </div>
        <button class="modal-close" onclick="closeModal()">✕</button>
      </div>
      <div class="modal-body">
        <div class="modal-img-sec">
          <img id="m-img" src="" alt="" style="width:100%;height:100%;object-fit:cover;min-height:320px"
               onerror="this.parentElement.innerHTML='<div style=\\'display:flex;align-items:center;justify-content:center;height:100%;min-height:320px;color:var(--steel);font-family:var(--font-head);font-size:.75rem;letter-spacing:2px\\'>IMAGEN NO DISPONIBLE</div>'">
        </div>
        <div class="modal-info">
          <p class="modal-desc" id="m-desc"></p>
          <div class="motor-specs" id="m-specs"></div>
          <a href="https://wa.me/51927764442?text=Hola%20Servicios%20EVR%20SAC%2C%20quiero%20una%20cotizaci%C3%B3n" class="btn btn-primary" onclick="closeModal()" target="_blank" rel="noopener" style="margin-top:1rem;width:100%;justify-content:center">
            SOLICITAR COTIZACIÓN
          </a>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);

  /* ── LIGHTBOX ── */
  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.innerHTML = `
    <img src="" alt="">
    <p class="lb-cap"></p>
    <button class="lb-close" onclick="closeLB()">✕</button>`;
  document.body.appendChild(lb);

  /* ── FOOTER ── */
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">

        <div class="footer-brand">
          <a href="${BASE}index.html" class="logo" style="margin-bottom:.9rem;display:inline-flex">
            <div class="logo-hex">EVR</div>
            <div class="logo-text">
              <span class="logo-name">SERVICIOS EVR SAC</span>
              <span class="logo-sub">Sistemas Automáticos</span>
            </div>
          </a>
          <p>Especialistas en sistemas de acceso automatizado. Puertas seccionales, paneles de acero galvanizado y motorización inteligente para el hogar y la industria.</p>
          <div class="footer-social">
            <a href="https://www.facebook.com/puertasdegaraj" class="soc-btn" title="Facebook" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@puertasautomaticasevrsac" class="soc-btn" title="TikTok" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.54V6.78a4.85 4.85 0 01-1.07-.09z"/></svg>
            </a>
            <a href="tel:+51927764442" class="soc-btn" title="Llamar">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 class="footer-col-title">Productos</h4>
          <ul class="footer-links">
            <li><a href="${BASE}puertas.html">Puertas Seccionales</a></li>
            <li><a href="${BASE}puertas.html">Puertas Residenciales</a></li>
            <li><a href="${BASE}puertas.html">Puertas Industriales</a></li>
            <li><a href="${BASE}paneles.html">Paneles de Acero</a></li>
            <li><a href="${BASE}paneles.html">Paneles Texturados</a></li>
            <li><a href="${BASE}paneles.html">Paneles Lisos</a></li>
            <li><a href="${BASE}paneles.html">Paneles Premium</a></li>
            <li><a href="${BASE}motores.html">Motores Automáticos</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-col-title">Empresa</h4>
          <ul class="footer-links">
            <li><a href="${BASE}index.html">Nosotros</a></li>
            <li><a href="${BASE}galeria.html">Galería</a></li>
            <li><a href="${BASE}index.html">Certificaciones</a></li>
            <li><a href="https://wa.me/51927764442?text=Hola%20Servicios%20EVR%20SAC%2C%20quiero%20contactarlos" target="_blank" rel="noopener">Contacto</a></li>
            <li><a href="https://wa.me/51927764442?text=Hola%20Servicios%20EVR%20SAC%2C%20quiero%20una%20cotizaci%C3%B3n" target="_blank" rel="noopener">Cotización</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-col-title">Contacto</h4>
          <ul class="footer-links" style="gap:1rem">
            <li style="display:flex;flex-direction:column;gap:2px">
              <span style="color:var(--gold);font-size:.62rem;letter-spacing:2px;text-transform:uppercase;font-family:var(--font-head);font-weight:600">Teléfono / WhatsApp</span>
              <a href="tel:+51927764442" style="color:var(--steel-light)!important">+51 927 764 442</a>
            </li>
            <li style="display:flex;flex-direction:column;gap:2px">
              <span style="color:var(--gold);font-size:.62rem;letter-spacing:2px;text-transform:uppercase;font-family:var(--font-head);font-weight:600">Email</span>
              <a href="mailto:evrsac4686@gmail.com" style="color:var(--steel-light)!important;font-size:.82rem">evrsac4686@gmail.com</a>
            </li>
            <li style="display:flex;flex-direction:column;gap:2px">
              <span style="color:var(--gold);font-size:.62rem;letter-spacing:2px;text-transform:uppercase;font-family:var(--font-head);font-weight:600">Dirección</span>
              <a href="https://www.google.com/maps/place/Servicios+EVR+SAC+puertas+garaje+cusco/@-13.5431798,-71.8993038,18z/data=!3m1!4b1!4m6!3m5!1s0x916e7f00209daf85:0xfbd37cea9c0bddac!8m2!3d-13.5431824!4d-71.8980163!16s%2Fg%2F11z4spx7k8?hl=es&entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D"
                 target="_blank" rel="noopener"
                 style="color:var(--steel)!important;font-size:.83rem;text-decoration:underline;text-underline-offset:3px">
                📍 Ver en Google Maps
              </a>
            </li>
          </ul>

          <!-- Mapa embebido -->
          <div style="margin-top:1.2rem;border-radius:8px;overflow:hidden;border:1px solid rgba(26,76,139,.25)">
            <iframe
              src="https://maps.google.com/maps?q=-13.5431824,-71.8980163&z=18&hl=es&output=embed"
              width="100%"
              height="200"
              style="border:0;display:block"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Ubicación Servicios EVR SAC">
            </iframe>
          </div>
        </div>

      </div>
      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} Servicios EVR SAC — Sistemas Automáticos. Todos los derechos reservados.</p>
        <div class="footer-bottom-links">
          <a href="#">Privacidad</a>
          <a href="https://wa.me/51927764442?text=Hola%20Servicios%20EVR%20SAC%2C%20necesito%20soporte" target="_blank" rel="noopener">Soporte</a>
        </div>
      </div>
    </div>`;
  document.body.appendChild(footer);
});