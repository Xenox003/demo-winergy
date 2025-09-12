import React from "react";
import {cn} from "@/lib/utils";

/**
 * Minor Headline
 */
export default function H3({className, children, ...props} : React.HTMLProps<HTMLHeadingElement>) {
    return <h3 className={cn("", className)} {...props}>{children}</h3>
}