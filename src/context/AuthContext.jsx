import { createContext, useContext, useEffect, useState } from "react";
import tokenStore from "../utils/tokenStore";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(tokenStore.getToken());

  useEffect(() => {
    const unsub = tokenStore.subscribe((t) => setTokenState(t));
    return unsub;
  }, []);

  const setToken = (t, opts) => tokenStore.setToken(t, opts);
  const clearToken = () => tokenStore.clearToken();

  const value = { token, setToken, clearToken, isAuthenticated: !!token };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export default AuthContext;
