"use client";

import { CiMenuFries } from "react-icons/ci";
import {BsTelephone} from "react-icons/bs";
import Link from "next/link";
import { Navbar } from "../Navbar";
import { useState } from "react";

export function Header() {

    const [openMobileMenu, setOpenMobileMenu] = useState(false)
    
  
    return (
    <div className="container mx-auto my-5">
      <div className="flex items-center justify-between px-5 md:px-8">
        <Link  className="font-medium" href="/">Ir al inicio</Link>
        <CiMenuFries className="block text-2xl md:hidden" onClick={()=> setOpenMobileMenu(!openMobileMenu)} />

        <Navbar openMobileMenu={openMobileMenu} />
        
        <div className="flex items-center gap-2 md:gap-5">
            <Link href="tel:6252352532" className="flex items-center gap-4 cursor-pointer">
                <BsTelephone />
                <span className="hidden md:block"> +52 644 332 221</span>      
            </Link>

            <Link href="/login"
            className="px-3 py-2 text-white rounded-xl bg-secondary hover:bg-black">
            Login
            </Link>

        </div>
      </div>
    </div>
  );
}
