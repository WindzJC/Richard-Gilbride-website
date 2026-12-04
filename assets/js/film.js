/* Reveal native playback only after explicit viewer activation.
   Nothing from the MP4 is requested until the viewer chooses to watch.
   If the file cannot play, say so and offer the file directly. */
(function () {
  var button = document.querySelector('.film-play');
  var tpl = document.getElementById('film-player');
  if (!button || !tpl || !tpl.content) return;
  var player = tpl.content.querySelector('video');
  var source = player && player.querySelector('source');
  var status = document.getElementById('film-status');
  if (!player || !source) return;
  var failed = false;
  function fail() {
    if (failed || !status) return;
    failed = true;
    status.textContent = 'The film could not play in this browser. ';
    var a = document.createElement('a');
    a.className = 'text-link';
    a.href = source.getAttribute('src');
    a.textContent = 'Open the film file';
    status.appendChild(a);
  }
  button.addEventListener('click', function () {
    button.replaceWith(player);
    // Listen only once the player is in the page: an inert template copy reports a spurious error.
    source.addEventListener('error', fail);
    player.addEventListener('error', fail);
    player.load();
    player.focus({ preventScroll: true });
    var p = player.play();
    if (p && p.catch) p.catch(function () { /* Native controls remain available. */ });
  }, { once: true });
  button.disabled = false;
})();
