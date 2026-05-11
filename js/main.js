/**
 * main.js — Logique jQuery principale
 * Gère :
 *   1. Navbar sticky / menu mobile
 *   2. Mise en évidence du lien actif au scroll (Scrollspy)
 *   3. Animation des barres de compétences au scroll
 *   4. Accordéon Education
 *   5. Animation d'entrée des éléments (fade-in)
 *   6. Validation du formulaire de contact (exposée globalement pour React)
 */

$(function () {

  /* =========================================================
     1. NAVBAR — sticky + scrolled class
     ========================================================= */
  const $navbar = $('.navbar');

  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $navbar.addClass('scrolled');
    } else {
      $navbar.removeClass('scrolled');
    }
  });

  /* Menu burger mobile */
  $('#navToggle').on('click', function () {
    $('.nav-links').toggleClass('open');
  });

  /* Fermer le menu en cliquant sur un lien */
  $('.nav-links a').on('click', function () {
    $('.nav-links').removeClass('open');
  });


  /* =========================================================
     2. SCROLLSPY — lien actif selon la section visible
     ========================================================= */
  const $sections    = $('section[id], header[id]');
  const $navAnchors  = $('.nav-links a');

  $(window).on('scroll.spy', function () {
    const scrollPos = $(this).scrollTop() + 120; // offset navbar

    $sections.each(function () {
      const top    = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      const id     = $(this).attr('id');

      if (scrollPos >= top && scrollPos < bottom) {
        $navAnchors.removeClass('active');
        $navAnchors.filter('[href="#' + id + '"]').addClass('active');
      }
    });
  });


  /* =========================================================
     3. BARRES DE COMPÉTENCES — animation au scroll
     ========================================================= */
  let skillsAnimated = false;

  function animateSkills () {
    if (skillsAnimated) return;

    const sectionTop    = $('#skills').offset().top;
    const windowBottom  = $(window).scrollTop() + $(window).height();

    if (windowBottom > sectionTop + 100) {
      skillsAnimated = true;

      $('.skill-item').each(function () {
        const $item  = $(this);
        const level  = parseInt($item.data('level'), 10);

        /* Petite pause aléatoire pour un effet en cascade */
        const delay  = Math.random() * 300;

        setTimeout(function () {
          /* Anime la largeur de la barre */
          $item.find('.skill-fill').css('width', level + '%');
          /* Compte le pourcentage en incrémentation */
          $({ pct: 0 }).animate({ pct: level }, {
            duration: 1200,
            easing: 'swing',
            step: function () {
              $item.find('.skill-pct').text(Math.round(this.pct) + '%');
            },
            complete: function () {
              $item.find('.skill-pct').text(level + '%');
            }
          });
        }, delay);
      });
    }
  }

  $(window).on('scroll', animateSkills);
  animateSkills(); // appel initial si la section est déjà visible


  /* =========================================================
     4. ACCORDÉON EDUCATION
     ========================================================= */
  /* Ouvrir le premier par défaut */
  $('.acc-item').first().addClass('open').find('.acc-body').show();

  $('.acc-header').on('click', function () {
    const $item    = $(this).closest('.acc-item');
    const $body    = $item.find('.acc-body');
    const isOpen   = $item.hasClass('open');

    /* Fermer tous */
    $('.acc-item').removeClass('open').find('.acc-body').slideUp(300);

    /* Ouvrir le cliqué si était fermé */
    if (!isOpen) {
      $item.addClass('open');
      $body.slideDown(300);
    }
  });


  /* =========================================================
     5. ANIMATION D'ENTRÉE (Intersection Observer via jQuery)
     ========================================================= */
  /* On ajoute la classe .fade-in-el à tous les éléments cibles */
  $('.section-title, .about-grid, .skills-grid, .accordion, .contact-wrap')
    .addClass('fade-in-el');

  /* IntersectionObserver natif (plus performant que scroll) */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).addClass('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    $('.fade-in-el').each(function () {
      observer.observe(this);
    });
  } else {
    /* Fallback sans observer */
    $('.fade-in-el').addClass('visible');
  }

  /* CSS inline pour l'animation (compatible avec le fichier CSS) */
  $('<style>')
    .prop('type', 'text/css')
    .html(
      '.fade-in-el { opacity:0; transform:translateY(24px); transition:opacity .7s ease, transform .7s ease; }' +
      '.fade-in-el.visible { opacity:1; transform:translateY(0); }'
    )
    .appendTo('head');


  /* =========================================================
     6. VALIDATION FORMULAIRE — exposée globalement pour React
        React appellera window.validateCVForm(data)
        Retourne { valid: bool, errors: { name, email, message } }
     ========================================================= */

  /**
   * Valide un email simple (format basique RFC-compatible).
   * @param {string} email
   * @returns {boolean}
   */
  window.isValidEmail = function (email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($.trim(email));
  };

  /**
   * Valide les données du formulaire de contact.
   * @param {{ name: string, email: string, subject: string, message: string }} data
   * @returns {{ valid: boolean, errors: object }}
   */
  window.validateCVForm = function (data) {
    const errors = {};

    if (!$.trim(data.name)) {
      errors.name = 'Le nom est requis.';
    }
    if (!$.trim(data.email)) {
      errors.email = 'L\'email est requis.';
    } else if (!window.isValidEmail(data.email)) {
      errors.email = 'Adresse email invalide.';
    }
    if (!$.trim(data.subject)) {
      errors.subject = 'Le sujet est requis.';
    }
    if (!$.trim(data.message)) {
      errors.message = 'Le message est requis.';
    } else if ($.trim(data.message).length < 20) {
      errors.message = 'Le message doit contenir au moins 20 caractères.';
    }

    return { valid: Object.keys(errors).length === 0, errors };
  };


  /* =========================================================
     7. SMOOTH SCROLL pour les ancres (polyfill jQuery)
     ========================================================= */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: target.offset().top - 70 }, 600, 'swing');
    }
  });


  /* =========================================================
     8. PHOTO DE PROFIL — génère un fallback canvas si absente
     ========================================================= */
  $('#profileImg').on('error', function () {
    /* Crée un canvas avec les initiales "AD" comme fallback */
    const canvas  = document.createElement('canvas');
    canvas.width  = 260;
    canvas.height = 260;
    const ctx     = canvas.getContext('2d');

    /* Fond dégradé */
    const grad = ctx.createLinearGradient(0, 0, 260, 260);
    grad.addColorStop(0, '#1a1a1a');
    grad.addColorStop(1, '#2e2e2e');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(130, 130, 130, 0, Math.PI * 2);
    ctx.fill();

    /* Initiales */
    ctx.font = 'bold 72px DM Serif Display, Georgia, serif';
    ctx.fillStyle = '#c9a84c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RE', 130, 130);

    $(this).attr('src', canvas.toDataURL());
  });

}); // fin document.ready
