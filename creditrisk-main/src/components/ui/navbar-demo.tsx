'use client'

import { Home, User, Briefcase, FileText, BarChart2, CreditCard, Settings } from 'lucide-react'
import { NavBar } from "./tubelight-navbar"

export function NavBarDemo() {
  const navItems = [
    { name: 'Dashboard', url: '/dashboard', icon: BarChart2 },
    { name: 'Loans', url: '/loans', icon: CreditCard },
    { name: 'Customers', url: '/customers', icon: User },
    { name: 'Reports', url: '/reports', icon: FileText },
    { name: 'Settings', url: '/settings', icon: Settings }
  ]

  return <NavBar items={navItems} className="w-full" />
}
