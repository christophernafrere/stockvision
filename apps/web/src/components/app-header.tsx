"use client";

import { useAuth } from "@/context/auth-context";
import { LogOut } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import styled from "styled-components";

export default function AppHeader() {
    const { isAuthenticated, logout } = useAuth();
    const pathname = usePathname();
    const router = useRouter();

    const isPublicRoute =
        pathname.includes("/auth/sign-in") ||
        pathname.includes("/auth/sign-up");

    if (!isAuthenticated || isPublicRoute) {
        return null;
    }

    const handleLogout = async () => {
        await logout();
        router.replace("/auth/sign-in");
    };

    return (
        <Header>
            <LogoutButton
                type="button"
                onClick={handleLogout}
                aria-label="Se déconnecter"
                title="Se déconnecter"
            >
                <LogOut size={24} />
            </LogoutButton>
        </Header>
    );
}

const Header = styled.header`
    position: fixed;
    top: 16px;
    right: 16px;
    z-index: 100;
`;

const LogoutButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: #e53935;
    cursor: pointer;

    &:hover {
        background: rgba(229, 57, 53, 0.08);
    }

    &:focus-visible {
        outline: 2px solid #e53935;
        outline-offset: 2px;
    }
`;
