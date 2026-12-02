(function () {
  var button = document.querySelector('[data-menu-button]');
  var nav = document.querySelector('[data-site-nav]');
  if (button && nav) {
    button.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
    });
  }

  var form = document.querySelector('[data-lead-form]');
  if (!form) return;
  var status = form.querySelector('[data-form-status]');
  var submit = form.querySelector('button[type=submit]');
  var photoInput = form.querySelector('[data-photos]');
  var FIELDS = ['name', 'email', 'phone', 'city', 'service', 'timeline', 'message', 'page', 'company_website'];

  function setStatus(msg, kind) {
    status.textContent = msg || '';
    status.className = 'form-status' + (kind ? ' ' + kind : '');
  }

  if (new URLSearchParams(location.search).get('error')) {
    setStatus('Your request did not go through. Please check the form and send it again.', 'error');
  }

  if (photoInput) {
    photoInput.addEventListener('change', function () {
      var n = photoInput.files ? photoInput.files.length : 0;
      if (n > 4) setStatus('Only the first 4 photos will be sent.', 'error');
      else if (n) setStatus(n + (n === 1 ? ' photo' : ' photos') + ' ready to send.', 'ok');
      else setStatus('');
    });
  }

  function encode(img, max, quality) {
    var scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    var c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * scale);
    c.height = Math.round(img.naturalHeight * scale);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', quality);
  }

  function shrink(file) {
    return new Promise(function (resolve) {
      if (!/^image\//.test(file.type)) return resolve(null);
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var data = encode(img, 1600, 0.78);
        if (data.length > 1100000) data = encode(img, 1280, 0.6);
        URL.revokeObjectURL(url);
        resolve(data.length > 1150000 ? null : { name: file.name.replace(/\.[^.]+$/, '') + '.jpg', data: data });
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(null); };
      img.src = url;
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(form);
    var payload = {};
    FIELDS.forEach(function (k) { payload[k] = String(fd.get(k) || '').trim(); });
    if (!payload.name || !payload.email || !payload.message) {
      setStatus('Add your name, email and repair list, then send again.', 'error');
      return;
    }
    var label = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Sending...';
    var files = photoInput && photoInput.files ? Array.prototype.slice.call(photoInput.files, 0, 4) : [];
    setStatus(files.length ? 'Preparing photos...' : '');

    Promise.all(files.map(shrink)).then(function (photos) {
      payload.photos = photos.filter(Boolean);
      return fetch(form.getAttribute('action'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok && j.ok) { window.location.href = '/thank-you/'; return; }
        throw new Error(j.error || 'Your request did not go through. Please try again.');
      });
    }).catch(function (err) {
      var msg = err && err.message && !/fetch|network|load/i.test(err.message) ? err.message : 'Connection problem. Check your signal and send again.';
      setStatus(msg, 'error');
      submit.disabled = false;
      submit.textContent = label;
    });
  });
})();
