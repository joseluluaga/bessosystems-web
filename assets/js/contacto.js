// BASSÓ Systems · Configuración de contacto: ÚNICO lugar donde se define el número de WhatsApp.
// Todos los enlaces con [data-whatsapp] (cabecera, portada, contacto y botón flotante) se completan desde aquí.
// Si "numero" queda vacío, los enlaces siguen ocultos: no se publica un número de ejemplo.
// Es un enlace de WhatsApp (abre una conversación); no hay enlace de llamada telefónica (tel:).
window.BASSO_CONTACTO = {
  whatsapp: {
    numero: '5492646393872',              // formato internacional, solo dígitos (wa.me)
    visible: '+54 9 264 639-3872',        // como se muestra en la página
    mensaje: 'Hola, quiero consultar por los servicios de BASSÓ Systems.'
  }
};
(() => {
  const wa = (window.BASSO_CONTACTO || {}).whatsapp || {};
  if (!/^\d{8,15}$/.test(wa.numero || '')) return;          // sin número válido no se muestra ningún enlace
  const url = 'https://wa.me/' + wa.numero + (wa.mensaje ? '?text=' + encodeURIComponent(wa.mensaje) : '');
  document.querySelectorAll('[data-whatsapp]').forEach(a => {
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false;
  });
  document.querySelectorAll('[data-whatsapp-visible]').forEach(e => { e.textContent = wa.visible || ('+' + wa.numero); });
  document.querySelectorAll('[data-whatsapp-dato]').forEach(e => { e.hidden = false; });
})();
