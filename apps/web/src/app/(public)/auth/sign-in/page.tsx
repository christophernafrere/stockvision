"use client";
import { Button } from "@/components/button";
import Input from "@/components/input";
import Colors from "@/lib/color";
import { useAuth } from "@/context/auth-context";
import {
    ArrowRight,
    AtSignIcon,
    BadgeCheckIcon,
    LockIcon,
    ShieldIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";

export default function SignInPage() {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const { login } = useAuth();
    const router = useRouter();

    const handleFormSubmit = async (
        e: import("react").SubmitEvent<HTMLFormElement>,
    ) => {
        e.preventDefault();

        const payload = {
            email,
            password,
        };

        const response = await fetch("/api/auth/sign-in", {
            method: "post",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            credentials: "include",
        });

        if (!response.ok) {
            toast.error("E-mail ou mot de passe incorrect");
            return;
        }

        const data = (await response.json()) as { accessToken: string };
        login(data.accessToken);
        toast.success("Connexion réussie");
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
    };
    return (
        <Main>
            <Header>
                <Title>
                    Auchan - <span> Espace Collaborateur</span>
                </Title>
                <RestrictionData>
                    <LockIcon color={"#B70011"} size={16} />
                    Accès réservé aux collaborateurs Auchan
                </RestrictionData>
            </Header>
            <HeadOfPage>
                <h1>Bon Retour parmis nous</h1>

                <p>
                    Accède à ton planning, tes heures modulées et ton équipe en
                    magasin.
                </p>
            </HeadOfPage>

            <Form onSubmit={handleFormSubmit}>
                <Label>
                    <InputHead>
                        E-mail professionnel auchan
                        <NeededTag $needed>Obligatoire</NeededTag>
                    </InputHead>
                    <Input
                        type="email"
                        Icon={AtSignIcon}
                        CheckIcon={BadgeCheckIcon}
                        fill
                        required
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </Label>{" "}
                <Label>
                    <InputHead>
                        Mot de passe
                        <NeededTag $needed>Obligatoire</NeededTag>
                    </InputHead>
                    <Input
                        showButton
                        Icon={LockIcon}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </Label>
                <Button $cta>
                    Se connecter <ArrowRight />
                </Button>
            </Form>
            <NewAccountFrame>
                <p>
                    Nouveau Collaborateur en magasin ?
                    <br />
                    <span>Créer ton compte et rejoins la communauté</span>
                </p>

                <a href="/auth/sign-up">Créer mon compte</a>
            </NewAccountFrame>

            <AppsInfo>
                <ShieldIcon color="#006A61" />
                Application sécurisé non officiel <br />
                (Créer par et pour les colaborateurs)
            </AppsInfo>
        </Main>
    );
}

const Main = styled.main`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;

    form {
        display: flex;
        flex-direction: column;
        gap: 12px;

        button {
            width: 100%;
            font-size: 18px;
            padding: 12px;
            border-radius: 50px;
        }
    }
`;

const HeadOfPage = styled.div``;

const Label = styled.label`
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;
`;

const NeededTag = styled.p<{ $needed?: boolean }>`
    font-size: 12px;
    font-weight: 700;
    color: ${({ $needed }) => ($needed ? Colors.text.red : Colors.text.brown)};
    background-color: ${({ $needed }) => ($needed ? Colors.surface.light.primary : Colors.surface.greyBlue)};
    padding: 4px 8px;
    width: max-content;
    border-radius: 4px;
`;

const InputHead = styled.div`
    display: flex;
    justify-content: space-between;
    font-weight: 500;
    font-size: 16px;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;

    gap: 16px;
    background-color: white;
    padding: 16px;
    border: 1px solid rgba(230, 189, 184, 0.3);
    border-radius: 16px;
`;

const Header = styled.header`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
`;
const Title = styled.h1`
    font-size: 18px;
    color: #b70011;
    padding: 8px 16px;
    background-color: white;
    border: 2px solid #e6bdb84d;
    border-radius: 32px;
    span {
        color: black;
    }
`;
const RestrictionData = styled.p`
    display: flex;
    align-items: center;
    background-color: #eaedff;
    padding: 4px 12px;
    border: 1px solid #dae2fd;
    border-radius: 24px;
    gap: 8px;
    font-size: 12px;
    width: max-content;
`;

const NewAccountFrame = styled.div`
    display: flex;
    align-items: center;

    background-color: #eaedff;
    gap: 8px;
    padding: 16px;
    border-radius: 24px;
    p {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-weight: 600;
        flex: 2;
        span {
            font-weight: 400;
            color: #5c403c;
        }
    }
    a {
        background-color: white;
        border: 1px solid #e6bdb8;
        padding: 8px 14px;
        border-radius: 16px;
        color: #b70011;
        font-weight: 600;
    }
`;

const AppsInfo = styled.p`
    display: flex;
    gap: 8px;
    align-items: center;
    color: #5c403c;
    font-weight: 600;
    text-align: center;
    font-size: 12px;
`;
