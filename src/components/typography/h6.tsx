import React from "react";
import {cn} from "@/lib/utils";

/**
 * H6 Heading
 */
export default function H6({className, children, ...props} : React.HTMLProps<HTMLHeadingElement>) {
    return <h6 className={cn("", className)} {...props}>{children}</h6>
}