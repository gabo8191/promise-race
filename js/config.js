const IMAGES = [
  'img/perro1.jpg',
  'img/perro2.jpg',
  'img/perro3.png',
  'img/perro4.svg',
];
const PLACEHOLDER = 'img/placeholder.svg';
const TIMEOUT_MS = 3000;
const INTERVAL_MS = 5000;

// Delays simulados para probar el timeout
// perro2.jpg y perro4.svg exceden los 3 segundos y mostraran placeholder
const SIMULATED_DELAYS = {
  'img/perro1.jpg': 500,
  'img/perro2.jpg': 4000,
  'img/perro3.png': 1000,
  'img/perro4.svg': 3500,
};
