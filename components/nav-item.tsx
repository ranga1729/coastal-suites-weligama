import { NavItem as Item } from "@/types/types";
import Link from "next/link";

export default function NavItem({ href, label }: Omit<Item, "key">) {
  return (
    <Link href={href}>
      {label}
    </Link>
  );
}