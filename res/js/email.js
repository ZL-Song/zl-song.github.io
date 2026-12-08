/* copyright (c) 2022 Zilin Song */

/* Assemble email addresses from split data attributes to deter scrapers. */
function assembleEmails() {
  document.querySelectorAll('[data-email-user][data-email-domain]').forEach(el => {
    const email = el.dataset.emailUser + '@' + el.dataset.emailDomain;
    const span = document.createElement('span');
    span.textContent = email;
    el.appendChild(span);
  });
}

// run on first paint
document.addEventListener('DOMContentLoaded', () => {
  assembleEmails();
});