const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// CUSTOMISE THESE DETAILS BEFORE PUBLISHING:
const APEX_EMAIL = 'your-email@example.com';
const WHATSAPP_NUMBER = ''; // International format, digits only. Example: 263771234567
const emailLink = document.getElementById('email-link');
const emailText = document.getElementById('email-text');
emailLink.href = `mailto:${APEX_EMAIL}`;
emailText.href = `mailto:${APEX_EMAIL}`;
emailText.textContent = APEX_EMAIL;
if (WHATSAPP_NUMBER) {
  const whatsapp = document.getElementById('whatsapp-link');
  whatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  whatsapp.textContent = 'Chat on WhatsApp';
}