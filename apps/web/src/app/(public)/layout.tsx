import PublicAuthGuard from "@/components/public-auth-guard";

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <PublicAuthGuard>{children}</PublicAuthGuard>;
}
