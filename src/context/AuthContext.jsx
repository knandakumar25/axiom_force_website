import { createContext, useCallback, useContext, useState } from 'react';
import { buildEpicAuthorizeUrl, consumeEpicCallback, exchangeEpicCode } from '../auth/epicAuth';

const USER_STORAGE_KEY = 'axiom_epic_user';
const AuthContext = createContext();

/** Reads the signed-in Epic account summary for the current browser tab, if any. */
function readStoredUser() {
  try {
    const raw = sessionStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.accountId === 'string' && parsed.accountId) {
      return {
        accountId: parsed.accountId,
        displayName: typeof parsed.displayName === 'string' && parsed.displayName ? parsed.displayName : parsed.accountId,
      };
    }
  } catch {
    sessionStorage.removeItem(USER_STORAGE_KEY);
  }
  return null;
}

/** Provides the current Epic web sign-in state and actions. */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredUser);

  const loginWithEpic = useCallback((locale = 'en') => {
    window.location.assign(buildEpicAuthorizeUrl(locale));
  }, []);

  const completeEpicCallback = useCallback(async (search) => {
    const { code, locale } = consumeEpicCallback(search);
    const nextUser = await exchangeEpicCode(code);
    sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
    return { user: nextUser, locale };
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading: false, loginWithEpic, completeEpicCallback, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
