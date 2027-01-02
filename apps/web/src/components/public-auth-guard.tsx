"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type PublicAuthGuardProps = {
    children: React.ReactNode;
};

export default function PublicAuthGuard({ children }: PublicAuthGuardProps) {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (isLoading || !isAuthenticated) {
            return;
        }

        let redirectPath = "/";
        try {
            redirectPath =
                window.sessionStorage.getItem(
                    "stockvision_redirect_after_login",
                ) ?? "/";
            window.sessionStorage.removeItem(
                "stockvision_redirect_after_login",
            );
        } catch {
            redirectPath = "/";
        }

        router.replace(redirectPath);
    }, [isAuthenticated, isLoading, router]);

    if (isLoading || isAuthenticated) {
        return null;
    }

    return children;
}
