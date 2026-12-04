// Preserve old app/store links and their query strings and privacy fragments.
(() => {
  const prefix = '/worktrack-privacy/';
  if (location.hostname !== 'tino5511n.github.io' || !location.pathname.startsWith(prefix)) return;
  const target = 'https://worktrack-systems.de/' + location.pathname.slice(prefix.length) + location.search + location.hash;
  // Keep the old site usable while a visitor still has the previous DNS target cached.
  const probe = new Image();
  probe.onload = () => { if (probe.naturalWidth === 512 && probe.naturalHeight === 512) location.replace(target); };
  probe.onerror = () => {};
  probe.src = 'https://worktrack-systems.de/assets/worktrack.png';
})();
