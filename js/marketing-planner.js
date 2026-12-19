/* Integration is deliberately disabled on the review branch. Never include API secrets here.
 * Replace with a verified public form endpoint or a server-side proxy and configure
 * actual URLs once permissions and consent wording are approved.
 */
const plannerConfig = Object.freeze({
  endpoint: '',
  sheetsUrl: '',
  excelUrl: '',
  campaign: 'marketing_planner_2027'
});

const toggle = document.querySelector('.menu-toggle');
toggle?.addEventListener('click', () => {
  const open = document.querySelector('.nav-links')?.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(Boolean(open)));
});

function track(event, params = {}) {
  // GTM/GA4 can listen to these events when enabled; no personal data.
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, lead_magnet: plannerConfig.campaign, ...params });
}

const form = document.getElementById('planner-form');
const status = document.getElementById('mp-form-status');
if (form) form.querySelector("button[type=submit]").disabled = false;
document.querySelectorAll('[data-planner-cta]').forEach(link => link.addEventListener('click', () => track('lead_magnet_click')));
form?.addEventListener('input', () => track('planner_form_start'), { once: true });
form?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  if (!plannerConfig.endpoint) {
    status.textContent = 'Esta es una vista previa. No se enviaron ni guardaron tus datos.';
    return;
  }
  const submit = form.querySelector('button[type=submit]');
  submit.disabled = true;
  status.textContent = 'Enviando…';
  const data = new FormData(form);
  const params = new URLSearchParams(location.search);
  const payload = {
    nombre: String(data.get('nombre')).trim(),
    email: String(data.get('email')).trim(),
    marketing_opt_in: data.get('marketing_opt_in') === 'yes',
    origen: plannerConfig.campaign
  };
  for (const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']) {
    if (params.has(key)) payload[key] = params.get(key).slice(0, 200);
  }
  try {
    // Expected adapter response: HTTP 2xx with JSON { success: true } after persistence.
    // Define mapping, bot protection, deduplication and transactional email on the adapter.
    const response = await fetch(plannerConfig.endpoint, {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
    });
    if (!response.ok || (await response.json()).success !== true) throw new Error('Registration not confirmed');
    track('generate_lead');
    // UX marker only; not an access-control mechanism.
    try { sessionStorage.setItem('mp_registration_confirmed','yes'); } catch {}
    location.assign('/recursos/marketing-planner/gracias/');
  } catch {
    status.textContent = 'No pudimos confirmar el registro. Intentá de nuevo en unos minutos.';
    submit.disabled = false;
  }
});

const thanks = document.getElementById('mp-thanks-status');
if (thanks) {
  let confirmed = false;
  try { confirmed = sessionStorage.getItem('mp_registration_confirmed') === 'yes'; } catch {}
  if (confirmed && plannerConfig.sheetsUrl) {
    thanks.textContent = '¡Gracias por registrarte! Ya podés acceder a tu planner.';
    document.getElementById('mp-resource-links').hidden = false;
    document.getElementById("mp-preview-links").hidden = true;
    document.getElementById('mp-sheets-link').href = plannerConfig.sheetsUrl;
    const excel = document.getElementById('mp-excel-link');
    if (plannerConfig.excelUrl) excel.href = plannerConfig.excelUrl;
    else excel.hidden = true;
    document.querySelectorAll('[data-resource]').forEach(link =>
      link.addEventListener('click', () => track('planner_access_click', {format:link.dataset.resource})));
  }
}
