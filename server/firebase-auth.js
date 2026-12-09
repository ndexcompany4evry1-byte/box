function getBearerToken(req) {
  const authorization = req.headers.authorization;
  if (typeof authorization !== 'string' || authorization.length > 8192) return null;
  const match = authorization.match(/^Bearer ([A-Za-z0-9._-]+)$/);
  return match ? match[1] : null;
}

async function authenticateFirebaseRequest(req) {
  const apiKey = process.env.FIREBASE_API_KEY;
  if (!apiKey) return { configured: false, user: null };

  const idToken = getBearerToken(req);
  if (!idToken) return { configured: true, user: null };

  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    }
  );
  if (!response.ok) return { configured: true, user: null };

  const result = await response.json();
  const user = result.users?.[0];
  if (!user?.localId || !user.email) return { configured: true, user: null };

  return {
    configured: true,
    user: { uid: user.localId, email: user.email },
  };
}

function isSameOrigin(req) {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || !host) return false;

  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

module.exports = { authenticateFirebaseRequest, isSameOrigin };
