// /app/middleware.tsx
import { useAuth } from "@/context/AuthContext";
import { Redirect, usePathname } from "expo-router";

type Props = {
  children: React.ReactNode;
};

export default function Middleware({ children }: Props) {
  const { user, loading } = useAuth();
  const pathname = usePathname();

  const isAuthRoute = pathname.startsWith("/(auth)");
  const isProtected = pathname.startsWith("/(tabs)") || pathname.startsWith("/(private)");

  if (loading) return null;

  // 🔒 Protege áreas privadas
  if (!user && isProtected) {
    return <Redirect href="/(auth)/signin" />;
  }

  // 🚫 Impede usuário logado de ver telas de auth
  if (user && isAuthRoute) {
    return <Redirect href="/(tabs)" />;
  }

  return children; // garantindo que filhos são renderizados
}
