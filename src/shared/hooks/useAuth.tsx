import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import {
  clearToken,
  getMe,
  getStoredToken,
  login as loginRequest,
  signupGuest as signupGuestRequest,
  storeToken,
} from "@/shared/services/auth.service";
import { AuthUser } from "@/shared/types/auth.types";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  login: (name: string, password: string) => Promise<void>;
  signupGuest: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const existingToken = getStoredToken();

    if (!existingToken) {
      setIsLoading(false);
      return;
    }

    getMe(existingToken)
      .then((me) => {
        setUser(me);
        setToken(existingToken);
      })
      .catch(() => {
        clearToken();
        setUser(null);
        setToken(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleAuthSuccess = (authUser: AuthUser, authToken: string) => {
    setUser(authUser);
    setToken(authToken);
    storeToken(authToken);
  };

  const login = async (name: string, password: string) => {
    const { user: authUser, token: authToken } = await loginRequest(name, password);
    handleAuthSuccess(authUser, authToken);
  };

  const signupGuest = async () => {
    const { user: authUser, token: authToken } = await signupGuestRequest();
    handleAuthSuccess(authUser, authToken);
  };

  const logout = () => {
    clearToken();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        signupGuest,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};



