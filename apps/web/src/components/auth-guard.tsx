"use client";

import { useAuth } from "@/context/auth-context";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

type AuthGuardProps = {
    children: React.ReactNode;
};

export default function AuthGuard({ children }: AuthGuardProps) {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            const requestedPath = `${pathname}${window.location.search}`;
            try {
                window.sessionStorage.setItem(
                    "stockvision_redirect_after_login",
                    requestedPath,
                );
            } catch {
                // The login page remains usable if session storage is blocked.
            }
            router.replace("/auth/sign-in");
        }
    }, [isAuthenticated, isLoading, pathname, router]);

    if (isLoading || !isAuthenticated) {
        return null;
    }

    return children;
}
