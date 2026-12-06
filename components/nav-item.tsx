import { NavItem as Item } from "@/types/types";
import Link from "next/link";

export default function NavItem(navItem: Item) {
  return (
    <Link 
      key={navItem.key}
      href={navItem.href} 
    >
      {navItem.lable}
    </Link>
)
}