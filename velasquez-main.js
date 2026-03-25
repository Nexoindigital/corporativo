/**
 * ================================================================
 * CORPORATIVO VELÁSQUEZ CHAGOYA
 * main.js — Interacciones institucionales
 *
 * Módulos:
 *  1. Scroll Reveal  — Aparición discreta de secciones
 *  2. Navbar         — Estado al hacer scroll
 *  3. Menú móvil     — Hamburger funcional
 *  4. Scroll suave   — Compensación de navbar fijo
 *  5. Enlace activo  — Resalta el ítem del menú según sección visible
 * ================================================================
 */

'use strict';

/* ──────────────────────────────────────────────
   1. SCROLL REVEAL
────────────────────────────────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.10, rootMargin: '0px 0px -32px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ──────────────────────────────────────────────
   2. NAVBAR — Sombra al hacer scroll
────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const update = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ──────────────────────────────────────────────
   3. MENÚ MÓVIL
────────────────────────────────────────────── */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  const setOpen = (open) => {
    hamburger.classList.toggle('open', open);
    navLinks.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => {
    setOpen(!navLinks.classList.contains('open'));
  });

  // Cerrar al hacer clic en un enlace
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
  });

  // Cerrar al hacer clic fuera
  document.addEventListener('click', (e) => {
    if (
      navLinks.classList.contains('open') &&
      !hamburger.contains(e.target) &&
      !navLinks.contains(e.target)
    ) {
      setOpen(false);
    }
  });

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      setOpen(false);
      hamburger.focus();
    }
  });
}

/* ──────────────────────────────────────────────
   4. SCROLL SUAVE CON OFFSET DE NAVBAR
────────────────────────────────────────────── */
function initSmoothScroll() {
  const navbar = document.getElementById('navbar');

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;

      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();

      const offset = navbar ? navbar.offsetHeight : 70;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ──────────────────────────────────────────────
   5. ENLACE ACTIVO EN NAVBAR
   Resalta el ítem del menú correspondiente
   a la sección visible en pantalla.
────────────────────────────────────────────── */
function initActiveLinks() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const links    = document.querySelectorAll('.nav-links a[href^="#"]');

  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.style.color = matches
              ? 'rgba(212,175,82,0.90)'  /* --dorado-light */
              : '';
          });
        }
      });
    },
    {
      threshold: 0.30,
      rootMargin: '-70px 0px 0px 0px',
    }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ──────────────────────────────────────────────
   INIT
────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initActiveLinks();

  console.log(
    '%c⚖  Corporativo Velásquez Chagoya — Sitio listo',
    'color: #b8962e; font-size: 11px; font-weight: bold;'
  );
});
