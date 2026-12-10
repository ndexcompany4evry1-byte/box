module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const siteKey = process.env.RECAPTCHA_SITE_KEY || '6LfaZUQuAAAAANKHY8E62xEtdODRhnpjdvMuCLNB';
  if (!siteKey) {
    console.error('Google reCAPTCHA site key is not configured');
    return res.status(500).json({ error: 'Human verification is not configured' });
  }

  return res.status(200).json({ siteKey });
};
