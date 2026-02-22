function createTimeout(ms) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject('timeout');
    }, ms);
  });
}

function loadImage(src) {
  return new Promise(function (resolve, reject) {
    var img = new Image();

    // Delay simulado para probar el timeout
    var delay = SIMULATED_DELAYS[src] || 0;

    img.onload = function () {
      setTimeout(function () {
        resolve(src);
      }, delay);
    };

    img.onerror = function () {
      reject('error');
    };

    img.src = src;
  });
}

function loadImageWithRace(src) {
  var startTime = performance.now();

  return Promise.race([loadImage(src), createTimeout(TIMEOUT_MS)])
    .then(function (result) {
      return {
        success: true,
        src: result,
        time: (performance.now() - startTime).toFixed(0),
      };
    })
    .catch(function () {
      return {
        success: false,
        src: PLACEHOLDER,
        time: (performance.now() - startTime).toFixed(0),
      };
    });
}
