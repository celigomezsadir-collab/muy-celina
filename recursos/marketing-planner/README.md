# Marketing Planner 2027 — revisión previa

Cambios aditivos: las únicas rutas nuevas son las páginas del planner, su CSS, JS y siete imágenes. Los archivos globales del repositorio no se reemplazan.

## Instalación
Copiar las carpetas `recursos`, `css`, `js` y `assets` del ZIP a la raíz del repositorio, conservando su estructura. Crear una rama de revisión antes de hacer commit. No publicar todavía.

Para probar localmente, ejecutar `python -m http.server 8000` desde la raíz del repositorio. Abrir:
- http://localhost:8000/recursos/marketing-planner/
- http://localhost:8000/recursos/marketing-planner/gracias/

## Antes de publicar
- Confirmar la plataforma de email (MailerLite, Brevo u otra) y el mecanismo de formulario autorizado. La configuración de `js/marketing-planner.js` está vacía; no registra ni transmite datos.
- Validar permisos de solo lectura del Sheets proporcionado y habilitar una URL de copia; incorporar el Excel descargable o su enlace. La vista de agradecimiento no expone el enlace real por ahora. El marcador en sessionStorage es solo UX, no seguridad.
- Si se utiliza el adaptador JSON del borrador, debe responder HTTP 2xx con `{"success": true}` solo después de registrar correctamente el lead; configurar deduplicación, validación, protección antiabuso, CORS, consentimiento y entrega automática. No exponer claves privadas en JS. Un formulario embebido de la plataforma puede sustituir este adaptador.
- Revisar texto de privacidad y añadir enlace a la política vigente. El consentimiento comercial se registra aparte del acceso, con checkbox no preseleccionado.
- Revisar el flujo real con un correo de prueba: éxito, error, reintento, email de entrega y acceso. Conectar GTM/GA4 a los eventos preparados (`lead_magnet_click`, `planner_form_start`, `generate_lead`, `planner_access_click`), sin enviar datos personales. El GTM no se carga aún para evitar tráfico de prueba.
- La landing y gracias incluyen noindex/nofollow durante revisión. Retirar noindex solo de la landing al lanzar; conservarlo en gracias.
- Añadir enlaces de navegación o promoción y sitemap después de la aprobación. No se modificó el header del resto del sitio.
- Verificar los archivos Recoleta originales: styles.css los referencia, pero las rutas de ambos .woff2 devolvieron 404 al consultar GitHub. La fuente de respaldo es Georgia. Revisar también el comportamiento responsive en navegadores reales.
