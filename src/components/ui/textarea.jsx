import React from "react";

export function Textarea({ className = "", ...props }) {
    return (
        <textarea
            className={`shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]  rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-800 ${className}`}
            {...props}
        />
    );
}