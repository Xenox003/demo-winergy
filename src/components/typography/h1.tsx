import React from "react";
import {cn} from "@/lib/utils";

/**
 * Major Headline
 */
export default function H1({className, children, ...props} : React.HTMLProps<HTMLHeadingElement>) {
    return <h1 className={cn("font-bold text-3xl", className)} {...props}>{children}</h1>
}