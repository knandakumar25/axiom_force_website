const EPIC_TOKEN_URL = 'https://api.epicgames.dev/epic/oauth/v2/token';
const EPIC_USERINFO_URL = 'https://api.epicgames.dev/epic/oauth/v2/userInfo';
const CALLBACK_PATH = '/auth/epic/callback';

/** Validates that the requested redirect URI is a well-formed callback URL and matches any configured override. */
function isAllowedRedirectUri(redirectUri, configuredUri) {
  if (typeof redirectUri !== 'string' || !redirectUri) return false;
  if (configuredUri) return redirectUri === configuredUri;
  try {
    const parsed = new URL(redirectUri);
    const isLocal = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && isLocal)) return false;
    return parsed.pathname === CALLBACK_PATH;
  } catch {
    return false;
  }
}

/** Exchanges an Epic OAuth authorization code for the player's Epic account ID and display name. */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const clientId = process.env.EPIC_CLIENT_ID?.trim();
  const clientSecret = process.env.EPIC_CLIENT_SECRET?.trim();
  const configuredRedirectUri = process.env.EPIC_REDIRECT_URI?.trim();

  if (!clientId || !clientSecret) {
    return res.status(503).json({ error: 'epic_not_configured' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const code = typeof body.code === 'string' ? body.code.trim() : '';
  const redirectUri = typeof body.redirectUri === 'string' ? body.redirectUri.trim() : '';

  if (!code || !isAllowedRedirectUri(redirectUri, configuredRedirectUri)) {
    return res.status(400).json({ error: 'invalid_request' });
  }

  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const form = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: redirectUri,
  });

  try {
    const tokenRes = await fetch(EPIC_TOKEN_URL, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: form.toString(),
    });

    if (!tokenRes.ok) {
      return res.status(401).json({ error: 'token_exchange_failed' });
    }

    const tokenData = await tokenRes.json();
    const accountId = tokenData.account_id || '';
    const accessToken = tokenData.access_token || '';
    if (!accountId || !accessToken) {
      return res.status(502).json({ error: 'invalid_token_response' });
    }

    let displayName = '';
    const userRes = await fetch(EPIC_USERINFO_URL, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (userRes.ok) {
      const userData = await userRes.json();
      displayName = userData.preferred_username || userData.name || '';
    }

    return res.status(200).json({
      accountId,
      displayName: displayName || accountId,
    });
  } catch {
    return res.status(502).json({ error: 'epic_unreachable' });
  }
}
