"use client"

import { useState, ReactNode, ComponentType } from "react";
import { ChevronIcon } from "@/components/icons";
import type { IconProps } from "@/components/icons";
import { IconRegistry, type IconKey } from '@/icons/icons'; // Import your registry

interface NavDropdownProps { 
  name?: string; 
  icon: ComponentType<IconProps>;
  hidden: boolean;
  children: ReactNode 
}

export function NavDropdownSection({name = '', icon: Icon, hidden = true, children }: NavDropdownProps) {
  const [isHidden, setIsHidden] = useState(hidden);

  return (
    <div className="pt-2 pb-2">
      <button className="flex items-center rounded my-1 h-10 w-full cursor-pointer text-gray-400 hover:bg-gray-800 hover:text-white" onClick={() => {setIsHidden(!isHidden)}}>
        <Icon className="mr-4 ml-2 size-10"/>
        <div>{name}</div>
        <ChevronIcon className={`size-5 transform transition-transform duration-100 ml-auto mr-5 ${isHidden ? '-rotate-90' : ''}`}/>
      </button>
      <div className={`ml-5 pt-1 ${isHidden ? 'hidden pb-0' : ''}`}>
        {children}
      </div>
    </div>
  )
}