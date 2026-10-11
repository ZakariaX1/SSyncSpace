"use client"

import { createElement } from "react";
import { useAccount } from "@/contexts/AccountContext";
import { NotificationIcon,  } from "@/components/Icons";
import { ChevronIcon, PlaceholderIcon } from "@/components/icons";
import { Account, ROLE_LABELS } from "@/lib/api/types";

function AccountHeader({account}: {account: Account}) {
  return (
    <>
      <NotificationIcon/>
      <div className='h-8 border-l border-gray-800 border'></div>
      <div className='flex gap-2 items-center w-60'>
        {account.avatarUrl
          ? <img
            className="rounded-4xl size-16"
            src={account.avatarUrl}
          />
          : createElement(PlaceholderIcon, { className: "size-16" })
        }
        <div>
          <div className="font-bold">{account.username}</div>
          <div className="text-sm">{ROLE_LABELS[account.role]}</div>
        </div>
        <ChevronIcon className="text-gray-400 size-5 ml-auto"/>
      </div>
    </>
  )
}

export default function Header() {
  const { account, loading } = useAccount();

  return (
    <div className='p-4 flex justify-between items-center border-b-2 border-gray-800'>
      <div className='flex items-center gap-4'>
        <img
          className="size-16"
          src="/SSyncSpaceStationV5.png"
          alt="SSyncSpace Logo"
        />
        <div className="text-3xl font-bold">SSyncSpace</div>
      </div>
      <div className='divide-gray-800 flex items-center gap-4'>
        {loading
          ? <div className="font-bold">Loading Account ...</div>
          : account
            ? <AccountHeader account={account}/>
            : <div>Consider Logging in?</div>
        }
      </div>
    </div>
  );
}
