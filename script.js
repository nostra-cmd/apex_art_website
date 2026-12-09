
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent =
  new Date().getFullYear();

// APEX ART CONTACT DETAILS
const APEX_EMAIL = 'apexart@gmail.com';
const WHATSAPP_NUMBER = '263784777029';

const emailLink = document.getElementById('email-link');
const emailText = document.getElementById('email-text');

emailLink.href = `mailto:${APEX_EMAIL}`;
emailText.href = `mailto:${APEX_EMAIL}`;
emailText.textContent = APEX_EMAIL;

const whatsapp = document.getElementById('whatsapp-link');
whatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}`;
whatsapp.textContent = 'Chat on WhatsApp';
