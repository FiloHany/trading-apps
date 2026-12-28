import {
    Navbar,
    NavbarBrand,
    NavbarContent
} from "@heroui/navbar";
import { Button } from "@heroui/button";

import React from "react";
import NextLink from "next/link";

import { GiSelfLove } from "react-icons/gi";

import NavLink from "./NavLink";

import UserMenu from "./UserMenu";
import { auth } from "@/auth";

export default async function TopNav() {
    const session = await auth();
    return (
        <Navbar
            className="bg-gradient-to-r from-pink-400 via-red-400 to-pink-600"
            classNames={{
                item: [
                    "text-white",
                    "text-xl",
                    "uppercase",
                    "font-bold",
                    "data-[active=true]:text-yellow-200",
                    //"data-[active=true]:text-black",
                ],
            }}
        >
            <NavbarBrand as={NextLink} href={"/"}>
                <GiSelfLove size={40} className="text-gray-200" />
                <div className="font-bold text-3xl flex">
                    <span className="text-gray-200">
                        MatchMe
                    </span>
                </div>
            </NavbarBrand>
            <NavbarContent justify="center">
                <NavLink
                    href="/members"
                    label="Matches"
                />
                <NavLink
                    href="/lists"
                    label="Lists"
                />
                <NavLink
                    href="/messages"
                    label="Messages"
                />
            </NavbarContent>
            <NavbarContent justify="end">
                {session?.user ? (
                    <UserMenu user={session.user} />
                ) : (
                    <>
                        <Button
                            as={NextLink}
                            href="/login"
                            variant="bordered"
                            className="text-white"
                        >
                            Login
                        </Button>
                        <Button
                            as={NextLink}
                            href="/register"
                            variant="bordered"
                            className="text-white"
                        >
                            Register
                        </Button>
                    </>
                )}
            </NavbarContent>
        </Navbar>

    );
}