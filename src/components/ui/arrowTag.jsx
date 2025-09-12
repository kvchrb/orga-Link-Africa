import React, { forwardRef } from "react"
import { cn } from "../../lib/utils"

const ArrowTag = forwardRef(function ArrowTag({ className, children, ...props }, ref) {
    return (
        <div

        type="submit"
       
            className={cn(
                "relative inline-flex items-center rounded-tl-4xl rounded-bl-4xl rounded-br-4xl justify-center px-8 py-3 text-sm font-normal",


                "transition-all duration-300 cursor-pointer w-auto",
                "hover:outline-offset-2",
                "bg-green-200/50 backdrop-blur-md",
                className
            )}
            
            ref={ref}
            {...props}
        >
            {children}
        </div>
    )
})

export { ArrowTag }
