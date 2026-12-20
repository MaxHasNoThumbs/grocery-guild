// Cloudflare Turnstile bot check for Grocery Guild's sign-in form. The app shows this page
// in a frame (it must run on a real website, which the desktop app's app:// page isn't) and
// receives the one-time token by postMessage. Only Grocery Guild's own pages get the token.
(function () {
  var ALLOWED = ["https://maxhasnothumbs.github.io", "app://mealquest", "http://localhost:5173"];
  var params = new URLSearchParams(location.search);
  var siteKey = params.get("k") || "";
  var parentOrigin = params.get("o") || "";
  if (ALLOWED.indexOf(parentOrigin) < 0 || window.parent === window) return;
  function send(msg) { msg.source = "gg-captcha"; window.parent.postMessage(msg, parentOrigin); }
  window.ggTurnstileReady = function () {
    window.turnstile.render("#box", {
      sitekey: siteKey,
      theme: params.get("t") === "light" ? "light" : "dark",
      callback: function (token) { send({ token: token }); },
      "expired-callback": function () { send({ token: null }); },
      "error-callback": function () { send({ token: null, error: true }); },
    });
  };
})();
