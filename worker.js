const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ORIGINS = new Set([
  'https://ekolabs.com.co',
  'https://www.ekolabs.com.co',
  'https://eko-labs.wearebdycr.workers.dev',
  'https://qa.ekolabs.com.co',
  'https://eko-labs-qa.wearebdycr.workers.dev',
]);

function isAllowedOrigin(request) {
  const origin = request.headers.get('Origin');
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  return origin.startsWith('http://127.0.0.1:') || origin.startsWith('http://localhost:');
}

function jsonResponse(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function sanitizeText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function parseRecipients(raw) {
  if (typeof raw !== 'string') return [];
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter((item) => EMAIL_RE.test(item));
}

async function handleContactPost(request, env) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: 'Origen no autorizado.' }, 403);
  }

  const contentType = request.headers.get('Content-Type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ error: 'Content-Type inválido.' }, 415);
  }

  const contentLength = Number(request.headers.get('Content-Length') || '0');
  if (contentLength > 8192) {
    return jsonResponse({ error: 'Solicitud demasiado grande.' }, 413);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return jsonResponse({ error: 'Payload JSON inválido.' }, 400);
  }

  if (!data || typeof data !== 'object') {
    return jsonResponse({ error: 'Solicitud inválida.' }, 400);
  }

  if (typeof data.website === 'string' && data.website.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  const name = sanitizeText(data.name, 120);
  const email = sanitizeText(data.email, 254);
  const projectType = sanitizeText(data.projectType, 120);
  const budget = sanitizeText(data.budget, 120);
  const company = sanitizeText(data.company, 120);
  const message = sanitizeText(data.message, 1000);

  if (!name || !EMAIL_RE.test(email) || !projectType || !budget || !message) {
    return jsonResponse({ error: 'Completa todos los campos obligatorios correctamente.' }, 400);
  }

  const recipients = parseRecipients(env.CONTACT_TO_EMAIL);

  if (env.RESEND_API_KEY && recipients.length > 0) {
    const fromAddress = env.CONTACT_FROM_EMAIL || 'EKO Labs <onboarding@resend.dev>';
    const textBody = [
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Empresa: ${company || 'No especificada'}`,
      `Servicio: ${projectType}`,
      `Presupuesto: ${budget}`,
      '',
      'Mensaje:',
      message,
    ].join('\n');

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: recipients,
        reply_to: email,
        subject: `[EKO Labs] Nuevo contacto: ${projectType} — ${name}`,
        text: textBody,
      }),
    });

    if (!resendRes.ok) {
      return jsonResponse({ error: 'No se pudo entregar el mensaje en este momento.' }, 502);
    }

    return jsonResponse({ ok: true }, 200);
  }

  if (env.CONTACT_WEBHOOK_URL) {
    const webhookRes = await fetch(env.CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, company, projectType, budget, message }),
    });

    if (!webhookRes.ok) {
      return jsonResponse({ error: 'No se pudo entregar el mensaje en este momento.' }, 502);
    }

    return jsonResponse({ ok: true }, 200);
  }

  return jsonResponse({ error: 'Servicio de contacto no configurado en el entorno.' }, 503);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method === 'POST') {
        return handleContactPost(request, env);
      }
      return jsonResponse({ error: 'Method Not Allowed' }, 405);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    if (env.ENVIRONMENT === 'qa') {
      const headers = new Headers(assetResponse.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }

    return assetResponse;
  },
};
