// Sign-in relay. TikTok, Instagram and Facebook only send you back to a fixed https
// address, but the app runs on your own PC at http://localhost:3000. This page
// passes the one-time sign-in code straight on to your app. It stores nothing,
// loads nothing else, and the code is useless without the app secret on your PC.
(function () {
  var platform = document.documentElement.getAttribute('data-platform');
  var APP = 'http://localhost:3000';
  var allowed = ['code', 'state', 'error', 'error_description', 'scopes'];
  var inParams = new URLSearchParams(location.search);
  var out = new URLSearchParams();
  allowed.forEach(function (k) { if (inParams.has(k)) out.set(k, inParams.get(k)); });
  var target = APP + '/api/connections/' + platform + '/callback?' + out.toString();
  history.replaceState(null, '', location.pathname); // drop the code from this page's address
  var link = document.getElementById('go');
  link.href = target;
  location.replace(target);
})();
