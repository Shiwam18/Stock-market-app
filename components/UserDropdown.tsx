"use client"
import React from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from 'next/navigation'
import { Button } from './ui/button'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { LogOut } from 'lucide-react'
import NavItems from './ui/NavItems'

const UserDropdown = () => {
    const router = useRouter();
    const user = {name: "John Doe", email:"shiwam@gmail.com"}; // Placeholder for user data
    const handleSignOut = () => {
        router.push("/sign-in");
    }
  return (
    <DropdownMenu>
    <DropdownMenuTrigger asChild>
        <Button variant="ghost" className='flex items-center gap-3 hover:text-yellow-500 text-gray-4'>
            <Avatar className='size-8'>
                <AvatarImage src={"https://github.com/shadcn.png"}/>
                <AvatarFallback className='bg-yellow-500 text-yellow-900 text-sm font-bold'>
                    {user.name[0]}
                </AvatarFallback>
            </Avatar>
            <div className="hidden md:flex flex-col items-start">
                <span className='text-gray-400 font-medium text-base'>
                    {user.name}
                </span>
            </div>
        </Button>
    </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuLabel>
                <div className="flex relative items-center gap-3 py-2">
                    <Avatar className='size-10'>
                        <AvatarImage src={"https://github.com/shadcn.png"}/>
                        <AvatarFallback className='bg-yellow-500 text-yellow-900 text-sm font-bold'>
                            {user.name[0]}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className='text-gray-400 font-medium text-base'>
                            {user.name}
                        </span>
                        <span className='text-gray-400 font-medium text-base'>
                            {user.email}
                        </span>
                    </div>
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className='bg-gray-600' />
            <DropdownMenuItem 
                className='text-gray-500 text-md font-medium focus:bg-transparent focus:text-yellow-500 transition-colors cursor-pointer' 
                onClick={handleSignOut}>
                    <LogOut className='h-4 w-4 hidden sm:block'/>
                    Sign out
            </DropdownMenuItem>
            <DropdownMenuSeparator className='hidden sm:block bg-gray-600' />
            <nav className='sm:hidden'>
                <NavItems />
            </nav>
        </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserDropdown