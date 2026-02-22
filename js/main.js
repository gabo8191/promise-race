var lastIndex = -1;

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('sw.js')
      .then(function (registration) {
        console.log('Service Worker registrado:', registration.scope);
      })
      .catch(function (error) {
        console.log('Error registrando Service Worker:', error);
      });
  }
}

function getRandomIndex() {
  var index;
  do {
    index = Math.floor(Math.random() * IMAGES.length);
  } while (index === lastIndex && IMAGES.length > 1);
  lastIndex = index;
  return index;
}

function showRandomImage() {
  var src = IMAGES[getRandomIndex()];

  document.getElementById('status-text').textContent = 'Cargando...';
  document.getElementById('current-image').textContent = src;

  loadImageWithRace(src).then(function (result) {
    document.getElementById('random-image').src = result.src;
    document.getElementById('load-time').textContent = result.time + ' ms';

    if (result.success) {
      document.getElementById('status-text').textContent = 'Cargada';
    } else {
      document.getElementById('status-text').textContent = 'Timeout';
      document.getElementById('current-image').textContent = src + ' (timeout)';
    }
  });
}

registerServiceWorker();
showRandomImage();
setInterval(showRandomImage, INTERVAL_MS);
