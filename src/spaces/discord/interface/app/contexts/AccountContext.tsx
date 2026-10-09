"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface Account {
  id: string;
  username: string;
  avatarUrl?: string;
  // Don't forget to add shared roles as well
}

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
        // const response = await fetch(
        //   `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
        //   { credentials: "include" },
        // );
        const response: Account = {
          id: "377842014290575361",
          username: "ZakariaX",
          avatarUrl: "https://cdn.discordapp.com/avatars/377842014290575361/c6fefd5da045b1cfbb9c1b52355656cc.webp"
        }

        // if (response.ok) {
        if (true) {
          // const data = await response.json();
          // setAccount(data.account);
          await sleep(1000);
          const data = response;
          setAccount(data);
        } else {
          setAccount(null);
        }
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
