/* ===== Configuración de la app TribuHub =====
   Es lo único que tienes que editar. */
window.TRIBUHUB_APP = {
  // ID de la implementación NUEVA «App» de TribuHub (Apps Script → Implementar → Gestionar implementaciones).
  // Es el texto largo que empieza con AKfycb… y que va entre /s/ y /exec en su URL.
  ID_IMPLEMENTACION: 'PEGA_AQUI_EL_ID',

  // Dominios de la empresa con los que se puede entrar (el primero es el más usado).
  DOMINIOS: ['tribucorp.cl', 'med-ia.io'],

  // Si TribuHub no confirma que cargó en este tiempo, se ofrece ayuda para iniciar sesión.
  ESPERA_MS: 20000
};
