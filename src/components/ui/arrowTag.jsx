import React, { forwardRef } from "react"
import { cn } from "../../lib/utils"

const ArrowTag = forwardRef(function ArrowTag({ className, children, ...props }, ref) {
    return (
        <div
            className={cn(
                "relative inline-flex items-center card-with-corners justify-center px-8 py-3 text-sm font-normal",


                "transition-all duration-300 cursor-pointer w-auto",
                "hover:outline-offset-2",
                "bg-green-200/50 backdrop-blur-md",
                className
            )}
            // style={{
            //     clipPath:
            //         "polygon(calc(100% - 20px) 0%, 100% 50%, calc(100% - 20px) 100%, 0% 100%, 20px 50%, 0% 0%)"
            // }}
            ref={ref}
            {...props}
        >
            {children}
        </div>
    )
})

export { ArrowTag }
