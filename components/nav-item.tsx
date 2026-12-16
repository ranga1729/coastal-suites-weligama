import * as React from "react";
import Link from "next/link";
import { NavItem as Item } from "@/types/types";
import { cn } from "@/lib/utils";

type NavItemProps = Omit<Item, "key"> & {
  className?: string;
} & React.ComponentPropsWithoutRef<typeof Link>;

const NavItem = React.forwardRef<
  React.ComponentRef<typeof Link>,
  NavItemProps
>(function NavItem({ href, label, className, ...props }, ref) {
  return (
    <Link
      ref={ref}
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center text-[15px] font-medium tracking-wide text-(--text-secondary) transition-colors duration-200 hover:text-(--text-primary)",
        className,
      )}
      {...props}
    >
      {label}
    </Link>
  );
});

export default NavItem;