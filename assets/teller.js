/* Teller van Newporter: meldt dat deze voorbeeldpagina is bekeken.
   Geen cookies en niets opgeslagen bij bezoekers. Pas na 3 seconden zichtbaar in beeld,
   zodat mailscanners en linkvoorbeelden zo min mogelijk meetellen.
   Eigen bezoeken: open een pagina één keer met ?eigen=1, dan telt dit apparaat niet meer mee
   (weer aan: ?eigen=0). Links met ?v= of ?cb= (controle na publiceren) tellen ook niet. */
(function () {
  if (location.hostname !== 'voorstel.newporter.nl' || navigator.webdriver) return;
  var q = new URLSearchParams(location.search), eigen = q.get('eigen'), uit = false;
  try {
    if (eigen === '1') localStorage.setItem('np-eigen', '1');
    if (eigen === '0') localStorage.removeItem('np-eigen');
    uit = localStorage.getItem('np-eigen') === '1';
  } catch (e) {}
  if (eigen !== null) {
    q.delete('eigen');
    try { history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } catch (e) {}
  }
  if (uit || eigen === '1' || q.has('v') || q.has('cb')) return;
  var klok = null, klaar = false;
  function meld() {
    if (klaar) return;
    klaar = true;
    fetch('https://newporter-dashboard.vercel.app/api/bezoek', {
      method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true,
      headers: { 'content-type': 'text/plain' },
      body: JSON.stringify({ pad: location.pathname, mobiel: matchMedia('(max-width: 760px)').matches })
    }).catch(function () {});
  }
  function kijk() {
    clearTimeout(klok);
    if (!klaar && document.visibilityState === 'visible') klok = setTimeout(meld, 3000);
  }
  document.addEventListener('visibilitychange', kijk);
  kijk();
})();
