/* =================================================================
   LE NOYAU DE LA VIE — JavaScript principal (vanilla, sans dépendance)
   -----------------------------------------------------------------
   1. Header collant (ombre au scroll)
   2. Menu mobile (ouverture / fermeture accessible)
   3. Apparition douce des sections au défilement
   4. Surlignage du lien de navigation actif
   5. FAQ (accordéon : une question ouverte à la fois)
   6. Compteurs des chiffres clés
   7. Validation & envoi du formulaire de contact
   8. Année courante dans le footer
   ================================================================= */

(function () {
  'use strict';

  /* ---------- 1. Header collant ---------- */
  const header = document.getElementById('site-header');

  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  }
  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  /* ---------- 2. Menu mobile ---------- */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('menu-mobile');

  function setMenu(open) {
    if (!burger || !mobileMenu) return;
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    mobileMenu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      setMenu(mobileMenu.hidden);
    });

    // Ferme le menu quand on clique sur un lien
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    // Ferme le menu avec la touche Échap
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        setMenu(false);
        burger.focus();
      }
    });

    // Repasse en mode desktop si la fenêtre s'élargit
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  /* ---------- 3. Apparition des sections ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // une seule animation par élément
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealElements.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // Repli : sans IntersectionObserver, on affiche tout immédiatement
    revealElements.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 4. Lien de navigation actif ---------- */
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle(
            'is-active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { spyObserver.observe(section); });
  }

  /* ---------- 5. FAQ : une seule question ouverte à la fois ---------- */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));

  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- 6. Compteurs des chiffres clés ---------- */
  const stats = document.querySelectorAll('.stat-value[data-count]');

  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out
      const value = target * eased;
      el.textContent = value.toFixed(decimals).replace('.', ',') + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window && stats.length) {
    const statsObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(function (el) { statsObserver.observe(el); });
  }

  /* ---------- 7. Formulaire de contact ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  // Retire le message d'erreur dès que l'utilisateur corrige un champ
  function clearError(field) {
    const wrap = field.closest('.form-field');
    if (!wrap) return;
    wrap.classList.remove('has-error');
    const error = wrap.querySelector('.field-error');
    if (error) error.hidden = true;
  }

  function showError(field) {
    const wrap = field.closest('.form-field');
    if (!wrap) return;
    wrap.classList.add('has-error');
    const error = wrap.querySelector('.field-error');
    if (error) error.hidden = false;
  }

  function isValid(field) {
    if (field.type === 'checkbox') return field.checked;
    if (field.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(field.value.trim());
    if (field.id === 'message') return field.value.trim().length >= 10;
    return field.value.trim().length > 0;
  }

  if (form) {
    const requiredFields = Array.from(form.querySelectorAll('[required]'));

    requiredFields.forEach(function (field) {
      field.addEventListener('input', function () {
        if (isValid(field)) clearError(field);
      });
      field.addEventListener('change', function () {
        if (isValid(field)) clearError(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      let firstInvalid = null;
      requiredFields.forEach(function (field) {
        if (isValid(field)) {
          clearError(field);
        } else {
          showError(field);
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (firstInvalid) {
        status.textContent = 'Il manque quelques informations — j\'ai surligné les champs concernés.';
        status.className = 'form-status is-error';
        firstInvalid.focus();
        return;
      }

      /* ------------------------------------------------------------------
         ENVOI RÉEL :
         Décommentez ci-dessous et renseignez votre endpoint (Formspree,
         Netlify Forms, Getform, votre propre API…). Le site fonctionne
         déjà pour la démonstration avec l'affichage de confirmation.
      ------------------------------------------------------------------
      const data = new FormData(form);
      fetch('https://formspree.io/f/VOTRE_ID', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('Échec');
          form.reset();
          status.textContent = 'Merci, votre message est bien parti. Je vous réponds sous 24 h ouvrées.';
          status.className = 'form-status is-success';
        })
        .catch(function () {
          status.textContent = 'Votre message n\'a pas pu être envoyé. Écrivez-moi directement à bonjour@le-noyau-de-la-vie.fr';
          status.className = 'form-status is-error';
        });
      ------------------------------------------------------------------ */

      // Version de démonstration (à remplacer par l'appel fetch ci-dessus)
      status.textContent = 'Merci ' + form.prenom.value + ', votre message est bien reçu. Je vous réponds sous 24 h ouvrées.';
      status.className = 'form-status is-success';
      form.reset();
      status.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- 8. Année courante ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
