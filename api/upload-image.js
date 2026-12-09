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
    console.error('Firebase image-upload authentication failed');
    return res.status(502).json({ error: 'Unable to verify user session' });
  }
  if (!authentication.configured) {
    console.error('Firebase API key is not configured');
    return res.status(500).json({ error: 'Image upload service is not configured' });
  }
  if (!authentication.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    console.error('ImgBB environment variable is not configured');
    return res.status(500).json({ error: 'Image upload service is not configured' });
  }

  const { image } = req.body || {};
  if (
    typeof image !== 'string' ||
    image.length === 0 ||
    image.length > 4_000_000 ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(image)
  ) {
    return res.status(400).json({ error: 'Invalid image data' });
  }

  try {
    const uploadResponse = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ image }),
      }
    );
    const result = await uploadResponse.json();

    if (!uploadResponse.ok || !result.success || !result.data?.url) {
      console.error('ImgBB rejected an image upload');
      return res.status(502).json({ error: 'Image upload failed' });
    }

    return res.status(200).json({ success: true, data: { url: result.data.url } });
  } catch {
    console.error('ImgBB image upload failed');
    return res.status(502).json({ error: 'Image upload failed' });
  }
};
