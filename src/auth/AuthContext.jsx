import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

const STORAGE_KEY = 'resonance_auth';

const AuthContext = createContext(null);

function getApiBase() {
  return import.meta.env.VITE_API_URL || '/api';
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const sessionRef = useRef(null);

  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.accessToken) {
          sessionRef.current = parsed;
          setSession(parsed);
        }
      }
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  const persist = useCallback((next) => {
    sessionRef.current = next;
    if (!next) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSession(next);
  }, []);

  const refreshTokens = useCallback(async () => {
    const rt = sessionRef.current?.refreshToken;
    if (!rt) return null;
    const res = await fetch(`${getApiBase()}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: rt }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const merged = {
      ...sessionRef.current,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    };
    persist(merged);
    return data.accessToken;
  }, [persist]);

  const request = useCallback(
    async (path, options = {}) => {
      const { skipAuth, parseJson = true, ...init } = options;
      const headers = new Headers(init.headers || {});
      const body = init.body;
      if (body != null && typeof body === 'object' && !(body instanceof FormData)) {
        if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
      }
      const token = sessionRef.current?.accessToken;
      if (token && !skipAuth) headers.set('Authorization', `Bearer ${token}`);

      const url = `${getApiBase()}${path}`;
      const serializedBody =
        body != null && typeof body === 'object' && !(body instanceof FormData)
          ? JSON.stringify(body)
          : body;

      let res = await fetch(url, { ...init, headers, body: serializedBody });
      if (res.status === 401 && !skipAuth && !path.startsWith('/auth/')) {
        const newAccess = await refreshTokens();
        if (newAccess) {
          headers.set('Authorization', `Bearer ${newAccess}`);
          res = await fetch(url, { ...init, headers, body: serializedBody });
        }
      }
      if (!res.ok) {
        const text = await res.text();
        let detail = text;
        try {
          const j = JSON.parse(text);
          detail = j.message || j.error || text;
        } catch {
          /* keep text */
        }
        throw new Error(detail || res.statusText);
      }
      if (res.status === 204 || res.headers.get('content-length') === '0') return null;
      if (!parseJson) return res;
      const ct = res.headers.get('content-type');
      if (ct && ct.includes('application/json')) return res.json();
      return res.text();
    },
    [refreshTokens],
  );

  const login = useCallback(
    async (email, password) => {
      const data = await request('/auth/login', {
        method: 'POST',
        body: { email, password },
        skipAuth: true,
      });
      persist({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        userId: data.userId,
        userEntityId: data.userEntityId,
        userType: data.userType,
        email: data.email,
      });
    },
    [persist, request],
  );

  const registerThenLogin = useCallback(
    async (registerBody) => {
      const reg = await request('/auth/register', {
        method: 'POST',
        body: registerBody,
        skipAuth: true,
      });
      const email = registerBody.email;
      const password = registerBody.password;
      await login(email, password);
      return reg;
    },
    [login, request],
  );

  const logout = useCallback(async () => {
    const tok = sessionRef.current?.accessToken;
    const rt = sessionRef.current?.refreshToken;
    try {
      if (tok) {
        await request('/auth/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: rt ? { refreshToken: rt } : {},
        });
      }
    } catch {
      /* still clear local session */
    }
    persist(null);
  }, [persist, request]);

  const updateSession = useCallback(
    (patch) => {
      const current = sessionRef.current;
      if (!current) return;
      persist({ ...current, ...patch });
    },
    [persist],
  );

  const value = useMemo(
    () => ({
      session,
      loading,
      login,
      registerThenLogin,
      logout,
      request,
      updateSession,
    }),
    [session, loading, login, registerThenLogin, logout, request, updateSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
