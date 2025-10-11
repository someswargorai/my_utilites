// components/UserProvider.tsx
"use client";
import React, { createContext, useContext, useState } from "react";

type User = { sub?: string; name?: string; admin?: boolean; iat?: number } | null;
const UserContext = createContext<User>(null);

export function useUser() {
  return useContext(UserContext);
}

export default function UserProvider({ user, children }: { user: User; children: React.ReactNode }) {
  const [currentUser] = useState<User>(user);
  return <UserContext.Provider value={currentUser}>{children}</UserContext.Provider>;
}
