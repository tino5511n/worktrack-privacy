// Preserve existing app and store privacy links independently of the homepage.
(() => {
 const prefix='/worktrack-privacy/';
 if(location.hostname!=='tino5511n.github.io'||!location.pathname.startsWith(prefix))return;
 let path=location.pathname.slice(prefix.length);
 if(path===''||path==='index.html')path='privacy.html';
 const target='https://www.worktrack-systems.de/'+path+location.search+location.hash;
 const probe=new Image();probe.onload=()=>{if(probe.naturalWidth===512&&probe.naturalHeight===512)location.replace(target);};probe.onerror=()=>{};
 probe.src='https://www.worktrack-systems.de/assets/worktrack.png';
})();
