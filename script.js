(function () {
  'use strict';

  /* ---------- PORTFOLIO DATA ----------
     Add real work by pushing objects here. Put images in /assets/ and set
     media to e.g. "assets/my-poster.webp". Videos: set video:true and use an .mp4 path.
     Entries with placeholder:true render as "Your work here" tiles.
     Delete the placeholder lines as you add real projects. */
  var PROJECTS = [
    { category: 'Illustration', title: 'Your work here', desc: 'Replace with a finished illustration: add an image, title and short description.', placeholder: true },
    { category: "Children's Book Artwork", title: "Tino's Loud Thought", desc: 'A story about big feelings and brave ideas. Written and illustrated by Munyaradzi N Butau.', media: 'tinos-loud-thought.webp', alt: "Cover of Tino's Loud Thought: a smiling boy running up a grassy hill holding the string of a yellow kite" },
    { category: 'Explainer Videos', title: 'Your work here', desc: 'Add an .mp4 or poster frame of an explainer you have produced.', placeholder: true },
    { category: 'Graphic Design', title: 'Your work here', desc: 'Posters, invitations, brand assets.', placeholder: true },
    { category: 'Illustration', title: 'Your work here', desc: 'Another illustration slot.', placeholder: true }
    /* Example real entry:
    { category: 'Illustration', title: 'Project name', desc: 'One-line description.', media: 'project.webp', alt: 'Describe the image', details: 'Client, year, tools' }
    */
  ];


  var EMAIL = 'apexart@gmail.com', WA = '263784777029';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var grid = $('#grid');

  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : t; return d.innerHTML; }

  function render() {
    grid.innerHTML = PROJECTS.map(function (p) {
      var media = '';
      if (p.media && p.video) media = '<video src="' + esc(p.media) + '" muted loop playsinline preload="none" aria-label="' + esc(p.alt || p.title) + '"></video>';
      else if (p.media) media = '<img src="' + esc(p.media) + '" alt="' + esc(p.alt || p.title) + '" loading="lazy" decoding="async">';
      else media = '<span class="ph" aria-hidden="true">' + esc(p.category.charAt(0)) + '</span>';
      return '<article class="tile reveal" data-cat="' + esc(p.category) + '">' + media +
        '<div><small>' + esc(p.category) + '</small><h3>' + esc(p.title) + '</h3><p>' + esc(p.desc) +
        (p.details ? ' <br>' + esc(p.details) : '') + '</p></div></article>';
    }).join('');
    observe();
  }

  /* ---------- FILTERS ---------- */
  document.querySelectorAll('.filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.filters button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var f = b.getAttribute('data-f');
      grid.querySelectorAll('.tile').forEach(function (t) {
        t.classList.toggle('hide', f !== 'all' && t.getAttribute('data-cat') !== f);
      });
    });
  });

  /* ---------- MOBILE MENU ---------- */
  var burger = $('.burger'), menu = $('#menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- SCROLL REVEAL ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function observe() {
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });
  }

  /* ---------- ENQUIRY FORM (no backend: opens email or WhatsApp with the message filled in) ---------- */
  var form = $('#enq'), via = 'mail';
  form.querySelectorAll('button[type=submit]').forEach(function (b) {
    b.addEventListener('click', function () { via = b.getAttribute('data-via'); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var body = 'Hello Apex Art,\n\nName: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\nService: ' + d.get('service') + '\n\n' + d.get('msg');
    if (via === 'wa') window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(body), '_blank', 'noopener');
    else window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Project enquiry: ' + d.get('service')) + '&body=' + encodeURIComponent(body);
  });

  /* keyboard browsing: left/right arrows scroll between portfolio filters */
  var fb=[].slice.call(document.querySelectorAll('.filters button'));
  document.querySelector('.filters').addEventListener('keydown',function(e){var i=fb.indexOf(document.activeElement);if(i<0)return;if(e.key==='ArrowRight'){fb[(i+1)%fb.length].focus();}if(e.key==='ArrowLeft'){fb[(i-1+fb.length)%fb.length].focus();}});
  $('#yr').textContent = new Date().getFullYear();
  render();
  observe();
})();
