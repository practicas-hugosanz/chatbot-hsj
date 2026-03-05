/**
 * Hospital Chatbot Loader
 * Copia y pega este código en tu página web para añadir el chatbot.
 */
(function() {
  // CONFIGURACIÓN: Cambia esto por la URL donde subas los archivos de la carpeta 'dist'
  const BASE_URL = 'https://tu-servidor.com/chatbot/'; 
  const API_KEY = 'AIzaSyBac3mzXsXLan1q2--IVEBtm_UkFEDaU8I';

  // 1. Cargar el CSS
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = BASE_URL + 'assets/index.css'; // Asegúrate de que el nombre coincida tras el build
  document.head.appendChild(link);

  // 2. Cargar el JS
  const script = document.createElement('script');
  script.src = BASE_URL + 'assets/index.js'; // Asegúrate de que el nombre coincida tras el build
  script.onload = function() {
    if (window.initHospitalChat) {
      window.initHospitalChat(API_KEY);
    }
  };
  document.body.appendChild(script);
})();
