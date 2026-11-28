// Salsa en Vinilo - punto de entrada
// Aquí se montará la escena 3D (disco, parejas, cámara, audio).

const postal = document.getElementById('postal');
const escena = document.getElementById('escena');
const entrar = document.getElementById('entrar');

entrar.addEventListener('click', () => {
  postal.hidden = true;
  escena.hidden = false;
  // TODO: iniciar escena 3D y música
});
