"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";

type User = { sub?: string; name?: string; admin?: boolean; iat?: number } | null;

interface AuthProviderProps {
  token: User | null;
  children: ReactNode;
}

export default function AuthProvider({ token, children }: AuthProviderProps) {
  const router = useRouter();

  useEffect(() => {
    if (token && (window.location.pathname === "/login" || window.location.pathname === "/register")) {
      router.push("/profile"); // client-side redirect
    }
  }, [token, router]);

  return <>{children}</>;
}
