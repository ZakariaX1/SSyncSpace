"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Account } from "@/lib/api/types";
import { authApi } from "@/lib/api/endpoints/auth";

interface AccountContextType {
  account: Account | null;
  loading: boolean;
  setAccount: (account: Account | null) => void;
}

// Temporary sleep function to make sure that the loading state works as intended.
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const AccountContext = createContext<AccountContextType | null>(null);

export function AccountProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAccount() {
      try {
        const data = await authApi.get();
        await sleep(1000);
        setAccount(data);
      } catch {
        setAccount(null);
      } finally {
        setLoading(false);
      }
    }

    loadAccount();
  }, []);

  return (
    <AccountContext.Provider
      value={{ account, loading, setAccount }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const context = useContext(AccountContext);

  if (!context) {
    throw new Error(
      "useAccount must be used within an AccountProvider",
    );
  }

  return context;
}
