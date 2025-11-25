"use client"
import { NAV_ITEMS } from '@/lib/constants'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const NavItems = () => {
    const pathname = usePathname();
  return (
    <ul className='flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium'>
        {NAV_ITEMS.map((items)=>(
            <li key={items.path}>
                <Link href={items.path} className={`hover:text-yellow-500 ${pathname === items.path || pathname.startsWith(items.path) ? "text-gray-100":""}`}>
                    {items.title}
                </Link>
            </li>
        ))}
    </ul>
  )
}

export default NavItems