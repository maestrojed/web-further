// Contact form: submit to Web3Forms in place. Without JS, the form still posts normally.
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var form = document.getElementById('contact-form');
  if (!form || !window.fetch) return;

  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');

  function show(msg, kind) {
    status.textContent = msg;
    status.className = 'form-status ' + kind;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    button.disabled = true;
    button.textContent = 'Sending…';
    show('', '');

    var data = Object.fromEntries(new FormData(form));

    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (res) { return res.json().then(function (body) { return { ok: res.ok, body: body }; }); })
      .then(function (r) {
        if (r.ok && r.body.success) {
          (window.dataLayer = window.dataLayer || []).push({ event: 'contact_form_submit', topic: data.topic });
          form.reset();
          show("Thanks. Your message is on its way, and I'll get back to you soon.", 'ok');
        } else {
          show((r.body && r.body.message) || 'Something went wrong. Please try again.', 'err');
        }
      })
      .catch(function () {
        show("Couldn't send right now. Please try again, or reach me on LinkedIn.", 'err');
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = 'Send message';
      });
  });
})();
