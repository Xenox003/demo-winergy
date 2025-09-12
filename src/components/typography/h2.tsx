import React from "react";
import {cn} from "@/lib/utils";

/**
 * Sub-Headline
 */
export default function H2({className, children, ...props} : React.HTMLProps<HTMLHeadingElement>) {
    return <h2 className={cn("", className)} {...props}>{children}</h2>
}