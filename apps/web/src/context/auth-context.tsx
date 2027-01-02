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
const accessTokenStorageKey = "stockvision_access_token";

function getStoredAccessToken(): string | null {
    if (typeof window === "undefined") {
        return null;
    }

    try {
        return window.localStorage.getItem(accessTokenStorageKey);
    } catch {
        return null;
    }
}

function storeAccessToken(accessToken: string): void {
    try {
        window.localStorage.setItem(accessTokenStorageKey, accessToken);
    } catch {
        // Authentication remains available in memory if storage is blocked.
    }
}

function removeStoredAccessToken(): void {
    try {
        window.localStorage.removeItem(accessTokenStorageKey);
    } catch {
        // Authentication state will still be cleared in memory.
    }
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [accessToken, setAccessToken] =
        useState<string | null>(getStoredAccessToken);
    const [isLoading, setIsLoading] = useState(true);
    const pathname = usePathname();
    const accessTokenRef = useRef<string | null>(getStoredAccessToken());
    const refreshPromiseRef = useRef<Promise<string | null> | null>(null);
    const isAuthenticated = accessToken !== null;

    const login = useCallback((nextAccessToken: string) => {
        accessTokenRef.current = nextAccessToken;
        setAccessToken(nextAccessToken);
        storeAccessToken(nextAccessToken);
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
            removeStoredAccessToken();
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
                    removeStoredAccessToken();
                    return null;
                }

                const data = await response.json();
                login(data.accessToken);
                return data.accessToken;
            } catch {
                accessTokenRef.current = null;
                setAccessToken(null);
                removeStoredAccessToken();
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

            if (!accessTokenRef.current) {
                accessTokenRef.current = getStoredAccessToken();
            }

            const fetchWithToken = (token: string | null) => {
                const headers = new Headers(init?.headers);

                if (token) {
                    headers.set("Authorization", `Bearer ${token}`);
                } else {
                    headers.delete("Authorization");
                }

                return fetch(input, {
                    ...init,
                    credentials: "include",
                    headers,
                });
            };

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
        let restoreFrame: number | undefined;
        let loadingFrame: number | undefined;

        const cleanupFrames = () => {
            if (restoreFrame !== undefined) {
                window.cancelAnimationFrame(restoreFrame);
            }
            if (loadingFrame !== undefined) {
                window.cancelAnimationFrame(loadingFrame);
            }
        };

        if (!accessTokenRef.current) {
            const storedAccessToken = getStoredAccessToken();
            if (storedAccessToken) {
                accessTokenRef.current = storedAccessToken;
                restoreFrame = window.requestAnimationFrame(() => {
                    setAccessToken(storedAccessToken);
                });
            }
        }

        if (publicRoutes.includes(pathname)) {
            loadingFrame = window.requestAnimationFrame(() => {
                setIsLoading(false);
            });
            return cleanupFrames;
        }

        if (accessTokenRef.current) {
            loadingFrame = window.requestAnimationFrame(() => {
                setIsLoading(false);
            });
            return cleanupFrames;
        }

        void refreshAccessToken();
        return cleanupFrames;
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
