document.addEventListener('DOMContentLoaded', function () {

  /* ── 1. LOADING SCREEN ── */
  var loader     = document.getElementById('loader');
  var loaderFill = document.getElementById('loaderFill');
  var loaderText = document.querySelector('.loader-text');
  var progress   = 0;

  var messages = ['Initializing...', 'Loading assets...', 'Almost ready...', 'Welcome!'];
  var msgIndex = 0;

  var loaderInterval = setInterval(function () {
    progress += Math.random() * 18 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderInterval);
      loaderText.textContent = 'Welcome!';
      setTimeout(function () {
        loader.classList.add('hide');
      }, 400);
    } else {
      msgIndex = Math.floor((progress / 100) * messages.length);
      if (messages[msgIndex]) loaderText.textContent = messages[msgIndex];
    }
    loaderFill.style.width = progress + '%';
  }, 80);


  /* ── 2. MOBILE NAV TOGGLE ── */
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });


  /* ── 3. NAVBAR SCROLL + ACTIVE LINK ── */
  var navbar   = document.getElementById('navbar');
  var sections = document.querySelectorAll('section[id]');
  var navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  });

  function updateActiveLink() {
    var current = '';
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 140) {
        current = sec.getAttribute('id');
      }
    });
    navItems.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  updateActiveLink();


  /* ── 4. SCROLL REVEAL ── */
  var revealEls = document.querySelectorAll('.reveal');

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('show');

      entry.target.querySelectorAll('.skill-fill').forEach(function (bar) {
        setTimeout(function () {
          bar.style.transform = 'scaleX(' + bar.dataset.w + ')';
        }, 300);
      });

      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealEls.forEach(function (el) { revealObserver.observe(el); });


  /* ── 5. TYPED ROLE TEXT ── */
  var roles = ['Web Developer', 'UI Designer', 'HCI Enthusiast', 'IT Student'];
  var roleEl = document.getElementById('typeRole');
  var rIdx = 0;
  var cIdx = 0;
  var deleting = false;
  var delay = 120;

  function typeRole() {
    var current = roles[rIdx];
    if (!deleting) {
      roleEl.textContent = '> ' + current.substring(0, cIdx + 1);
      cIdx++;
      if (cIdx === current.length) {
        deleting = true;
        delay = 1800;
      } else {
        delay = 120;
      }
    } else {
      roleEl.textContent = '> ' + current.substring(0, cIdx - 1);
      cIdx--;
      if (cIdx === 0) {
        deleting = false;
        rIdx = (rIdx + 1) % roles.length;
        delay = 400;
      } else {
        delay = 60;
      }
    }
    setTimeout(typeRole, delay);
  }

  setTimeout(typeRole, 2000);


  /* ── 6. CONTACT FORM ── */
  var form      = document.getElementById('contactForm');
  var submitBtn = document.getElementById('submitBtn');
  var successEl = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btnSpan = submitBtn.querySelector('span');
      btnSpan.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(function () {
        successEl.style.display = 'block';
        form.reset();
        btnSpan.textContent = 'Send Message';
        submitBtn.disabled = false;
        setTimeout(function () {
          successEl.style.display = 'none';
        }, 4000);
      }, 1200);
    });
  }


  /* ── 7. SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });


  /* ── 8. FOOTER YEAR ── */
  var footCopy = document.getElementById('footCopy');
  if (footCopy) {
    footCopy.textContent =
      'Copyright ' + new Date().getFullYear() +
      ' Untalan, Dirk Kazumi — ITE 399 Final Project';
  }


  /* ── 9. PROJECT ITEM HOVER GLOW ── */
  document.querySelectorAll('.proj-item').forEach(function (item) {
    item.addEventListener('mouseenter', function () {
      item.style.paddingLeft = '0.5rem';
      item.style.transition = 'padding 0.2s ease';
    });
    item.addEventListener('mouseleave', function () {
      item.style.paddingLeft = '';
    });
  });

});