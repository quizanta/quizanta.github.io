// The ads of the browser quiz (Google AdSense). Switched off: with an empty client nothing is asked from Google and nothing shows.
// How to switch them on: QuizGame\store\web-ads.md. To see where they go without real ads: open the page with ?ads=test
(function () {
  var CONFIG = {
    client: '',                          // ca-pub-XXXXXXXXXXXXXXXX, after Google has approved the site
    slots: { home: '', result: '' }      // the number of each ad unit; an empty one shows nothing
  };
  var test = /[?&]ads=test\b/.test(location.search), on = /^ca-pub-\d{16}$/.test(CONFIG.client), loaded = false;

  function load() {
    if (loaded) return;
    loaded = true;
    // Google's own consent message (AdSense > Privacy & messaging) comes with this script, before any ad.
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CONFIG.client;
    document.head.appendChild(s);
  }

  window.Ads = {
    // Fills <div class="ad" data-ad="home">. Only on the first screen and the result, never next to the answers:
    // accidental clicks can cost the AdSense account.
    show: function (name) {
      var box = document.querySelector('[data-ad="' + name + '"]');
      if (!box || !(test || on && CONFIG.slots[name])) return;
      box.hidden = false;
      box.innerHTML = '<small>Διαφήμιση</small>';
      if (test) {
        box.insertAdjacentHTML('beforeend', '<div class="ad-test">Θέση διαφήμισης: ' + name + '</div>');
        return;
      }
      load();
      var ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'block';
      ins.setAttribute('data-ad-client', CONFIG.client);
      ins.setAttribute('data-ad-slot', CONFIG.slots[name]);
      ins.setAttribute('data-ad-format', 'auto');
      ins.setAttribute('data-full-width-responsive', 'true');
      box.appendChild(ins);
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { box.hidden = true; }
    }
  };

  // The law wants a way to change your mind about consent: the link in the footer shows only when ads are on.
  var link = document.getElementById('consent');
  if (link && (on || test)) {
    link.hidden = false;
    link.addEventListener('click', function () {
      window.googlefc = window.googlefc || {};
      googlefc.callbackQueue = googlefc.callbackQueue || [];
      googlefc.callbackQueue.push(function () { googlefc.showRevocationMessage(); });
    });
  }
})();
