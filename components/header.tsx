import { NavItems } from "@/data/data"
import logo from "@/public/logo/logo.jpeg"
import Image from "next/image"
import Link from "next/link"
import NavItem from "./nav-item"

export default function Header() {
  return (
    <div className="border border-red-500 h-14 flex items-center justify-center">
      <div className="flex flex-row items-center justify-between w-full max-w-7xl">
        <div className="border p-1 rounded-full">
          <Image src={logo} alt={"Logo"} height={40} width={40} />
        </div>
        <div>
          <nav className="flex flex-row gap-5">
            {
              NavItems.map((item) => {
                return (
                  <NavItem 
                    key={item.key}
                    href={item.href}
                    lable={item.lable} 
                  />
                )
              })
            }
          </nav>
        </div>
        <div>Check Availability</div>
      </div>
    </div>
  )
}