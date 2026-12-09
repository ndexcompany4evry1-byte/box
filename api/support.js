const allowedTypes = new Set([
  'استفسار عام',
  'دعم فني لمشكلة',
  'شكوى أو اقتراح',
  'شراكة تجارية',
]);

const { authenticateFirebaseRequest, isSameOrigin } = require('../server/firebase-auth');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!isSameOrigin(req)) {
    return res.status(403).json({ error: 'Invalid request origin' });
  }

  let authentication;
  try {
    authentication = await authenticateFirebaseRequest(req);
  } catch {
    console.error('Firebase support authentication failed');
    return res.status(502).json({ error: 'Unable to verify user session' });
  }
  if (!authentication.configured) {
    console.error('Firebase API key is not configured');
    return res.status(500).json({ error: 'Support service is not configured' });
  }
  if (!authentication.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.error('Telegram support environment variables are not configured');
    return res.status(500).json({ error: 'Support service is not configured' });
  }

  const { name, type, message } = req.body || {};
  if (
    typeof name !== 'string' || !name.trim() || name.trim().length > 100 ||
    typeof type !== 'string' || !allowedTypes.has(type) ||
    typeof message !== 'string' || !message.trim() || message.trim().length > 500
  ) {
    return res.status(400).json({ error: 'Invalid support request' });
  }

  const text = `طلب جديد / شكوى جديدة\n\n` +
    `الاسم: ${name.trim()}\n` +
    `البريد الإلكتروني: ${authentication.user.email}\n` +
    `نوع الطلب: ${type}\n` +
    `التفاصيل:\n${message.trim()}`;

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
      }
    );

    const telegramResult = await telegramResponse.json();
    if (!telegramResponse.ok || !telegramResult.ok) {
      console.error('Telegram rejected a support message');
      return res.status(502).json({ error: 'Unable to send support request' });
    }

    return res.status(200).json({ ok: true });
  } catch {
    console.error('Telegram support request failed');
    return res.status(502).json({ error: 'Unable to send support request' });
  }
};
