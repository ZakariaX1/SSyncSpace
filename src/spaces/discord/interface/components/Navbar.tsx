"use client"

import { ComponentType, ReactNode } from "react"
import type { IconProps } from "@/components/icons";
import { NavDropdownSection } from "@/components/NavDropdownSection";
import Link from "next/link";
import {
  HomeIcon,
  CalendarCheckIcon,
  UsersIcon,
  ChartIcon,
  ChevronIcon,
  CalendarPlusIcon,
  CalendarIcon,
  NotificationIcon,
  InfoIcon,
  SettingsIcon
} from "@/components/icons";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  icon: ComponentType<IconProps>;
  href: string;
}

const mainNavigation: NavItem[] = [
  { name: "Home", icon: HomeIcon, href: "/" },
  { name: "Events", icon: CalendarCheckIcon, href: "/events" },
  { name: "Calendar", icon: CalendarIcon, href: "/calendar" },
  { name: "Event Drafts", icon: CalendarPlusIcon, href: "/event-drafts" },
  { name: "Analytics", icon: ChartIcon, href: "/analytics" },
];

const managementNavigation: NavItem[] = [
  { name: "Team", icon: UsersIcon, href: "/management/team" },
];

const configNavigation: NavItem[] = [
  { name: "Notification", icon: NotificationIcon, href: "/settings/notification" },
];

interface NavElementProps {
  name: string;
  icon: ComponentType<IconProps>;
  selected: boolean;
  href: string;
}

function NavSection({ children }: { children: ReactNode }) {
  return <div className="py-2">{children}</div>;
}

function NavElement({ name, icon: Icon, selected, href }: NavElementProps) {
  return (
    <Link
      href={href}
      aria-current={selected ? "page" : undefined}
      className={`flex items-center rounded my-1 h-10 transition-colors
        ${selected
          ? "bg-blue-700 text-white"
          : "text-gray-400 hover:bg-gray-800 hover:text-white"
        }`}
    >
      <Icon className="mr-4 ml-2 size-10 shrink-0" />
      <span>{name}</span>
    </Link>
  );
}

// For now a static selector, so far only one is planned
function ServerSelector({ guildId, iconFile }: { guildId: string, iconFile: string }) {
  const imgSrc = (!guildId || !iconFile)
    ? '/SSyncSpaceStationV5.png'
    : `https://cdn.discordapp.com/icons/${guildId}/${iconFile}?size=64`

  return (
    <div className="mb-4">
      <div>Server</div>
      <div className="flex w-full bg-[#0d2443] h-20 rounded mt-2 items-center">
        <img
          src={imgSrc}
          className="size-16 rounded-4xl items-center justify-center mr-2 ml-2"></img>
        {/* <div className='size-16 flex bg-amber-950 rounded-4xl items-center justify-center mr-2 ml-2'>Img</div> */}
        <div className="">
          <div className="font-bold">SSundee</div>
          <div className="">Active</div>
        </div>
      </div>
    </div>
  )
}

export default function Navbar() {
  const pathname = usePathname()
  return (
    <div className='w-92 p-4 overflow-y-auto h-full'>
      <ServerSelector
        guildId="552953312073220096"
        iconFile="a_42ea27a17616cb9bcf355418065c2770.png"
      />
      <div className="divide-y-2 divide-gray-800">
        <NavSection>
          {mainNavigation.map((item) => (
            <NavElement
              key={item.href}
              name={item.name}
              icon={item.icon}
              href={item.href}
              selected={pathname === item.href}
            />
          ))}
        </NavSection>
        <NavDropdownSection 
          name="Management"
          icon={InfoIcon}
          hidden={!pathname.startsWith("/management")}
        >
          {managementNavigation.map((item) => (
            <NavElement
              key={item.href}
              name={item.name}
              icon={item.icon}
              href={item.href}
              selected={pathname === item.href}
            />
          ))}
        </NavDropdownSection>
        <NavDropdownSection
          name="Settings"
          icon={SettingsIcon}
          hidden={!pathname.startsWith("/settings")}
        >
          {configNavigation.map((item) => (
            <NavElement
              key={item.href}
              name={item.name}
              icon={item.icon}
              href={item.href}
              selected={pathname === item.href}
            />
          ))}
        </NavDropdownSection>
      </div>
    </div>
  )
}
