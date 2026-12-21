// Shorefox Partners - small site behaviours
(function () {
  // Hero video: respect reduced-motion preferences
  var video = document.getElementById('hero-video');
  if (video && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    try { video.pause(); } catch (e) {}
  }

  // Contact form: compose an email in the visitor's mail app
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = form.querySelector('#first-name').value.trim();
    var last = form.querySelector('#last-name').value.trim();
    var email = form.querySelector('#email');
    var message = form.querySelector('#message').value.trim();
    var note = document.getElementById('form-note');

    if (!email.value.trim() || !email.checkValidity()) {
      email.focus();
      if (note) note.textContent = 'Please enter a valid email address.';
      return;
    }

    var name = (first + ' ' + last).trim();
    var subject = 'Website enquiry' + (name ? ' from ' + name : '');
    var body = [
      'Name: ' + (name || '-'),
      'Email: ' + email.value.trim(),
      '',
      message || ''
    ].join('\r\n');

    window.location.href = 'mailto:robert@shorefoxpartners.com' +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    if (note) note.textContent = 'Your email app should now open with the message ready to send.';
  });
})();
