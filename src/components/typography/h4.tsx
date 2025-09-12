import React from "react";
import {cn} from "@/lib/utils";

/**
 * Minor Subtitle
 */
export default function H4({className, children, ...props} : React.HTMLProps<HTMLHeadingElement>) {
    return <h4 className={cn("", className)} {...props}>{children}</h4>
}