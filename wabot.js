// WhatsApp chat bot: answers common questions on the page, then continues on WhatsApp.
(function () {
  var NUM = '917774051372';
  // Prices are read from the pricing cards so they can never disagree with the page
  function prices() {
    var out = ['Free: ₹0'];
    document.querySelectorAll('#pricing .plan, #pricing .girvi-plan').forEach(function (c) {
      var m = +c.querySelector('.price').dataset.m;
      if (m) out.push(c.querySelector('h3').textContent.replace(' plan', ' only') + ': ₹' + m.toLocaleString('en-IN') + ' / month');
    });
    return out.join('\n') + '\n\nPrices are + 18% GST. Yearly gives 2 months free.';
  }
  var QA = [
    ['What are the prices?', prices],
    ['Is there a free plan?', 'Yes. The Free plan is ₹0 forever: 1 device, up to 50 bills a month and 50 stock items.'],
    ['Which devices does it work on?', 'Android phones and tablets, the PosiFlow PSF11 billing machine and Windows PCs. iPhone and iPad are coming soon.'],
    ['Do you have Girvi Khata?', 'Yes. Girvi Khata has customer photo and signature, item photos, interest, part release and receipts. It is in Pro and above, or in the separate Girvi plan.'],
    ['Is my data safe and encrypted?', 'Yes. On Pro and above your data syncs to the cloud, so you can open your shop on any device. It is encrypted on the way (HTTPS) and in storage (AES-256), and only your shop\'s login can see it. The backup file on your device is encrypted too.'],
    ['Do you sell billing machines?', 'Yes. We sell billing machines (Android and Windows) and the CD 410 barcode label printer, set up with Sunaar Pro. See them in the Hardware section of this page, and ask us on WhatsApp for prices.'],
    ['Can I print labels and bills?', 'Yes. Bills print on A4 or 80mm thermal printers on every plan. Barcode label printing is in Pro and above.'],
    ['Can you move my old data?', 'Yes, on Pro and above. Export your stock, customers, girvi and old bills to Excel, and Sunaar Pro imports them.'],
    ['When can I get the app?', 'Sunaar Pro is getting ready to launch. Message us on WhatsApp to book a free demo.']
  ];
  var ICON = '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.7 1c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>';
  function el(tag, cls, text) { var e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; }

  var btn = el('button', 'wb-btn'); btn.type = 'button'; btn.innerHTML = ICON;
  btn.setAttribute('aria-label', 'Chat with Sunaar Pro'); btn.setAttribute('aria-expanded', 'false');
  var box = el('div', 'wb-box'); box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Sunaar Pro chat');
  var head = el('div', 'wb-head'), title = el('div', '');
  title.appendChild(el('b', '', 'Sunaar Pro')); title.appendChild(el('small', '', 'Automatic answers'));
  var close = el('button', 'wb-close', '×'); close.type = 'button'; close.setAttribute('aria-label', 'Close chat');
  head.appendChild(title); head.appendChild(close);
  var log = el('div', 'wb-log'); log.setAttribute('aria-live', 'polite');
  var chips = el('div', 'wb-chips');
  var form = el('form', 'wb-form'), input = el('input', ''), send = el('button', '', 'WhatsApp');
  input.placeholder = 'Type your own question'; input.setAttribute('aria-label', 'Your question'); send.type = 'submit';
  form.appendChild(input); form.appendChild(send);
  [head, log, chips, form].forEach(function (x) { box.appendChild(x); });
  log.appendChild(el('div', 'wb-msg', 'Namaste 🙏 Tap a question below for an instant answer, or type your own and we will reply on WhatsApp.'));

  QA.forEach(function (q) {
    var c = el('button', '', q[0]); c.type = 'button';
    c.onclick = function () {
      var me = el('div', 'wb-msg me', q[0]); log.appendChild(me);
      log.appendChild(el('div', 'wb-msg', typeof q[1] === 'function' ? q[1]() : q[1]));
      log.scrollTop = me.offsetTop - log.offsetTop - 8;
    };
    chips.appendChild(c);
  });
  form.onsubmit = function (e) {
    e.preventDefault();
    var t = input.value.trim();
    var url = 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(t ? 'Hello Sunaar Pro, ' + t : "Hello, I'd like to know more about Sunaar Pro.");
    if (!window.open(url, '_blank')) location.href = url;
    input.value = '';
  };
  function toggle(open) { box.hidden = !open; btn.setAttribute('aria-expanded', String(open)); if (!open) btn.focus({ preventScroll: true }); }
  btn.onclick = function () { toggle(box.hidden); };
  close.onclick = function () { toggle(false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) toggle(false); });
  document.body.appendChild(box); document.body.appendChild(btn);
})();
