const { isSameOrigin } = require('../server/firebase-auth');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!isSameOrigin(req)) {
    return res.status(403).json({ error: 'Invalid request origin' });
  }

  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error('Google reCAPTCHA secret key is not configured');
    return res.status(500).json({ error: 'Human verification is not configured' });
  }

  const { token } = req.body || {};
  if (typeof token !== 'string' || !token || token.length > 4096) {
    return res.status(400).json({ error: 'Invalid verification token' });
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });
    const result = await response.json();

    if (!response.ok) {
      console.error('Google reCAPTCHA verification request failed');
      return res.status(502).json({ error: 'Unable to verify human challenge' });
    }
    if (!result.success) {
      return res.status(400).json({ error: 'Human verification failed' });
    }

    return res.status(200).json({ success: true });
  } catch {
    console.error('Google reCAPTCHA verification request failed');
    return res.status(502).json({ error: 'Unable to verify human challenge' });
  }
};
