import React from "react";
import {cn} from "@/lib/utils";

/**
 * H5 Heading
 */
export default function H5({className, children, ...props} : React.HTMLProps<HTMLHeadingElement>) {
    return <h5 className={cn("", className)} {...props}>{children}</h5>
}