
import { apiRequest } from "@/lib/api//client";
import { Account } from "@/lib/api/types";
import { mockAccount } from "@/lib/api/mocks/auth";

const USE_MOCKS = process.env.NEXT_PUBLIC_API_MOCKS === "true";

export const authApi = {
  async get(): Promise<Account> {
    if (USE_MOCKS) {
      return mockAccount;
    }

    return apiRequest<Account>(
      `auth/me`,
    );
  },
};
