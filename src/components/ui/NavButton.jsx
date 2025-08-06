import React, { forwardRef } from "react";
import { cn } from "../../lib/utils";

const NavButton = forwardRef((props, ref) => {
    const { className, children, ...rest } = props;

    return (
        <button
            className={cn(
                "relative inline-flex items-center justify-center px-6 py-2 text-sm font-medium",
                "bg-background border border-border text-foreground",
                "hover:bg-accent hover:text-accent-foreground",
                "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                "transition-all duration-300",
                "clip-path-octagon",
                className
            )}
            style={{
                clipPath: "polygon(10px 0%, calc(100% - 10px) 0%, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0% 50%)"
            }}
            ref={ref}
            {...rest}
        >
            <span className="mr-2 text-muted-foreground">&gt;</span>
            {children}
            <span className="ml-2 text-muted-foreground">&gt;</span>
        </button>
    );
});

NavButton.displayName = "NavButton";

export { NavButton };
