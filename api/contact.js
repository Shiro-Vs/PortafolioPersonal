// Función serverless de Vercel: recibe el formulario de Contacto y lo reenvía
// por correo con Resend. Variables de entorno:
//   RESEND_API_KEY  (obligatoria)
//   CONTACT_TO      (obligatoria) correo donde llegan los mensajes
//   CONTACT_FROM    (opcional) remitente de un dominio verificado en Resend.
//                   El valor por defecto solo permite enviar al correo de la
//                   propia cuenta de Resend.
const DEFAULT_FROM = 'Portafolio <onboarding@resend.dev>';
const LIMITS = { nombre: 100, correo: 254, mensaje: 5000 };
const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

function parseFields(body) {
  const fields = {};
  for (const [name, max] of Object.entries(LIMITS)) {
    const value = typeof body?.[name] === 'string' ? body[name].trim() : '';
    if (!value || value.length > max) return null;
    fields[name] = value;
  }
  return EMAIL_PATTERN.test(fields.correo) ? fields : null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  // Exigir JSON impide que un <form> de otro sitio envíe mensajes directamente.
  if (!req.headers['content-type']?.startsWith('application/json')) {
    return res.status(415).json({ error: 'unsupported_media_type' });
  }

  let body;
  try {
    body = req.body; // Vercel lanza un error al leerlo si el JSON es inválido
  } catch {
    return res.status(400).json({ error: 'invalid_json' });
  }

  // Campo trampa, invisible para personas: si viene relleno es un bot.
  if (body?.website) return res.status(200).json({ ok: true });

  const fields = parseFields(body);
  if (!fields) return res.status(400).json({ error: 'invalid_fields' });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error('Contact: falta RESEND_API_KEY o CONTACT_TO.');
    return res.status(503).json({ error: 'not_configured' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONTACT_FROM || DEFAULT_FROM,
        to: [CONTACT_TO],
        reply_to: fields.correo,
        subject: `Portafolio: mensaje de ${fields.nombre.replace(/\s+/g, ' ')}`,
        text: `Nombre: ${fields.nombre}\nCorreo: ${fields.correo}\n\n${fields.mensaje}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Resend respondió ${response.status}: ${await response.text()}`);
  } catch (err) {
    console.error('Contact send failed:', err);
    return res.status(502).json({ error: 'send_failed' });
  }

  return res.status(200).json({ ok: true });
}
