import NextLink from "next/link";
import React from "react";

export default function MembersPage() {
    return (<div>
        <h3 className="text-3xl font-bold">
            Members Page
        </h3>
        <NextLink href="/" className="text-blue-500 underline">
            Go to Home
        </NextLink>
    </div>
    );
}