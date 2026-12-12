/*! COD office-locator loader. Reads data-key from its own <script> tag and loads the widget. */
(function () {
  try {
    var s = document.currentScript;
    if (!s || !s.getAttribute || !s.getAttribute("data-key")) {
      var all = document.querySelectorAll('script[src*="cod-widget"]');
      for (var i = 0; i < all.length; i++) {
        if (all[i].getAttribute("data-key")) { s = all[i]; break; }
        if (!s) s = all[i];
      }
    }
    var key = s && s.getAttribute ? (s.getAttribute("data-key") || "") : "";
    if (!key) {
      var m = s && s.src ? /[?&]k=([^&]+)/.exec(s.src) : null;
      if (m) key = decodeURIComponent(m[1]);
    }
    if (!key || !/^pk_[A-Za-z0-9_-]+$/.test(key)) return;
    if (window.__codOfficesLoader === key) return;
    if (document.querySelector('script[data-cod-widget]')) return;
    window.__codOfficesLoader = key;
    var w = document.createElement("script");
    w.src = "https://cod-platform-wheat.vercel.app/widget/offices.js?k=" + encodeURIComponent(key);
    w.async = true;
    w.setAttribute("data-cod-widget", key);
    (document.head || document.documentElement).appendChild(w);
  } catch (e) {}
})();
