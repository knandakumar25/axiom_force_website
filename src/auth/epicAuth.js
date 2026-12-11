const STATE_STORAGE_KEY = 'axiom_epic_oauth_state';
const EPIC_AUTHORIZE_URL = 'https://www.epicgames.com/id/authorize';

export const EPIC_CLIENT_ID = (import.meta.env.VITE_EPIC_CLIENT_ID ?? '').trim();
export const EPIC_ENABLED = Boolean(EPIC_CLIENT_ID);
export const EPIC_CALLBACK_PATH = '/auth/epic/callback';
export const EPIC_ACCOUNT_SETTINGS_URL = 'https://www.epicgames.com/account/personal';

/** Generates a random CSRF state token for the Epic OAuth authorization request. */
function createStateToken() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Builds the Epic Games OAuth2 authorize URL and stores the CSRF state in sessionStorage. */
export function buildEpicAuthorizeUrl(locale = 'en') {
  if (!EPIC_ENABLED) {
    throw new Error('epic_not_configured');
  }
  const state = createStateToken();
  sessionStorage.setItem(STATE_STORAGE_KEY, JSON.stringify({ state, locale }));
  const params = new URLSearchParams({
    client_id: EPIC_CLIENT_ID,
    response_type: 'code',
    scope: 'basic_profile',
    redirect_uri: `${window.location.origin}${EPIC_CALLBACK_PATH}`,
    state,
  });
  return `${EPIC_AUTHORIZE_URL}?${params.toString()}`;
}

/** Validates the Epic OAuth callback query parameters and returns the authorization code and locale. */
export function consumeEpicCallback(search) {
  const params = new URLSearchParams(search);
  const error = params.get('error');
  if (error) {
    sessionStorage.removeItem(STATE_STORAGE_KEY);
    throw new Error(error);
  }

  const code = params.get('code')?.trim() || '';
  const state = params.get('state') || '';
  const rawStored = sessionStorage.getItem(STATE_STORAGE_KEY);
  sessionStorage.removeItem(STATE_STORAGE_KEY);

  if (!code || !state || !rawStored) {
    throw new Error('invalid_callback_state');
  }

  let stored;
  try {
    stored = JSON.parse(rawStored);
  } catch {
    throw new Error('invalid_callback_state');
  }

  if (!stored?.state || stored.state !== state) {
    throw new Error('invalid_callback_state');
  }

  return {
    code,
    locale: typeof stored.locale === 'string' && stored.locale ? stored.locale : 'en',
  };
}

/** Exchanges an Epic authorization code via the Vercel serverless function. */
export async function exchangeEpicCode(code) {
  const response = await fetch('/api/epic-auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      code,
      redirectUri: `${window.location.origin}${EPIC_CALLBACK_PATH}`,
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.accountId) {
    throw new Error(data.error || 'epic_auth_failed');
  }

  return {
    accountId: data.accountId,
    displayName: data.displayName || data.accountId,
  };
}
