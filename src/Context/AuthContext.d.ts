import type { ReactNode } from "react";

export type AuthMode = "login" | "register";

export interface AuthContextValue {
  showAuthModal: boolean;
  authMode: AuthMode;
  openAuthModal: (mode?: AuthMode) => void;
  closeAuthModal: () => void;
}

export interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider(props: AuthProviderProps): JSX.Element;
export function useAuth(): AuthContextValue;
