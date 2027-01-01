"use client";
import { usePathname } from "next/navigation";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import type { ReactNode } from "react";

type AuthContextType = {
    accessToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (accessToken: string) => void;
    logout: () => Promise<void>;
    apiFetch: (
        input: RequestInfo | URL,
        init?: RequestInit,
    ) => Promise<Response>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
    children: ReactNode;
};

const publicRoutes = ["/auth/sign-in", "/auth/sign-up"];

export function AuthProvider({ children }: AuthProviderProps) {
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const pathname = usePathname();
    const accessTokenRef = useRef<string | null>(null);
    const refreshPromiseRef = useRef<Promise<string | null> | null>(null);
    const isAuthenticated = accessToken !== null;

    const login = useCallback((nextAccessToken: string) => {
        accessTokenRef.current = nextAccessToken;
        setAccessToken(nextAccessToken);
    }, []);

    const logout = useCallback(async () => {
        try {
            await fetch(
                "https://christopher.tail891f2f.ts.net/api/auth/logout",
                {
                    method: "POST",
                    credentials: "include",
                },
            );
        } finally {
            accessTokenRef.current = null;
            setAccessToken(null);
        }
    }, []);

    const refreshAccessToken = useCallback(async (): Promise<string | null> => {
        if (refreshPromiseRef.current) {
            return refreshPromiseRef.current;
        }

        const refreshPromise = (async () => {
            try {
                const response = await fetch(
                    "https://christopher.tail891f2f.ts.net/api/auth/refresh",
                    { method: "POST", credentials: "include" },
                );

                if (!response.ok) {
                    accessTokenRef.current = null;
                    setAccessToken(null);
                    return null;
                }

                const data = await response.json();
                login(data.accessToken);
                return data.accessToken;
            } catch {
                accessTokenRef.current = null;
                setAccessToken(null);
                return null;
            } finally {
                setIsLoading(false);
            }
        })();

        refreshPromiseRef.current = refreshPromise;
        try {
            return await refreshPromise;
        } finally {
            if (refreshPromiseRef.current === refreshPromise) {
                refreshPromiseRef.current = null;
            }
        }
    }, [login]);

    const apiFetch = useCallback(
        async (input: RequestInfo | URL, init?: RequestInit) => {
            if (refreshPromiseRef.current) {
                await refreshPromiseRef.current;
            }

            const fetchWithToken = (token: string | null) =>
                fetch(input, {
                    ...init,
                    credentials: "include",
                    headers: {
                        ...init?.headers,
                        ...(token ? { Authorization: `Bearer ${token}` } : {}),
                    },
                });

            const response = await fetchWithToken(accessTokenRef.current);

            if (response.status !== 401) {
                return response;
            }

            const refreshedToken = await refreshAccessToken();
            if (!refreshedToken) {
                return response;
            }

            return fetchWithToken(refreshedToken);
        },
        [refreshAccessToken],
    );

    useEffect(() => {
        if (publicRoutes.includes(pathname)) {
            setIsLoading(false);
            return;
        }

        if (accessTokenRef.current) {
            setIsLoading(false);
            return;
        }

        void refreshAccessToken();
    }, [pathname, refreshAccessToken]);

    return (
        <AuthContext.Provider
            value={{
                accessToken,
                apiFetch,
                isLoading,
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
}
