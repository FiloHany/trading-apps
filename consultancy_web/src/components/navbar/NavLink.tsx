"use client";
import React from "react";
import { NavbarItem } from "@heroui/navbar";
import NextLink from "next/link";
import { usePathname } from "next/navigation";


type Props = {
    href: string;
    label: string;
};

export default function NavLink({ href, label }: Props) {
    const pathname = usePathname();
    //console.log("Current pathname:::", pathname);
    return (
        <NavbarItem
        isActive={pathname === href}
        as={NextLink}
        href={href}
        >
        {label}
        </NavbarItem>
    );

}



