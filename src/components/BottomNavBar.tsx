"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  CirclePlusIcon,
  MessageCircleIcon, SearchIcon, TelescopeIcon,
  UserIcon
} from "lucide-react";

const navItems = [
  {
    name: 'Entdecken',
    href: '/',
    icon: <TelescopeIcon/>
  },
  {
    name: 'Suchen',
    href: '/search',
    icon: <SearchIcon/>
  },
  {
    name: 'Anbieten',
    href: '/offer',
    icon: <CirclePlusIcon/>
  },
  {
    name: 'Chat',
    href: '/chat',
    icon: <MessageCircleIcon/>
  },
  {
    name: "Account",
    href: "/profile",
    icon: <UserIcon/>
  }
]

const BottomNavBar = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 pb-4 left-0 right-0 border-background-border border-2 h-20 flex items-center justify-around px-2 z-50 bg-background">

      {navItems.map((item, index) => (
          <Link href={item.href} className={`flex flex-col items-center justify-center w-full h-full ${pathname === item.href ? 'text-primary font-medium' : 'text-gray-500'}`} key={index}>
            {item.icon}
            <span className={`text-xs mt-1`}>{item.name}</span>
          </Link>
      ))}
    </nav>
  );
};

export default BottomNavBar;
